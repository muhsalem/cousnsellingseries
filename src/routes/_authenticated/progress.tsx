import { createFileRoute, Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import { BookOpenCheck, CheckCircle2, PlayCircle } from "lucide-react";
import { PageHero } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { learningContent, learningContentById } from "@/data/learning";
import { ORG } from "@/data/site";
import { useAuth } from "@/hooks/use-auth";
import { adminAccessQueryOptions } from "@/lib/admin.queries";
import { progressQueryOptions } from "@/lib/progress.queries";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/_authenticated/progress")({
  loader: ({ context }) => context.queryClient.ensureQueryData(progressQueryOptions()),
  head: () => seo({ title: `تقدّمي | ${ORG.name}`, description: "تابع مشاهدتك للفيديوهات وإكمالك للمواد التعليمية في مركز سوية.", path: "/progress" }),
  pendingComponent: ProgressPending,
  errorComponent: ProgressError,
  notFoundComponent: ProgressNotFound,
  component: ProgressPage,
});

function ProgressPending() {
  return <div className="section text-center text-muted-foreground">جارٍ تحميل تقدمك…</div>;
}

function ProgressError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="section mx-auto max-w-md px-5 text-center">
      <h1 className="font-display text-2xl font-bold text-primary">تعذّر تحميل تقدمك</h1>
      <p className="mt-3 text-sm text-muted-foreground">حاول مرة أخرى، أو عد إلى المنصة التعليمية.</p>
      <Button className="mt-6" onClick={() => { void router.invalidate(); reset(); }}>حاول مرة أخرى</Button>
    </div>
  );
}

function ProgressNotFound() {
  return <div className="section text-center text-muted-foreground">صفحة التقدم غير موجودة.</div>;
}

function ProgressPage() {
  const { data: entries } = useSuspenseQuery(progressQueryOptions());
  const { user } = useAuth();
  const { data: access } = useQuery(adminAccessQueryOptions());
  const completed = entries.filter((entry) => entry.completed).length;
  const inProgress = entries.filter((entry) => !entry.completed && entry.progressPercent > 0).length;

  return (
    <>
      <PageHero
        eyebrow="حسابي"
        title="تقدّمي في التعلّم"
        text="يحفظ هذا الحساب موضعك في الفيديو ونسبة إكمال المواد التعليمية. لا يُسجَّل أي تقدم لمحتوى لم يُنشر بعد."
      />
      <section className="section">
        <div className="mx-auto max-w-5xl px-5">
          {user?.email && <p className="mb-6 text-sm text-muted-foreground" dir="rtl">الحساب: <span dir="ltr">{user.email}</span></p>}
          {access?.admin && <Button asChild variant="outline" className="mb-6"><Link to="/admin">لوحة الإدارة</Link></Button>}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-card p-5"><p className="text-sm text-muted-foreground">مواد مكتملة</p><p className="mt-2 font-display text-3xl font-bold text-primary">{completed.toLocaleString("ar-EG")}</p></div>
            <div className="rounded-xl border border-border bg-card p-5"><p className="text-sm text-muted-foreground">قيد المتابعة</p><p className="mt-2 font-display text-3xl font-bold text-primary">{inProgress.toLocaleString("ar-EG")}</p></div>
            <div className="rounded-xl border border-border bg-card p-5"><p className="text-sm text-muted-foreground">سجلات التقدم</p><p className="mt-2 font-display text-3xl font-bold text-primary">{entries.length.toLocaleString("ar-EG")}</p></div>
          </div>
          {entries.length === 0 ? (
            <div className="mt-10 rounded-xl border border-border bg-card px-6 py-12 text-center shadow-soft">
              <BookOpenCheck className="mx-auto h-10 w-10 text-gold-deep" aria-hidden />
              <h2 className="mt-4 font-display text-2xl font-bold text-primary">{learningContent.length === 0 ? "المحتوى التعليمي قيد الإعداد" : "لم تبدأ أي مادة بعد"}</h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
                {learningContent.length === 0
                  ? "لم تُنشر فيديوهات أو مواد للقراءة داخل المنصة بعد. عند نشرها ستجد هنا ما شاهدته وما أكملته، دون أي نسب تقدم افتراضية الآن."
                  : "ابدأ بمادة من المنصة التعليمية، وسيظهر تقدمك هنا."}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button asChild><Link to="/academy" hash="videos"><PlayCircle aria-hidden />مكتبة الفيديو</Link></Button>
                <Button asChild variant="outline"><Link to="/library">المكتبة الرقمية</Link></Button>
              </div>
            </div>
          ) : (
            <ul className="mt-10 space-y-4">
              {entries.map((entry) => {
                const content = learningContentById(entry.contentId, entry.contentType);
                return (
                  <li key={`${entry.contentType}-${entry.contentId}`} className="rounded-xl border border-border bg-card p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div><h2 className="font-display text-lg font-bold text-primary">{content?.title ?? "مادة تعليمية"}</h2><p className="mt-1 text-xs text-muted-foreground">{entry.contentType === "video" ? "فيديو" : "مادة تعليمية"}</p></div>
                      {entry.completed && <span className="flex items-center gap-1 text-sm font-medium text-primary"><CheckCircle2 className="h-4 w-4" aria-hidden />مكتمل</span>}
                    </div>
                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-label={`نسبة إكمال ${content?.title ?? "المادة"}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={entry.progressPercent}>
                      <div className="h-full rounded-full bg-primary" style={{ width: `${entry.progressPercent}%` }} />
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{entry.progressPercent.toLocaleString("ar-EG")}٪</p>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
