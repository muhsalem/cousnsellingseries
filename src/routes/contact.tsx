import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Check, LifeBuoy } from "lucide-react";
import { CheckField, Field, PageHero, PrivacyLink, SectionHead, selectCls } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { COMPLAINT_STEPS, CONTACT_KINDS, CONTACT_RESPONSE, EMERGENCY, NO_SENSITIVE_DATA, ORG, type ContactKind } from "@/data/site";
import { contactSchema, fieldErrors } from "@/lib/forms.schema";
import { submitContact } from "@/lib/forms.functions";

const TITLE = `تواصل معنا وقدّم شكوى | ${ORG.name}`;
const DESC = `راسل ${ORG.fullName} باستفسار أو شكوى أو طلب بشأن بياناتك، ونرد ${CONTACT_RESPONSE}.`;

const KIND_IDS = CONTACT_KINDS.map((k) => k.id) as readonly string[];

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): { kind?: ContactKind } =>
    typeof s["kind"] === "string" && KIND_IDS.includes(s["kind"]) ? { kind: s["kind"] as ContactKind } : {},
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
  component: Contact,
});

function Contact() {
  const { kind } = Route.useSearch();
  return (
    <>
      <PageHero
        eyebrow="تواصل معنا"
        title="رسالتك تصلنا، وشكواك تُراجَع"
        text={`اكتب لنا استفسارك أو شكواك أو طلبك بشأن بياناتك من النموذج أدناه، ونرد على بريدك ${CONTACT_RESPONSE}.`}
      />

      <section className="section">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-8">
            <p role="note" className="flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm leading-7">
              <LifeBuoy className="mt-1 h-5 w-5 shrink-0 text-destructive" aria-hidden />
              <span>
                <strong className="text-ink">هذا النموذج ليس للحالات العاجلة.</strong> {EMERGENCY}
              </span>
            </p>

            <div id="data" className="scroll-mt-24">
              <h2 className="font-display text-xl font-bold text-primary">طلبات البيانات</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                يمكنك أن تطلب الاطلاع على البيانات التي أرسلتها إلينا في أي نموذج، أو تصحيحها، أو حذفها. اختر «طلب بشأن بياناتي» واكتب البريد الذي استخدمته في النموذج، فنتحقق من الطلب بالرد على ذلك البريد قبل تنفيذه.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-primary">قبل أن تكتب</h2>
              <ul className="mt-3 list-disc space-y-2 ps-5 text-sm leading-7 text-muted-foreground">
                <li>{NO_SENSITIVE_DATA} نحتاج إلى ما يكفي لفهم الطلب فقط.</li>
                <li>اذكر البرنامج أو الطلب أو الصفحة التي تتعلق بها رسالتك إن وُجدت، ليسهل علينا الرجوع إليها.</li>
                <li>نستخدم بريدك للرد على هذه الرسالة فقط.</li>
              </ul>
            </div>
          </div>

          <ContactForm initialKind={kind} />
        </div>
      </section>

      <section id="complaints" className="section scroll-mt-16 bg-card">
        <div className="mx-auto max-w-5xl px-5">
          <SectionHead
            eyebrow="الشكاوى"
            title="كيف نتعامل مع شكواك"
            text="نرى في الشكوى فرصة لتصحيح خطأ أو تحسين خدمة، ولا يترتب على تقديمها أي أثر على مشاركتك في برامج المركز."
          />
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMPLAINT_STEPS.map((s, i) => (
              <li key={s.title} className="rounded-xl border border-border bg-background p-6">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-primary font-display font-bold text-gold">{(i + 1).toLocaleString("ar-EG")}</span>
                <h3 className="mt-4 font-display text-lg font-bold text-primary">{s.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

function ContactForm({ initialKind }: { initialKind?: ContactKind | undefined }) {
  const [kind, setKind] = useState<string>(initialKind ?? "");
  const [adult, setAdult] = useState(false);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failed, setFailed] = useState(false);
  const send = useMutation({ mutationFn: useServerFn(submitContact) });
  const clear = (key: string) => setErrors(({ [key]: _, ...rest }) => rest);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const parsed = contactSchema.safeParse({
      kind,
      name: String(d.get("name") ?? ""),
      email: String(d.get("email") ?? ""),
      reference: String(d.get("reference") ?? ""),
      message: String(d.get("message") ?? ""),
      adult,
      consent,
      website: String(d.get("website") ?? ""),
    });
    setFailed(false);
    if (!parsed.success) return setErrors(fieldErrors(parsed.error));
    setErrors({});
    send.mutate({ data: parsed.data }, { onSuccess: (r) => setFailed(!r.ok), onError: () => setFailed(true) });
  }

  if (send.data?.ok)
    return (
      <div role="status" className="rise self-start rounded-xl border border-gold/50 bg-card p-8 text-center">
        <Check className="mx-auto h-8 w-8 text-gold" aria-hidden />
        <p className="mt-3 font-display text-lg font-bold text-primary">وصلت رسالتك</p>
        <p className="mt-1 text-sm text-muted-foreground">نرد على بريدك {CONTACT_RESPONSE}. إن لم تجد ردّنا، فراجع مجلد الرسائل غير المرغوب فيها.</p>
      </div>
    );

  return (
    <form noValidate onSubmit={submit} className="relative space-y-5 self-start rounded-xl bg-card p-6 shadow-soft sm:p-8">
      <Field id="c-kind" label="نوع الرسالة" error={errors["kind"]}>
        <select
          id="c-kind"
          value={kind}
          onChange={(e) => { setKind(e.target.value); clear("kind"); }}
          className={selectCls}
          aria-invalid={!!errors["kind"]}
          aria-describedby="c-kind-err"
        >
          <option value="" disabled>اختر</option>
          {CONTACT_KINDS.map((k) => <option key={k.id} value={k.id}>{k.label}</option>)}
        </select>
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="c-name" label="الاسم" error={errors["name"]}>
          <Input id="c-name" name="name" autoComplete="name" aria-invalid={!!errors["name"]} aria-describedby="c-name-err" />
        </Field>
        <Field id="c-email" label="البريد الإلكتروني (نرد عليه)" error={errors["email"]}>
          <Input id="c-email" name="email" type="email" dir="ltr" className="text-right" autoComplete="email" aria-invalid={!!errors["email"]} aria-describedby="c-email-err" />
        </Field>
      </div>
      <Field id="c-reference" label="البرنامج أو الطلب أو الصفحة المعنية (اختياري)" error={errors["reference"]}>
        <Input id="c-reference" name="reference" maxLength={150} aria-describedby="c-reference-err" />
      </Field>
      <Field id="c-message" label={kind === "complaint" ? "ما الذي حدث؟ ومتى؟ وما الذي تودّ أن نفعله؟" : "رسالتك"} error={errors["message"]}>
        <Textarea id="c-message" name="message" rows={6} maxLength={3000} aria-invalid={!!errors["message"]} aria-describedby="c-message-hint c-message-err" />
        <p id="c-message-hint" className="text-xs text-muted-foreground">{NO_SENSITIVE_DATA}</p>
      </Field>

      {/* Honeypot: hidden from people and screen readers; bots fill it in. Never offset sideways: the page is RTL. */}
      <div aria-hidden className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0">
        <label htmlFor="c-website">اترك هذا الحقل فارغًا</label>
        <input id="c-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <CheckField id="c-adult" label="عمري ١٨ سنة أو أكثر." checked={adult} onChange={(v) => { setAdult(v); clear("adult"); }} error={errors["adult"]} />
      <CheckField
        id="c-consent"
        label={<>أوافق على استخدام بياناتي للرد على هذه الرسالة ومتابعتها فقط. انظر <PrivacyLink />.</>}
        checked={consent}
        onChange={(v) => { setConsent(v); clear("consent"); }}
        error={errors["consent"]}
      />
      {failed && <p role="alert" className="text-sm text-destructive">تعذّر إرسال الرسالة الآن. حاول مرة أخرى بعد قليل.</p>}
      <Button type="submit" size="lg" className="w-full" disabled={send.isPending}>
        {send.isPending ? "جارٍ الإرسال…" : "أرسل الرسالة"}
      </Button>
    </form>
  );
}
