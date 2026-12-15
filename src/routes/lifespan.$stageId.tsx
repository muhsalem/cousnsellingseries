import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, LifeBuoy } from "lucide-react";
import { InterestForm } from "@/components/site/InterestForm";
import { ReflectionTool } from "@/components/site/ReflectionTool";
import { PageHero, SectionHead, StatusBadge } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { ASPECTS, ASPECT_GROUPS, LIFESPAN, lifespanPrograms, liveSeries, resourceKinds, sessionTypes, stageById, stages } from "@/data/lifespan";
import { EMERGENCY, ORG } from "@/data/site";

const DIGITS = "٠١٢٣٤٥٦٧٨٩";

export const Route = createFileRoute("/lifespan/$stageId")({
  loader: ({ params }) => {
    const stage = stageById(params.stageId);
    if (!stage) throw notFound();
    return { title: stage.title, summary: stage.summary };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: `مراحل العمر | ${ORG.name}` }, { name: "robots", content: "noindex" }] };
    const title = `${loaderData.title} | ${ORG.name}`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.summary },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: StagePage,
  notFoundComponent: StageMissing,
  errorComponent: StageMissing,
});

function StageMissing() {
  return (
    <section className="section">
      <div className="mx-auto max-w-xl px-5 text-center">
        <h1 className="text-3xl font-extrabold text-primary">لم نجد هذه المرحلة</h1>
        <p className="mt-4 text-muted-foreground">قد يكون الرابط غير صحيح. يمكنك اختيار المرحلة من القائمة.</p>
        <Button asChild className="mt-6"><Link to="/lifespan">كل المراحل العمرية</Link></Button>
      </div>
    </section>
  );
}

function StagePage() {
  const { stageId } = Route.useParams();
  const stage = stageById(stageId);
  if (!stage) return <StageMissing />;
  const prev = stages[stage.n - 2];
  const next = stages[stage.n];
  const session = sessionTypes.find((t) => t.id === stage.session);
  const programs = lifespanPrograms.filter((p) => p.stages.includes(stage.id));
  const live = liveSeries.filter((l) => l.stages.includes(stage.id));
  const specialist = stage.content[ASPECTS.length - 1];

  return (
    <>
      <nav aria-label="المراحل العمرية" className="sticky top-16 z-30 border-b border-border bg-background/95 backdrop-blur">
        <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-2 text-sm">
          {stages.map((s) => (
            <li key={s.id} className="shrink-0">
              <Link
                to="/lifespan/$stageId"
                params={{ stageId: s.id }}
                activeProps={{ className: "bg-primary text-primary-foreground", "aria-current": "page" }}
                inactiveProps={{ className: "text-ink/80 hover:bg-muted" }}
                className="block rounded-full px-3 py-1.5 whitespace-nowrap"
              >
                {DIGITS.charAt(s.n)}. {s.short}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <PageHero eyebrow={`المرحلة ${DIGITS.charAt(stage.n)} من ٩ · ${stage.ages}`} title={stage.title} text={stage.summary}>
        <Button asChild variant="gold" size="lg"><a href="#reflect">ابدأ التأمل في احتياجات المرحلة</a></Button>
        <Button asChild variant="ivoryOutline" size="lg"><a href="#interest">اطلب جلسة إرشادية</a></Button>
      </PageHero>

      <section className="section">
        <div className="mx-auto max-w-5xl px-5">
          <div className="rounded-lg bg-muted p-5 text-sm text-muted-foreground">
            <p>{LIFESPAN.ageNote}</p>
            <p className="mt-2">{LIFESPAN.draftNote}</p>
          </div>
          {ASPECT_GROUPS.map((g) => (
            <div key={g.title} className="mt-14">
              <h2 className="text-2xl font-extrabold text-primary">{g.title}</h2>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {ASPECTS.slice(g.from, g.to).map((a, i) => (
                  <article key={a} className="rounded-xl bg-card p-6 shadow-soft">
                    <h3 className="font-bold text-primary">{a}</h3>
                    <p className="mt-2 text-ink/90">{stage.content[g.from + i]}</p>
                  </article>
                ))}
              </div>
            </div>
          ))}
          <article className="mt-14 rounded-xl border-2 border-gold/60 bg-card p-6 sm:p-8">
            <h2 className="flex items-center gap-2 text-2xl font-extrabold text-primary">
              <LifeBuoy className="h-6 w-6 shrink-0 text-gold" aria-hidden />
              {ASPECTS[ASPECTS.length - 1]}
            </h2>
            <p className="mt-4 text-ink/90">{specialist}</p>
            <p className="mt-4 text-sm text-muted-foreground">{EMERGENCY}</p>
          </article>
        </div>
      </section>

      <section id="reflect" className="section scroll-mt-28 bg-secondary/40">
        <div className="mx-auto max-w-3xl px-5">
          <SectionHead eyebrow="التقييم والمتابعة" title="تأمّل في احتياجات هذه المرحلة" />
          <div className="mt-10"><ReflectionTool key={stage.id} stage={stage} /></div>
        </div>
      </section>

      <section className="section">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-3">
          <div>
            <h2 className="text-xl font-extrabold text-primary">مكتبة المرحلة</h2>
            <div className="mt-3"><StatusBadge status="preparing" /></div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {resourceKinds.map((r) => (
                <li key={r} className="rounded-full border border-border px-3 py-1 text-sm text-ink/80">{r}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-primary">برامج تدريبية مرتبطة</h2>
            <div className="mt-3"><StatusBadge status="preparing" /></div>
            <ul className="mt-4 space-y-2">
              {programs.map((p) => (
                <li key={p.id} className="rounded-lg border border-border bg-card p-3 text-primary">{p.title}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-primary">لقاءات مباشرة مرتبطة</h2>
            <div className="mt-3"><StatusBadge status="preparing" /></div>
            <ul className="mt-4 space-y-2">
              {live.map((l) => (
                <li key={l.title} className="rounded-lg border border-border bg-card p-3 text-primary">{l.title}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {session && (
        <InterestForm
          key={stage.id}
          title={`طلب مبدئي: ${session.title}`}
          topic={`session-${session.id}:${stage.id}`}
          consentText="أوافق على استخدام بياناتي للتواصل معي بشأن هذا الطلب فقط، وأعلم أن جلسات من هم دون الثامنة عشرة تتطلب موافقة ولي الأمر ومشاركته."
        />
      )}

      <nav aria-label="المرحلة السابقة والتالية" className="mx-auto flex max-w-5xl flex-wrap justify-between gap-3 px-5 pb-16">
        {prev ? (
          <Button asChild variant="outline">
            <Link to="/lifespan/$stageId" params={{ stageId: prev.id }}><ArrowRight aria-hidden /> {prev.short}</Link>
          </Button>
        ) : <span />}
        {next ? (
          <Button asChild variant="outline">
            <Link to="/lifespan/$stageId" params={{ stageId: next.id }}>{next.short} <ArrowLeft aria-hidden /></Link>
          </Button>
        ) : (
          <Button asChild variant="outline"><Link to="/lifespan">كل المراحل</Link></Button>
        )}
      </nav>
    </>
  );
}
