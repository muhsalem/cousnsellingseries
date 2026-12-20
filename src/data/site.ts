// Single source for the institution's name and structure; pages read from here.
export const ORG = {
  name: "سوية",
  shortName: "مركز سوية",
  fullName: "مركز سوية للإرشاد النفسي",
  tagline: "إرشاد نفسي وتربوي ومهني وأسري",
  author: "محمد سعيد سالم",
  authorBio: "كاتب، وخريج كلية التربية – جامعة القاهرة.",
} as const;

export type Status = "available" | "preparing";

export const nav = [
  { to: "/", label: "الرئيسية" },
  { to: "/services", label: "الخدمات الإرشادية" },
  { to: "/library", label: "المكتبة" },
  { to: "/academy", label: "الأكاديمية" },
  { to: "/events", label: "الفعاليات المباشرة" },
  { to: "/videos", label: "الفيديو" },
  { to: "/partners", label: "الشراكات والاعتمادات" },
  { to: "/about", label: "عن المركز" },
  { to: "/contact", label: "تواصل معنا" },
] as const;

export const pillars: { to: (typeof nav)[number]["to"]; title: string; text: string; status: Status }[] = [
  { to: "/services", title: "الخدمات الإرشادية", text: "عشرة مجالات إرشادية: نفسي، أسري، تربوي، مهني، وغيرها، بحدود مهنية واضحة.", status: "preparing" },
  { to: "/library", title: "المكتبة الرقمية", text: "سلسلة الإرشاد في ثمانية كتب، ومنها الإرشاد والنمو الإنساني عبر مراحل العمر، وتتبعها الأدلة والملخصات العلمية.", status: "available" },
  { to: "/academy", title: "الأكاديمية", text: "برنامج إرشادي تطبيقي لكل كتاب، مع حجز مقعد في الدورة القادمة.", status: "available" },
  { to: "/events", title: "الفعاليات المباشرة", text: "محاضرات وندوات وورش عمل مباشرة مع تسجيل مسبق.", status: "preparing" },
  { to: "/videos", title: "مركز الفيديو", text: "محاضرات وشروحات وسلاسل تعليمية مصنّفة حسب التخصص.", status: "preparing" },
  { to: "/partners", title: "الشراكات والاعتمادات", text: "الاعتمادات التي يسعى إليها المركز، وأنواع الشراكات المستهدفة، واقتراح شراكة.", status: "preparing" },
  { to: "/about", title: "عن المركز", text: "الرؤية، والوحدات التسع، والمؤلف، والميثاق الأخلاقي.", status: "available" },
];

export const centers = [
  { title: "وحدة الإرشاد النفسي", text: "دعم الفرد في فهم ذاته ومشاعره والتعامل مع ضغوط الحياة." },
  { title: "وحدة الإرشاد التربوي والأكاديمي", text: "تحسين التعلّم واختيار المسار الدراسي." },
  { title: "وحدة الإرشاد المهني والوظيفي", text: "استكشاف المهن والتخطيط للمسار المهني." },
  { title: "وحدة الإرشاد الأسري", text: "الإرشاد الزواجي والوالدي وبناء علاقات أسرية سوية." },
  { title: "الأكاديمية التعليمية والتدريبية", text: "برامج تثقيفية للجمهور وبرامج تأهيل للممارسين." },
  { title: "المكتبة الرقمية", text: "كتب وأدلة وملخصات علمية." },
  { title: "وحدة الإنتاج الإعلامي والتوعوي", text: "فيديوهات ومواد توعوية مبسطة." },
  { title: "وحدة البحوث والدراسات", text: "مراجعات علمية وممارسات مبنية على الأدلة." },
  { title: "وحدة تأهيل وتطوير المرشدين", text: "تطوير مهني مستمر للمرشدين وفق أخلاقيات المهنة." },
];

export const services = [
  { title: "الإرشاد النفسي", text: "مساحة لفهم ما تمر به وتنمية مهارات التعامل مع الضغوط." },
  { title: "الإرشاد الأسري والزوجي", text: "تحسين التواصل وإدارة الخلافات داخل الأسرة." },
  { title: "إرشاد الأطفال والمراهقين", text: "دعم النمو والسلوك بمشاركة الوالدين وموافقتهم." },
  { title: "الإرشاد التربوي", text: "مساندة المعلمين والأسر في المواقف التربوية." },
  { title: "الإرشاد الأكاديمي", text: "عادات التعلّم واختيار التخصص الدراسي." },
  { title: "الإرشاد المهني", text: "استكشاف المهن واتخاذ القرار المهني." },
  { title: "اكتشاف الذات", text: "التعرّف على القيم والاهتمامات ونقاط القوة." },
  { title: "التوجيه الشخصي", text: "تحديد الأهداف ومتابعة خطة النمو الشخصي." },
  { title: "تطوير المهارات الحياتية", text: "التواصل، وإدارة الوقت، واتخاذ القرار." },
  { title: "التوجيه الروحي والقيمي", text: "ربط الاختيارات اليومية بالقيم والمعنى، بما يحترم معتقد المستفيد وخلفيته دون فرض توجّه معيّن." },
];

export const sessionFormats = [
  "جلسات فردية",
  "جلسات جماعية",
  "جلسات أسرية",
  "جلسات عن بُعد",
  "برامج إرشادية ممتدة",
  "متابعة المستفيدين",
  "خطط النمو الشخصي",
];

export const boundaries = [
  { title: "الإرشاد", text: "يساعد الأصحاء على الفهم والنمو واتخاذ القرار والتعامل مع صعوبات الحياة اليومية. هذا ما يقدمه المركز." },
  { title: "العلاج النفسي", text: "يتعامل مع الاضطرابات النفسية على يد معالج مرخّص. لا يقدمه المركز، ويُحيل إليه عند الحاجة." },
  { title: "الطب النفسي", text: "تشخيص طبي وعلاج دوائي على يد طبيب نفسي. خارج نطاق المركز تمامًا." },
];

export const shelves = [
  { title: "الأدلة والكتيبات", items: ["التعامل مع الضغوط", "اكتشاف الذات", "اختيار التخصص", "التربية الإيجابية", "تحسين العلاقات", "دفاتر العمل والتطبيقات"] },
  { title: "الملخصات العلمية", items: ["ملخصات الكتب", "مراجعات الدراسات", "أوراق بحثية مبسطة", "الممارسات المبنية على الأدلة"] },
];

export const videoKinds = [
  "محاضرات علمية",
  "فيديوهات توعوية قصيرة",
  "شروحات نفسية وتربوية",
  "دورات مسجلة",
  "مقابلات مع الخبراء",
  "حلقات نقاشية",
  "سلاسل تعليمية متخصصة",
  "ورش عمل مسجلة",
];

export const eventKinds = [
  "المحاضرات المباشرة",
  "الندوات النفسية",
  "اللقاءات مع الخبراء",
  "ورش العمل",
  "مجموعات التعلّم",
  "المناقشات الجماعية",
  "اللقاءات التوعوية للأسر",
  "الندوات المهنية والأكاديمية",
];

export const practitionerPrograms = [
  "أساسيات الإرشاد النفسي",
  "مهارات المقابلة الإرشادية",
  "مهارات الاستماع الفعّال",
  "الإرشاد المتمركز حول الإنسان",
  "الإرشاد المعرفي السلوكي ضمن حدود التأهيل",
  "الإرشاد التربوي",
  "الإرشاد المهني",
  "أخلاقيات المهنة",
  "القياس والتقويم",
];

export const principles = [
  { title: "خصوصية البيانات", text: "لا نجمع إلا ما يلزم للتواصل، ولا نبيعه ولا نشاركه لأغراض تسويقية. تُحفظ البيانات لدى مزوّدي استضافة تقنية يعملون لصالح المركز، ونحذفها بعد سنة من آخر تواصل، ويمكنك طلب الاطلاع عليها أو تصحيحها أو حذفها من صفحة التواصل. التفاصيل في سياسة الخصوصية." },
  { title: "الموافقة المستنيرة", text: "يعرف المستفيد طبيعة الخدمة وحدودها قبل أن يبدأ." },
  { title: "سرية الجلسات", text: "الجلسات الإرشادية الخاصة لا تُسجَّل تلقائيًا ولا تُنشر." },
  { title: "حماية الأطفال", text: "خدمات من هم دون الثامنة عشرة تتم بموافقة ولي الأمر ومشاركته." },
  { title: "الملكية الفكرية", text: "حقوق الكتب والمواد محفوظة لأصحابها، ولا يُتاح للتحميل إلا المسموح به." },
  { title: "الشهادات", text: "شهادات البرامج التثقيفية شهادات حضور، وليست ترخيصًا لمزاولة المهنة." },
];

export const phases = [
  { title: "موقع المركز والمكتبة وحجز برامج الأكاديمية", status: "available" as Status },
  { title: "حسابات الأعضاء ومستويات العضوية", status: "preparing" as Status },
  { title: "حجز الجلسات الإرشادية والدفع الإلكتروني", status: "preparing" as Status },
  { title: "مكتبة الفيديو والفعاليات المباشرة", status: "preparing" as Status },
  { title: "المساعد الذكي لاقتراح المحتوى وخطط التعلّم", status: "preparing" as Status },
  { title: "لوحات التحكم والنسخة الإنجليزية", status: "preparing" as Status },
];

/** "target" = the centre is working towards it; never shown as granted. Only the owner can confirm "granted". */
export type AccreditationStatus = "target" | "applied" | "granted" | "preparing";

/** "membership" = belonging to a professional body; it is not accreditation and is labelled as such. */
export type CredentialKind = "accreditation" | "membership";

export const accreditations: { id: string; title: string; latin?: string; text: string; status: AccreditationStatus; kind?: CredentialKind }[] = [
  { id: "license", title: "ترخيص مزاولة النشاط", text: "بيانات الترخيص والجهة المانحة تُنشر هنا عند توفرها.", status: "preparing" },
  {
    id: "iac",
    title: "عضوية الرابطة الدولية للإرشاد",
    latin: "International Association for Counselling (IAC)",
    text: "رابطة دولية تضم جمعيات ومؤسسات وخدمات إرشاد. العضوية فيها ليست اعتمادًا ولا ترخيصًا. يعمل المركز على الانضمام إليها، ولم تكتمل العضوية بعد.",
    status: "target",
    kind: "membership",
  },
  { id: "programs", title: "اعتماد البرامج التدريبية", text: "الجهات المعتمِدة لبرامج الأكاديمية وشهاداتها تُنشر هنا عند توفرها.", status: "preparing" },
  { id: "counselors", title: "مؤهلات المرشدين وتراخيصهم", text: "مؤهلات كل مرشد وترخيصه تُنشر مع ملفه قبل فتح حجز الجلسات.", status: "preparing" },
  { id: "review", title: "المراجعة العلمية للمحتوى", text: "أسماء المراجعين العلميين للكتب والبرامج تُنشر بعد اكتمال المراجعة.", status: "preparing" },
];

export const partnershipKinds = [
  { title: "الجامعات وكليات التربية وعلم النفس", text: "تدريب ميداني للطلاب، ومراجعة علمية، وبحوث مشتركة." },
  { title: "المدارس والمؤسسات التعليمية", text: "برامج توعوية للطلاب والمعلمين وأولياء الأمور." },
  { title: "الجمعيات الأهلية والمبادرات المجتمعية", text: "وصول البرامج التثقيفية إلى فئات أوسع." },
  { title: "جهات الإحالة المرخّصة", text: "معالجون وأطباء نفسيون مرخّصون نُحيل إليهم ما يتجاوز حدود الإرشاد." },
  { title: "جهات العمل", text: "برامج الإرشاد المهني والمهارات الحياتية للعاملين." },
];

/** Shown in the footer; what the site does for accessibility, without claiming a formal audit. */
export const ACCESSIBILITY =
  "نراعي في الموقع: الكتابة من اليمين إلى اليسار، وعناوين واضحة لكل حقل في النماذج، ورسائل أخطاء تقرؤها برامج قراءة الشاشة، وإمكانية التنقل بلوحة المفاتيح. لم يخضع الموقع بعد لتدقيق رسمي لإمكانية الوصول. إن واجهتك صعوبة في استخدام أي جزء منه، فأخبرنا من صفحة التواصل.";

/** The centre's commitment for a first reply to a contact message or complaint. */
export const CONTACT_RESPONSE = "خلال ثلاثة أيام عمل";

/** What a visitor can write about on the contact page; `id` is stored with the message. */
export const CONTACT_KINDS = [
  { id: "inquiry", label: "استفسار" },
  { id: "complaint", label: "شكوى" },
  { id: "data", label: "طلب بشأن بياناتي (اطلاع أو تصحيح أو حذف)" },
  { id: "accessibility", label: "صعوبة في استخدام الموقع" },
  { id: "suggestion", label: "اقتراح" },
] as const;
export type ContactKind = (typeof CONTACT_KINDS)[number]["id"];

/** How a complaint is handled, shown on the contact page. Only what the centre has committed to. */
export const COMPLAINT_STEPS = [
  { title: "الاستلام", text: `نرد على بريدك ${CONTACT_RESPONSE} لنؤكد وصول الشكوى، وقد نسألك عن تفاصيل تساعدنا على فهمها.` },
  { title: "المراجعة", text: "نراجع ما حدث بجدية ودون انحياز، ويتولّاها قدر الإمكان شخص لم يكن طرفًا فيما تشكو منه. إن احتاجت المراجعة وقتًا أطول، أخبرناك بالموعد المتوقع." },
  { title: "الرد بالنتيجة", text: "نكتب لك ما توصّلنا إليه وما سنفعله، ومنه الاعتذار أو التصحيح أو تغيير طريقة العمل عند الحاجة." },
  { title: "إن لم يُرضِك الرد", text: "يمكنك الرد على رسالتنا وطلب إعادة النظر، وسنوضح لك ما يمكن فعله بعد ذلك." },
] as const;

/** Sensitive details have no place in free-text fields; shown under them. */
export const NO_SENSITIVE_DATA = "لا تكتب هنا معلومات صحية أو نفسية أو تفاصيل شخصية حساسة.";

export const EMERGENCY =
  "هذه المنصة لا تقدم خدمات طوارئ. إذا كنت في خطر أو تفكر في إيذاء نفسك، فتواصل فورًا مع خدمات الطوارئ في بلدك أو توجّه إلى أقرب مستشفى.";

const MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
const arDigits = (s: string) => s.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩".charAt(Number(d)));

/** Formats an ISO date (YYYY-MM-DD) in Arabic without relying on the runtime's locale data. */
export function formatDateAr(iso: string): string {
  const [y = "", m = "1", d = "1"] = iso.split("-");
  return `${arDigits(String(Number(d)))} ${MONTHS[Number(m) - 1] ?? ""} ${arDigits(y)}`;
}
