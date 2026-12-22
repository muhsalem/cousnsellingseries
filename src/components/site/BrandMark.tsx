import { cn } from "@/lib/utils";

/** The centre's mark: a symmetrical two-leaf sprout on a level base. public/favicon.svg is the same drawing. */
export function BrandMark({ className }: { className?: string }) {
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
