import { Link } from "@tanstack/react-router";
import { LifeBuoy } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { EMERGENCY_EN, ORG_EN } from "@/data/en";

/** Header for the English pages: brand, in-page links and the way back to Arabic. */
export function EnHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link to="/en" className="flex items-center gap-3 font-display text-lg font-extrabold text-primary">
          <BrandMark />{ORG_EN.shortName}
        </Link>
        <nav aria-label="Main" className="flex items-center gap-4 text-sm">
          <a href="#books" className="hidden text-muted-foreground hover:text-primary sm:inline">Books</a>
          <a href="#programmes" className="hidden text-muted-foreground hover:text-primary sm:inline">Programmes</a>
          <a href="#contact" className="hidden text-muted-foreground hover:text-primary sm:inline">Contact</a>
          <Link to="/" lang="ar" hrefLang="ar" className="rounded-md border border-border px-3 py-1.5 font-medium text-primary hover:bg-muted">العربية</Link>
        </nav>
      </div>
    </header>
  );
}

export function EnFooter() {
  return (
    <footer className="surface-brand">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <p role="note" className="flex items-start gap-3 rounded-lg bg-ivory/10 p-4 text-sm text-ivory/90">
          <LifeBuoy className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden />
          {EMERGENCY_EN}
        </p>
        <div className="mt-10 flex flex-wrap items-start justify-between gap-6">
          <div>
            <p className="flex items-center gap-3 font-display text-lg font-extrabold text-ivory"><BrandMark />{ORG_EN.fullName}</p>
            <p className="mt-2 text-sm text-gold">{ORG_EN.tagline}</p>
            <p className="mt-3 max-w-md text-sm text-ivory/75">A source of education, guidance and personal development. Not a substitute for psychological therapy or psychiatry.</p>
          </div>
          <nav aria-label="Footer" className="grid gap-2 text-sm">
            <Link to="/" lang="ar" hrefLang="ar" className="text-ivory/80 hover:text-gold hover:underline">الموقع بالعربية</Link>
            <Link to="/privacy" className="text-ivory/80 hover:text-gold hover:underline">Privacy policy (Arabic)</Link>
            <Link to="/terms" className="text-ivory/80 hover:text-gold hover:underline">Terms of use (Arabic)</Link>
            <Link to="/contact" className="text-ivory/80 hover:text-gold hover:underline">Contact form</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
