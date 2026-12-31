import type { ReactNode } from "react";

type BookFieldsProps = {
  year: ReactNode;
  authors: ReactNode;
};

export function BookFields({ year, authors }: BookFieldsProps) {
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
      <dt className="text-muted-foreground">Year</dt>
      <dd>{year}</dd>
      <dt className="text-muted-foreground">Authors</dt>
      <dd>{authors}</dd>
    </dl>
  );
}
