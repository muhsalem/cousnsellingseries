import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, BookOpen, CalendarDays, Compass } from "lucide-react";
import { books, type Book, type BookId } from "@/data/books";
import { programs } from "@/data/programs";
import { ORG, boundaries, formatDateAr, pillars, services } from "@/data/site";
import { BookCover } from "@/components/BookCover";
import { BookDialog } from "@/components/site/BookDialog";
import { SectionHead, StatusBadge } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { seo, SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    ...seo({ title: `${ORG.fullName} | افهم نفسك. تعلّم بوعي. اختر مستقبلك.`, description: "مركز للإرشاد النفسي والتربوي والمهني والأسري: خدمات إرشادية، مكتبة من ثمانية كتب، ومنصة تعليمية ببرامج تطبيقية يمكن حجزها.", path: "/" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          name: ORG.fullName,
          alternateName: ORG.shortName,
          url: SITE_URL,
          logo: `${SITE_URL}/icon-512.png`,
          description: "مركز للإرشاد النفسي والتربوي والمهني والأسري: خدمات إرشادية، مكتبة، ومنصة تعليمية.",
          inLanguage: "ar",
        }),
      },
    ],
  }),
  component: Index,
});

const byId = (id: BookId) => books.find((b) => b.id === id)!;

function Index() {
  const [open, setOpen] = useState<Book | null>(null);
  return (
    <>
      <Hero />
      <Pillars />
      <ServicesPreview />
      <Cohorts />
      <Quiz onOpen={setOpen} />
      <FinalCta />
      <BookDialog book={open} onClose={() => setOpen(null)} />
    </>
  );
}

function Pillars() {
  return (
    <section className="section">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead eyebrow="أقسام المركز" title="وجهة واحدة للتعلّم والإرشاد والنمو" text="نبني المركز على مراحل؛ ما هو متاح الآن موضّح، وما هو قيد الإعداد يمكنك تسجيل اهتمامك به." />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[...pillars].sort((a, b) => Number(a.status !== "available") - Number(b.status !== "available")).map((p) => (
            <Link key={p.to} to={p.to} className="group rounded-xl border border-border bg-card p-7 shadow-soft transition-colors hover:border-gold focus-visible:outline-2 focus-visible:outline-ring">
              <StatusBadge status={p.status} />
              <h3 className="mt-4 text-xl font-bold text-primary">{p.title}</h3>
              <p className="mt-2 text-muted-foreground">{p.text}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                تصفّح القسم <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesPreview() {
  return (
    <section className="section bg-secondary/60">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2">
        <div>
          <p className="eyebrow">الخدمات الإرشادية</p>
          <h2 className="mt-3 text-3xl font-extrabold text-primary sm:text-4xl">عشرة مجالات، وحدود مهنية واضحة</h2>
          <ul className="mt-8 flex flex-wrap gap-2">
            {services.map((s) => (
              <li key={s.title} className="rounded-full bg-card px-4 py-1.5 text-sm text-secondary-foreground shadow-soft">{s.title}</li>
            ))}
          </ul>
          <Button asChild className="mt-8"><Link to="/services">تفاصيل الخدمات</Link></Button>
        </div>
        <ul className="space-y-4">
          {boundaries.map((b) => (
            <li key={b.title} className="rounded-xl bg-card p-6 shadow-soft">
              <h3 className="font-bold text-primary">{b.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{b.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Cohorts() {
  const next = programs.filter((p) => !!p.cohortStart).sort((a, b) => a.cohortStart.localeCompare(b.cohortStart)).slice(0, 3);
  return (
    <section className="section">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead eyebrow="المنصة التعليمية" title="الدورات القادمة" text="دورات البرامج المتاحة للحجز؛ برنامج مراحل العمر ومواعيده قيد الإعداد." />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {next.map((p) => (
            <Link key={p.id} to="/academy" hash={`program-${p.id}`} className="rounded-xl border border-border bg-card p-7 shadow-soft transition-colors hover:border-gold">
              <p className="flex items-center gap-2 text-sm text-gold-deep"><CalendarDays className="h-4 w-4" aria-hidden /> تبدأ {formatDateAr(p.cohortStart)}</p>
              <h3 className="mt-3 text-xl font-bold text-primary">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.forWho}</p>
            </Link>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button asChild variant="outline"><Link to="/academy">كل البرامج الثمانية</Link></Button>
          <p className="mt-4 text-sm text-muted-foreground">
            لا تعرف أي برنامج يناسبك؟{" "}
            <Link to="/assistant" className="font-semibold text-gold-deep underline underline-offset-4">اسأل المساعد الآلي</Link>
          </p>
        </div>
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden surface-brand">
      <svg aria-hidden className="absolute inset-0 h-full w-full opacity-[0.07]" preserveAspectRatio="none">
        <defs>
          <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M48 0H0V48" fill="none" stroke="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 md:py-28 lg:grid-cols-[1.05fr_1fr]">
        <div className="rise">
          <p className="eyebrow">{ORG.fullName}</p>
          <h1 className="mt-5 text-4xl leading-[1.3] font-extrabold sm:text-5xl lg:text-6xl">
            افهم نفسك.
            <br />
            تعلّم بوعي.
            <br />
            <span className="text-gold">اختر مستقبلك.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg text-ivory/80">
            خدمات إرشادية، ومكتبة من ثمانية كتب، ومنصة تعليمية ببرامج تطبيقية؛ لتفهم ذاتك، وتتعلّم بفاعلية، وتختار تخصصك ومهنتك، وتبني علاقات أسرية قائمة على الوعي.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild variant="gold" size="lg">
              <Link to="/academy" hash="programs">احجز مقعدك في الدورة القادمة</Link>
            </Button>
            <Button asChild variant="ivoryOutline" size="lg">
              <Link to="/library">تصفّح المكتبة</Link>
            </Button>
          </div>
        </div>
        <div className="mx-auto flex w-full max-w-xl items-end justify-center" aria-hidden>
          {books.map((b, i) => {
            const off = i - (books.length - 1) / 2;
            return (
              <div
                key={b.id}
                className="rise -mx-1.5 w-[12.5%]"
                style={{ animationDelay: `${0.1 * i + 0.2}s`, zIndex: 10 - Math.abs(off) }}
              >
                <div style={{ transform: `rotate(${off * 3}deg) translateY(${Math.abs(off) * 8 - 6}px)` }}>
                  <BookCover book={b} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Quiz({ onOpen }: { onOpen: (b: Book) => void }) {
  const [pick, setPick] = useState<BookId | null>(null);
  const rec = pick ? byId(pick) : null;
  return (
    <section className="section bg-card">
      <div className="mx-auto max-w-4xl px-5">
        <SectionHead eyebrow="نموذج من التجربة" title="ما الخطوة التي تحتاج إليها الآن؟" />
        <div role="radiogroup" aria-label="اختر احتياجك" className="mt-12 grid gap-3 sm:grid-cols-2">
          {books.map((b) => (
            <button
              key={b.id}
              role="radio"
              aria-checked={pick === b.id}
              onClick={() => setPick(b.id)}
              className="flex items-center gap-3 rounded-lg border border-border bg-background p-5 text-right transition-colors hover:border-gold focus-visible:outline-2 focus-visible:outline-ring aria-checked:border-primary aria-checked:bg-secondary"
            >
              <Compass className="h-5 w-5 shrink-0 text-gold" aria-hidden />
              {b.need}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          {rec && (
            <div key={rec.id} className="rise mt-8 grid items-center gap-6 rounded-xl border border-gold/50 bg-background p-6 sm:grid-cols-[110px_1fr]">
              <div className="mx-auto w-24 sm:w-full"><BookCover book={rec} /></div>
              <div>
                <p className="eyebrow">نقترح أن تبدأ بـ</p>
                <h3 className="mt-1 text-xl font-bold text-primary">{rec.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{rec.description}</p>
                <Button className="mt-4" size="sm" onClick={() => onOpen(rec)}>
                  تفاصيل الكتاب <ArrowLeft />
                </Button>
              </div>
            </div>
          )}
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground">
          أداة استكشافية أولية، وليست اختبارًا نفسيًا أو تقييمًا تشخيصيًا.
        </p>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="surface-brand py-20 text-center">
      <div className="mx-auto max-w-2xl px-5">
        <BookOpen className="mx-auto h-8 w-8 text-gold" aria-hidden />
        <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">كل اختيار واعٍ يبدأ بسؤال جيد.</h2>
        <p className="mt-5 text-ivory/80">
          ابدأ بالكتاب أو البرنامج الأقرب إلى احتياجك الحالي، واجعل المعرفة خطوة نحو فهم نفسك وتطوير مستقبلك.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild variant="gold" size="lg"><Link to="/academy" hash="programs">احجز الدورة القادمة</Link></Button>
          <Button asChild variant="ivoryOutline" size="lg"><Link to="/library">استكشف المكتبة</Link></Button>
        </div>
      </div>
    </section>
  );
}

type Errs = { contact?: string; book?: string; role?: string; consent?: string };

const roles = ["طالب", "ولي أمر", "معلم أو مرشد", "خريج", "غير ذلك"];
