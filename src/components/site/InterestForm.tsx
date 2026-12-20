import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { fieldErrors, interestSchema, roles } from "@/lib/forms.schema";
import { submitInterest } from "@/lib/forms.functions";
import { CheckField, Field, PrivacyLink, SectionHead, selectCls } from "./Section";

interface Props {
  /** Section id, also the prefix of the field ids, so two forms can share a page. */
  id?: string;
  eyebrow?: string;
  title?: string;
  /** Choices for the topic list; leave out and pass `topic` when the page has a single topic. */
  topics?: { value: string; label: string }[];
  topic?: string;
  consentText?: string;
}

export function InterestForm({ id = "interest", eyebrow = "سجّل اهتمامك", title = "كن أول من يعرف", topics, topic, consentText = "أوافق على استخدام بياناتي للتواصل معي بشأن هذا الموضوع فقط." }: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [adult, setAdult] = useState(false);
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
      adult,
      consent,
    });
    setFailed(false);
    if (!parsed.success) return setErrors(fieldErrors(parsed.error));
    setErrors({});
    send.mutate({ data: parsed.data }, { onSuccess: (r) => setFailed(!r.ok), onError: () => setFailed(true) });
  }

  return (
    <section id={id} className="section scroll-mt-20">
      <div className="mx-auto max-w-xl px-5">
        <SectionHead eyebrow={eyebrow} title={title} />
        {done ? (
          <div role="status" className="rise mt-8 rounded-xl border border-gold/50 bg-card p-8 text-center">
            <Check className="mx-auto h-8 w-8 text-gold" aria-hidden />
            <p className="mt-3 font-display text-lg font-bold text-primary">تم تسجيل اهتمامك</p>
            <p className="mt-1 text-sm text-muted-foreground">سنتواصل معك عبر بريدك الإلكتروني عند توفر الجديد.</p>
          </div>
        ) : (
          <form noValidate onSubmit={submit} className="mt-8 space-y-5 rounded-xl bg-card p-6 shadow-soft sm:p-8">
            <Field id={`${id}-name`} label="الاسم (اختياري)" error={errors["name"]}>
              <Input id={`${id}-name`} name="name" autoComplete="name" />
            </Field>
            <Field id={`${id}-email`} label="البريد الإلكتروني" error={errors["email"]}>
              <Input id={`${id}-email`} name="email" type="email" dir="ltr" className="text-right" autoComplete="email" aria-invalid={!!errors["email"]} aria-describedby={`${id}-email-err`} />
            </Field>
            {topics && (
              <Field id={`${id}-topic`} label="الأكثر اهتمامًا" error={errors["topic"]}>
                <select id={`${id}-topic`} name="topic" defaultValue="" className={selectCls} aria-invalid={!!errors["topic"]} aria-describedby={`${id}-topic-err`}>
                  <option value="" disabled>اختر</option>
                  {topics.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
                </select>
              </Field>
            )}
            <Field id={`${id}-role`} label="صفتك" error={errors["role"]}>
              <select id={`${id}-role`} name="role" defaultValue="" className={selectCls} aria-invalid={!!errors["role"]} aria-describedby={`${id}-role-err`}>
                <option value="" disabled>اختر</option>
                {roles.map((r) => <option key={r}>{r}</option>)}
              </select>
            </Field>
            <CheckField id={`${id}-adult`} label="عمري ١٨ سنة أو أكثر." checked={adult} onChange={setAdult} error={errors["adult"]} />
            <CheckField id={`${id}-consent`} label={<>{consentText} انظر <PrivacyLink />.</>} checked={consent} onChange={setConsent} error={errors["consent"]} />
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
