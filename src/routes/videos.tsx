import { createFileRoute } from "@tanstack/react-router";
import { InterestForm } from "@/components/site/InterestForm";
import { PageHero, SectionHead, StatusBadge } from "@/components/site/Section";
import { ORG, videoKinds } from "@/data/site";

const TITLE = `مركز الفيديو | ${ORG.name}`;
const DESC = "مكتبة فيديو تعليمية في الإرشاد وعلم النفس والتربية، قيد الإعداد.";

export const Route = createFileRoute("/videos")({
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
  component: Videos,
});

function Videos() {
  return (
    <>
      <PageHero eyebrow="مركز الفيديوهات التعليمية" title="تعلّم بالمشاهدة" text="مكتبة فيديو مصنّفة حسب التخصص مع بحث ومتابعة للمشاهدة ونصوص مكتوبة. لم تُنشر فيديوهات بعد." />
      <section className="section">
        <div className="mx-auto max-w-4xl px-5">
          <SectionHead eyebrow="ما الذي نعدّه؟" title="ثمانية أنواع من المحتوى" />
          <div className="mt-6 text-center"><StatusBadge status="preparing" /></div>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {videoKinds.map((x) => (
              <li key={x} className="rounded-lg border border-border bg-card p-4 text-primary">{x}</li>
            ))}
          </ul>
        </div>
      </section>
      <InterestForm title="أبلغني عند نشر أول فيديو" topic="videos" />
    </>
  );
}
