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
import { useAuthors } from "./useAuthors.ts";

export function AuthorTable() {
  const authors = useAuthors();

  if (authors.fetchStatus === "fetching") {
    return <p className="text-muted-foreground">Loading authors...</p>;
  }
  if (authors.fetchStatus === "paused") {
    return <p className="text-muted-foreground">Waiting for the network...</p>;
  }
  if (authors.status === "error") {
    return (
      <p>
        <span className="text-destructive">
          Could not load authors: {authors.error.message}
        </span>{" "}
        <Button variant="outline" size="sm" onClick={() => authors.refetch()}>
          Try again
        </Button>
      </p>
    );
  }
  if (authors.status === "pending") {
    return null;
  }

  const { content, page } = authors.data;

  return (
    <Table>
      <TableCaption>
        Showing {content.length} of {page.totalElements} authors
      </TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {content.map((author) => (
          <TableRow key={author.id}>
            <TableCell className="font-medium">{author.name}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
