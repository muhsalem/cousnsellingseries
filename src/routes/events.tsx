import { createFileRoute } from "@tanstack/react-router";
import { InterestForm } from "@/components/site/InterestForm";
import { PageHero, SectionHead, StatusBadge } from "@/components/site/Section";
import { ORG, eventKinds } from "@/data/site";

const TITLE = `الفعاليات المباشرة | ${ORG.name}`;
const DESC = "محاضرات وندوات وورش عمل مباشرة مع تسجيل مسبق، قيد الإعداد.";

export const Route = createFileRoute("/events")({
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
  component: Events,
});

function Events() {
  return (
    <>
      <PageHero eyebrow="Live Learning & Events" title="الفعاليات المباشرة" text="محاضرات وندوات وورش عمل مباشرة مع تسجيل مسبق وأسئلة وتفاعل. لم يُعلن عن فعاليات بعد." />
      <section className="section">
        <div className="mx-auto max-w-4xl px-5">
          <SectionHead eyebrow="ما الذي نعدّه؟" title="ثمانية أنواع من اللقاءات" />
          <div className="mt-6 text-center"><StatusBadge status="preparing" /></div>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {eventKinds.map((x) => (
              <li key={x} className="rounded-lg border border-border bg-card p-4 text-primary">{x}</li>
            ))}
          </ul>
          <p className="mt-10 rounded-lg bg-muted p-5 text-center text-sm text-muted-foreground">
            نراعي خصوصية المشاركين: الجلسات الإرشادية الخاصة لا تُسجَّل تلقائيًا، وتُمنح شهادات الحضور عند استيفاء متطلباتها فقط.
          </p>
        </div>
      </section>
      <InterestForm title="أبلغني بأول فعالية مباشرة" topic="live-events" />
    </>
  );
}
