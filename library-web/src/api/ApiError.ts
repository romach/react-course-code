export class ApiError extends Error {
  readonly status: number;

  constructor(response: Response) {
    super(`${response.status} ${response.statusText}`);
    this.name = "ApiError";
    this.status = response.status;
  }
}
