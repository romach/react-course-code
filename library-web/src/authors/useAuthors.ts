import { useQuery } from "@tanstack/react-query";
import { listAuthors } from "../api/generated.ts";

export function useAuthors() {
  return useQuery({
    queryKey: ["authors"],
    queryFn: ({ signal }) => listAuthors({}, { signal }),
  });
}
