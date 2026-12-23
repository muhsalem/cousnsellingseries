import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { CalendarDays, Check, PlayCircle, Radio } from "lucide-react";
import { books } from "@/data/books";
import { GROUP_RULES, PROGRAM_FORMAT, programs, type Program } from "@/data/programs";
import { ORG, formatDateAr, practitionerPrograms, videoKinds } from "@/data/site";
import { RECORDED_PROGRAMS_STATUS } from "@/data/store";
import { BookCover } from "@/components/BookCover";
import { BookingDialog } from "@/components/site/BookingDialog";
import { InterestForm } from "@/components/site/InterestForm";
import { PageHero, SectionHead, StatusBadge } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { seo } from "@/lib/seo";

const TITLE = `المنصة التعليمية | ${ORG.name}`;
const DESC = "المنصة التعليمية لمركز سوية: برنامج إرشادي تطبيقي لكل كتاب مع حجز مقعد في الدورة المباشرة القادمة، ومكتبة فيديو تعليمية قيد الإعداد.";

export const Route = createFileRoute("/academy")({
  head: () => seo({ title: TITLE, description: DESC, path: "/academy" }),
  component: Academy,
});

function Academy() {
  const [booking, setBooking] = useState<Program | null>(null);
  return (
    <>
      <PageHero
        eyebrow="المنصة التعليمية"
        title="برامج إرشادية ومكتبة فيديو في مكان واحد"
        text="برامج تثقيفية تطبيقية للجمهور تحوّل محاور كل كتاب إلى لقاءات وتمارين، ومعها مكتبة الفيديو التعليمية. احجز مقعدك في الدورة المباشرة القادمة، أو سجّل اهتمامك بما هو قيد الإعداد."
      >
        <Button asChild variant="gold"><Link to="/academy" hash="programs">البرامج الإرشادية</Link></Button>
        <Button asChild variant="ivoryOutline"><Link to="/academy" hash="videos">مكتبة الفيديو</Link></Button>
        <Button asChild variant="ivoryOutline"><Link to="/academy" hash="practitioners-programs">برامج الممارسين</Link></Button>
      </PageHero>
      <section id="programs" className="section scroll-mt-20">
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
                        «{p.title}» برنامج إرشادي في المنصة التعليمية وكتاب في المكتبة يحمل العنوان نفسه. كلاهما قيد الإعداد.
                      </p>
                    )}
                    <p className="mt-1 text-sm text-muted-foreground">{p.forWho}</p>
                    {p.cohortStart ? <p className="mt-3 flex items-center gap-2 text-sm font-medium text-gold-deep">
                      <CalendarDays className="h-4 w-4 shrink-0" aria-hidden />
                      الدورة القادمة: {formatDateAr(p.cohortStart)} · {p.weeks.toLocaleString("ar-EG")} أسابيع
                    </p> : <div className="mt-3"><StatusBadge status="preparing" /><p className="mt-2 text-sm text-muted-foreground">لم تُحدَّد مواعيد الدورة أو مدتها أو طريقة تقديمها بعد. الحجز غير مفتوح.</p></div>}
                    <ul className="mt-3 space-y-1 text-sm">
                      {book.topics.slice(0, 3).map((t) => (
                        <li key={t} className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden />{t}</li>
                      ))}
                    </ul>
                    {p.cohortStart ? (
                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        <div className="rounded-lg border border-border p-3">
                          <p className="flex items-center gap-2 text-sm font-bold text-primary"><Radio className="h-4 w-4 text-gold" aria-hidden />مباشر عبر الإنترنت</p>
                          <p className="mt-1 text-xs text-muted-foreground">لقاء أسبوعي جماعي · مجانًا</p>
                          <Button size="sm" className="mt-3 w-full" onClick={() => setBooking(p)} aria-label={`احجز مقعدك في ${p.title} المباشر`}>
                            احجز مقعدك
                          </Button>
                        </div>
                        <div className="rounded-lg border border-border p-3">
                          <p className="flex items-center gap-2 text-sm font-bold text-primary"><PlayCircle className="h-4 w-4 text-gold" aria-hidden />مسجّل</p>
                          <div className="mt-1"><StatusBadge status={RECORDED_PROGRAMS_STATUS} /></div>
                          <Button asChild size="sm" variant="outline" className="mt-3 w-full">
                            <Link to="/academy" hash="notify" aria-label={`أبلغني عند توفر ${p.title} المسجّل`}>أبلغني عند توفره</Link>
                          </Button>
                        </div>
                      </div>
                    ) : <Button asChild className="mt-5" variant="outline"><Link to="/library" hash={`book-${p.id}`}>انتقل إلى الكتاب في المكتبة</Link></Button>}
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mx-auto mt-10 max-w-2xl rounded-lg bg-muted p-5 text-center text-sm text-muted-foreground">
            البرامج تثقيفية إرشادية وليست علاجًا نفسيًا، وما يُمنح عنها شهادة حضور لا ترخيص لمزاولة المهنة.
          </p>
          <p className="mt-4 text-center text-sm">
            أتممت أحد البرامج؟ <Link to="/feedback" className="font-medium text-primary underline underline-offset-4">قيّم البرنامج</Link> في استبيان قصير مجهول الهوية.
          </p>
        </div>
      </section>
      <section id="group-rules" className="section scroll-mt-20 bg-secondary/60">
        <div className="mx-auto max-w-5xl px-5">
          <SectionHead eyebrow="قبل أن تنضم" title="قواعد اللقاءات الجماعية" text="قواعد تحمي المشاركين وتجعل المجموعة مكانًا آمنًا للتعلّم. يوافق عليها كل من يحجز مقعدًا." />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GROUP_RULES.map((r) => (
              <li key={r.title} className="rounded-xl bg-card p-6 shadow-soft">
                <h3 className="font-bold text-primary">{r.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="videos" className="section scroll-mt-20">
        <div className="mx-auto max-w-4xl px-5">
          <SectionHead eyebrow="مكتبة الفيديو" title="تعلّم بالمشاهدة" text="مكتبة فيديو مصنّفة حسب التخصص مع بحث ومتابعة للمشاهدة ونصوص مكتوبة. لم تُنشر فيديوهات بعد." />
          <div className="mt-6 text-center"><StatusBadge status="preparing" /></div>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {videoKinds.map((x) => (
              <li key={x} className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 text-primary">
                <PlayCircle className="h-5 w-5 shrink-0 text-gold-deep" aria-hidden />{x}
              </li>
            ))}
          </ul>
          <div className="mt-8 text-center"><Button asChild variant="outline"><Link to="/academy" hash="notify">أبلغني عند نشر أول فيديو</Link></Button></div>
        </div>
      </section>
      <section id="practitioners-programs" className="section scroll-mt-20 bg-card">
        <div className="mx-auto max-w-4xl px-5">
          <SectionHead eyebrow="برامج تأهيل الممارسين" title="تدريب مهني للمرشدين" text="تدريب مهني يختلف عن المؤهل الأكاديمي وعن الترخيص المهني، ولا يغني عنهما." />
          <div className="mt-6 text-center"><StatusBadge status="preparing" /></div>
          <ul className="mt-8 flex flex-wrap justify-center gap-2">
            {practitionerPrograms.map((x) => (
              <li key={x} className="rounded-full bg-secondary px-4 py-1.5 text-sm text-secondary-foreground">{x}</li>
            ))}
          </ul>
          <div className="mt-8 text-center"><Button asChild variant="outline"><Link to="/academy" hash="notify">أبلغني عند فتح برامج الممارسين</Link></Button></div>
        </div>
      </section>
      <InterestForm
        id="notify"
        eyebrow="قيد الإعداد"
        title="أبلغني عند التوفر"
        topics={[
          ...programs.filter((p) => p.cohortStart).map((p) => ({ value: `recorded-${p.id}`, label: `النسخة المسجّلة: ${p.title}` })),
          { value: "videos", label: "مكتبة الفيديو" },
          { value: "practitioner-programs", label: "برامج تأهيل الممارسين" },
        ]}
      />
      <BookingDialog program={booking} onClose={() => setBooking(null)} />
    </>
  );
}
