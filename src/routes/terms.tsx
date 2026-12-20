import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Section";
import { TERMS_INTRO, TERMS_SECTIONS, TERMS_UPDATED } from "@/data/terms";
import { formatDateAr, ORG } from "@/data/site";

const TITLE = `شروط الاستخدام وسياسة الاسترداد | ${ORG.name}`;
const DESC = `شروط استخدام موقع ${ORG.fullName}: طبيعة الخدمة، والبرامج، وطلب الكتب والدفع، والإلغاء والاسترداد، وحقوق المحتوى.`;

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
  }),
  component: Terms,
});

function Terms() {
  return (
    <>
      <PageHero eyebrow="الشروط" title="شروط الاستخدام" text={TERMS_INTRO} />
      <section className="section">
        <article className="mx-auto max-w-3xl px-5">
          <p className="text-sm text-muted-foreground">
            آخر تحديث: <time dateTime={TERMS_UPDATED}>{formatDateAr(TERMS_UPDATED)}</time>
          </p>

          <nav aria-label="محتويات الصفحة" className="mt-6 rounded-xl bg-card p-5 text-sm">
            <p className="font-medium text-primary">في هذه الصفحة</p>
            <ol className="mt-3 grid [list-style-type:arabic-indic] gap-x-8 gap-y-1.5 ps-5 sm:grid-cols-2">
              {TERMS_SECTIONS.map((s) => (
                <li key={s.id}><a href={`#${s.id}`} className="text-ink/80 hover:text-primary">{s.title}</a></li>
              ))}
            </ol>
          </nav>

          {TERMS_SECTIONS.map((s) => (
            <section key={s.id} aria-labelledby={s.id} className="mt-12">
              <h2 id={s.id} className="scroll-mt-24 font-display text-2xl font-bold text-primary">{s.title}</h2>
              {s.paragraphs.map((p) => <p key={p.slice(0, 40)} className="mt-3 leading-8 text-muted-foreground">{p}</p>)}
            </section>
          ))}

          <p className="mt-12 text-sm leading-7 text-muted-foreground">
            كيف نتعامل مع بياناتك موضّح في{" "}
            <Link to="/privacy" className="font-medium text-primary underline underline-offset-4">سياسة الخصوصية</Link>.
          </p>

          <div className="mt-8 rounded-xl border border-gold/50 bg-card p-6">
            <p className="font-display text-lg font-bold text-primary">لديك سؤال عن الشروط أو تريد إلغاء طلب؟</p>
            <p className="mt-2 text-sm text-muted-foreground">راسلنا من صفحة التواصل.</p>
            <Link to="/contact" search={{ kind: "inquiry" }} className="mt-4 inline-block font-medium text-primary underline underline-offset-4">
              اذهب إلى صفحة التواصل
            </Link>
          </div>
        </article>
      </section>
    </>
  );
}
