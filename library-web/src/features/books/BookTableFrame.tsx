import type { ReactNode } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table.tsx";

type BookTableFrameProps = {
  caption: ReactNode;
  children: ReactNode;
};

export function BookTableFrame({ caption, children }: BookTableFrameProps) {
  return (
    <Table>
      <TableCaption>{caption}</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-1/2">Title</TableHead>
          <TableHead className="w-1/6">Year</TableHead>
          <TableHead className="w-1/3">Authors</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>{children}</TableBody>
    </Table>
  );
}
