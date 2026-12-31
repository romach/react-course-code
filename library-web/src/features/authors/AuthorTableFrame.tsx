import type { ReactNode } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table.tsx";

type AuthorTableFrameProps = {
  caption: ReactNode;
  children: ReactNode;
};

export function AuthorTableFrame({ caption, children }: AuthorTableFrameProps) {
  return (
    <Table>
      <TableCaption>{caption}</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>{children}</TableBody>
    </Table>
  );
}
