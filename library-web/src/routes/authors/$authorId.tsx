import { createFileRoute } from "@tanstack/react-router";
import { isNotFound } from "@/api/isNotFound.ts";
import { LoadError } from "@/components/LoadError.tsx";
import { AuthorPageSkeleton } from "@/features/authors/AuthorPageSkeleton.tsx";
import { useAuthor } from "@/features/authors/useAuthor.ts";
import { BookTable } from "@/features/books/BookTable.tsx";
import { useBooks } from "@/features/books/useBooks.ts";

export const Route = createFileRoute("/authors/$authorId")({
  component: AuthorPage,
});

function AuthorPage() {
  const { authorId } = Route.useParams();
  const author = useAuthor(authorId);
  const books = useBooks(authorId);

  function tryAgain() {
    author.refetch();
    books.refetch();
  }

  if (isNotFound(author.error)) {
    return (
      <>
        <h1 className="text-2xl font-semibold">Author not found</h1>
        <p className="text-muted-foreground">
          The library has no author at this address.
        </p>
      </>
    );
  }
  if (author.fetchStatus === "fetching" || books.fetchStatus === "fetching") {
    return <AuthorPageSkeleton />;
  }
  if (author.fetchStatus === "paused" || books.fetchStatus === "paused") {
    return <p className="text-muted-foreground">Waiting for the network...</p>;
  }
  if (author.status === "error" || books.status === "error") {
    return (
      <LoadError message="Could not load the page." onTryAgain={tryAgain} />
    );
  }
  if (author.status === "pending" || books.status === "pending") {
    return null;
  }

  return (
    <>
      <h1 className="text-2xl font-semibold">{author.data.name}</h1>
      <BookTable books={books.data} />
    </>
  );
}
