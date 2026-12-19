import { z } from "zod";
import { programs } from "@/data/programs";

export const roles = ["طالب", "ولي أمر", "معلم أو مرشد", "خريج", "غير ذلك"] as const;

const email = z.string().trim().max(255).email("يرجى إدخال بريد إلكتروني صحيح.");
const role = z.enum(roles, { errorMap: () => ({ message: "يرجى اختيار صفتك." }) });
const optional = (max: number) =>
  z
    .string()
    .trim()
    .max(max, "النص أطول من المسموح.")
    .optional()
    .transform((v) => v || undefined);

/** Minors' data needs a guardian's consent, which the forms cannot collect yet, so only adults may submit. */
const adult = z.literal(true, { errorMap: () => ({ message: "هذا النموذج لمن أعمارهم ١٨ سنة فأكثر. إن كنت دون ذلك، فليسجّل ولي أمرك بدلًا منك." }) });

export const interestSchema = z.object({
  name: optional(100),
  email,
  topic: z.string().trim().min(1, "يرجى اختيار موضوع.").max(40),
  role,
  adult,
  consent: z.literal(true, { errorMap: () => ({ message: "الموافقة مطلوبة للمتابعة." }) }),
});

export const bookingSchema = z.object({
  programId: z.string().refine((id) => programs.some((p) => p.id === id && !!p.cohortStart), "البرنامج غير متاح للحجز الآن."),
  fullName: z.string().trim().min(2, "يرجى كتابة الاسم.").max(100),
  email,
  phone: z
    .string()
    .trim()
    .regex(/^$|^\+?[\d\s-]{7,20}$/, "يرجى إدخال رقم هاتف صحيح.")
    .optional()
    .transform((v) => v || undefined),
  role,
  notes: optional(500),
  adult,
  consent: z.literal(true, { errorMap: () => ({ message: "الموافقة مطلوبة للمتابعة." }) }),
});

/** First error message per field, for showing under inputs. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!(key in out)) out[key] = issue.message;
  }
  return out;
}
