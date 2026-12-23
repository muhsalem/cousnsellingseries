import { cn } from "@/lib/utils";

/**
 * The centre's mark: a symmetrical two-leaf sprout on a level base.
 * `full` (default, 24px and up) has the gold ring; public/icon-*.png and apple-touch-icon.png use it.
 * `small` (under 24px) drops the ring and thickens the strokes so the sprout stays readable;
 * public/favicon.svg, favicon.ico and favicon-32.png are this drawing.
 */
export function BrandMark({ className, variant = "full" }: { className?: string; variant?: "full" | "small" }) {
  if (variant === "small")
    return (
      <svg viewBox="0 0 32 32" aria-hidden className={cn("h-5 w-5 shrink-0", className)}>
        <circle cx="16" cy="16" r="16" fill="var(--forest)" />
        <g fill="none" stroke="var(--gold)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 25V14" />
          <path d="M16 18.5c0-5-3.4-8-8-8 0 5 3 8 8 8z" />
          <path d="M16 18.5c0-5 3.4-8 8-8 0 5-3 8-8 8z" />
          <path d="M11 25h10" />
        </g>
      </svg>
    );
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={cn("h-9 w-9 shrink-0", className)}>
      <circle cx="32" cy="32" r="31" fill="var(--forest)" stroke="var(--gold)" strokeWidth="2" />
      <g fill="none" stroke="var(--gold)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M32 47V27" />
        <path d="M32 35c0-9-6-14-14-14 0 9 5 14 14 14z" />
        <path d="M32 35c0-9 6-14 14-14 0 9-5 14-14 14z" />
        <path d="M23 47h18" />
      </g>
    </svg>
  );
}
