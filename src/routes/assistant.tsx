import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Bot, LifeBuoy, Send } from "lucide-react";
import { PageHero, PrivacyLink } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { EMERGENCY, NO_SENSITIVE_DATA, ORG } from "@/data/site";
import { ASSISTANT_LINKS, MAX_MESSAGE_CHARS, MAX_TURNS, mentionsCrisis, splitLinks } from "@/lib/assistant";
import { askAssistant, type AssistantReply } from "@/lib/assistant.functions";
import { seo } from "@/lib/seo";

const TITLE = `المساعد الآلي للكتب والبرامج | ${ORG.name}`;
const DESC = `اسأل عن كتب ${ORG.fullName} الثمانية وبرامجه الإرشادية الجماعية وطريقة الحجز والشراء.`;

export const Route = createFileRoute("/assistant")({
  head: () => seo({ title: TITLE, description: DESC, path: "/assistant" }),
  component: Assistant,
});

type Msg = { role: "user" | "assistant"; content: string };

const STARTERS = ["أي كتاب يناسب طالبًا في الثانوية؟", "متى تبدأ البرامج القادمة؟", "كيف أحجز مقعدًا؟", "كيف أشتري كتابًا مطبوعًا؟"];

const ERRORS: Record<Exclude<AssistantReply, { ok: true }>["reason"], string> = {
  unavailable: "المساعد غير متاح الآن. يمكنك تصفح المكتبة والمنصة التعليمية، أو مراسلتنا من صفحة التواصل.",
  declined: "لا يستطيع المساعد الإجابة عن هذا السؤال. يمكنك مراسلتنا من صفحة التواصل.",
  busy: "المساعد مشغول الآن. حاول بعد قليل.",
  failed: "تعذّر الحصول على إجابة. حاول مرة أخرى بعد قليل.",
  limit: "بلغت حد الأسئلة لهذه الساعة. يمكنك المتابعة بعد ساعة، أو تصفح المكتبة والمنصة التعليمية.",
  closed: "بلغ المساعد حده اليومي من الأسئلة. حاول غدًا، أو راسلنا من صفحة التواصل.",
};

function Answer({ text }: { text: string }) {
  return (
    <>
      {splitLinks(text).map((part, i) =>
        part.href ? (
          <Link key={i} to={part.href} className="font-semibold text-gold-deep underline underline-offset-4">
            {ASSISTANT_LINKS[part.href]}
          </Link>
        ) : (
          <span key={i}>{part.text}</span>
        ),
      )}
    </>
  );
}

function Assistant() {
  const ask = useServerFn(askAssistant);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");
  const [crisis, setCrisis] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  const mutation = useMutation({
    mutationFn: (history: Msg[]) => ask({ data: { messages: history } }),
    onSuccess: (reply, history) => {
      if (reply.ok) setMessages([...history, { role: "assistant", content: reply.text }]);
      else {
        setMessages(history.slice(0, -1));
        setError(ERRORS[reply.reason]);
      }
    },
    onError: (_e, history) => {
      setMessages(history.slice(0, -1));
      setError(ERRORS.failed);
    },
  });

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "nearest" });
  }, [messages, mutation.isPending]);

  const full = messages.length >= MAX_TURNS - 1;

  function send(text: string) {
    const content = text.trim();
    if (!content || mutation.isPending || full) return;
    if (mentionsCrisis(content)) setCrisis(true);
    const history: Msg[] = [...messages, { role: "user", content }];
    setMessages(history);
    setDraft("");
    setError(null);
    mutation.mutate(history);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    send(draft);
  }

  return (
    <>
      <PageHero
        eyebrow="المساعد الآلي"
        title="اسأل عن الكتب والبرامج والحجز"
        text="مساعد آلي يجيب عن كتب السلسلة الثمانية، والبرامج الإرشادية الجماعية ومواعيدها، وطريقة الحجز والشراء والتواصل."
      />
      <section className="section">
        <div className="mx-auto max-w-3xl space-y-5 px-5">
          <ul className="space-y-2 rounded-lg border border-border bg-card p-4 text-sm leading-7 text-muted-foreground">
            <li>المساعد برنامج ذكاء اصطناعي، وليس مرشدًا ولا معالجًا، ولا يقدّم إرشادًا نفسيًا أو تشخيصًا. قد يخطئ، فارجع إلى صفحات الموقع قبل أي قرار.</li>
            <li>{NO_SENSITIVE_DATA} لا نحفظ المحادثة، لكن نصها يُرسل إلى مزوّد الذكاء الاصطناعي (Anthropic) للحصول على الإجابة. <PrivacyLink /></li>
          </ul>

          {crisis && (
            <p role="alert" className="flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm leading-7">
              <LifeBuoy className="mt-1 size-5 shrink-0 text-destructive" aria-hidden />
              <span>{EMERGENCY}</span>
            </p>
          )}

          <div className="rounded-xl border border-border bg-card shadow-soft">
            <div aria-live="polite" className="max-h-[60vh] min-h-64 space-y-4 overflow-y-auto p-4 sm:p-6">
              {messages.length === 0 && (
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">ابدأ بسؤال، أو اختر واحدًا:</p>
                  <div className="flex flex-wrap gap-2">
                    {STARTERS.map((q) => (
                      <Button key={q} type="button" variant="outline" size="sm" onClick={() => send(q)}>
                        {q}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
              {messages.map((m, i) =>
                m.role === "user" ? (
                  <div key={i} className="ms-auto w-fit max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-se-sm bg-forest px-4 py-2.5 text-sm leading-7 text-ivory">
                    <span className="sr-only">أنت: </span>
                    {m.content}
                  </div>
                ) : (
                  <div key={i} className="flex max-w-[92%] gap-3">
                    <Bot className="mt-1 size-5 shrink-0 text-gold-deep" aria-hidden />
                    <div className="whitespace-pre-wrap text-sm leading-7">
                      <span className="sr-only">المساعد: </span>
                      <Answer text={m.content} />
                    </div>
                  </div>
                ),
              )}
              {mutation.isPending && (
                <p className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Bot className="size-5 text-gold-deep" aria-hidden />
                  يكتب الإجابة…
                </p>
              )}
              {error && <p className="text-sm text-destructive">{error}</p>}
              <div ref={endRef} />
            </div>

            <form onSubmit={onSubmit} className="flex items-end gap-2 border-t border-border p-3 sm:p-4">
              <label htmlFor="assistant-q" className="sr-only">
                سؤالك
              </label>
              <Textarea
                id="assistant-q"
                value={draft}
                maxLength={MAX_MESSAGE_CHARS}
                rows={2}
                disabled={full}
                placeholder={full ? "انتهى طول المحادثة. أعد تحميل الصفحة لبدء محادثة جديدة." : "اكتب سؤالك عن الكتب أو البرامج أو الحجز"}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    send(draft);
                  }
                }}
                className="min-h-0 resize-none"
              />
              <Button type="submit" size="icon" disabled={!draft.trim() || mutation.isPending || full} aria-label="أرسل">
                <Send className="size-4 -scale-x-100" aria-hidden />
              </Button>
            </form>
          </div>

          <p className="text-sm text-muted-foreground">
            لم تجد إجابتك؟{" "}
            <Link to="/contact" className="font-semibold text-gold-deep underline underline-offset-4">
              راسلنا من صفحة التواصل
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
