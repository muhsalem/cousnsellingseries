import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { fieldErrors, interestSchema, roles } from "@/lib/forms.schema";
import { submitInterest } from "@/lib/forms.functions";
import { Field, SectionHead, selectCls } from "./Section";

interface Props {
  title?: string;
  /** Choices for the topic list; leave out and pass `topic` when the page has a single topic. */
  topics?: { value: string; label: string }[];
  topic?: string;
  consentText?: string;
}

export function InterestForm({ title = "كن أول من يعرف", topics, topic, consentText = "أوافق على استخدام بياناتي للتواصل معي بشأن هذا الموضوع فقط." }: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [consent, setConsent] = useState(false);
  const [failed, setFailed] = useState(false);
  const send = useMutation({ mutationFn: useServerFn(submitInterest) });
  const done = send.data?.ok === true;

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const parsed = interestSchema.safeParse({
      name: String(d.get("name") ?? ""),
      email: String(d.get("email") ?? ""),
      topic: topic ?? String(d.get("topic") ?? ""),
      role: String(d.get("role") ?? ""),
      consent,
    });
    setFailed(false);
    if (!parsed.success) return setErrors(fieldErrors(parsed.error));
    setErrors({});
    send.mutate({ data: parsed.data }, { onSuccess: (r) => setFailed(!r.ok), onError: () => setFailed(true) });
  }

  return (
    <section id="interest" className="section">
      <div className="mx-auto max-w-xl px-5">
        <SectionHead eyebrow="سجّل اهتمامك" title={title} />
        {done ? (
          <div role="status" className="rise mt-8 rounded-xl border border-gold/50 bg-card p-8 text-center">
            <Check className="mx-auto h-8 w-8 text-gold" aria-hidden />
            <p className="mt-3 font-display text-lg font-bold text-primary">تم تسجيل اهتمامك</p>
            <p className="mt-1 text-sm text-muted-foreground">سنتواصل معك عبر بريدك الإلكتروني عند توفر الجديد.</p>
          </div>
        ) : (
          <form noValidate onSubmit={submit} className="mt-8 space-y-5 rounded-xl bg-card p-6 shadow-soft sm:p-8">
            <Field id="name" label="الاسم (اختياري)" error={errors["name"]}>
              <Input id="name" name="name" autoComplete="name" />
            </Field>
            <Field id="email" label="البريد الإلكتروني" error={errors["email"]}>
              <Input id="email" name="email" type="email" dir="ltr" className="text-right" autoComplete="email" aria-invalid={!!errors["email"]} aria-describedby="email-err" />
            </Field>
            {topics && (
              <Field id="topic" label="الأكثر اهتمامًا" error={errors["topic"]}>
                <select id="topic" name="topic" defaultValue="" className={selectCls} aria-invalid={!!errors["topic"]} aria-describedby="topic-err">
                  <option value="" disabled>اختر</option>
                  {topics.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
                </select>
              </Field>
            )}
            <Field id="role" label="صفتك" error={errors["role"]}>
              <select id="role" name="role" defaultValue="" className={selectCls} aria-invalid={!!errors["role"]} aria-describedby="role-err">
                <option value="" disabled>اختر</option>
                {roles.map((r) => <option key={r}>{r}</option>)}
              </select>
            </Field>
            <div>
              <div className="flex items-start gap-3">
                <Checkbox id="consent" checked={consent} onCheckedChange={(v) => setConsent(v === true)} aria-describedby="consent-err" className="mt-1" />
                <label htmlFor="consent" className="text-sm leading-7">{consentText}</label>
              </div>
              {errors["consent"] && <p id="consent-err" className="mt-1 text-sm text-destructive">{errors["consent"]}</p>}
            </div>
            {failed && <p role="alert" className="text-sm text-destructive">تعذّر الحفظ الآن. حاول مرة أخرى بعد قليل.</p>}
            <Button type="submit" className="w-full" size="lg" disabled={send.isPending}>
              {send.isPending ? "جارٍ الحفظ…" : "سجّل اهتمامي"}
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
