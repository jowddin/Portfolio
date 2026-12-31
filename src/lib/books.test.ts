import { describe, expect, it } from "vitest";

import { makeBooks } from "@/lib/books";

describe("makeBooks", () => {
  it("joins the files of one book and reads its details", () => {
    const books = makeBooks(
      {
        "../books/Stories/My_First Book.pdf": "/a.pdf",
        "../books/Stories/My_First Book.epub": "/a.epub",
        "../books/Stories/my_first book.JPG": "/a.jpg",
      },
      {
        "../books/Stories/My_First Book.txt":
          "Language: English\r\nYear:\r\nDescription: Line one.\r\nNote: line two.\r\n",
      },
    );
    expect(books).toEqual([
      {
        slug: "my-first-book",
        title: "My First Book",
        folder: "Stories",
        about: "Line one.\nNote: line two.",
        details: [{ label: "Language", value: "English" }],
        cover: "/a.jpg",
        pdf: "/a.pdf",
        files: [
          { type: "PDF", url: "/a.pdf", name: "My First Book.pdf" },
          { type: "EPUB", url: "/a.epub", name: "My First Book.epub" },
        ],
      },
    ]);
  });

  it("works with only a file, and sorts numbered books in order", () => {
    const books = makeBooks({ "../books/Part 10.pdf": "/10", "../books/Part 2.PDF": "/2" }, {});
    expect(books.map((b) => b.title)).toEqual(["Part 2", "Part 10"]);
    expect(books[0]).toMatchObject({ folder: "", about: "", cover: undefined, pdf: "/2" });
  });

  it("lets the details file choose the title and the folder", () => {
    const [book] = makeBooks(
      { "../books/draft3.docx": "/d" },
      { "../books/draft3.txt": "Title: Learning Python\nFolder: Computer books" },
    );
    expect(book).toMatchObject({
      title: "Learning Python",
      folder: "Computer books",
      pdf: undefined,
      files: [{ type: "DOCX", name: "Learning Python.docx" }],
    });
  });

  it("gives two books with the same name different addresses", () => {
    const books = makeBooks({ "../books/A/Notes.pdf": "/1", "../books/B/Notes.pdf": "/2" }, {});
    expect(books.map((b) => b.slug)).toEqual(["notes", "b-notes"]);
  });

  it("keeps a picture that belongs to no book as a file", () => {
    const [book] = makeBooks({ "../books/Map.png": "/m" }, {});
    expect(book).toMatchObject({ cover: "/m", files: [{ type: "PNG", url: "/m" }] });
  });

  it("keeps titles written in other alphabets", () => {
    expect(makeBooks({ "../books/আমার বই.pdf": "/b" }, {})[0]?.slug).toBe("আমার-বই");
  });
});
