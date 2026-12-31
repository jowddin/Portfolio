// The Books page is made from the files in src/books. See the README there.
// - The file name is the name of the book, and a folder becomes a group on the page.
// - Files with the same name belong to the same book: My Book.pdf, My Book.jpg (cover)
//   and My Book.txt (details).
const DETAILS = ["Author", "Language", "Year", "Pages"] as const;

export type Book = {
  slug: string;
  title: string;
  folder: string;
  about: string;
  details: { label: string; value: string }[];
  cover: string | undefined;
  /** The file that opens in the reader. Other kinds of files can only be downloaded. */
  pdf: string | undefined;
  files: { type: string; url: string; name: string }[];
};

type Files = Record<string, string>;

const PICTURES = ["JPG", "JPEG", "PNG", "WEBP"];

const split = (path: string) => {
  const parts = path.normalize("NFC").replace("../books/", "").split("/");
  const file = parts.pop() ?? "";
  const dot = file.lastIndexOf(".");
  return {
    folder: tidy(parts[0] ?? ""),
    name: file.slice(0, dot),
    type: file.slice(dot + 1).toUpperCase(),
    key: [...parts, file.slice(0, dot)].join("/").toLowerCase(),
  };
};
const tidy = (text: string) => text.replace(/[_\s]+/g, " ").trim();
const toSlug = (text: string) => text.toLowerCase().replace(/[\s/?#%]+/g, "-");

// Reads lines such as "Language: English". Everything else is the description.
function readDetails(text: string) {
  const known = ["Title", "Folder", "Description", ...DETAILS];
  const found = new Map<string, string>();
  const about: string[] = [];
  for (const line of text.replace(/^\uFEFF/, "").split(/\r?\n/)) {
    const [, label = "", value = ""] = /^\s*(\w+)\s*:\s*(.*)$/.exec(line) ?? [];
    const match = known.find((k) => k.toLowerCase() === label.toLowerCase());
    if (match === "Description") about.push(value);
    else if (match && !found.has(match)) found.set(match, value.trim());
    else about.push(line);
  }
  return { found, about: about.join("\n").trim() };
}

export function makeBooks(files: Files, texts: Files): Book[] {
  const notes = new Map(Object.entries(texts).map(([path, text]) => [split(path).key, text]));
  const groups = new Map<string, (ReturnType<typeof split> & { url: string })[]>();
  for (const [path, url] of Object.entries(files)) {
    const file = { ...split(path), url };
    groups.set(file.key, [...(groups.get(file.key) ?? []), file]);
  }

  const books = [...groups].map(([key, all]) => {
    const { found, about } = readDetails(notes.get(key) ?? "");
    const pictures = all.filter((f) => PICTURES.includes(f.type));
    const others = all.filter((f) => !PICTURES.includes(f.type));
    const title = found.get("Title") || tidy(all[0]?.name ?? "");
    return {
      slug: toSlug(title),
      title,
      folder: found.get("Folder") || (all[0]?.folder ?? ""),
      about,
      details: DETAILS.flatMap((label) => {
        const value = found.get(label);
        return value ? [{ label, value }] : [];
      }),
      cover: pictures[0]?.url,
      pdf: others.find((f) => f.type === "PDF")?.url,
      // A picture that belongs to no book is a file of its own
      files: (others.length ? others : pictures).map((f) => ({
        type: f.type,
        url: f.url,
        name: `${title}.${f.type.toLowerCase()}`,
      })),
    };
  });

  const order = (a: string, b: string) => a.localeCompare(b, undefined, { numeric: true });
  books.sort((a, b) => order(a.folder, b.folder) || order(a.title, b.title));

  // Two books can have the same name, but each one needs its own address
  const used = new Set<string>();
  for (const book of books) {
    const first = book.slug;
    if (used.has(book.slug) && book.folder) book.slug = `${toSlug(book.folder)}-${first}`;
    for (let n = 2; used.has(book.slug); n++) book.slug = `${first}-${n}`;
    used.add(book.slug);
  }
  return books;
}

export const BOOKS = makeBooks(
  import.meta.glob<string>(["../books/**/*.*", "!../books/**/*.{md,MD,txt,TXT}"], {
    eager: true,
    query: "?url&no-inline",
    import: "default",
  }),
  import.meta.glob<string>("../books/**/*.{txt,TXT}", {
    eager: true,
    query: "?raw",
    import: "default",
  }),
);
