# library-web

The frontend for the Library API: React, TypeScript and TanStack Query, built with Vite and Bun.

## Run it

Start the Library API on `localhost:8080`, then:

```bash
bun install
bun run dev
```

The app is at http://localhost:5173.

## Update the API client

`openapi.json` is a copy of the API's OpenAPI spec, and `src/api/generated.ts` is the client Orval generates from it. Both are committed: a fresh clone builds without the API running and needs no generation step.

- **The API changed** (a new endpoint, a renamed field): with the API running, run `bun run api:spec`, then `bun run api:types`, fix what no longer compiles, and commit both files with the fix.
- **Orval was upgraded:** run `bun run api:types` and commit `src/api/generated.ts`. The API doesn't need to be running.

Never edit `src/api/generated.ts` by hand: the next `api:types` overwrites it. Change `orval.config.ts` instead.
