import { useQuery } from "@tanstack/react-query";
import { getAuthor } from "@/api/generated.ts";

export function useAuthor(authorId: string) {
  return useQuery({
    queryKey: ["authors", { authorId }],
    queryFn: ({ signal }) => getAuthor(authorId, { signal }),
  });
}
