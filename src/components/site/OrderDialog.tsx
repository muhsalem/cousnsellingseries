import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Book } from "@/data/books";
import { BOOK_FORMATS, bookPrice, formatPrice, governorates, MAX_PRINT_COPIES, orderableFormats, PAYMENT_NOTE, type BookFormat } from "@/data/store";
import { fieldErrors, orderRuleErrors, orderSchema } from "@/lib/forms.schema";
import { submitOrder } from "@/lib/forms.functions";
import { CheckField, Field, PrivacyLink, TermsLink, selectCls } from "./Section";

export function OrderDialog({ book, onClose }: { book: Book | null; onClose: () => void }) {
  return (
    <Dialog open={!!book} onOpenChange={(o) => !o && onClose()}>
      <DialogContent dir="rtl" className="max-h-[90vh] overflow-y-auto bg-background sm:max-w-lg">
        {book && <OrderForm key={book.id} book={book} onClose={onClose} />}
      </DialogContent>
    </Dialog>
  );
}

function OrderForm({ book, onClose }: { book: Book; onClose: () => void }) {
  const formats = orderableFormats(book.id);
  const [format, setFormat] = useState<BookFormat | undefined>(formats.length === 1 ? formats[0] : undefined);
  const [quantity, setQuantity] = useState(1);
  const [adult, setAdult] = useState(false);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failed, setFailed] = useState(false);
  const send = useMutation({ mutationFn: useServerFn(submitOrder) });
  const done = send.data?.ok === true;
  const print = format === "print";
  const unit = format ? bookPrice(book.id, format) : null;

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const input = {
      bookId: book.id,
      format: format ?? "",
      quantity: print ? quantity : 1,
      fullName: String(d.get("fullName") ?? ""),
      email: String(d.get("email") ?? ""),
      phone: String(d.get("phone") ?? ""),
      governorate: print ? String(d.get("governorate") ?? "") : "",
      city: print ? String(d.get("city") ?? "") : "",
      address: print ? String(d.get("address") ?? "") : "",
      adult,
      consent,
    };
    const parsed = orderSchema.safeParse(input);
    setFailed(false);
    // Field errors first; the format rules only run in the schema once every field is valid.
    if (!parsed.success) return setErrors({ ...orderRuleErrors(input), ...fieldErrors(parsed.error) });
    setErrors({});
    send.mutate({ data: parsed.data }, { onSuccess: (r) => setFailed(!r.ok), onError: () => setFailed(true) });
  }

  return (
    <>
      <DialogHeader className="text-right sm:text-right">
        <p className="eyebrow">طلب شراء كتاب</p>
        <DialogTitle className="font-display text-2xl text-primary">{book.title}</DialogTitle>
        <DialogDescription>{PAYMENT_NOTE}</DialogDescription>
      </DialogHeader>
      {done ? (
        <div role="status" className="rise rounded-xl border border-gold/50 bg-card p-8 text-center">
          <Check className="mx-auto h-8 w-8 text-gold" aria-hidden />
          <p className="mt-3 font-display text-lg font-bold text-primary">تم استلام طلبك</p>
          <p className="mt-1 text-sm text-muted-foreground">سنراسلك على بريدك الإلكتروني بإجمالي المبلغ وتعليمات الدفع. لم يُخصم منك أي مبلغ.</p>
          <Button variant="outline" className="mt-5" onClick={onClose}>إغلاق</Button>
        </div>
      ) : (
        <form noValidate onSubmit={submit} className="space-y-4">
          <fieldset aria-describedby="format-err">
            <legend className="text-sm font-medium">الصيغة</legend>
            <div className="mt-2 grid gap-2">
              {formats.map((f) => (
                <label key={f} className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 ${format === f ? "border-primary bg-card" : "border-border"}`}>
                  <input type="radio" name="format" value={f} checked={format === f} onChange={() => setFormat(f)} className="mt-1.5 accent-primary" />
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-medium text-primary">{BOOK_FORMATS[f].label}</span>
                      <span className="text-sm font-bold">{formatPrice(bookPrice(book.id, f) ?? 0)}</span>
                    </span>
                    <span className="block text-xs text-muted-foreground">{BOOK_FORMATS[f].note}</span>
                  </span>
                </label>
              ))}
            </div>
            {errors["format"] && <p id="format-err" className="mt-1 text-sm text-destructive">{errors["format"]}</p>}
          </fieldset>
          {print && (
            <Field id="quantity" label="عدد النسخ" error={errors["quantity"]}>
              <Input id="quantity" name="quantity" type="number" min={1} max={MAX_PRINT_COPIES} value={quantity} onChange={(e) => setQuantity(Number(e.target.value) || 1)} dir="ltr" className="w-28 text-right" aria-invalid={!!errors["quantity"]} aria-describedby="quantity-err" />
            </Field>
          )}
          <Field id="o-fullName" label="الاسم" error={errors["fullName"]}>
            <Input id="o-fullName" name="fullName" autoComplete="name" aria-invalid={!!errors["fullName"]} aria-describedby="o-fullName-err" />
          </Field>
          <Field id="o-email" label="البريد الإلكتروني" error={errors["email"]}>
            <Input id="o-email" name="email" type="email" dir="ltr" className="text-right" autoComplete="email" aria-invalid={!!errors["email"]} aria-describedby="o-email-err" />
          </Field>
          <Field id="o-phone" label={print ? "رقم الهاتف" : "رقم الهاتف (اختياري)"} error={errors["phone"]}>
            <Input id="o-phone" name="phone" type="tel" dir="ltr" className="text-right" autoComplete="tel" aria-invalid={!!errors["phone"]} aria-describedby="o-phone-err" />
          </Field>
          {print && (
            <>
              <Field id="governorate" label="المحافظة" error={errors["governorate"]}>
                <select id="governorate" name="governorate" defaultValue="" className={selectCls} aria-invalid={!!errors["governorate"]} aria-describedby="governorate-err">
                  <option value="" disabled>اختر</option>
                  {governorates.map((g) => <option key={g}>{g}</option>)}
                </select>
              </Field>
              <Field id="city" label="المدينة أو المركز" error={errors["city"]}>
                <Input id="city" name="city" autoComplete="address-level2" aria-invalid={!!errors["city"]} aria-describedby="city-err" />
              </Field>
              <Field id="address" label="العنوان بالتفصيل" error={errors["address"]}>
                <Textarea id="address" name="address" rows={2} maxLength={300} autoComplete="street-address" aria-invalid={!!errors["address"]} aria-describedby="address-err" />
              </Field>
            </>
          )}
          {unit !== null && (
            <p className="rounded-lg bg-muted p-3 text-sm">
              ثمن الكتاب: <strong>{formatPrice(unit * (print ? quantity : 1))}</strong>
              {print && " · تُضاف تكلفة الشحن وتُرسل إليك مع تعليمات الدفع."}
            </p>
          )}
          <CheckField id="o-adult" label="عمري ١٨ سنة أو أكثر." checked={adult} onChange={setAdult} error={errors["adult"]} />
          <CheckField
            id="o-consent"
            label={<>أوافق على <TermsLink /> و<TermsLink hash="refunds">سياسة الإلغاء والاسترداد</TermsLink>، وعلى استخدام بياناتي {print ? "لتنفيذ الطلب وشحنه والتواصل بشأنه فقط" : "لتنفيذ الطلب والتواصل بشأنه فقط"} وفق <PrivacyLink />.</>}
            checked={consent}
            onChange={setConsent}
            error={errors["consent"]}
          />
          {failed && <p role="alert" className="text-sm text-destructive">تعذّر إرسال الطلب الآن. حاول مرة أخرى بعد قليل.</p>}
          <Button type="submit" className="w-full" size="lg" disabled={send.isPending}>
            {send.isPending ? "جارٍ الإرسال…" : "أرسل الطلب"}
          </Button>
        </form>
      )}
    </>
  );
}
