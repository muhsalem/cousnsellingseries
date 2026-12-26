import { createFileRoute, Link } from "@tanstack/react-router";
import { BookCover } from "@/components/BookCover";
import { Button } from "@/components/ui/button";
import { books } from "@/data/books";
import {
  BOOKS_EN,
  CONTACT_EN,
  formatDateEn,
  GROUP_RULES_EN,
  HERO_EN,
  ORG_EN,
  PROGRAM_FORMAT_EN,
  PROGRAM_FOR_WHO_EN,
  WHAT_WE_ARE_EN,
} from "@/data/en";
import { programs } from "@/data/programs";
import { UNPUBLISHED_BOOKS } from "@/data/store";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/en")({
  head: () => seo({
    title: `${ORG_EN.fullName} | ${HERO_EN.title}`,
    description: "Psychological, educational, career and family guidance in Arabic: a series of eight books and free online group programmes based on them.",
    path: "/en",
    lang: "en",
  }),
  component: EnglishPage,
});

function Head2({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-extrabold text-primary sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-muted-foreground">{text}</p>}
    </div>
  );
}

function EnglishPage() {
  return (
    <>
      <section className="surface-brand">
        <div className="rise mx-auto max-w-4xl px-5 py-16 text-center md:py-24">
          <p className="eyebrow">{ORG_EN.fullName}</p>
          <h1 className="mt-4 text-4xl leading-tight font-extrabold sm:text-5xl">{HERO_EN.title}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-ivory/80">{HERO_EN.text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild variant="gold" size="lg"><a href="#programmes">Free group programmes</a></Button>
            <Button asChild variant="ivoryOutline" size="lg"><a href="#books">The book series</a></Button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="mx-auto max-w-5xl px-5">
          <Head2 eyebrow="Who we are" title="Guidance, not therapy" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {WHAT_WE_ARE_EN.map((x) => (
              <article key={x.title} className="rounded-xl border border-border bg-card p-6">
                <h3 className="text-lg font-bold text-primary">{x.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{x.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="books" className="section scroll-mt-20 bg-card">
        <div className="mx-auto max-w-6xl px-5">
          <Head2 eyebrow="The library" title="A series of eight books" text="Each book covers one area of life and comes with a short practical programme. The covers and books are in Arabic." />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {books.map((b) => {
              const en = BOOKS_EN[b.id];
              const preparing = UNPUBLISHED_BOOKS.includes(b.id);
              return (
                <li key={b.id} className="flex flex-col">
                  <div className="mx-auto w-40 sm:w-full" lang="ar"><BookCover book={b} /></div>
                  <p className="mt-4 text-xs font-bold tracking-wide text-gold-deep">BOOK {b.number}{preparing && " · IN PREPARATION"}</p>
                  <h3 className="mt-1 font-display text-lg font-bold text-primary">{en.title}</h3>
                  <p className="mt-1 text-sm font-medium">{en.tagline}</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{en.description}</p>
                </li>
              );
            })}
          </ul>
          <p className="mt-10 text-center"><Link to="/library" className="font-medium text-primary underline underline-offset-4">Browse the library in Arabic</Link></p>
        </div>
      </section>

      <section id="programmes" className="section scroll-mt-20">
        <div className="mx-auto max-w-5xl px-5">
          <Head2 eyebrow="The learning platform" title="Free online group programmes" text={PROGRAM_FORMAT_EN} />
          <div className="mt-10 overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full min-w-[560px] text-sm">
              <thead>
                <tr>
                  <th className="border-b border-border bg-muted/50 px-4 py-3 text-start font-bold text-primary">Programme</th>
                  <th className="border-b border-border bg-muted/50 px-4 py-3 text-start font-bold text-primary">For</th>
                  <th className="border-b border-border bg-muted/50 px-4 py-3 text-start font-bold text-primary">Next cohort</th>
                </tr>
              </thead>
              <tbody>
                {programs.map((p) => (
                  <tr key={p.id}>
                    <td className="border-b border-border px-4 py-3 align-top font-medium">{BOOKS_EN[p.id].title}</td>
                    <td className="border-b border-border px-4 py-3 align-top text-muted-foreground">{PROGRAM_FOR_WHO_EN[p.id]}</td>
                    <td className="border-b border-border px-4 py-3 align-top whitespace-nowrap">{p.cohortStart ? `${formatDateEn(p.cohortStart)} · ${p.weeks} weeks` : "In preparation"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-8 rounded-xl border border-border bg-card p-6">
            <h3 className="font-bold text-primary">Group rules</h3>
            <ul className="mt-3 list-disc space-y-1 ps-5 text-sm leading-7 text-muted-foreground">
              {GROUP_RULES_EN.map((r) => <li key={r}>{r}</li>)}
            </ul>
            <p className="mt-4 text-sm">Booking is open to adults aged 18 and over, through the Arabic booking form.</p>
            <Button asChild className="mt-4"><Link to="/academy" hash="programs">Book a place (Arabic)</Link></Button>
          </div>
        </div>
      </section>

      <section className="section bg-card">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <Head2 eyebrow="The author" title={ORG_EN.author} text={ORG_EN.authorBio} />
        </div>
      </section>

      <section id="contact" className="section scroll-mt-20">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <Head2 eyebrow="Contact" title="Write to us" text={CONTACT_EN.text} />
          <Button asChild className="mt-8"><Link to="/contact">Open the contact form</Link></Button>
          <p className="mt-6 text-sm text-muted-foreground">{CONTACT_EN.policies}</p>
        </div>
      </section>
    </>
  );
}
