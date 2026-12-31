import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button.tsx";
import { AuthorFilter } from "../../authors/AuthorFilter.tsx";
import { useAuthors } from "../../authors/useAuthors.ts";
import { BookTable } from "../../books/BookTable.tsx";
import { useBooks } from "../../books/useBooks.ts";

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
        <p>
          <span className="text-destructive">Could not load the page.</span>{" "}
          <Button variant="outline" size="sm" onClick={tryAgain}>
            Try again
          </Button>
        </p>
      </>
    );
  }

  return (
    <>
      <h1 className="text-2xl font-semibold">Books</h1>
      <AuthorFilter value={authorId} onChange={setAuthorId} />
      <BookTable authorId={authorId} />
    </>
  );
}
