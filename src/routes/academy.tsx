import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { CalendarDays, Check } from "lucide-react";
import { books } from "@/data/books";
import { PROGRAM_FORMAT, programs, type Program } from "@/data/programs";
import { ORG, formatDateAr, practitionerPrograms } from "@/data/site";
import { BookCover } from "@/components/BookCover";
import { BookingDialog } from "@/components/site/BookingDialog";
import { InterestForm } from "@/components/site/InterestForm";
import { PageHero, SectionHead, StatusBadge } from "@/components/site/Section";
import { Button } from "@/components/ui/button";

const TITLE = `الأكاديمية | ${ORG.name}`;
const DESC = "برنامج إرشادي تطبيقي لكل كتاب من سلسلة الإرشاد، مع حجز مقعد في الدورة القادمة.";

export const Route = createFileRoute("/academy")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Academy,
});

function Academy() {
  const [booking, setBooking] = useState<Program | null>(null);
  return (
    <>
      <PageHero
        eyebrow="الأكاديمية التعليمية والتدريبية"
        title="برنامج إرشادي لكل كتاب"
        text="برامج تثقيفية تطبيقية للجمهور تحوّل محاور كل كتاب إلى لقاءات وتمارين. احجز مقعدك في الدورة القادمة."
      />
      <section className="section">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead eyebrow="برامج الجمهور" title="ثمانية برامج إرشادية" text={`البرامج ذات المواعيد المعلنة: ${PROGRAM_FORMAT}. برنامج مراحل العمر قيد الإعداد.`} />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {programs.map((p) => {
              const book = books.find((b) => b.id === p.id);
              if (!book) return null;
              return (
                <article id={`program-${p.id}`} key={p.id} className="grid grid-cols-[88px_minmax(0,1fr)] gap-5 rounded-xl border border-border bg-card p-6 shadow-soft sm:grid-cols-[110px_minmax(0,1fr)]">
                  <div><BookCover book={book} /></div>
                  <div>
                    <h3 className="text-xl font-bold text-primary">{p.title}</h3>
                    {p.id === "lifespan" && (
                      <p className="mt-3 rounded-lg bg-secondary p-3 text-sm text-secondary-foreground">
                        «{p.title}» برنامج إرشادي في الأكاديمية وكتاب في المكتبة يحمل العنوان نفسه. كلاهما قيد الإعداد.
                      </p>
                    )}
                    <p className="mt-1 text-sm text-muted-foreground">{p.forWho}</p>
                    {p.cohortStart ? <p className="mt-3 flex items-center gap-2 text-sm font-medium text-sage">
                      <CalendarDays className="h-4 w-4 shrink-0" aria-hidden />
                      الدورة القادمة: {formatDateAr(p.cohortStart)} · {p.weeks.toLocaleString("ar-EG")} أسابيع
                    </p> : <div className="mt-3"><StatusBadge status="preparing" /><p className="mt-2 text-sm text-muted-foreground">لم تُحدَّد مواعيد الدورة أو مدتها أو طريقة تقديمها بعد. الحجز غير مفتوح.</p></div>}
                    <ul className="mt-3 space-y-1 text-sm">
                      {book.topics.slice(0, 3).map((t) => (
                        <li key={t} className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden />{t}</li>
                      ))}
                    </ul>
                    {p.cohortStart ? <Button className="mt-5" onClick={() => setBooking(p)} aria-label={`احجز مقعدك في ${p.title}`}>
                      احجز مقعدك
                    </Button> : <Button asChild className="mt-5" variant="outline"><Link to="/library" hash={`book-${p.id}`}>انتقل إلى الكتاب في المكتبة</Link></Button>}
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mx-auto mt-10 max-w-2xl rounded-lg bg-muted p-5 text-center text-sm text-muted-foreground">
            البرامج تثقيفية إرشادية وليست علاجًا نفسيًا، وما يُمنح عنها شهادة حضور لا ترخيص لمزاولة المهنة.
          </p>
        </div>
      </section>
      <section className="section bg-card">
        <div className="mx-auto max-w-4xl px-5">
          <SectionHead eyebrow="برامج تأهيل الممارسين" title="تدريب مهني للمرشدين" text="تدريب مهني يختلف عن المؤهل الأكاديمي وعن الترخيص المهني، ولا يغني عنهما." />
          <div className="mt-6 text-center"><StatusBadge status="preparing" /></div>
          <ul className="mt-8 flex flex-wrap justify-center gap-2">
            {practitionerPrograms.map((x) => (
              <li key={x} className="rounded-full bg-secondary px-4 py-1.5 text-sm text-secondary-foreground">{x}</li>
            ))}
          </ul>
        </div>
      </section>
      <InterestForm title="أبلغني عند فتح برامج الممارسين" topic="practitioner-programs" />
      <BookingDialog program={booking} onClose={() => setBooking(null)} />
    </>
  );
}
