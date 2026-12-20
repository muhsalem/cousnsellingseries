import { z } from "zod";
import { books, type BookId } from "@/data/books";
import { programs } from "@/data/programs";
import { AGREEMENT_ITEMS } from "@/data/feedback";
import { bookPrice, governorates, MAX_PRINT_COPIES, type BookFormat } from "@/data/store";
import { CONTACT_KINDS } from "@/data/site";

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

const phoneRule = z
  .string()
  .trim()
  .regex(/^$|^\+?[\d\s-]{7,20}$/, "يرجى إدخال رقم هاتف صحيح.")
  .optional()
  .transform((v) => v || undefined);

export const bookingSchema = z.object({
  programId: z.string().refine((id) => programs.some((p) => p.id === id && !!p.cohortStart), "البرنامج غير متاح للحجز الآن."),
  fullName: z.string().trim().min(2, "يرجى كتابة الاسم.").max(100),
  email,
  phone: phoneRule,
  role,
  notes: optional(500),
  adult,
  consent: z.literal(true, { errorMap: () => ({ message: "الموافقة مطلوبة للمتابعة." }) }),
});

const bookIds = books.map((b) => b.id) as [BookId, ...BookId[]];

/**
 * A book order. The price is never taken from the visitor: a format without a price in
 * `data/store.ts` cannot be ordered. Printed copies need a phone number and an address in Egypt.
 */
export const orderSchema = z
  .object({
    bookId: z.enum(bookIds, { errorMap: () => ({ message: "الكتاب غير متاح للطلب." }) }),
    format: z.enum(["digital", "print"], { errorMap: () => ({ message: "يرجى اختيار صيغة الكتاب." }) }),
    quantity: z.coerce.number().int("عدد النسخ غير صحيح.").min(1, "عدد النسخ غير صحيح.").max(MAX_PRINT_COPIES, `الحد الأقصى ${MAX_PRINT_COPIES.toLocaleString("ar-EG")} نسخ في الطلب الواحد.`),
    fullName: z.string().trim().min(2, "يرجى كتابة الاسم.").max(100),
    email,
    phone: phoneRule,
    governorate: optional(40),
    city: optional(80),
    address: optional(300),
    adult,
    consent: z.literal(true, { errorMap: () => ({ message: "الموافقة مطلوبة للمتابعة." }) }),
  })
  .superRefine((o, ctx) => {
    for (const [path, message] of Object.entries(orderRuleErrors(o))) ctx.addIssue({ code: "custom", path: [path], message });
  });

/**
 * The rules that depend on the chosen format, as field → message. Also run by the form on raw
 * input, so a printed order shows its address errors together with the other fields' errors.
 */
export function orderRuleErrors(o: { bookId: string; format: string; quantity: unknown; phone?: string | undefined; governorate?: string | undefined; city?: string | undefined; address?: string | undefined }): Record<string, string> {
  const out: Record<string, string> = {};
  const format = o.format as BookFormat;
  const filled = (v: string | undefined, min: number) => !!v && v.trim().length >= min;
  if ((format === "digital" || format === "print") && bookPrice(o.bookId as BookId, format) === null) out["format"] = "هذه الصيغة غير متاحة للطلب الآن.";
  if (format === "digital" && Number(o.quantity) !== 1) out["quantity"] = "النسخة الرقمية تُطلب نسخةً واحدة.";
  if (format !== "print") return out;
  if (!filled(o.phone, 1)) out["phone"] = "رقم الهاتف مطلوب للشحن.";
  if (!o.governorate || !(governorates as readonly string[]).includes(o.governorate)) out["governorate"] = "يرجى اختيار المحافظة.";
  if (!filled(o.city, 2)) out["city"] = "يرجى كتابة المدينة أو المركز.";
  if (!filled(o.address, 8)) out["address"] = "يرجى كتابة العنوان بالتفصيل.";
  return out;
}

const rating = z.coerce.number({ invalid_type_error: "يرجى اختيار إجابة." }).int().min(1, "يرجى اختيار إجابة.").max(5, "يرجى اختيار إجابة.");

/** The anonymous post-program survey. `website` is a honeypot: people leave it empty, bots fill it. */
export const feedbackSchema = z.object({
  programId: z.string().refine((id) => programs.some((p) => p.id === id && !!p.cohortStart), "يرجى اختيار البرنامج."),
  ...(Object.fromEntries(AGREEMENT_ITEMS.map((i) => [i.id, rating])) as Record<(typeof AGREEMENT_ITEMS)[number]["id"], typeof rating>),
  outcomeBefore: rating,
  outcomeAfter: rating,
  distress: z.enum(["yes", "no"], { errorMap: () => ({ message: "يرجى اختيار إجابة." }) }),
  helped: optional(1000),
  improve: optional(1000),
  consent: z.literal(true, { errorMap: () => ({ message: "الموافقة مطلوبة للمتابعة." }) }),
  website: z.string().optional(),
});

/** A message or complaint from the contact page. `website` is a honeypot, as in the survey. */
export const contactSchema = z.object({
  kind: z.enum(CONTACT_KINDS.map((k) => k.id) as [string, ...string[]], { errorMap: () => ({ message: "يرجى اختيار نوع الرسالة." }) }),
  name: z.string().trim().min(2, "يرجى كتابة الاسم.").max(100),
  email,
  reference: optional(150),
  message: z.string().trim().min(10, "يرجى كتابة رسالتك (١٠ أحرف على الأقل).").max(3000, "الرسالة أطول من المسموح."),
  adult,
  consent: z.literal(true, { errorMap: () => ({ message: "الموافقة مطلوبة للمتابعة." }) }),
  website: z.string().optional(),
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
