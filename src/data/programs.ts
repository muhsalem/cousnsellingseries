import { books, type BookId } from "./books";

export interface Program {
  id: BookId;
  title: string;
  cohortStart: string; // ISO date of the next cohort
  weeks: number;
  forWho: string;
  /** What a participant should gain; the feedback survey asks about it before and after. */
  outcome: string;
}

const meta: Record<BookId, { cohortStart: string; forWho: string; outcome: string }> = {
  self: { cohortStart: "2027-01-09", forWho: "لكل من يريد صورة أوضح عن قيمه واهتماماته ونقاط قوته.", outcome: "وضوح صورتك عن قيمك واهتماماتك ونقاط قوتك" },
  learning: { cohortStart: "2027-01-16", forWho: "للطلاب والمتعلمين الذين يريدون مذاكرة أكثر فاعلية.", outcome: "قدرتك على تنظيم مذاكرتك والتعلّم بفاعلية" },
  major: { cohortStart: "2027-01-23", forWho: "لطلاب المرحلة الثانوية وأولياء أمورهم قبل قرار التخصص.", outcome: "استعدادك لاختيار تخصص دراسي عن وعي" },
  career: { cohortStart: "2027-01-30", forWho: "للخريجين ولمن يفكر في تغيير مساره المهني.", outcome: "وضوح خطتك لمسارك المهني" },
  marriage: { cohortStart: "2027-02-13", forWho: "للمقبلين على الزواج وللأزواج.", outcome: "مهارات التواصل وإدارة الخلاف في علاقتك الزوجية" },
  parenting: { cohortStart: "2027-02-20", forWho: "للآباء والأمهات والمربين.", outcome: "ثقتك بأساليبك في تربية أبنائك" },
  emotional: { cohortStart: "2027-02-06", forWho: "لمن يريد فهم مشاعره والتعامل معها بوعي.", outcome: "فهمك لمشاعرك وقدرتك على التعامل معها" },
  lifespan: { cohortStart: "", forWho: "للأفراد والأسر والمربين المهتمين بفهم النمو واحتياجات المراحل العمرية. البرنامج ومواعيده قيد الإعداد.", outcome: "فهمك لاحتياجات المراحل العمرية" },
};

export const PROGRAM_FORMAT = "عبر الإنترنت · لقاء أسبوعي جماعي مدته ٩٠ دقيقة · مجانًا";

/** Shown on the academy page; the booking consent refers to them. */
export const GROUP_RULES = [
  { title: "سرية ما يُقال", text: "ما يشاركه الآخرون في اللقاء يبقى داخله. لا تنقل قصص المشاركين أو أسماءهم خارج المجموعة." },
  { title: "المشاركة اختيارية", text: "يمكنك الاستماع دون حديث، وتجاوز أي تمرين لا ترتاح له، دون أن تُطالب بتبرير." },
  { title: "لا تسجيل دون موافقة", text: "لا تُسجَّل اللقاءات المباشرة إلا بعد إعلام المشاركين وموافقتهم، ولا يسجّلها المشاركون بأنفسهم." },
  { title: "الاحترام قبل النصيحة", text: "نستمع دون حكم أو سخرية، ولا نفرض آراءنا على تجارب الآخرين." },
  { title: "حدود السرية", text: "إذا ظهر خطر جدي على حياة أحد أو سلامته، فقد يتواصل الميسّر معه بصورة فردية لتوجيهه إلى المساعدة المناسبة." },
  { title: "برنامج تثقيفي لا علاجي", text: "اللقاءات لا تغني عن العلاج النفسي. قد يقترح الميسّر على مشارك طلب مساعدة فردية متخصصة إذا رأى حاجته إليها." },
] as const;

/**
 * Two screening questions before booking a group program. The answers guide the visitor only:
 * they are never sent or stored, because they are health data.
 */
export const SCREENING = {
  crisis: {
    question: "هل تمر حاليًا بأزمة نفسية أو ضيق شديد يصعب عليك التعامل معه؟",
    yes: "البرامج الجماعية تثقيفية ولا تناسب وقت الأزمة. ننصحك بالتواصل أولًا مع طبيب نفسي أو معالج مرخّص، وإن كنت في خطر أو تفكر في إيذاء نفسك فتواصل فورًا مع خدمات الطوارئ أو توجّه إلى أقرب مستشفى. يمكنك الحجز إن رأيت ذلك مناسبًا.",
  },
  treatment: {
    question: "هل تتلقى حاليًا علاجًا نفسيًا أو دوائيًا؟",
    yes: "نقترح أن تخبر معالجك أو طبيبك بمشاركتك في البرنامج، فالبرنامج لا يغني عن العلاج ولا يتعارض معه.",
  },
} as const;

export const programs: Program[] = books.map((b) => ({
  id: b.id,
  title: b.id === "lifespan" ? b.title : `برنامج ${b.shortTitle}`,
  weeks: b.id === "lifespan" ? 0 : 4,
  ...meta[b.id],
}));

export const programById = (id: string) => programs.find((p) => p.id === id);
