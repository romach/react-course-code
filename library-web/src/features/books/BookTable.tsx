import { Link } from "@tanstack/react-router";
import type { PagedModelBookResponse } from "@/api/generated.ts";
import { TableCell, TableRow } from "@/components/ui/table.tsx";
import { AuthorLinks } from "@/features/authors/AuthorLinks.tsx";
import { BookTableFrame } from "./BookTableFrame.tsx";

type BookTableProps = {
  books: PagedModelBookResponse;
};

export function BookTable({ books }: BookTableProps) {
  const { content, page } = books;

  if (content.length === 0) {
    return <p className="text-muted-foreground">No books yet.</p>;
  }

  return (
    <BookTableFrame
      caption={`Showing ${content.length} of ${page.totalElements} books`}
    >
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
            <AuthorLinks authors={book.authors} />
          </TableCell>
        </TableRow>
      ))}
    </BookTableFrame>
  );
}
