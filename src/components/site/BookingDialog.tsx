import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PROGRAM_FORMAT, SCREENING, type Program } from "@/data/programs";
import { formatDateAr, NO_SENSITIVE_DATA } from "@/data/site";
import { bookingSchema, fieldErrors, roles } from "@/lib/forms.schema";
import { submitBooking } from "@/lib/forms.functions";
import { CheckField, Field, PrivacyLink, TermsLink, selectCls } from "./Section";

export function BookingDialog({ program, onClose }: { program: Program | null; onClose: () => void }) {
  return (
    <Dialog open={!!program} onOpenChange={(o) => !o && onClose()}>
      <DialogContent dir="rtl" className="max-h-[90vh] overflow-y-auto bg-background sm:max-w-lg">
        {program && <BookingForm key={program.id} program={program} onClose={onClose} />}
      </DialogContent>
    </Dialog>
  );
}

function BookingForm({ program, onClose }: { program: Program; onClose: () => void }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [adult, setAdult] = useState(false);
  const [consent, setConsent] = useState(false);
  const [screen, setScreen] = useState<Partial<Record<keyof typeof SCREENING, "yes" | "no">>>({});
  const [problem, setProblem] = useState<string | null>(null);
  const send = useMutation({ mutationFn: useServerFn(submitBooking) });
  const done = send.data?.ok === true;

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const parsed = bookingSchema.safeParse({
      programId: program.id,
      fullName: String(d.get("fullName") ?? ""),
      email: String(d.get("email") ?? ""),
      phone: String(d.get("phone") ?? ""),
      role: String(d.get("role") ?? ""),
      notes: String(d.get("notes") ?? ""),
      adult,
      consent,
    });
    setProblem(null);
    // The screening answers stay in the browser; they only have to be given.
    const screenErrors: Record<string, string> = {};
    for (const k of Object.keys(SCREENING) as (keyof typeof SCREENING)[]) if (!screen[k]) screenErrors[`screen-${k}`] = "يرجى الإجابة.";
    if (!parsed.success || Object.keys(screenErrors).length) return setErrors({ ...screenErrors, ...(parsed.success ? {} : fieldErrors(parsed.error)) });
    setErrors({});
    const failed = "تعذّر حفظ الحجز الآن. حاول مرة أخرى بعد قليل.";
    send.mutate(
      { data: parsed.data },
      {
        onSuccess: (r) => {
          if (!r.ok) setProblem(r.reason === "duplicate" ? "هذا البريد محجوز له مقعد في هذه الدورة بالفعل." : failed);
        },
        onError: () => setProblem(failed),
      },
    );
  }

  return (
    <>
      <DialogHeader className="text-right sm:text-right">
        <p className="eyebrow">حجز مقعد في الدورة القادمة</p>
        <DialogTitle className="font-display text-2xl text-primary">{program.title}</DialogTitle>
        <DialogDescription>
          تبدأ الدورة في {formatDateAr(program.cohortStart)} · {PROGRAM_FORMAT}
        </DialogDescription>
      </DialogHeader>
      {done ? (
        <div role="status" className="rise rounded-xl border border-gold/50 bg-card p-8 text-center">
          <Check className="mx-auto h-8 w-8 text-gold" aria-hidden />
          <p className="mt-3 font-display text-lg font-bold text-primary">تم حجز مقعدك</p>
          <p className="mt-1 text-sm text-muted-foreground">
            سنرسل إليك تفاصيل الحضور على بريدك الإلكتروني قبل موعد الدورة.
          </p>
          <Button variant="outline" className="mt-5" onClick={onClose}>إغلاق</Button>
        </div>
      ) : (
        <form noValidate onSubmit={submit} className="space-y-4">
          <Field id="fullName" label="الاسم" error={errors["fullName"]}>
            <Input id="fullName" name="fullName" autoComplete="name" aria-invalid={!!errors["fullName"]} aria-describedby="fullName-err" />
          </Field>
          <Field id="b-email" label="البريد الإلكتروني" error={errors["email"]}>
            <Input id="b-email" name="email" type="email" dir="ltr" className="text-right" autoComplete="email" aria-invalid={!!errors["email"]} aria-describedby="b-email-err" />
          </Field>
          <Field id="phone" label="رقم الهاتف (اختياري)" error={errors["phone"]}>
            <Input id="phone" name="phone" type="tel" dir="ltr" className="text-right" autoComplete="tel" aria-invalid={!!errors["phone"]} aria-describedby="phone-err" />
          </Field>
          <Field id="b-role" label="صفتك" error={errors["role"]}>
            <select id="b-role" name="role" defaultValue="" className={selectCls} aria-invalid={!!errors["role"]} aria-describedby="b-role-err">
              <option value="" disabled>اختر</option>
              {roles.map((r) => <option key={r}>{r}</option>)}
            </select>
          </Field>
          <Field id="notes" label="ما الذي تتوقعه من البرنامج؟ (اختياري)" error={errors["notes"]}>
            <Textarea id="notes" name="notes" rows={3} maxLength={500} aria-describedby="notes-hint" />
            <p id="notes-hint" className="text-xs text-muted-foreground">{NO_SENSITIVE_DATA}</p>
          </Field>
          <fieldset className="space-y-4 rounded-lg border border-border p-4">
            <legend className="px-1 text-sm font-medium">قبل الانضمام إلى مجموعة</legend>
            <p className="text-xs text-muted-foreground">سؤالان لتوجيهك فقط: لا تُرسل إجابتك ولا تُحفظ.</p>
            {(Object.keys(SCREENING) as (keyof typeof SCREENING)[]).map((k) => (
              <div key={k} role="radiogroup" aria-labelledby={`screen-${k}-q`} aria-describedby={`screen-${k}-err`}>
                <p id={`screen-${k}-q`} className="text-sm leading-7">{SCREENING[k].question}</p>
                <div className="mt-2 flex gap-2">
                  {(["yes", "no"] as const).map((v) => (
                    <label key={v} className="cursor-pointer rounded-full border border-border px-4 py-1 text-sm has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:outline-2 has-focus-visible:outline-ring">
                      <input type="radio" name={`screen-${k}`} value={v} className="sr-only" checked={screen[k] === v} onChange={() => {
                        setScreen((s) => ({ ...s, [k]: v }));
                        setErrors(({ [`screen-${k}`]: _, ...rest }) => rest);
                      }} />
                      {v === "yes" ? "نعم" : "لا"}
                    </label>
                  ))}
                </div>
                {errors[`screen-${k}`] && <p id={`screen-${k}-err`} className="mt-1 text-sm text-destructive">{errors[`screen-${k}`]}</p>}
                {screen[k] === "yes" && <p role="note" className="mt-2 rounded-lg bg-secondary p-3 text-sm text-secondary-foreground">{SCREENING[k].yes}</p>}
              </div>
            ))}
          </fieldset>
          <CheckField id="b-adult" label="عمري ١٨ سنة أو أكثر." checked={adult} onChange={setAdult} error={errors["adult"]} />
          <CheckField
            id="b-consent"
            label={<>أفهم أن البرنامج تثقيفي إرشادي وليس علاجًا نفسيًا، وألتزم بقواعد اللقاءات الجماعية ومنها الحفاظ على سرية ما يشاركه الآخرون، وأوافق على <TermsLink hash="programs" /> وعلى استخدام بياناتي للتواصل بشأن الحجز فقط وفق <PrivacyLink />.</>}
            checked={consent}
            onChange={setConsent}
            error={errors["consent"]}
          />
          {problem && <p role="alert" className="text-sm text-destructive">{problem}</p>}
          <Button type="submit" className="w-full" size="lg" disabled={send.isPending}>
            {send.isPending ? "جارٍ الحجز…" : "أكّد الحجز"}
          </Button>
        </form>
      )}
    </>
  );
}
