import { createFileRoute } from "@tanstack/react-router";
import { BookDetails } from "@/features/books/BookDetails.tsx";

export const Route = createFileRoute("/books/$bookId")({
  component: BookPage,
});

function BookPage() {
  const { bookId } = Route.useParams();

  return <BookDetails bookId={bookId} />;
}
