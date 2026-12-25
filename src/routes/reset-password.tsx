import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { PageHero } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { ORG } from "@/data/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/reset-password")({
  ssr: false,
  head: () => seo({ title: `إعادة تعيين كلمة المرور | ${ORG.name}`, description: "اختر كلمة مرور جديدة لحسابك في مركز سوية.", path: "/reset-password" }),
  component: ResetPassword,
});

function ResetPassword() {
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    if (hash.get("type") === "recovery") setReady(true);
    else setError("رابط إعادة التعيين غير صالح أو ناقص. اطلب رابطًا جديدًا من صفحة الدخول.");
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (password !== confirmation) {
      setError("كلمتا المرور غير متطابقتين.");
      return;
    }
    setPending(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setPending(false);
    if (updateError) {
      setError("تعذّر تحديث كلمة المرور. اطلب رابطًا جديدًا ثم حاول مرة أخرى.");
      return;
    }
    setDone(true);
  }

  return (
    <>
      <PageHero eyebrow="حسابك" title="اختر كلمة مرور جديدة" text="هذا الرابط مخصص لإعادة تعيين كلمة المرور فقط." />
      <section className="section">
        <div className="mx-auto max-w-md px-5">
          <div className="rounded-xl border border-border bg-card p-6 shadow-soft sm:p-8">
            {done ? (
              <div role="status">
                <p className="font-display text-xl font-bold text-primary">تم تحديث كلمة المرور</p>
                <p className="mt-2 text-sm text-muted-foreground">يمكنك الآن الانتقال إلى صفحة تقدمك.</p>
                <Button asChild className="mt-6 w-full"><Link to="/progress">اذهب إلى تقدّمي</Link></Button>
              </div>
            ) : ready ? (
              <form className="space-y-5" onSubmit={submit}>
                <div className="space-y-2">
                  <Label htmlFor="new-password">كلمة المرور الجديدة</Label>
                  <Input id="new-password" type="password" dir="ltr" autoComplete="new-password" required minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">تأكيد كلمة المرور</Label>
                  <Input id="confirm-password" type="password" dir="ltr" autoComplete="new-password" required minLength={8} value={confirmation} onChange={(event) => setConfirmation(event.target.value)} />
                </div>
                {error && <p role="alert" className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
                <Button type="submit" className="w-full" disabled={pending}>{pending ? "جارٍ الحفظ…" : "احفظ كلمة المرور"}</Button>
              </form>
            ) : (
              <div>
                {error ? <p role="alert" className="text-sm text-destructive">{error}</p> : <p className="text-sm text-muted-foreground">جارٍ التحقق من الرابط…</p>}
                <Button asChild variant="outline" className="mt-6 w-full"><Link to="/auth">العودة إلى الدخول</Link></Button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
