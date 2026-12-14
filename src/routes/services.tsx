import { createFileRoute } from "@tanstack/react-router";
import { InterestForm } from "@/components/site/InterestForm";
import { PageHero, SectionHead, StatusBadge } from "@/components/site/Section";
import { ORG, boundaries, services, sessionFormats } from "@/data/site";

const TITLE = `الخدمات الإرشادية | ${ORG.name}`;
const DESC = "عشرة مجالات إرشادية: نفسي، أسري، تربوي، أكاديمي، مهني وغيرها، مع فصل واضح بين الإرشاد والعلاج النفسي والطب النفسي.";

export const Route = createFileRoute("/services")({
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
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero eyebrow="الخدمات الإرشادية" title="إرشاد يساعدك على الفهم والاختيار" text="عشرة مجالات إرشادية تُقدَّم بصور متعددة. حجز الجلسات قيد الإعداد، ويمكنك تسجيل اهتمامك الآن." />
      <section className="section">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead eyebrow="المجالات" title="عشرة مجالات إرشادية" />
          <div className="mt-6 text-center"><StatusBadge status="preparing" /></div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <article key={s.title} className="rounded-xl bg-card p-6 shadow-soft">
                <h3 className="text-lg font-bold text-primary">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section bg-card">
        <div className="mx-auto max-w-4xl px-5">
          <SectionHead eyebrow="صور الخدمة" title="كيف تُقدَّم الخدمات؟" />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {sessionFormats.map((x) => (
              <li key={x} className="rounded-lg border border-border bg-card p-4 text-primary">{x}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="mx-auto max-w-5xl px-5">
          <SectionHead eyebrow="حدود الخدمة" title="الإرشاد ليس علاجًا نفسيًا ولا طبًا نفسيًا" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {boundaries.map((b) => (
              <article key={b.title} className="rounded-xl border border-border bg-card p-6">
                <h3 className="text-lg font-bold text-primary">{b.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{b.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <InterestForm title="أبلغني عند فتح حجز الجلسات" topic="counseling-services" />
    </>
  );
}
