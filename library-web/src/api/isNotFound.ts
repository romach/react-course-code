import { ApiError } from "./ApiError.ts";

export function isNotFound(error: Error | null) {
  return (
    error instanceof ApiError && (error.status === 404 || error.status === 400)
  );
}
