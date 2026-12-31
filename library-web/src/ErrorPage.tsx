import type { ErrorComponentProps } from "@tanstack/react-router";
import { Button } from "@/components/ui/button.tsx";

export function ErrorPage({ reset }: ErrorComponentProps) {
  return (
    <>
      <h1 className="text-2xl font-semibold">Something went wrong</h1>
      <p className="text-muted-foreground">This page could not be shown.</p>
      <Button variant="outline" className="self-start" onClick={reset}>
        Try again
      </Button>
    </>
  );
}
