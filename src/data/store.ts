import type { BookId } from "./books";
import type { Status } from "./site";

export type BookFormat = "digital" | "print";

export const BOOK_FORMATS: Record<BookFormat, { label: string; note: string }> = {
  digital: { label: "نسخة رقمية (PDF)", note: "تُرسل على بريدك الإلكتروني بعد تأكيد الدفع." },
  print: { label: "نسخة مطبوعة", note: "تُشحن داخل مصر بعد تأكيد الدفع، وتُضاف تكلفة الشحن حسب المحافظة." },
};

export const CURRENCY = "جنيه";

/**
 * Prices in Egyptian pounds. `null` means the owner has not set a price yet, and that format
 * cannot be ordered: the site never invents a price. The lifespan book is still being written.
 * The terms of use and refund policy are published at /terms (src/data/terms.ts): keep them in step with any price.
 */
export const bookPrices: Record<BookId, Record<BookFormat, number | null>> = {
  self: { digital: null, print: null },
  learning: { digital: null, print: null },
  major: { digital: null, print: null },
  career: { digital: null, print: null },
  marriage: { digital: null, print: null },
  parenting: { digital: null, print: null },
  emotional: { digital: null, print: null },
  lifespan: { digital: null, print: null },
};

export const UNPUBLISHED_BOOKS: readonly BookId[] = ["lifespan"];

export function bookPrice(id: BookId, format: BookFormat): number | null {
  if (UNPUBLISHED_BOOKS.includes(id)) return null;
  return bookPrices[id][format];
}

/** The formats of a book that can be ordered now, i.e. that have a price. */
export function orderableFormats(id: BookId): BookFormat[] {
  return (Object.keys(BOOK_FORMATS) as BookFormat[]).filter((f) => bookPrice(id, f) !== null);
}

export const MAX_PRINT_COPIES = 10;

/** Payment is arranged by hand after the order: nothing is charged on the site. */
export const PAYMENT_NOTE =
  "لا يتم أي دفع على الموقع. بعد استلام طلبك نراسلك على بريدك الإلكتروني بإجمالي المبلغ وتعليمات الدفع، ونرسل الكتاب بعد تأكيد الدفع. ويمكنك إلغاء الطلب واسترداد المبلغ كاملًا قبل الإرسال.";

/** Recorded versions of the guidance programs: not ready yet, so visitors can only register interest. */
export const RECORDED_PROGRAMS_STATUS: Status = "preparing";

export const governorates = [
  "القاهرة", "الجيزة", "الإسكندرية", "القليوبية", "الشرقية", "الدقهلية", "الغربية", "المنوفية", "البحيرة",
  "كفر الشيخ", "دمياط", "بورسعيد", "الإسماعيلية", "السويس", "شمال سيناء", "جنوب سيناء", "الفيوم", "بني سويف",
  "المنيا", "أسيوط", "سوهاج", "قنا", "الأقصر", "أسوان", "البحر الأحمر", "الوادي الجديد", "مطروح",
] as const;

export const formatPrice = (n: number) => `${n.toLocaleString("ar-EG")} ${CURRENCY}`;
