import { SkeletonBar } from "@/components/SkeletonBar.tsx";
import { TableCell, TableRow } from "@/components/ui/table.tsx";
import { BookTableFrame } from "./BookTableFrame.tsx";

export function BookTableSkeleton() {
  return (
    <>
      <p className="sr-only">Loading books...</p>
      <div aria-hidden>
        <BookTableFrame caption={<SkeletonBar className="mx-auto h-5 w-40" />}>
          {[1, 2, 3].map((row) => (
            <TableRow key={row}>
              <TableCell>
                <SkeletonBar className="h-5 max-w-40" />
              </TableCell>
              <TableCell>
                <SkeletonBar className="h-5 max-w-10" />
              </TableCell>
              <TableCell>
                <SkeletonBar className="h-5 max-w-28" />
              </TableCell>
            </TableRow>
          ))}
        </BookTableFrame>
      </div>
    </>
  );
}
