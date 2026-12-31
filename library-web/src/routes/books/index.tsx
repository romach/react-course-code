import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { LoadError } from "@/components/LoadError.tsx";
import { AuthorFilter } from "@/features/authors/AuthorFilter.tsx";
import { useAuthors } from "@/features/authors/useAuthors.ts";
import { BookTable } from "@/features/books/BookTable.tsx";
import { BookTableSkeleton } from "@/features/books/BookTableSkeleton.tsx";
import { useBooks } from "@/features/books/useBooks.ts";

export const Route = createFileRoute("/books/")({
  component: BooksPage,
});

function BooksPage() {
  const [authorId, setAuthorId] = useState<string | null>(null);
  const authors = useAuthors();
  const books = useBooks(authorId);

  function tryAgain() {
    authors.refetch();
    books.refetch();
  }

  const areDone =
    authors.fetchStatus === "idle" && books.fetchStatus === "idle";
  const hasError = authors.status === "error" || books.status === "error";

  if (areDone && hasError) {
    return (
      <>
        <h1 className="text-2xl font-semibold">Books</h1>
        <LoadError message="Could not load the page." onTryAgain={tryAgain} />
      </>
    );
  }

  const isFetching = books.fetchStatus === "fetching";

  return (
    <>
      <h1 className="text-2xl font-semibold">Books</h1>
      <AuthorFilter value={authorId} onChange={setAuthorId} />
      {isFetching && books.status === "pending" && <BookTableSkeleton />}
      {books.fetchStatus === "paused" && (
        <p className="text-muted-foreground">Waiting for the network...</p>
      )}
      {books.fetchStatus !== "paused" && books.status === "success" && (
        <div className={isFetching ? "animate-pulse delay-200" : undefined}>
          {isFetching && <p className="sr-only">Loading books...</p>}
          <BookTable books={books.data} />
        </div>
      )}
    </>
  );
}
