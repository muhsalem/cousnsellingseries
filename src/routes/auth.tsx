import { createFileRoute, Link, redirect, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { PageHero } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { ORG } from "@/data/site";
import { seo } from "@/lib/seo";

type Mode = "signin" | "signup" | "forgot";

export const Route = createFileRoute("/auth")({
  ssr: false,
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    if (data.user) throw redirect({ to: "/progress" });
  },
  head: () => seo({
    title: `الدخول وإنشاء الحساب | ${ORG.name}`,
    description: "أنشئ حسابك في مركز سوية بالبريد وكلمة المرور فقط، وتابع تقدمك في المنصة التعليمية.",
    path: "/auth",
  }),
  component: AuthPage,
});

function authErrorMessage(error: unknown, mode: Mode) {
  const code = typeof error === "object" && error !== null && "code" in error ? String(error.code) : "";
  if (code === "invalid_credentials") return "البريد أو كلمة المرور غير صحيحة.";
  if (code === "email_not_confirmed") return "يجب تأكيد بريدك أولًا. افتح رسالة التأكيد ثم سجّل الدخول.";
  if (code === "over_email_send_rate_limit") return "أُرسلت رسائل كثيرة خلال وقت قصير. انتظر قليلًا ثم حاول مجددًا.";
  if (code === "weak_password") return "اختر كلمة مرور أطول وأقوى.";
  if (code === "user_already_exists") return "هذا البريد مسجل بالفعل. جرّب تسجيل الدخول.";
  return mode === "signup" ? "تعذّر إنشاء الحساب الآن. حاول مرة أخرى." : "تعذّر إتمام الطلب الآن. حاول مرة أخرى.";
}

function AuthPage() {
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function changeMode(next: Mode) {
    setMode(next);
    setPassword("");
    setMessage("");
    setError("");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage("");
    setError("");
    try {
      const cleanEmail = email.trim();
      if (mode === "forgot") {
        const { error: resetError } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (resetError) throw resetError;
        setMessage("إن كان البريد مسجلًا لدينا، فستصلك رسالة لإعادة تعيين كلمة المرور.");
        return;
      }
      if (mode === "signup") {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: { emailRedirectTo: window.location.origin },
        });
        if (signUpError) throw signUpError;
        if (!data.session) {
          setMessage("أُنشئ الحساب. افتح بريدك واضغط رابط التأكيد، ثم عد لتسجيل الدخول.");
          return;
        }
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({ email: cleanEmail, password });
        if (signInError) throw signInError;
      }
      await navigate({ to: "/progress" });
    } catch (cause) {
      setError(authErrorMessage(cause, mode));
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <PageHero
        eyebrow="حسابك"
        title="الدخول إلى المنصة التعليمية"
        text="حساب بالبريد وكلمة المرور فقط، دون اسم أو بيانات شخصية إضافية. سجّل الدخول لمتابعة تقدمك عندما يُنشر المحتوى التعليمي."
      />
      <section className="section">
        <div className="mx-auto max-w-md px-5">
          <div className="rounded-xl border border-border bg-card p-6 shadow-soft sm:p-8">
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1" aria-label="الدخول أو إنشاء حساب">
              <button type="button" aria-pressed={mode === "signin"} onClick={() => changeMode("signin")} className={`rounded-md px-3 py-2 text-sm font-semibold ${mode === "signin" ? "bg-background text-primary shadow-xs" : "text-muted-foreground"}`}>تسجيل الدخول</button>
              <button type="button" aria-pressed={mode === "signup"} onClick={() => changeMode("signup")} className={`rounded-md px-3 py-2 text-sm font-semibold ${mode === "signup" ? "bg-background text-primary shadow-xs" : "text-muted-foreground"}`}>إنشاء حساب</button>
            </div>
            <form className="mt-6 space-y-5" onSubmit={submit}>
              <div className="space-y-2">
                <Label htmlFor="auth-email">البريد الإلكتروني</Label>
                <Input id="auth-email" type="email" dir="ltr" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@example.com" />
              </div>
              {mode !== "forgot" && (
                <div className="space-y-2">
                  <Label htmlFor="auth-password">كلمة المرور</Label>
                  <Input id="auth-password" type="password" dir="ltr" autoComplete={mode === "signup" ? "new-password" : "current-password"} required minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} />
                  {mode === "signup" && <p className="text-xs text-muted-foreground">ثمانية أحرف على الأقل. لن نطلب اسمك أو بيانات أخرى.</p>}
                </div>
              )}
              {error && <p role="alert" className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
              {message && <p role="status" className="rounded-lg bg-secondary p-3 text-sm text-secondary-foreground">{message}</p>}
              <Button type="submit" className="w-full" disabled={pending}>
                {pending ? "جارٍ الإرسال…" : mode === "signin" ? "سجّل الدخول" : mode === "signup" ? "أنشئ الحساب" : "أرسل رابط إعادة التعيين"}
              </Button>
            </form>
            {mode === "signin" && <button type="button" onClick={() => changeMode("forgot")} className="mt-4 text-sm font-medium text-primary underline underline-offset-4">نسيت كلمة المرور؟</button>}
            {mode === "forgot" && <button type="button" onClick={() => changeMode("signin")} className="mt-4 text-sm font-medium text-primary underline underline-offset-4">العودة إلى تسجيل الدخول</button>}
            <p className="mt-6 text-xs leading-6 text-muted-foreground">باستخدامك الحساب توافق على <Link to="/terms" className="text-primary underline underline-offset-4">شروط الاستخدام</Link> و<Link to="/privacy" className="text-primary underline underline-offset-4">سياسة الخصوصية</Link>.</p>
          </div>
        </div>
      </section>
    </>
  );
}
