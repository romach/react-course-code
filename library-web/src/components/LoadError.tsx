import { Button } from "@/components/ui/button.tsx";

type LoadErrorProps = {
  message: string;
  onTryAgain: () => void;
};

export function LoadError({ message, onTryAgain }: LoadErrorProps) {
  return (
    <p>
      <span className="text-destructive">{message}</span>{" "}
      <Button variant="outline" size="sm" onClick={onTryAgain}>
        Try again
      </Button>
    </p>
  );
}
