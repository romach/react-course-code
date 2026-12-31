import { createFileRoute } from "@tanstack/react-router";
import { AuthorTable } from "@/features/authors/AuthorTable.tsx";

export const Route = createFileRoute("/authors/")({
  component: AuthorsPage,
});

function AuthorsPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold">Authors</h1>
      <AuthorTable />
    </>
  );
}
