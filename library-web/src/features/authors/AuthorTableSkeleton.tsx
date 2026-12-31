import { SkeletonBar } from "@/components/SkeletonBar.tsx";
import { TableCell, TableRow } from "@/components/ui/table.tsx";
import { AuthorTableFrame } from "./AuthorTableFrame.tsx";

export function AuthorTableSkeleton() {
  return (
    <>
      <p className="sr-only">Loading authors...</p>
      <div aria-hidden>
        <AuthorTableFrame
          caption={<SkeletonBar className="mx-auto h-5 w-40" />}
        >
          {[1, 2, 3].map((row) => (
            <TableRow key={row}>
              <TableCell>
                <SkeletonBar className="h-5 w-32" />
              </TableCell>
            </TableRow>
          ))}
        </AuthorTableFrame>
      </div>
    </>
  );
}
