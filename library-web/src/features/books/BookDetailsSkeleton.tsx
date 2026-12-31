import { SkeletonBar } from "@/components/SkeletonBar.tsx";
import { BookFields } from "./BookFields.tsx";

export function BookDetailsSkeleton() {
  return (
    <>
      <p className="sr-only">Loading book...</p>
      <SkeletonBar className="h-8 w-64" />
      <div aria-hidden>
        <BookFields
          year={<SkeletonBar className="h-5 w-10" />}
          authors={<SkeletonBar className="h-5 w-28" />}
        />
      </div>
    </>
  );
}
