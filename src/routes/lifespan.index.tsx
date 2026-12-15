import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { InterestForm } from "@/components/site/InterestForm";
import { PageHero, SectionHead, StatusBadge } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { LIFESPAN, disciplines, followUpTools, lifespanPrograms, liveSeries, resourceKinds, sessionTypes, stages, standards } from "@/data/lifespan";
import { ORG } from "@/data/site";

const TITLE = `الإرشاد عبر مراحل العمر | ${ORG.name}`;
const DESC = "تسع مراحل عمرية من قبل الولادة إلى كبار السن: خصائص كل مرحلة واحتياجاتها وتحدياتها، ومتى يُستعان بمختص.";
const stageTitle = (id: string) => stages.find((s) => s.id === id)?.short ?? "";

export const Route = createFileRoute("/lifespan/")({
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
  component: Lifespan,
});

function Lifespan() {
  return (
    <>
      <PageHero eyebrow={LIFESPAN.en} title={LIFESPAN.title} text={LIFESPAN.intro}>
        <Button asChild variant="gold" size="lg"><a href="#stages">اختر المرحلة العمرية</a></Button>
        <Button asChild variant="ivoryOutline" size="lg"><a href="#interest">اطلب جلسة إرشادية</a></Button>
      </PageHero>

      <section id="stages" className="section scroll-mt-16">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead eyebrow="التقسيم العمري" title="تسع مراحل، لكل منها صفحتها" text={LIFESPAN.ageNote} />
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {stages.map((s) => (
              <li key={s.id}>
                <Link
                  to="/lifespan/$stageId"
                  params={{ stageId: s.id }}
                  className="group flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-soft transition-colors hover:border-gold focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary font-display font-bold text-gold">{"٠١٢٣٤٥٦٧٨٩".charAt(s.n)}</span>
                    <span className="text-sm text-muted-foreground">{s.ages}</span>
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-primary">{s.title}</h3>
                  <p className="mt-2 grow text-sm text-muted-foreground">{s.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    افتح صفحة المرحلة <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          <p className="mt-8 rounded-lg bg-muted p-5 text-center text-sm text-muted-foreground">{LIFESPAN.draftNote}</p>
        </div>
      </section>

      <section className="section bg-card">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead eyebrow="البرامج التدريبية" title="ثمانية برامج عبر المراحل" text="لم تُحدَّد مواعيد هذه البرامج بعد." />
          <div className="mt-6 text-center"><StatusBadge status="preparing" /></div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {lifespanPrograms.map((p) => (
              <article key={p.id} className="rounded-xl border border-border bg-background p-5">
                <h3 className="font-bold text-primary">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.stages.map(stageTitle).join(" · ")}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead eyebrow="الخدمات الإرشادية" title="خمسة أنواع من الجلسات" text="حجز المواعيد قيد الإعداد. سجّل طلبك المبدئي أسفل الصفحة لنتواصل معك عند فتح الحجز." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sessionTypes.map((t) => (
              <article key={t.id} className="rounded-xl bg-card p-6 shadow-soft">
                <h3 className="text-lg font-bold text-primary">{t.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t.text}</p>
              </article>
            ))}
            <article className="rounded-xl border border-gold/60 bg-card p-6">
              <h3 className="text-lg font-bold text-primary">خدمات من هم دون الثامنة عشرة</h3>
              <p className="mt-2 text-sm text-muted-foreground">لا تُقدَّم أي جلسة لقاصر إلا بموافقة ولي الأمر ومشاركته، ويُقدَّم الطلب من ولي الأمر نفسه.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section bg-card">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2">
          <div>
            <p className="eyebrow">التقييم والمتابعة</p>
            <h2 className="mt-3 text-3xl font-extrabold text-primary">أدوات للتأمل لا للتشخيص</h2>
            <ul className="mt-8 space-y-4">
              {followUpTools.map((t) => (
                <li key={t.title} className="rounded-lg border border-border bg-background p-4">
                  <span className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-primary">{t.title}</span>
                    <StatusBadge status={t.status} />
                  </span>
                  <p className="mt-2 text-sm text-muted-foreground">{t.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">البث المباشر</p>
            <h2 className="mt-3 text-3xl font-extrabold text-primary">ست سلاسل لقاءات دورية</h2>
            <div className="mt-4"><StatusBadge status="preparing" /></div>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {liveSeries.map((l) => (
                <li key={l.title} className="rounded-lg border border-border bg-background p-4 text-primary">{l.title}</li>
              ))}
            </ul>
            <p className="eyebrow mt-10">المكتبة التعليمية لكل مرحلة</p>
            <div className="mt-3"><StatusBadge status="preparing" /></div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {resourceKinds.map((r) => (
                <li key={r} className="rounded-full border border-border px-3 py-1 text-sm text-ink/80">{r}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="mx-auto max-w-4xl px-5">
          <SectionHead eyebrow="المعايير العلمية" title="على ماذا نعتمد؟" />
          <ul className="mt-10 flex flex-wrap justify-center gap-2">
            {disciplines.map((d) => (
              <li key={d} className="rounded-full bg-secondary px-4 py-1.5 text-sm text-primary">{d}</li>
            ))}
          </ul>
          <ul className="mt-8 space-y-3">
            {standards.map((s) => (
              <li key={s} className="rounded-lg border border-border bg-card p-4 text-ink/90">{s}</li>
            ))}
          </ul>
        </div>
      </section>

      <InterestForm
        title="طلب مبدئي لجلسة إرشادية"
        topics={sessionTypes.map((t) => ({ value: `session-${t.id}`, label: t.title }))}
        consentText="أوافق على استخدام بياناتي للتواصل معي بشأن هذا الطلب فقط، وأعلم أن جلسات من هم دون الثامنة عشرة تتطلب موافقة ولي الأمر ومشاركته."
      />
    </>
  );
}
