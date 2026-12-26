import { Link } from "@tanstack/react-router";
import { LifeBuoy } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { ACCESSIBILITY, EMERGENCY, nav, ORG } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="surface-brand">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <p role="note" className="flex items-start gap-3 rounded-lg bg-ivory/10 p-4 text-sm text-ivory/90">
          <LifeBuoy className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden />
          {EMERGENCY}
        </p>
        <div className="mt-10 grid gap-8 md:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="flex items-center gap-3 font-display text-lg font-extrabold text-ivory"><BrandMark />{ORG.fullName}</p>
            <p className="mt-2 text-sm text-gold">{ORG.tagline}</p>
            <p className="mt-3 max-w-md text-sm text-ivory/75">
              مصدر للتثقيف والإرشاد والتطوير الذاتي، وليس بديلًا عن العلاج النفسي أو الطب النفسي.
            </p>
          </div>
          <nav aria-label="روابط التذييل" className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} className="text-ivory/80 underline-offset-4 hover:text-gold hover:underline">{n.label}</Link>
            ))}
            <Link to="/partners" hash="accreditations" className="text-ivory/80 underline-offset-4 hover:text-gold hover:underline">الاعتمادات</Link>
            <Link to="/about" hash="ethics" className="text-ivory/80 underline-offset-4 hover:text-gold hover:underline">الميثاق الأخلاقي</Link>
            <Link to="/assistant" className="text-ivory/80 underline-offset-4 hover:text-gold hover:underline">المساعد الآلي</Link>
            <Link to="/privacy" className="text-ivory/80 underline-offset-4 hover:text-gold hover:underline">سياسة الخصوصية</Link>
            <Link to="/terms" className="text-ivory/80 underline-offset-4 hover:text-gold hover:underline">شروط الاستخدام</Link>
            <Link to="/en" lang="en" hrefLang="en" className="text-ivory/80 underline-offset-4 hover:text-gold hover:underline">English</Link>
          </nav>
        </div>
        <p id="accessibility" className="mt-10 border-t border-ivory/15 pt-6 text-xs leading-6 text-ivory/70">
          <span className="font-medium text-ivory">إمكانية الوصول: </span>
          {ACCESSIBILITY}
        </p>
      </div>
    </footer>
  );
}
