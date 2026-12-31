import { useQuery } from "@tanstack/react-query";
import { getBook } from "@/api/generated.ts";
import { isNotFound } from "@/api/isNotFound.ts";
import { LoadError } from "@/components/LoadError.tsx";
import { AuthorLinks } from "@/features/authors/AuthorLinks.tsx";
import { BookDetailsSkeleton } from "./BookDetailsSkeleton.tsx";
import { BookFields } from "./BookFields.tsx";

type BookDetailsProps = {
  bookId: string;
};

export function BookDetails({ bookId }: BookDetailsProps) {
  const book = useQuery({
    queryKey: ["books", { bookId }],
    queryFn: ({ signal }) => getBook(bookId, { signal }),
  });

  if (book.fetchStatus === "fetching") {
    return <BookDetailsSkeleton />;
  }
  if (book.fetchStatus === "paused") {
    return <p className="text-muted-foreground">Waiting for the network...</p>;
  }
  if (isNotFound(book.error)) {
    return (
      <>
        <h1 className="text-2xl font-semibold">Book not found</h1>
        <p className="text-muted-foreground">
          The library has no book at this address.
        </p>
      </>
    );
  }
  if (book.status === "error") {
    return (
      <LoadError
        message="Could not load the book."
        onTryAgain={() => book.refetch()}
      />
    );
  }
  if (book.status === "pending") {
    return null;
  }

  const { title, year, authors } = book.data;

  return (
    <>
      <h1 className="text-2xl font-semibold">{title}</h1>
      <BookFields year={year} authors={<AuthorLinks authors={authors} />} />
    </>
  );
}
