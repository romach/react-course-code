import { Link } from "@tanstack/react-router";
import { LoadError } from "@/components/LoadError.tsx";
import { TableCell, TableRow } from "@/components/ui/table.tsx";
import { AuthorTableFrame } from "./AuthorTableFrame.tsx";
import { AuthorTableSkeleton } from "./AuthorTableSkeleton.tsx";
import { useAuthors } from "./useAuthors.ts";

export function AuthorTable() {
  const authors = useAuthors();

  if (authors.fetchStatus === "fetching") {
    return <AuthorTableSkeleton />;
  }
  if (authors.fetchStatus === "paused") {
    return <p className="text-muted-foreground">Waiting for the network...</p>;
  }
  if (authors.status === "error") {
    return (
      <LoadError
        message="Could not load authors."
        onTryAgain={() => authors.refetch()}
      />
    );
  }
  if (authors.status === "pending") {
    return null;
  }

  const { content, page } = authors.data;

  return (
    <AuthorTableFrame
      caption={`Showing ${content.length} of ${page.totalElements} authors`}
    >
      {content.map((author) => (
        <TableRow key={author.id}>
          <TableCell className="font-medium">
            <Link
              to="/authors/$authorId"
              params={{ authorId: author.id }}
              className="underline underline-offset-4"
            >
              {author.name}
            </Link>
          </TableCell>
        </TableRow>
      ))}
    </AuthorTableFrame>
  );
}
