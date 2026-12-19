import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Check, Lightbulb, Users } from "lucide-react";
import { books, audiences, features, faqs, type Book, type BookId } from "@/data/books";
import { ORG, shelves } from "@/data/site";
import { BookCover } from "@/components/BookCover";
import { BookDialog } from "@/components/site/BookDialog";
import { OrderDialog } from "@/components/site/OrderDialog";
import { BOOK_FORMATS, bookPrice, formatPrice, orderableFormats, UNPUBLISHED_BOOKS } from "@/data/store";
import { InterestForm } from "@/components/site/InterestForm";
import { PageHero, SectionHead, StatusBadge } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/library")({
  head: () => ({
    meta: [
      { title: `المكتبة الرقمية | ${ORG.name}` },
      { name: "description", content: "سلسلة الإرشاد في ثمانية كتب: اكتشاف الذات، علم التعلّم، اختيار التخصص، اختيار المهنة، والإرشاد الزواجي والوالدي والوجداني والنمو الإنساني عبر مراحل العمر." },
      { property: "og:title", content: `المكتبة الرقمية | ${ORG.name}` },
      { property: "og:description", content: "سلسلة الإرشاد في ثمانية كتب: اكتشاف الذات، علم التعلّم، اختيار التخصص، اختيار المهنة، والإرشاد الزواجي والوالدي والوجداني والنمو الإنساني عبر مراحل العمر." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Library,
});

const byId = (id: BookId) => books.find((b) => b.id === id)!;

function Library() {
  const [open, setOpen] = useState<Book | null>(null);
  const [ordering, setOrdering] = useState<Book | null>(null);
  const order = (b: Book) => {
    setOpen(null);
    setOrdering(b);
  };
  return (
    <>
      <PageHero
        eyebrow="المكتبة الرقمية"
        title="سلسلة الإرشاد: ثمانية كتب"
        text="كتب تبني على بعضها في رحلة متدرجة: من فهم الذات إلى التعلّم واختيار التخصص والمهنة، ثم المشاعر والزواج والتربية والنمو الإنساني عبر مراحل العمر."
      />
      <Books onOpen={setOpen} onOrder={order} />
      <Journey />
      <Audience />
      <Features />
      <Shelves />
      <Faq />
      <InterestForm
        title="كن أول من يعرف بصدور الكتب"
        topics={[...books.map((b) => ({ value: b.id, label: b.title })), { value: "all", label: "السلسلة كاملة" }]}
      />
      <BookDialog book={open} onClose={() => setOpen(null)} onOrder={order} />
      <OrderDialog book={ordering} onClose={() => setOrdering(null)} />
    </>
  );
}

function Shelves() {
  return (
    <section className="section bg-card">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead eyebrow="رفوف قادمة" title="أدلة وملخصات علمية" text="أقسام تُضاف إلى المكتبة تباعًا مع البحث والتصنيف والقراءة داخل المنصة." />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {shelves.map((s) => (
            <article key={s.title} className="rounded-xl border border-border bg-background p-7">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-bold text-primary">{s.title}</h3>
                <StatusBadge status="preparing" />
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {s.items.map((i) => (
                  <li key={i} className="rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground">{i}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function BookPrices({ book }: { book: Book }) {
  const formats = orderableFormats(book.id);
  if (formats.length === 0)
    return <p className="mt-5 text-sm text-muted-foreground">النسختان الرقمية والمطبوعة: يُفتح الطلب عند إعلان السعر.</p>;
  return (
    <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-sm">
      {formats.map((f) => (
        <li key={f}>
          {BOOK_FORMATS[f].label}: <strong className="text-primary">{formatPrice(bookPrice(book.id, f) ?? 0)}</strong>
        </li>
      ))}
    </ul>
  );
}

function Books({ onOpen, onOrder }: { onOpen: (b: Book) => void; onOrder: (b: Book) => void }) {
  return (
    <section id="books" className="section bg-card">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead eyebrow="الكتب" title="ثمانية كتب، لكل منها سؤاله" />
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
                {b.id === "lifespan" && <div className="mt-2"><StatusBadge status="preparing" /></div>}
                <h3 className="mt-2 text-2xl font-extrabold text-primary sm:text-3xl">{b.title}</h3>
                <p className="mt-1 font-display text-lg text-sage">{b.tagline}</p>
                <p className="mt-4 text-ink/85">{b.description}</p>
                {b.id === "lifespan" && (
                  <p className="mt-4 rounded-lg bg-secondary p-4 text-sm text-secondary-foreground">
                    «{b.title}» كتاب في المكتبة وبرنامج إرشادي في الأكاديمية يحمل العنوان نفسه. كلاهما قيد الإعداد.
                  </p>
                )}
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
                {!UNPUBLISHED_BOOKS.includes(b.id) && <BookPrices book={b} />}
                <div className="mt-6 flex flex-wrap gap-3">
                {orderableFormats(b.id).length > 0 && (
                  <Button onClick={() => onOrder(b)} aria-label={`اطلب كتاب ${b.title}`}>اطلب الكتاب</Button>
                )}
                <Button variant="outline" onClick={() => onOpen(b)}>
                  تفاصيل الكتاب <ArrowLeft />
                </Button>
                {b.id === "lifespan" && (
                  <Button asChild>
                    <Link to="/academy" hash={`program-${b.id}`}>انتقل إلى البرنامج في الأكاديمية <ArrowLeft aria-hidden /></Link>
                  </Button>
                )}
                </div>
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
        <SectionHead eyebrow="خريطة الرحلة" title="مسار مقترح من ثماني خطوات" />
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
