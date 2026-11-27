import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
}

/**
 * Reusable shimmer placeholder for loading states.
 *
 * Uses Tailwind's `animate-pulse` for the shimmer effect.
 * `motion-reduce:animate-none` completely disables the animation for users
 * who prefer reduced motion — this is a secondary safeguard in addition to
 * the global `@media (prefers-reduced-motion)` rule in globals.css which
 * shortens animation-duration to 0.01ms.
 *
 * aria-hidden="true" because skeleton elements are presentational; the
 * parent loading container carries role="status" and aria-label.
 */
export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "bg-muted animate-pulse motion-reduce:animate-none",
        className
      )}
      aria-hidden="true"
    />
  );
}
