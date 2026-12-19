import { createFileRoute } from "@tanstack/react-router";
import { Award, Handshake } from "lucide-react";
import { InterestForm } from "@/components/site/InterestForm";
import { PageHero, SectionHead, StatusBadge } from "@/components/site/Section";
import { ORG, accreditations, partnershipKinds, type AccreditationStatus, type CredentialKind } from "@/data/site";

const TITLE = `الشراكات والاعتمادات | ${ORG.name}`;
const DESC = `ترخيص ${ORG.fullName} واعتماداته وأنواع الشراكات المستهدفة، تُنشر عند توثيقها.`;

export const Route = createFileRoute("/partners")({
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
  component: Partners,
});

const LABELS: Record<CredentialKind, Record<Exclude<AccreditationStatus, "preparing">, string>> = {
  accreditation: { target: "اعتماد مستهدف · لم يُمنح بعد", applied: "طلب قيد المراجعة", granted: "معتمد" },
  membership: { target: "عضوية مستهدفة · لم تكتمل بعد", applied: "طلب عضوية قيد المراجعة", granted: "عضو" },
};

function AccreditationBadge({ status, kind = "accreditation" }: { status: AccreditationStatus; kind?: CredentialKind | undefined }) {
  if (status === "preparing") return <StatusBadge status="preparing" />;
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${status === "granted" ? "bg-primary text-primary-foreground" : "bg-gold/20 text-accent-foreground"}`}>
      {LABELS[kind][status]}
    </span>
  );
}

function Partners() {
  const [lead, ...rest] = accreditations;
  return (
    <>
      <PageHero
        eyebrow="Partnerships & Accreditation"
        title="الشراكات والاعتمادات"
        text="نعرض هنا ما هو قائم فعلًا فقط. ما لم يكتمل بعد موسوم بوضوح، ولا نذكر اسم جهة شريكة أو معتمِدة قبل توثيق العلاقة معها."
      />
      <section id="accreditations" className="section scroll-mt-20">
        <div className="mx-auto max-w-5xl px-5">
          <SectionHead eyebrow="الاعتمادات" title="التراخيص والاعتمادات" text="لا نعرض ترخيصًا أو اعتمادًا قبل الحصول عليه فعلًا. البطاقات التالية تُستكمل ببياناتها عند توثيقها." />
          {lead && (
            <article className="mt-12 grid gap-5 rounded-xl border border-gold/50 bg-card p-7 shadow-soft sm:grid-cols-[auto_minmax(0,1fr)] sm:p-9">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-primary text-gold">
                <Award className="h-7 w-7" aria-hidden />
              </span>
              <div className="min-w-0">
                <AccreditationBadge status={lead.status} kind={lead.kind} />
                <h3 className="mt-3 text-2xl font-extrabold text-primary">{lead.title}</h3>
                {lead.latin && <p dir="ltr" lang="en" className="mt-1 text-right text-sm text-sage">{lead.latin}</p>}
                <p className="mt-3 text-muted-foreground">{lead.text}</p>
              </div>
            </article>
          )}
          <ul className="mt-5 grid gap-5 sm:grid-cols-2">
            {rest.map((a) => (
              <li key={a.id} className="rounded-xl border border-border bg-card p-6">
                <AccreditationBadge status={a.status} kind={a.kind} />
                <h3 className="mt-3 text-lg font-bold text-primary">{a.title}</h3>
                {a.latin && <p dir="ltr" lang="en" className="mt-1 text-right text-xs text-sage">{a.latin}</p>}
                <p className="mt-2 text-sm text-muted-foreground">{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="partnerships" className="section scroll-mt-20 bg-secondary/60">
        <div className="mx-auto max-w-5xl px-5">
          <SectionHead eyebrow="الشراكات" title="جهات نسعى إلى التعاون معها" text="لا توجد شراكات معلنة بعد. هذه أنواع الجهات التي نرحّب بالتعاون معها." />
          <div className="mt-6 text-center"><StatusBadge status="preparing" /></div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {partnershipKinds.map((p) => (
              <li key={p.title} className="rounded-xl bg-card p-6 shadow-soft">
                <Handshake className="h-5 w-5 text-gold" aria-hidden />
                <h3 className="mt-3 font-bold text-primary">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <InterestForm title="اقترح شراكة مع المركز" topic="partnership" consentText="أوافق على استخدام بياناتي للتواصل معي بشأن الشراكة فقط." />
    </>
  );
}
