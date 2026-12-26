import { createFileRoute, Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState, type ReactNode } from "react";
import { AlertTriangle, Mail } from "lucide-react";
import { PageHero, selectCls } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { books } from "@/data/books";
import { AGREEMENT_ITEMS } from "@/data/feedback";
import { CONTACT_KINDS, ORG } from "@/data/site";
import { BOOK_FORMATS, type BookFormat } from "@/data/store";
import {
  MESSAGE_STATUSES,
  MESSAGE_STATUS_LABELS,
  ORDER_STATUSES,
  ORDER_STATUS_LABELS,
  type MessageStatus,
  type OrderStatus,
} from "@/lib/admin";
import { getAdminData, setMessageStatus, setOrderStatus } from "@/lib/admin.functions";
import { adminAccessQueryOptions, adminDataQueryOptions } from "@/lib/admin.queries";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/_authenticated/admin")({
  loader: async ({ context }) => {
    const access = await context.queryClient.ensureQueryData(adminAccessQueryOptions());
    if (access.admin) await context.queryClient.ensureQueryData(adminDataQueryOptions());
  },
  head: () => seo({ title: `لوحة الإدارة | ${ORG.name}`, description: "لوحة إدارة مركز سوية.", path: "/admin", noindex: true }),
  pendingComponent: () => <div className="section text-center text-muted-foreground">جارٍ تحميل لوحة الإدارة…</div>,
  errorComponent: AdminError,
  component: AdminPage,
});

const bookTitle = (id: string) => books.find((b) => b.id === id)?.title ?? id;
const kindLabel = (id: string) => CONTACT_KINDS.find((k) => k.id === id)?.label ?? id;
const when = (iso: string) => new Date(iso).toLocaleString("ar-EG", { dateStyle: "medium", timeStyle: "short" });
const day = (iso: string) => new Date(iso).toLocaleDateString("ar-EG", { dateStyle: "medium" });
const num = (n: number) => n.toLocaleString("ar-EG");

function AdminError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="section mx-auto max-w-md px-5 text-center">
      <h1 className="font-display text-2xl font-bold text-primary">تعذّر تحميل لوحة الإدارة</h1>
      <p className="mt-3 text-sm text-muted-foreground">قد تكون قاعدة البيانات متوقفة مؤقتًا. حاول مرة أخرى بعد قليل.</p>
      <Button className="mt-6" onClick={() => { void router.invalidate(); reset(); }}>حاول مرة أخرى</Button>
    </div>
  );
}

function AdminPage() {
  const { data: access } = useSuspenseQuery(adminAccessQueryOptions());
  if (!access.admin) {
    return (
      <div className="section mx-auto max-w-lg px-5 text-center">
        <h1 className="font-display text-2xl font-bold text-primary">هذا الحساب ليس حساب إدارة</h1>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">لوحة الإدارة متاحة لحسابات فريق المركز فقط.</p>
        <Button asChild className="mt-6" variant="outline"><Link to="/progress">العودة إلى حسابي</Link></Button>
      </div>
    );
  }
  return <Dashboard />;
}

function Dashboard() {
  const { data } = useSuspenseQuery(adminDataQueryOptions());
  const newMessages = data.messages.filter((m) => m.status === "new").length;
  const pendingOrders = data.orders.filter((o) => o.status === "pending" || o.status === "paid").length;
  const responses = data.feedback.reduce((sum, p) => sum + p.responses, 0);

  return (
    <>
      <PageHero eyebrow="فريق المركز" title="لوحة الإدارة" text={`الرسائل والطلبات والحجوزات وتسجيلات الاهتمام ونتائج الاستبيان. يُعرض أحدث ٢٠٠ سجل من كل نوع، والسجلات الأقدم من سنة تُحذف تلقائيًا.`} />
      <section className="section">
        <div className="mx-auto max-w-6xl px-5">
          <Tabs defaultValue="messages" dir="rtl">
            <TabsList className="h-auto flex-wrap">
              <TabsTrigger value="messages">الرسائل{newMessages > 0 && <Count n={newMessages} />}</TabsTrigger>
              <TabsTrigger value="orders">طلبات الكتب{pendingOrders > 0 && <Count n={pendingOrders} />}</TabsTrigger>
              <TabsTrigger value="bookings">حجوزات البرامج ({num(data.bookings.length)})</TabsTrigger>
              <TabsTrigger value="interest">تسجيلات الاهتمام ({num(data.interest.length)})</TabsTrigger>
              <TabsTrigger value="feedback">نتائج الاستبيان ({num(responses)})</TabsTrigger>
            </TabsList>
            <TabsContent value="messages" className="mt-6"><Messages rows={data.messages} /></TabsContent>
            <TabsContent value="orders" className="mt-6"><Orders rows={data.orders} /></TabsContent>
            <TabsContent value="bookings" className="mt-6"><Bookings rows={data.bookings} /></TabsContent>
            <TabsContent value="interest" className="mt-6"><Interest rows={data.interest} /></TabsContent>
            <TabsContent value="feedback" className="mt-6"><Feedback programs={data.feedback} /></TabsContent>
          </Tabs>
        </div>
      </section>
    </>
  );
}

function Count({ n }: { n: number }) {
  return <span className="ms-2 rounded-full bg-gold-deep px-2 py-0.5 text-xs font-bold text-ivory">{num(n)}</span>;
}

function Empty({ children }: { children: ReactNode }) {
  return <p className="rounded-xl border border-border bg-card px-6 py-10 text-center text-sm text-muted-foreground">{children}</p>;
}

type Data = Awaited<ReturnType<typeof getAdminData>>;

function useStatusMutation<S extends string>(fn: (args: { data: { id: string; status: S } }) => Promise<{ ok: boolean }>) {
  const queryClient = useQueryClient();
  const [failed, setFailed] = useState<string | null>(null);
  const mutation = useMutation({
    mutationFn: (input: { id: string; status: S }) => fn({ data: input }),
    onSuccess: (res, input) => {
      setFailed(res.ok ? null : input.id);
      void queryClient.invalidateQueries({ queryKey: ["admin-data"] });
    },
    onError: (_e, input) => setFailed(input.id),
  });
  return { mutation, failed };
}

function Messages({ rows }: { rows: Data["messages"] }) {
  const [filter, setFilter] = useState<MessageStatus | "all">("new");
  const update = useServerFn(setMessageStatus);
  const { mutation, failed } = useStatusMutation<MessageStatus>(update);
  const shown = filter === "all" ? rows : rows.filter((m) => m.status === filter);
  return (
    <div>
      <label className="flex max-w-xs items-center gap-3 text-sm font-medium">
        <span className="shrink-0">عرض</span>
        <select className={selectCls} value={filter} onChange={(e) => setFilter(e.target.value as MessageStatus | "all")}>
          <option value="all">كل الرسائل</option>
          {MESSAGE_STATUSES.map((s) => <option key={s} value={s}>{MESSAGE_STATUS_LABELS[s]}</option>)}
        </select>
      </label>
      {shown.length === 0 ? <div className="mt-4"><Empty>لا رسائل هنا.</Empty></div> : (
        <ul className="mt-4 space-y-4">
          {shown.map((m) => (
            <li key={m.id} className="rounded-xl border border-border bg-card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-gold-deep">{kindLabel(m.kind)}</p>
                  <h3 className="mt-1 font-display text-lg font-bold text-primary">{m.name}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{when(m.created_at)}{m.reference && <> · المرجع: {m.reference}</>}</p>
                </div>
                <label className="flex items-center gap-2 text-sm">
                  <span className="sr-only">حالة رسالة {m.name}</span>
                  <select className={selectCls} value={m.status} disabled={mutation.isPending} onChange={(e) => mutation.mutate({ id: m.id, status: e.target.value as MessageStatus })}>
                    {MESSAGE_STATUSES.map((s) => <option key={s} value={s}>{MESSAGE_STATUS_LABELS[s]}</option>)}
                  </select>
                </label>
              </div>
              <p className="mt-4 whitespace-pre-wrap text-sm leading-7">{m.message}</p>
              <a className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary underline underline-offset-4" href={`mailto:${m.email}?subject=${encodeURIComponent(`رد من ${ORG.name}`)}`}>
                <Mail className="h-4 w-4" aria-hidden /><span dir="ltr">{m.email}</span>
              </a>
              {failed === m.id && <p role="alert" className="mt-2 text-sm text-destructive">تعذّر حفظ الحالة. حاول مرة أخرى.</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function TableWrap({ children }: { children: ReactNode }) {
  return <div className="overflow-x-auto rounded-xl border border-border bg-card"><table className="w-full min-w-[720px] text-sm">{children}</table></div>;
}
const th = "border-b border-border bg-muted/50 px-3 py-2 text-start font-bold text-primary";
const td = "border-b border-border px-3 py-2 align-top";

function Orders({ rows }: { rows: Data["orders"] }) {
  const update = useServerFn(setOrderStatus);
  const { mutation, failed } = useStatusMutation<OrderStatus>(update);
  if (rows.length === 0) return <Empty>لا طلبات كتب بعد.</Empty>;
  return (
    <TableWrap>
      <thead><tr><th className={th}>التاريخ</th><th className={th}>الكتاب</th><th className={th}>الصيغة والكمية</th><th className={th}>المشتري</th><th className={th}>الشحن</th><th className={th}>الحالة</th></tr></thead>
      <tbody>
        {rows.map((o) => (
          <tr key={o.id}>
            <td className={td}>{when(o.created_at)}</td>
            <td className={td}>{bookTitle(o.book_id)}</td>
            <td className={td}>{BOOK_FORMATS[o.format as BookFormat]?.label ?? o.format} × {num(o.quantity)}<br /><span className="text-xs text-muted-foreground">{num(o.unit_price * o.quantity)} {o.currency}</span></td>
            <td className={td}>{o.full_name}<br /><a className="text-xs text-primary underline" href={`mailto:${o.email}`} dir="ltr">{o.email}</a>{o.phone && <><br /><span className="text-xs" dir="ltr">{o.phone}</span></>}</td>
            <td className={td}>{o.format === "print" ? <span className="text-xs leading-6">{[o.address, o.city, o.governorate].filter(Boolean).join("، ")}</span> : <span className="text-xs text-muted-foreground">رقمي</span>}</td>
            <td className={td}>
              <select aria-label={`حالة طلب ${o.full_name}`} className={selectCls} value={o.status} disabled={mutation.isPending} onChange={(e) => mutation.mutate({ id: o.id, status: e.target.value as OrderStatus })}>
                {ORDER_STATUSES.map((s) => <option key={s} value={s}>{ORDER_STATUS_LABELS[s]}</option>)}
              </select>
              {failed === o.id && <p role="alert" className="mt-1 text-xs text-destructive">تعذّر الحفظ.</p>}
            </td>
          </tr>
        ))}
      </tbody>
    </TableWrap>
  );
}

function Bookings({ rows }: { rows: Data["bookings"] }) {
  if (rows.length === 0) return <Empty>لا حجوزات بعد.</Empty>;
  return (
    <TableWrap>
      <thead><tr><th className={th}>تاريخ الحجز</th><th className={th}>البرنامج</th><th className={th}>بداية الدورة</th><th className={th}>المشارك</th><th className={th}>الصفة</th><th className={th}>ملاحظات</th></tr></thead>
      <tbody>
        {rows.map((b) => (
          <tr key={b.id}>
            <td className={td}>{when(b.created_at)}</td>
            <td className={td}>{bookTitle(b.program_id)}</td>
            <td className={td}>{day(b.cohort_start)}</td>
            <td className={td}>{b.full_name}<br /><a className="text-xs text-primary underline" href={`mailto:${b.email}`} dir="ltr">{b.email}</a>{b.phone && <><br /><span className="text-xs" dir="ltr">{b.phone}</span></>}</td>
            <td className={td}>{b.attendee_role}</td>
            <td className={`${td} whitespace-pre-wrap text-xs`}>{b.notes ?? "—"}</td>
          </tr>
        ))}
      </tbody>
    </TableWrap>
  );
}

function Interest({ rows }: { rows: Data["interest"] }) {
  if (rows.length === 0) return <Empty>لا تسجيلات اهتمام بعد.</Empty>;
  return (
    <TableWrap>
      <thead><tr><th className={th}>التاريخ</th><th className={th}>الموضوع</th><th className={th}>البريد</th><th className={th}>الاسم</th><th className={th}>الصفة</th></tr></thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.id}>
            <td className={td}>{when(r.created_at)}</td>
            <td className={td}>{books.some((b) => b.id === r.book) ? bookTitle(r.book) : r.book}</td>
            <td className={td}><a className="text-primary underline" href={`mailto:${r.email}`} dir="ltr">{r.email}</a></td>
            <td className={td}>{r.name ?? "—"}</td>
            <td className={td}>{r.attendee_role}</td>
          </tr>
        ))}
      </tbody>
    </TableWrap>
  );
}

function Feedback({ programs }: { programs: Data["feedback"] }) {
  if (programs.length === 0) return <Empty>لا إجابات على الاستبيان بعد. أرسل رابط /feedback?program=… للمشاركين بعد آخر لقاء في كل دورة.</Empty>;
  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">الإجابات مجهولة الهوية. المتوسطات من ٥.</p>
      {programs.map((p) => (
        <article key={p.programId} className="rounded-xl border border-border bg-card p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-xl font-bold text-primary">{bookTitle(p.programId)}</h3>
            <p className="text-sm text-muted-foreground">{num(p.responses)} إجابة</p>
          </div>
          {p.unmetDistress > 0 && (
            <p role="note" className="mt-4 flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-sm">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" aria-hidden />
              {num(p.unmetDistress)} من المشاركين قالوا إنهم مرّوا بضيق احتاجوا فيه إلى مساندة ولم يجدوها. راجع مسار الإحالة والمتابعة في هذا البرنامج.
            </p>
          )}
          <dl className="mt-4 grid gap-3 sm:grid-cols-2">
            {AGREEMENT_ITEMS.map((item) => (
              <div key={item.id} className="flex items-baseline justify-between gap-3 rounded-lg bg-muted/40 px-3 py-2">
                <dt className="text-sm">{item.text}</dt>
                <dd className="font-display text-lg font-bold text-primary">{num(p.averages[item.id])}</dd>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-3 rounded-lg bg-muted/40 px-3 py-2 sm:col-span-2">
              <dt className="text-sm">مستوى الهدف قبل البرنامج ← بعده (تقييم المشارك بعد آخر لقاء)</dt>
              <dd className="whitespace-nowrap font-display text-lg font-bold text-primary">{num(p.outcomeBefore)} ← {num(p.outcomeAfter)}</dd>
            </div>
          </dl>
          {p.comments.length > 0 && (
            <div className="mt-5">
              <h4 className="text-sm font-bold text-primary">أحدث التعليقات</h4>
              <ul className="mt-2 space-y-3">
                {p.comments.map((c, i) => (
                  <li key={i} className="border-s-2 border-gold ps-3 text-sm leading-7">
                    {c.helped && <p><span className="font-medium">ما أفادني: </span>{c.helped}</p>}
                    {c.improve && <p><span className="font-medium">ما يمكن تحسينه: </span>{c.improve}</p>}
                    <p className="text-xs text-muted-foreground">{day(c.createdAt)}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
