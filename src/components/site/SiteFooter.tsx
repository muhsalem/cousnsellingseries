import { Link } from "@tanstack/react-router";
import { LifeBuoy } from "lucide-react";
import { ACCESSIBILITY, EMERGENCY, nav, ORG } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <p role="note" className="flex items-start gap-3 rounded-lg bg-muted p-4 text-sm text-muted-foreground">
          <LifeBuoy className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden />
          {EMERGENCY}
        </p>
        <div className="mt-10 grid gap-8 md:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="font-display text-lg font-extrabold text-primary">{ORG.fullName}</p>
            <p className="text-sm text-sage">{ORG.tagline}</p>
            <p className="mt-3 max-w-md text-sm text-muted-foreground">
              مصدر للتثقيف والإرشاد والتطوير الذاتي، وليس بديلًا عن العلاج النفسي أو الطب النفسي.
            </p>
          </div>
          <nav aria-label="روابط التذييل" className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} className="text-ink/80 hover:text-primary">{n.label}</Link>
            ))}
            <Link to="/partners" hash="accreditations" className="text-ink/80 hover:text-primary">الاعتمادات</Link>
            <Link to="/about" hash="ethics" className="text-ink/80 hover:text-primary">الميثاق الأخلاقي</Link>
            <Link to="/privacy" className="text-ink/80 hover:text-primary">سياسة الخصوصية</Link>
            <Link to="/terms" className="text-ink/80 hover:text-primary">شروط الاستخدام</Link>
          </nav>
        </div>
        <p id="accessibility" className="mt-10 border-t border-border pt-6 text-xs leading-6 text-muted-foreground">
          <span className="font-medium text-ink/80">إمكانية الوصول: </span>
          {ACCESSIBILITY}
        </p>
      </div>
    </footer>
  );
}
