import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { listBooks } from "@/api/generated.ts";

export function useBooks(authorId: string | null) {
  return useQuery({
    queryKey: ["books", { authorId }],
    queryFn: ({ signal }) =>
      listBooks(
        { authorId: authorId ?? undefined, sort: ["year,desc"] },
        { signal },
      ),
    placeholderData: keepPreviousData,
  });
}
