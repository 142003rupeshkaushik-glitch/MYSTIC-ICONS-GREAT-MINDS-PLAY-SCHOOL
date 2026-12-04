import { Star } from "lucide-react";
import { cn } from "@/lib/cn";

/** Accurate star display (e.g. 4.9 shows a 98%-filled row), with a text alternative. */
export function RatingStars({
  value,
  outOf = 5,
  className,
  size = "h-4 w-4",
  label,
}: {
  value: number;
  outOf?: number;
  className?: string;
  size?: string;
  label?: string;
}) {
  const pct = Math.max(0, Math.min(100, (value / outOf) * 100));
  const row = (filled: boolean) =>
    Array.from({ length: outOf }, (_, i) => (
      <Star
        key={i}
        className={cn(size, "shrink-0", filled ? "fill-[#F5A623] text-[#C77C00]" : "fill-white text-[#C77C00]")}
        strokeWidth={1.8}
        aria-hidden="true"
      />
    ));
  return (
    <span className={cn("relative inline-flex", className)} role="img" aria-label={label ?? `Rated ${value} out of ${outOf}`}>
      <span className="flex gap-0.5">{row(false)}</span>
      <span className="absolute inset-y-0 left-0 flex gap-0.5 overflow-hidden" style={{ width: `${pct}%` }}>
        {row(true)}
      </span>
    </span>
  );
}
