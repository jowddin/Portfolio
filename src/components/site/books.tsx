import { Download } from "lucide-react";

import type { Book } from "@/lib/books";

export function BookDetails({ b }: { b: Book }) {
  if (!b.details.length) return null;
  return (
    <dl className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
      {b.details.map((d) => (
        <div key={d.label} className="flex gap-1">
          <dt className="text-muted-foreground">{d.label}:</dt>
          <dd className="font-medium">{d.value}</dd>
        </div>
      ))}
    </dl>
  );
}

// One button for each kind of file, such as PDF and EPUB
export function DownloadButtons({ b }: { b: Book }) {
  return b.files.map((f) => (
    <a
      key={f.url}
      href={f.url}
      download={f.name}
      className="inline-flex items-center gap-2 rounded-full border-2 border-primary/50 px-5 py-2.5 text-sm font-bold transition-colors hover:bg-primary/10"
    >
      <Download size={16} /> Download {f.type}
      <span className="sr-only"> of {b.title}</span>
    </a>
  ));
}
