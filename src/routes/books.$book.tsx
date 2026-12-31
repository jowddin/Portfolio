import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { BookDetails, DownloadButtons } from "@/components/site/books";
import { PdfReader } from "@/components/site/pdf-reader";
import { BOOKS } from "@/lib/books";
import { pageHead } from "@/lib/site";

const find = (slug: string) => BOOKS.find((b) => b.slug === slug.normalize("NFC"));

export const Route = createFileRoute("/books/$book")({
  loader: ({ params }) => {
    if (!find(params.book)) throw notFound();
  },
  head: ({ params }) => {
    const book = find(params.book);
    return book
      ? pageHead(
          `${book.title} — Mohammed Foysal`,
          book.about || `Read or download ${book.title} by Mohammed Foysal.`,
        )
      : {};
  },
  component: ReadBook,
});

function ReadBook() {
  const book = find(Route.useParams().book);
  if (!book) return null;
  return (
    <section className="mx-auto max-w-4xl px-3 py-8 sm:px-5 md:py-12">
      <Link to="/books" className="inline-flex items-center gap-2 py-2 font-medium text-primary">
        <ArrowLeft size={18} /> All books
      </Link>
      <h1 className="mt-4 text-2xl font-bold md:text-4xl">{book.title}</h1>
      <BookDetails b={book} />
      {book.about && (
        <p className="mt-4 whitespace-pre-line leading-relaxed text-muted-foreground">
          {book.about}
        </p>
      )}
      <div className="my-6 flex flex-wrap gap-3">
        <DownloadButtons b={book} />
      </div>
      {book.pdf ? (
        <PdfReader key={book.pdf} file={book.pdf} />
      ) : (
        <p className="rounded-2xl border border-border bg-card p-6">
          This file can't be read on the website. Please download it to open it.
        </p>
      )}
    </section>
  );
}
