import { Link } from "@tanstack/react-router";
import { Fragment } from "react";
import type { AuthorResponse } from "@/api/generated.ts";

type AuthorLinksProps = {
  authors: AuthorResponse[];
};

export function AuthorLinks({ authors }: AuthorLinksProps) {
  return authors.map((author, index) => (
    <Fragment key={author.id}>
      {index > 0 && ", "}
      <Link
        to="/authors/$authorId"
        params={{ authorId: author.id }}
        className="underline underline-offset-4"
      >
        {author.name}
      </Link>
    </Fragment>
  ));
}
