import { ApiError } from "./ApiError.ts";

export async function fetchJson<T>(url: string, init: RequestInit): Promise<T> {
  const response = await fetch(url, init);
  if (!response.ok) {
    throw new ApiError(response);
  }
  return response.json();
}
