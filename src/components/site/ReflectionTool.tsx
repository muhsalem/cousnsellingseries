import { useState } from "react";
import { suggestedGoals, type Answer, type Stage } from "@/data/lifespan";

const OPTIONS: { value: Answer; label: string }[] = [
  { value: "ok", label: "متحقق" },
  { value: "attention", label: "يحتاج إلى اهتمام" },
  { value: "na", label: "لا ينطبق" },
];

/** Educational self-reflection for one stage. Not a test: it scores nothing and stores nothing. */
export function ReflectionTool({ stage }: { stage: Stage }) {
  const [answers, setAnswers] = useState<Record<number, Answer>>({});
  const goals = suggestedGoals(stage, answers);
  const answered = Object.keys(answers).length;

  return (
    <div className="rounded-xl bg-card p-6 shadow-soft sm:p-8">
      <p className="rounded-lg bg-muted p-4 text-sm text-muted-foreground">
        أداة تأمل تثقيفية، وليست اختبارًا نفسيًا مقنّنًا ولا تشخيصًا. لا تُحسب لها درجة ولا تُحفظ إجاباتك.
      </p>
      <ol className="mt-6 space-y-6">
        {stage.reflection.map((r, i) => (
          <li key={r.need}>
            <fieldset>
              <legend className="font-medium text-primary">{r.need}</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {OPTIONS.map((o) => (
                  <label
                    key={o.value}
                    className="cursor-pointer rounded-full border border-border px-4 py-1.5 text-sm transition-colors has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:outline-2 has-focus-visible:outline-ring"
                  >
                    <input
                      type="radio"
                      name={`${stage.id}-${i}`}
                      className="sr-only"
                      checked={answers[i] === o.value}
                      onChange={() => setAnswers((a) => ({ ...a, [i]: o.value }))}
                    />
                    {o.label}
                  </label>
                ))}
              </div>
            </fieldset>
          </li>
        ))}
      </ol>
      <div role="status" className="mt-8 border-t border-border pt-6">
        {answered === 0 ? (
          <p className="text-sm text-muted-foreground">اختر ما يناسبك في كل عبارة لتظهر أهداف مقترحة لهذه المرحلة.</p>
        ) : goals.length === 0 ? (
          <p className="text-sm text-muted-foreground">لم تحدد جانبًا يحتاج إلى اهتمام حتى الآن.</p>
        ) : (
          <>
            <h3 className="font-display text-lg font-bold text-primary">أهداف صغيرة مقترحة</h3>
            <ul className="mt-3 list-disc space-y-2 pr-5 text-ink/90">
              {goals.map((g) => <li key={g}>{g}</li>)}
            </ul>
            <p className="mt-4 text-sm text-muted-foreground">هذه اقتراحات عامة، وقد لا تناسب ظروفك. عدّلها بما يلائمك.</p>
          </>
        )}
      </div>
    </div>
  );
}
