/**
 * The post-program survey. Anonymous: it asks for no name, email or health details. Ratings use a
 * 1–5 scale; the before/after pair is a retrospective self-rating of the program's own outcome, so
 * one survey after the last session can still show perceived change.
 */
export const AGREEMENT_ITEMS = [
  { id: "clarity", text: "كان محتوى البرنامج واضحًا ومنظمًا." },
  { id: "usefulness", text: "أستطيع تطبيق ما تعلّمته في حياتي اليومية." },
  { id: "facilitator", text: "أدار الميسّر اللقاءات باحترام وكفاءة." },
  { id: "safety", text: "شعرت بالأمان في المجموعة، وبأن خصوصيتي محترمة." },
  { id: "recommend", text: "أنصح غيري بهذا البرنامج." },
] as const;

export type AgreementId = (typeof AGREEMENT_ITEMS)[number]["id"];

export const AGREEMENT_SCALE = ["لا أوافق إطلاقًا", "لا أوافق", "محايد", "أوافق", "أوافق تمامًا"] as const;
export const LEVEL_SCALE = ["ضعيف جدًا", "ضعيف", "متوسط", "جيد", "ممتاز"] as const;

/** Asked because a group can stir up distress; the answer is anonymous, so it guides the centre, not a follow-up. */
export const DISTRESS_QUESTION = "هل مررت أثناء البرنامج بضيق احتجت فيه إلى مساندة ولم تجدها؟";
export const DISTRESS_GUIDANCE =
  "نأسف لذلك، وسنراجع طريقة المساندة في برامجنا. إن كان الضيق مستمرًا فننصحك بالتواصل مع مختص نفسي مرخّص، وإن كنت في خطر فتواصل فورًا مع خدمات الطوارئ أو توجّه إلى أقرب مستشفى.";
