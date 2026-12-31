import { SkeletonBar } from "@/components/SkeletonBar.tsx";
import { BookTableSkeleton } from "@/features/books/BookTableSkeleton.tsx";

export function AuthorPageSkeleton() {
  return (
    <>
      <SkeletonBar className="h-8 w-48" />
      <BookTableSkeleton />
    </>
  );
}
