import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button.tsx";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table.tsx";
import { listBooks } from "../api/generated.ts";

type BookTableProps = {
  authorId: string | null;
};

export function BookTable({ authorId }: BookTableProps) {
  const books = useQuery({
    queryKey: ["books", { authorId }],
    queryFn: ({ signal }) =>
      listBooks(
        { authorId: authorId ?? undefined, sort: ["year,desc"] },
        { signal },
      ),
  });

  if (books.fetchStatus === "fetching") {
    return <p className="text-muted-foreground">Loading books...</p>;
  }
  if (books.fetchStatus === "paused") {
    return <p className="text-muted-foreground">Waiting for the network...</p>;
  }
  if (books.status === "error") {
    return (
      <p>
        <span className="text-destructive">
          Could not load books: {books.error.message}
        </span>{" "}
        <Button variant="outline" size="sm" onClick={() => books.refetch()}>
          Try again
        </Button>
      </p>
    );
  }
  if (books.status === "pending") {
    return null;
  }

  const { content, page } = books.data;

  return (
    <Table>
      <TableCaption>
        Showing {content.length} of {page.totalElements} books
      </TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Title</TableHead>
          <TableHead>Year</TableHead>
          <TableHead>Authors</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {content.map((book) => (
          <TableRow key={book.id}>
            <TableCell className="font-medium">{book.title}</TableCell>
            <TableCell>{book.year}</TableCell>
            <TableCell>
              {book.authors.map((author) => author.name).join(", ")}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
