import { useState } from "react";
import { AuthorFilter } from "./authors/AuthorFilter.tsx";
import { AuthorTable } from "./authors/AuthorTable.tsx";
import { BookTable } from "./books/BookTable.tsx";

export function App() {
  const [authorId, setAuthorId] = useState<string | null>(null);

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-4 p-6">
      <h1 className="text-2xl font-semibold">Library</h1>
      <AuthorFilter value={authorId} onChange={setAuthorId} />
      <BookTable authorId={authorId} />
      <h2 className="mt-6 text-xl font-semibold">Authors</h2>
      <AuthorTable />
    </main>
  );
}
