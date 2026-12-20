import type { ReactNode } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import type { Status } from "@/data/site";

export function SectionHead({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-extrabold text-primary sm:text-4xl">{title}</h2>
      {text && <p className="mt-5 text-lg text-muted-foreground">{text}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, text, children }: { eyebrow: string; title: string; text: string; children?: ReactNode }) {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="rise mx-auto max-w-4xl px-5 py-16 text-center md:py-24">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 text-4xl leading-[1.3] font-extrabold sm:text-5xl">{title}</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-ivory/80">{text}</p>
        {children && <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>}
      </div>
    </section>
  );
}

export function StatusBadge({ status }: { status: Status }) {
  return status === "available" ? (
    <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium text-primary-foreground">متاح الآن</span>
  ) : (
    <span className="rounded-full border border-gold/60 px-2.5 py-0.5 text-xs font-medium text-accent-foreground">قيد الإعداد</span>
  );
}

export function Field({ id, label, error, children }: { id: string; label: string; error?: string | undefined; children: ReactNode }) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium">{label}</label>
      {children}
      {error && <p id={`${id}-err`} className="text-sm text-destructive">{error}</p>}
    </div>
  );
}

export function CheckField({ id, label, checked, onChange, error }: { id: string; label: ReactNode; checked: boolean; onChange: (v: boolean) => void; error?: string | undefined }) {
  return (
    <div>
      <div className="flex items-start gap-3">
        <Checkbox id={id} checked={checked} onCheckedChange={(v) => onChange(v === true)} aria-invalid={!!error} aria-describedby={`${id}-err`} className="mt-1" />
        <label htmlFor={id} className="text-sm leading-7">{label}</label>
      </div>
      {error && <p id={`${id}-err`} className="mt-1 text-sm text-destructive">{error}</p>}
    </div>
  );
}

export const selectCls =
  "h-10 w-full rounded-md border border-input bg-card px-3 text-sm focus-visible:outline-2 focus-visible:outline-ring";

/** Link to the privacy policy for consent labels. Opens a new tab so a half-filled form is not lost. */
export function PrivacyLink() {
  return (
    <a href="/privacy" target="_blank" rel="noopener" className="font-medium text-primary underline underline-offset-4">
      سياسة الخصوصية
    </a>
  );
}

/** Link to the terms of use; a new tab, like PrivacyLink. `hash` jumps to a section such as "refunds". */
export function TermsLink({ hash, children = "شروط الاستخدام" }: { hash?: string; children?: ReactNode }) {
  return (
    <a href={hash ? `/terms#${hash}` : "/terms"} target="_blank" rel="noopener" className="font-medium text-primary underline underline-offset-4">
      {children}
    </a>
  );
}
