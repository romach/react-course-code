import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button.tsx";
import { ApiError } from "../api/ApiError.ts";
import { getBook } from "../api/generated.ts";

type BookDetailsProps = {
  bookId: string;
};

export function BookDetails({ bookId }: BookDetailsProps) {
  const book = useQuery({
    queryKey: ["books", { bookId }],
    queryFn: ({ signal }) => getBook(bookId, { signal }),
  });

  if (book.fetchStatus === "fetching") {
    return <p className="text-muted-foreground">Loading book...</p>;
  }
  if (book.fetchStatus === "paused") {
    return <p className="text-muted-foreground">Waiting for the network...</p>;
  }
  if (book.status === "error") {
    if (isNoSuchBook(book.error)) {
      return (
        <>
          <h1 className="text-2xl font-semibold">Book not found</h1>
          <p className="text-muted-foreground">
            The library has no book at this address.
          </p>
        </>
      );
    }
    return (
      <p>
        <span className="text-destructive">Could not load the book.</span>{" "}
        <Button variant="outline" size="sm" onClick={() => book.refetch()}>
          Try again
        </Button>
      </p>
    );
  }
  if (book.status === "pending") {
    return null;
  }

  const { title, year, authors } = book.data;

  return (
    <>
      <h1 className="text-2xl font-semibold">{title}</h1>
      <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
        <dt className="text-muted-foreground">Year</dt>
        <dd>{year}</dd>
        <dt className="text-muted-foreground">Authors</dt>
        <dd>{authors.map((author) => author.name).join(", ")}</dd>
      </dl>
    </>
  );
}

function isNoSuchBook(error: Error) {
  return (
    error instanceof ApiError && (error.status === 404 || error.status === 400)
  );
}
