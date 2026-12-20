import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Section";
import { COLLECTED, PRIVACY_INTRO, PRIVACY_SECTIONS, PRIVACY_UPDATED } from "@/data/privacy";
import { formatDateAr, ORG } from "@/data/site";

const TITLE = `سياسة الخصوصية | ${ORG.name}`;
const DESC = `ما البيانات التي يجمعها ${ORG.fullName}، ولماذا، وكم يحفظها، وكيف تطلب الاطلاع عليها أو حذفها.`;

export const Route = createFileRoute("/privacy")({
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
  component: Privacy,
});

function Privacy() {
  return (
    <>
      <PageHero eyebrow="الخصوصية" title="سياسة الخصوصية" text={PRIVACY_INTRO} />
      <section className="section">
        <article className="mx-auto max-w-3xl px-5">
          <p className="text-sm text-muted-foreground">
            آخر تحديث: <time dateTime={PRIVACY_UPDATED}>{formatDateAr(PRIVACY_UPDATED)}</time>
          </p>

          <nav aria-label="محتويات الصفحة" className="mt-6 rounded-xl bg-card p-5 text-sm">
            <p className="font-medium text-primary">في هذه الصفحة</p>
            <ol className="mt-3 grid [list-style-type:arabic-indic] gap-x-8 gap-y-1.5 ps-5 sm:grid-cols-2">
              <li><a href="#collected" className="text-ink/80 hover:text-primary">ما نجمعه ولماذا</a></li>
              {PRIVACY_SECTIONS.map((s) => (
                <li key={s.id}><a href={`#${s.id}`} className="text-ink/80 hover:text-primary">{s.title}</a></li>
              ))}
            </ol>
          </nav>

          <h2 id="collected" className="mt-12 scroll-mt-24 font-display text-2xl font-bold text-primary">ما نجمعه ولماذا</h2>
          <p className="mt-3 leading-8 text-muted-foreground">لا نجمع إلا ما تكتبه بنفسك في نماذج الموقع، ولكل نموذج غرض واحد لا نستخدم بياناته في غيره.</p>
          <div className="mt-6 overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[34rem] text-right text-sm">
              <caption className="sr-only">البيانات التي يجمعها كل نموذج والغرض منها</caption>
              <thead className="bg-secondary text-secondary-foreground">
                <tr>
                  <th scope="col" className="p-3 font-semibold">النموذج</th>
                  <th scope="col" className="p-3 font-semibold">ما نجمعه</th>
                  <th scope="col" className="p-3 font-semibold">لماذا</th>
                </tr>
              </thead>
              <tbody>
                {COLLECTED.map((c) => (
                  <tr key={c.form} className="border-t border-border align-top">
                    <th scope="row" className="p-3 font-medium whitespace-nowrap text-primary">{c.form}</th>
                    <td className="p-3 leading-7">{c.data}</td>
                    <td className="p-3 leading-7 text-muted-foreground">{c.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {PRIVACY_SECTIONS.map((s) => (
            <section key={s.id} aria-labelledby={s.id} className="mt-12">
              <h2 id={s.id} className="scroll-mt-24 font-display text-2xl font-bold text-primary">{s.title}</h2>
              {s.paragraphs.map((p) => <p key={p.slice(0, 40)} className="mt-3 leading-8 text-muted-foreground">{p}</p>)}
            </section>
          ))}

          <div className="mt-14 rounded-xl border border-gold/50 bg-card p-6">
            <p className="font-display text-lg font-bold text-primary">لديك سؤال أو طلب بشأن بياناتك؟</p>
            <p className="mt-2 text-sm text-muted-foreground">راسلنا من صفحة التواصل، واختر «طلب بشأن بياناتي».</p>
            <Link to="/contact" search={{ kind: "data" }} className="mt-4 inline-block font-medium text-primary underline underline-offset-4">
              اذهب إلى صفحة التواصل
            </Link>
          </div>
        </article>
      </section>
    </>
  );
}
