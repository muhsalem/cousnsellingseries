import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SectionHead, StatusBadge } from "@/components/site/Section";
import { centers, EMERGENCY, ORG, phases, principles } from "@/data/site";

const TITLE = "عن المؤسسة | مؤسسة الإرشاد";
const DESC = "رؤية مؤسسة الإرشاد ومراكزها التسعة، والمؤلف محمد سعيد سالم، والميثاق الأخلاقي.";

export const Route = createFileRoute("/about")({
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
  component: About,
});

function About() {
  return (
    <>
      <PageHero eyebrow="عن المؤسسة" title="علم، وإنسانية، وأخلاق" text="مؤسسة للإرشاد النفسي والتربوي والمهني والأسري، تساعد الإنسان على فهم ذاته، وتحسين تعلّمه وعلاقاته، واختيار مساره." />
      <section className="section">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead eyebrow="الهيكل المؤسسي" title="تسعة مراكز" />
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {centers.map((c, i) => (
              <li key={c.title} className="rounded-xl bg-card p-6 shadow-soft">
                <span className="font-display text-sm font-bold text-gold">{(i + 1).toLocaleString("ar-EG")}</span>
                <h3 className="mt-1 text-lg font-bold text-primary">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section id="author" className="section bg-primary text-primary-foreground">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <p className="eyebrow">المؤلف</p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">{ORG.author}</h2>
          <p className="mt-4 text-lg text-ivory/80">{ORG.authorBio}</p>
          <p className="mt-2 text-ivory/70">مؤلف سلسلة الإرشاد بكتبها السبعة.</p>
        </div>
      </section>
      <section id="ethics" className="section">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead eyebrow="الميثاق الأخلاقي" title="ما نلتزم به" text="مبادئ عامة؛ تُنشر السياسات التفصيلية (شروط الاستخدام والاسترداد) قبل إتاحة أي خدمة مدفوعة." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p) => (
              <article key={p.title} className="border-t border-border pt-5">
                <h3 className="font-bold text-primary">{p.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.text}</p>
              </article>
            ))}
          </div>
          <p role="note" className="mt-12 rounded-lg border border-gold/50 bg-card p-5 text-center text-muted-foreground">{EMERGENCY}</p>
        </div>
      </section>
      <section className="section bg-card">
        <div className="mx-auto max-w-3xl px-5">
          <SectionHead eyebrow="خطة البناء" title="نبني المؤسسة على مراحل" />
          <ol className="mt-10 space-y-3">
            {phases.map((p) => (
              <li key={p.title} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-lg border border-border bg-background p-4">
                <span className="text-primary">{p.title}</span>
                <StatusBadge status={p.status} />
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
