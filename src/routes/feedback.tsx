import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Check } from "lucide-react";
import { CheckField, Field, PageHero, PrivacyLink, selectCls } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { AGREEMENT_ITEMS, AGREEMENT_SCALE, DISTRESS_GUIDANCE, DISTRESS_QUESTION, LEVEL_SCALE } from "@/data/feedback";
import { programs } from "@/data/programs";
import { NO_SENSITIVE_DATA, ORG } from "@/data/site";
import { feedbackSchema, fieldErrors } from "@/lib/forms.schema";
import { submitFeedback } from "@/lib/forms.functions";

const TITLE = `تقييم البرنامج | ${ORG.name}`;
const DESC = "استبيان قصير مجهول الهوية بعد انتهاء البرنامج الإرشادي، لقياس أثره وتحسينه.";

const surveyed = programs.filter((p) => p.cohortStart);

export const Route = createFileRoute("/feedback")({
  validateSearch: (s: Record<string, unknown>): { program?: string } =>
    typeof s["program"] === "string" && surveyed.some((p) => p.id === s["program"]) ? { program: s["program"] } : {},
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Feedback,
});

function Feedback() {
  const { program } = Route.useSearch();
  return (
    <>
      <PageHero
        eyebrow="قياس الأثر"
        title="كيف كان البرنامج؟"
        text="استبيان قصير لمن أتمّ أحد برامج المنصة التعليمية، يستغرق نحو ثلاث دقائق. لا نسأل عن اسمك ولا بريدك، فإجاباتك مجهولة الهوية."
      />
      <section className="section">
        <div className="mx-auto max-w-2xl px-5">
          <FeedbackForm initialProgram={program} />
        </div>
      </section>
    </>
  );
}

function Scale({ id, legend, labels, value, onChange, error }: { id: string; legend: string; labels: readonly string[]; value: number | undefined; onChange: (v: number) => void; error?: string | undefined }) {
  return (
    <fieldset aria-describedby={`${id}-err`}>
      <legend className="font-medium text-primary">{legend}</legend>
      <div className="mt-3 grid grid-cols-5 gap-1.5">
        {labels.map((label, i) => (
          <label
            key={label}
            className="flex cursor-pointer flex-col items-center gap-1 rounded-lg border border-border px-1 py-2 text-center text-xs leading-5 has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:outline-2 has-focus-visible:outline-ring"
          >
            <input type="radio" name={id} value={i + 1} checked={value === i + 1} onChange={() => onChange(i + 1)} className="sr-only" />
            <span className="font-display text-base font-bold">{(i + 1).toLocaleString("ar-EG")}</span>
            {label}
          </label>
        ))}
      </div>
      {error && <p id={`${id}-err`} className="mt-1 text-sm text-destructive">{error}</p>}
    </fieldset>
  );
}

function FeedbackForm({ initialProgram }: { initialProgram?: string | undefined }) {
  const [programId, setProgramId] = useState(initialProgram ?? "");
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [distress, setDistress] = useState<"yes" | "no" | undefined>();
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failed, setFailed] = useState(false);
  const send = useMutation({ mutationFn: useServerFn(submitFeedback) });
  const program = surveyed.find((p) => p.id === programId);

  const rate = (key: string) => (v: number) => {
    setRatings((r) => ({ ...r, [key]: v }));
    setErrors(({ [key]: _, ...rest }) => rest);
  };

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const parsed = feedbackSchema.safeParse({
      programId,
      ...ratings,
      distress,
      helped: String(d.get("helped") ?? ""),
      improve: String(d.get("improve") ?? ""),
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
      <div role="status" className="rise rounded-xl border border-gold/50 bg-card p-8 text-center">
        <Check className="mx-auto h-8 w-8 text-gold" aria-hidden />
        <p className="mt-3 font-display text-lg font-bold text-primary">شكرًا لك</p>
        <p className="mt-1 text-sm text-muted-foreground">وصلت إجاباتك. نراجع نتائج كل دورة مجمّعةً لنحسّن البرامج القادمة.</p>
        {distress === "yes" && <p role="note" className="mt-4 rounded-lg bg-secondary p-3 text-sm text-secondary-foreground">{DISTRESS_GUIDANCE}</p>}
      </div>
    );

  return (
    <form noValidate onSubmit={submit} className="space-y-8 rounded-xl bg-card p-6 shadow-soft sm:p-8">
      <Field id="f-program" label="البرنامج الذي شاركت فيه" error={errors["programId"]}>
        <select id="f-program" value={programId} onChange={(e) => setProgramId(e.target.value)} className={selectCls} aria-invalid={!!errors["programId"]} aria-describedby="f-program-err">
          <option value="" disabled>اختر</option>
          {surveyed.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
        </select>
      </Field>

      <div className="space-y-6">
        <p className="text-sm text-muted-foreground">إلى أي حد توافق على كل عبارة؟</p>
        {AGREEMENT_ITEMS.map((item) => (
          <Scale key={item.id} id={item.id} legend={item.text} labels={AGREEMENT_SCALE} value={ratings[item.id]} onChange={rate(item.id)} error={errors[item.id]} />
        ))}
      </div>

      <div className="space-y-6 border-t border-border pt-6">
        <p className="text-sm text-muted-foreground">
          قيّم {program ? <strong className="text-primary">{program.outcome}</strong> : "ما يهدف إليه البرنامج"} في وقتين: قبل أن تبدأ البرنامج، والآن بعد انتهائه.
        </p>
        <Scale id="outcomeBefore" legend="قبل البرنامج" labels={LEVEL_SCALE} value={ratings["outcomeBefore"]} onChange={rate("outcomeBefore")} error={errors["outcomeBefore"]} />
        <Scale id="outcomeAfter" legend="الآن" labels={LEVEL_SCALE} value={ratings["outcomeAfter"]} onChange={rate("outcomeAfter")} error={errors["outcomeAfter"]} />
      </div>

      <div className="border-t border-border pt-6">
      <fieldset aria-describedby="distress-err">
        <legend className="font-medium text-primary">{DISTRESS_QUESTION}</legend>
        <div className="mt-3 flex gap-2">
          {(["yes", "no"] as const).map((v) => (
            <label key={v} className="cursor-pointer rounded-full border border-border px-5 py-1.5 text-sm has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:outline-2 has-focus-visible:outline-ring">
              <input type="radio" name="distress" value={v} checked={distress === v} onChange={() => { setDistress(v); setErrors(({ distress: _, ...rest }) => rest); }} className="sr-only" />
              {v === "yes" ? "نعم" : "لا"}
            </label>
          ))}
        </div>
        {errors["distress"] && <p id="distress-err" className="mt-1 text-sm text-destructive">{errors["distress"]}</p>}
        {distress === "yes" && <p role="note" className="mt-3 rounded-lg bg-secondary p-3 text-sm text-secondary-foreground">{DISTRESS_GUIDANCE}</p>}
      </fieldset>
      </div>

      <div className="space-y-5 border-t border-border pt-6">
        <Field id="helped" label="ما أكثر ما أفادك في البرنامج؟ (اختياري)" error={errors["helped"]}>
          <Textarea id="helped" name="helped" rows={3} maxLength={1000} aria-describedby="helped-hint" />
        </Field>
        <Field id="improve" label="ما الذي تقترح تحسينه؟ (اختياري)" error={errors["improve"]}>
          <Textarea id="improve" name="improve" rows={3} maxLength={1000} aria-describedby="helped-hint" />
          <p id="helped-hint" className="text-xs text-muted-foreground">{NO_SENSITIVE_DATA}</p>
        </Field>
      </div>

      {/* Honeypot: hidden from people and screen readers; bots fill it in. */}
      <div aria-hidden className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0">
        <label htmlFor="website">اترك هذا الحقل فارغًا</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <CheckField
        id="f-consent"
        label={<>أوافق على استخدام إجاباتي، دون ما يدل على هويتي، لتحسين البرامج ونشر نتائج مجمّعة عنها. انظر <PrivacyLink />.</>}
        checked={consent}
        onChange={(v) => { setConsent(v); setErrors(({ consent: _, ...rest }) => rest); }}
        error={errors["consent"]}
      />
      {failed && <p role="alert" className="text-sm text-destructive">تعذّر إرسال الإجابات الآن. حاول مرة أخرى بعد قليل.</p>}
      <Button type="submit" size="lg" className="w-full" disabled={send.isPending}>
        {send.isPending ? "جارٍ الإرسال…" : "أرسل التقييم"}
      </Button>
    </form>
  );
}
