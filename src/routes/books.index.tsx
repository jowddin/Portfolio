import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Folder } from "lucide-react";

import { Card, Heading } from "@/components/site/blocks";
import { BookDetails, DownloadButtons } from "@/components/site/books";
import { BOOKS, type Book } from "@/lib/books";
import { pageHead } from "@/lib/site";

// To add a book, put its file in src/books. The README there explains it step by step.
export const Route = createFileRoute("/books/")({
  head: () =>
    pageHead("Books — Mohammed Foysal", "Read or download the books written by Mohammed Foysal."),
  component: Books,
});

// Books without a folder come first, because BOOKS is sorted by folder
const FOLDERS = [...new Set(BOOKS.map((b) => b.folder))];

function Books() {
  return (
    <section className="relative bg-muted py-14 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Heading
          eyebrow="Books"
          title="Books I've written"
          sub={BOOKS.length ? "Read them here, or download them to keep." : undefined}
        />
        {BOOKS.length ? (
          <div className="space-y-12">
            {FOLDERS.map((folder) => {
              const books = BOOKS.filter((b) => b.folder === folder);
              return (
                <div key={folder}>
                  {folder && (
                    <h2 className="mb-6 flex items-center gap-3 text-2xl font-bold">
                      <Folder className="shrink-0 text-accent" /> {folder}
                      <span className="text-base font-medium text-muted-foreground">
                        ({books.length})
                      </span>
                    </h2>
                  )}
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {books.map((b) => (
                      <BookCard key={b.slug} b={b} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border-2 border-dashed border-primary/40 bg-card p-8 text-center">
            <BookOpen className="mx-auto text-primary" />
            <p className="mt-3 text-lg font-semibold">My books are coming soon</p>
          </div>
        )}
      </div>
    </section>
  );
}

function BookCard({ b }: { b: Book }) {
  const Title = b.folder ? "h3" : "h2";
  return (
    <Card className="flex flex-col">
      <Link
        to="/books/$book"
        params={{ book: b.slug }}
        tabIndex={-1}
        aria-hidden
        className="mx-auto block aspect-[3/4] w-44 overflow-hidden rounded-lg border border-border shadow-card"
      >
        {b.cover ? (
          <img src={b.cover} alt="" loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <span className="flex h-full flex-col justify-between bg-hero p-4">
            <BookOpen className="text-accent" />
            <span className="line-clamp-5 font-display text-lg font-bold leading-snug">
              {b.title}
            </span>
            <span className="text-sm text-primary">Mohammed Foysal</span>
          </span>
        )}
      </Link>
      <Title className="mt-5 text-lg font-semibold">{b.title}</Title>
      <BookDetails b={b} />
      <p className="mt-3 line-clamp-6 whitespace-pre-line text-base text-muted-foreground sm:text-sm">
        {b.about}
      </p>
      <div className="mt-auto flex flex-wrap gap-3 pt-5">
        {b.pdf && (
          <Link
            to="/books/$book"
            params={{ book: b.slug }}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-accent-foreground"
          >
            <BookOpen size={16} /> Read
            <span className="sr-only"> {b.title}</span>
          </Link>
        )}
        <DownloadButtons b={b} />
      </div>
    </Card>
  );
}
