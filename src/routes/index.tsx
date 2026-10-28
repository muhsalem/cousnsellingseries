import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowLeft, BookOpen, Check, Compass, Lightbulb, Menu, Sprout, Users } from "lucide-react";
import { books, audiences, features, faqs, type Book, type BookId } from "@/data/books";
import { BookCover } from "@/components/BookCover";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

const TITLE = "سلسلة الإرشاد | افهم نفسك. تعلّم بوعي. اختر مستقبلك.";
const DESC =
  "سلسلة من سبعة كتب في الإرشاد النفسي والتعليمي والمهني والأسري: اكتشاف الذات، علم التعلّم، اختيار التخصص الدراسي، اختيار المهنة، الإرشاد الزواجي، الإرشاد الوالدي، والإرشاد الوجداني.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "ar_AR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  { href: "#top", label: "الرئيسية" },
  { href: "#books", label: "الكتب" },
  { href: "#about", label: "عن السلسلة" },
  { href: "#audience", label: "لمن هذه الكتب؟" },
  { href: "#faq", label: "الأسئلة الشائعة" },
];

const byId = (id: BookId) => books.find((b) => b.id === id)!;

function Index() {
  const [open, setOpen] = useState<Book | null>(null);
  return (
    <div dir="rtl" className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <About onOpen={setOpen} />
        <Books onOpen={setOpen} />
        <Journey />
        <Audience />
        <Features />
        <Quiz onOpen={setOpen} />
        <Faq />
        <FinalCta />
        <InterestForm />
      </main>
      <footer className="border-t border-border py-10 text-center text-sm text-muted-foreground">
        <p className="font-display font-bold text-primary">سلسلة الإرشاد</p>
        <p className="mt-1">مصدر للتثقيف والإرشاد والتطوير الذاتي، وليست بديلًا عن المختصين.</p>
      </footer>
      <BookDialog book={open} onClose={() => setOpen(null)} />
    </div>
  );
}

function Header() {
  const [menu, setMenu] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-extrabold text-primary">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-gold">
            <Sprout className="h-4 w-4" aria-hidden />
          </span>
          سلسلة الإرشاد
        </a>
        <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-7 text-sm lg:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-ink/80 transition-colors hover:text-primary focus-visible:text-primary">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild className="hidden sm:inline-flex">
            <a href="#books">اكتشف الكتب</a>
          </Button>
          <Sheet open={menu} onOpenChange={setMenu}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="فتح القائمة">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" dir="rtl" className="bg-background">
              <SheetTitle className="font-display text-primary">سلسلة الإرشاد</SheetTitle>
              <nav aria-label="قائمة الهاتف" className="mt-8 flex flex-col gap-1">
                {nav.map((n) => (
                  <a key={n.href} href={n.href} onClick={() => setMenu(false)} className="rounded-md px-3 py-3 hover:bg-muted">
                    {n.label}
                  </a>
                ))}
                <Button asChild className="mt-4">
                  <a href="#books" onClick={() => setMenu(false)}>اكتشف الكتب</a>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-primary text-primary-foreground">
      <svg aria-hidden className="absolute inset-0 h-full w-full opacity-[0.07]" preserveAspectRatio="none">
        <defs>
          <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M48 0H0V48" fill="none" stroke="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 md:py-28 lg:grid-cols-[1.05fr_1fr]">
        <div className="rise">
          <p className="eyebrow">سلسلة في الإرشاد النفسي والتعليمي والمهني والأسري</p>
          <h1 className="mt-5 text-4xl leading-[1.3] font-extrabold sm:text-5xl lg:text-6xl">
            افهم نفسك.
            <br />
            تعلّم بوعي.
            <br />
            <span className="text-gold">اختر مستقبلك.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg text-ivory/80">
            سبع محطات معرفية تساعدك على اكتشاف ذاتك، وفهم طريقة تعلّمك، واختيار تخصصك الدراسي، وبناء مسارك المهني، وفهم مشاعرك، وبناء علاقة زوجية وتربية قائمة على الوعي.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild variant="gold" size="lg">
              <a href="#books">اكتشف الكتب السبعة</a>
            </Button>
            <Button asChild variant="ivoryOutline" size="lg">
              <a href="#book-self">ابدأ رحلة اكتشاف الذات</a>
            </Button>
          </div>
        </div>
        <div className="mx-auto flex w-full max-w-xl items-end justify-center" aria-hidden>
          {books.map((b, i) => {
            const off = i - (books.length - 1) / 2;
            return (
              <div
                key={b.id}
                className="rise -mx-1.5 w-[14%]"
                style={{ animationDelay: `${0.1 * i + 0.2}s`, zIndex: 10 - Math.abs(off) }}
              >
                <div style={{ transform: `rotate(${off * 3}deg) translateY(${Math.abs(off) * 8 - 6}px)` }}>
                  <BookCover book={b} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SectionHead({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-extrabold text-primary sm:text-4xl">{title}</h2>
      {text && <p className="mt-5 text-lg text-muted-foreground">{text}</p>}
    </div>
  );
}

function About({ onOpen }: { onOpen: (b: Book) => void }) {
  return (
    <section id="about" className="section">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead
          eyebrow="عن السلسلة"
          title="رحلة واحدة، سبع محطات للنمو"
          text="لا تبدأ القرارات الدراسية والمهنية الجيدة من سؤال: ماذا أريد أن أعمل؟ بل تبدأ بأسئلة أعمق: من أنا؟ كيف أتعلم؟ ما الذي يناسبني؟ وكيف أختار الطريق الذي أستطيع تطوير نفسي من خلاله؟"
        />
        <ol className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {books.map((b) => (
            <li key={b.id}>
              <button onClick={() => onOpen(b)} className="group w-full text-right focus-visible:outline-none">
                <div className="mx-auto w-40 transition-transform duration-300 group-hover:-translate-y-1.5 group-focus-visible:-translate-y-1.5">
                  <BookCover book={b} />
                </div>
                <p className="mt-6 text-center font-display text-sm font-bold text-gold">المحطة {b.number.toLocaleString("ar-EG")}</p>
                <p className="text-center font-display text-lg font-bold text-primary group-focus-visible:underline">{b.shortTitle}</p>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Books({ onOpen }: { onOpen: (b: Book) => void }) {
  return (
    <section id="books" className="section bg-card">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead eyebrow="الكتب" title="سبعة كتب، لكل منها سؤاله" />
        <div className="mt-16 space-y-10">
          {books.map((b, i) => (
            <article
              id={`book-${b.id}`}
              key={b.id}
              className={`grid items-center gap-10 rounded-xl border border-border bg-background p-6 shadow-soft md:p-10 ${i % 2 ? "md:grid-cols-[1fr_220px]" : "md:grid-cols-[220px_1fr]"}`}
            >
              <div className={`mx-auto w-44 md:w-full md:max-w-[220px] ${i % 2 ? "md:order-2" : ""}`}>
                <BookCover book={b} />
              </div>
              <div>
                <p className="eyebrow">الكتاب {b.number.toLocaleString("ar-EG")}</p>
                <h3 className="mt-2 text-2xl font-extrabold text-primary sm:text-3xl">{b.title}</h3>
                <p className="mt-1 font-display text-lg text-sage">{b.tagline}</p>
                <p className="mt-4 text-ink/85">{b.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {b.topics.slice(0, 4).map((t) => (
                    <li key={t} className="rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground">{t}</li>
                  ))}
                  {b.topics.length > 4 && <li className="px-2 py-1 text-sm text-muted-foreground">+{(b.topics.length - 4).toLocaleString("ar-EG")} محاور</li>}
                </ul>
                <p className="mt-5 border-r-2 border-gold pr-4 text-sm text-muted-foreground">
                  <strong className="text-primary">الفائدة: </strong>
                  {b.benefit}
                </p>
                <Button className="mt-6" variant="outline" onClick={() => onOpen(b)}>
                  تفاصيل الكتاب <ArrowLeft />
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section className="section">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead eyebrow="خريطة الرحلة" title="مسار مقترح من سبع خطوات" />
        <ol className="relative mt-16 grid gap-10 md:grid-cols-3">
          <div aria-hidden className="absolute right-[12%] left-[12%] top-6 hidden border-t border-dashed border-gold md:block" />
          {books.map((b) => (
            <li key={b.id} className="relative text-center">
              <span className="relative mx-auto grid h-12 w-12 place-items-center rounded-full bg-primary font-display text-lg font-bold text-gold ring-8 ring-background">
                {b.number.toLocaleString("ar-EG")}
              </span>
              <h3 className="mt-5 text-xl font-bold text-primary">{b.step}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{b.title}</p>
            </li>
          ))}
        </ol>
        <p className="mx-auto mt-14 max-w-2xl rounded-lg bg-muted p-5 text-center text-muted-foreground">
          هذا الترتيب مسار مقترح فقط؛ يمكن قراءة كل كتاب بصورة مستقلة، والبدء بالكتاب الأقرب إلى احتياجك الحالي.
        </p>
      </div>
    </section>
  );
}

function Audience() {
  return (
    <section id="audience" className="section bg-secondary/60">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead eyebrow="لمن هذه الكتب؟" title="لكل قارئ نقطة بداية مختلفة" />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map((a) => (
            <article key={a.title} className="rounded-xl bg-card p-7 shadow-soft">
              <Users className="h-6 w-6 text-gold" aria-hidden />
              <h3 className="mt-4 text-lg font-bold text-primary">{a.title}</h3>
              <p className="mt-2 text-muted-foreground">{a.text}</p>
              <p className="mt-4 text-sm text-sage">
                الأقرب: {a.books.map((id) => byId(id).shortTitle).join("، ")}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="section">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead eyebrow="ما الذي يميز السلسلة؟" title="معرفة تتحول إلى وعي، ووعي يتحول إلى قرار" />
        <ul className="mt-14 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <li key={f.title} className="border-t border-border pt-5">
              <h3 className="font-bold text-primary">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-16 grid gap-8 rounded-2xl bg-primary p-8 text-primary-foreground md:grid-cols-[1fr_1.4fr] md:p-12">
          <div>
            <Lightbulb className="h-7 w-7 text-gold" aria-hidden />
            <h3 className="mt-3 text-2xl font-extrabold">من المعرفة إلى التطبيق</h3>
            <p className="mt-3 text-sm text-ivory/70">
              مكونات مقترحة لتطوير محتوى الكتب، وليست محتوى منشورًا مؤكدًا.
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-4">
            {["أوراق عمل", "تمارين تطبيقية", "قوائم مراجعة", "خطط عملية"].map((x) => (
              <li key={x} className="flex items-center gap-3 rounded-lg border border-ivory/15 p-4">
                <Check className="h-4 w-4 shrink-0 text-gold" aria-hidden /> {x}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Quiz({ onOpen }: { onOpen: (b: Book) => void }) {
  const [pick, setPick] = useState<BookId | null>(null);
  const rec = pick ? byId(pick) : null;
  return (
    <section className="section bg-card">
      <div className="mx-auto max-w-4xl px-5">
        <SectionHead eyebrow="نموذج من التجربة" title="ما الخطوة التي تحتاج إليها الآن؟" />
        <div role="radiogroup" aria-label="اختر احتياجك" className="mt-12 grid gap-3 sm:grid-cols-2">
          {books.map((b) => (
            <button
              key={b.id}
              role="radio"
              aria-checked={pick === b.id}
              onClick={() => setPick(b.id)}
              className="flex items-center gap-3 rounded-lg border border-border bg-background p-5 text-right transition-colors hover:border-gold focus-visible:outline-2 focus-visible:outline-ring aria-checked:border-primary aria-checked:bg-secondary"
            >
              <Compass className="h-5 w-5 shrink-0 text-gold" aria-hidden />
              {b.need}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          {rec && (
            <div key={rec.id} className="rise mt-8 grid items-center gap-6 rounded-xl border border-gold/50 bg-background p-6 sm:grid-cols-[110px_1fr]">
              <div className="mx-auto w-24 sm:w-full"><BookCover book={rec} /></div>
              <div>
                <p className="eyebrow">نقترح أن تبدأ بـ</p>
                <h3 className="mt-1 text-xl font-bold text-primary">{rec.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{rec.description}</p>
                <Button className="mt-4" size="sm" onClick={() => onOpen(rec)}>
                  تفاصيل الكتاب <ArrowLeft />
                </Button>
              </div>
            </div>
          )}
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground">
          أداة استكشافية أولية، وليست اختبارًا نفسيًا أو تقييمًا تشخيصيًا.
        </p>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="section">
      <div className="mx-auto max-w-3xl px-5">
        <SectionHead eyebrow="الأسئلة الشائعة" title="أسئلة قد تخطر لك" />
        <Accordion type="single" collapsible className="mt-12">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`q${i}`}>
              <AccordionTrigger className="text-right font-display text-base font-bold text-primary">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="bg-primary py-20 text-center text-primary-foreground">
      <div className="mx-auto max-w-2xl px-5">
        <BookOpen className="mx-auto h-8 w-8 text-gold" aria-hidden />
        <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">كل اختيار واعٍ يبدأ بسؤال جيد.</h2>
        <p className="mt-5 text-ivory/80">
          ابدأ بالكتاب الذي يعبّر عن احتياجك الحالي، واجعل رحلة المعرفة خطوة نحو فهم نفسك وتطوير مستقبلك.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild variant="gold" size="lg"><a href="#books">استكشف الكتب</a></Button>
          <Button asChild variant="ivoryOutline" size="lg"><a href="#interest">سجّل اهتمامك بالسلسلة</a></Button>
        </div>
      </div>
    </section>
  );
}

type Errs = { contact?: string; book?: string; role?: string; consent?: string };

const roles = ["طالب", "ولي أمر", "معلم أو مرشد", "خريج", "غير ذلك"];

function InterestForm() {
  const [errors, setErrors] = useState<Errs>({});
  const [done, setDone] = useState(false);
  const [consent, setConsent] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const contact = String(d.get("contact") || "").trim();
    const errs: Errs = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) errs.contact = "يرجى إدخال بريد إلكتروني صحيح.";
    if (!d.get("book")) errs.book = "يرجى اختيار كتاب.";
    if (!d.get("role")) errs.role = "يرجى اختيار صفتك.";
    if (!consent) errs.consent = "الموافقة مطلوبة للمتابعة.";
    setErrors(errs);
    if (Object.keys(errs).length === 0) setDone(true);
  }

  const selectCls =
    "h-10 w-full rounded-md border border-input bg-card px-3 text-sm focus-visible:outline-2 focus-visible:outline-ring";

  return (
    <section id="interest" className="section">
      <div className="mx-auto max-w-xl px-5">
        <SectionHead eyebrow="سجّل اهتمامك" title="كن أول من يعرف" />
        <p role="note" className="mt-6 rounded-md bg-muted p-3 text-center text-xs text-muted-foreground">
          نسخة تجريبية: النموذج غير متصل بخدمة استقبال بعد، ولن تُحفظ بياناتك أو تُرسل.
        </p>
        {done ? (
          <div role="status" className="rise mt-8 rounded-xl border border-gold/50 bg-card p-8 text-center">
            <Check className="mx-auto h-8 w-8 text-gold" aria-hidden />
            <p className="mt-3 font-display text-lg font-bold text-primary">تم التحقق من بياناتك بنجاح</p>
            <p className="mt-1 text-sm text-muted-foreground">هذه معاينة فقط؛ لم يتم إرسال البيانات لأن النموذج غير متصل بعد.</p>
            <Button variant="outline" className="mt-5" onClick={() => setDone(false)}>العودة للنموذج</Button>
          </div>
        ) : (
          <form noValidate onSubmit={submit} className="mt-8 space-y-5 rounded-xl bg-card p-6 shadow-soft sm:p-8">
            <div className="space-y-2">
              <Label htmlFor="name">الاسم (اختياري)</Label>
              <Input id="name" name="name" autoComplete="name" />
            </div>
            <Field id="contact" label="البريد الإلكتروني" error={errors.contact}>
              <Input id="contact" name="contact" type="email" dir="ltr" className="text-right" autoComplete="email" aria-invalid={!!errors.contact} aria-describedby="contact-err" />
            </Field>
            <Field id="book" label="الكتاب الأكثر اهتمامًا" error={errors.book}>
              <select id="book" name="book" defaultValue="" className={selectCls} aria-invalid={!!errors.book} aria-describedby="book-err">
                <option value="" disabled>اختر كتابًا</option>
                {books.map((b) => <option key={b.id} value={b.id}>{b.title}</option>)}
                <option value="all">السلسلة كاملة</option>
              </select>
            </Field>
            <Field id="role" label="صفتك" error={errors.role}>
              <select id="role" name="role" defaultValue="" className={selectCls} aria-invalid={!!errors.role} aria-describedby="role-err">
                <option value="" disabled>اختر</option>
                {roles.map((r) => <option key={r}>{r}</option>)}
              </select>
            </Field>
            <div>
              <div className="flex items-start gap-3">
                <Checkbox id="consent" checked={consent} onCheckedChange={(v) => setConsent(v === true)} aria-describedby="consent-err" className="mt-1" />
                <Label htmlFor="consent" className="leading-7 font-normal">
                  أوافق على استخدام بياناتي لغرض التواصل بشأن السلسلة فقط.
                </Label>
              </div>
              {errors.consent && <p id="consent-err" className="mt-1 text-sm text-destructive">{errors.consent}</p>}
            </div>
            <Button type="submit" className="w-full" size="lg">سجّل اهتمامي</Button>
          </form>
        )}
      </div>
    </section>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string | undefined; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && <p id={`${id}-err`} className="text-sm text-destructive">{error}</p>}
    </div>
  );
}

function BookDialog({ book, onClose }: { book: Book | null; onClose: () => void }) {
  return (
    <Dialog open={!!book} onOpenChange={(o) => !o && onClose()}>
      <DialogContent dir="rtl" className="max-h-[90vh] overflow-y-auto bg-background sm:max-w-2xl">
        {book && (
          <>
            <DialogHeader className="text-right sm:text-right">
              <p className="eyebrow">الكتاب {book.number.toLocaleString("ar-EG")}</p>
              <DialogTitle className="font-display text-2xl text-primary">{book.title}</DialogTitle>
              <DialogDescription className="text-sage">{book.tagline}</DialogDescription>
            </DialogHeader>
            <div className="grid gap-6 sm:grid-cols-[150px_1fr]">
              <div className="mx-auto w-32 sm:w-full"><BookCover book={book} /></div>
              <div>
                <p>{book.description}</p>
                <h4 className="mt-5 font-bold text-primary">المحاور</h4>
                <ul className="mt-2 space-y-1.5 text-sm">
                  {book.topics.map((t) => (
                    <li key={t} className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden />{t}</li>
                  ))}
                </ul>
                <h4 className="mt-5 font-bold text-primary">الفائدة العملية</h4>
                <p className="mt-1 text-sm text-muted-foreground">{book.benefit}</p>
                <Button asChild className="mt-6" onClick={onClose}>
                  <a href="#interest">سجّل اهتمامك بهذا الكتاب</a>
                </Button>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
