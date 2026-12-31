import { Skeleton } from "@/components/ui/skeleton.tsx";

type SkeletonBarProps = {
  className: string;
};

export function SkeletonBar({ className }: SkeletonBarProps) {
  return (
    <div className="animate-in fade-in delay-200 duration-500 fill-mode-backwards">
      <Skeleton className={className} />
    </div>
  );
}
