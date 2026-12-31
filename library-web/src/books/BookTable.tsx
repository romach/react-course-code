import { Link } from "@tanstack/react-router";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table.tsx";
import { useBooks } from "./useBooks.ts";

type BookTableProps = {
  authorId: string | null;
};

export function BookTable({ authorId }: BookTableProps) {
  const books = useBooks(authorId);

  if (books.fetchStatus === "fetching") {
    return <p className="text-muted-foreground">Loading books...</p>;
  }
  if (books.fetchStatus === "paused") {
    return <p className="text-muted-foreground">Waiting for the network...</p>;
  }
  if (books.status !== "success") {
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
            <TableCell className="font-medium">
              <Link
                to="/books/$bookId"
                params={{ bookId: book.id }}
                className="underline underline-offset-4"
              >
                {book.title}
              </Link>
            </TableCell>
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
