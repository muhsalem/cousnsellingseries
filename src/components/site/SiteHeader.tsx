import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { LogOut, Menu, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { nav, ORG } from "@/data/site";
import { BrandMark } from "./BrandMark";
import { useAuth } from "@/hooks/use-auth";

function AccountControls() {
  const { user, loading, signOut } = useAuth();
  if (loading) return null;
  if (!user) {
    return <Button asChild variant="ghost" size="sm"><Link to="/auth"><UserRound aria-hidden />دخول</Link></Button>;
  }
  return (
    <div className="flex items-center gap-1">
      <Button asChild variant="ghost" size="sm"><Link to="/progress"><UserRound aria-hidden />تقدّمي</Link></Button>
      <Button variant="ghost" size="icon" aria-label="تسجيل الخروج" onClick={() => { void signOut(); }}><LogOut aria-hidden /></Button>
    </div>
  );
}

export function SiteHeader() {
  const [menu, setMenu] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5">
        <Link to="/" className="flex shrink-0 items-center gap-2 font-display text-lg font-extrabold text-primary">
          <BrandMark />
          {ORG.shortName}
        </Link>
        <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-5 text-sm xl:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: true }}
              activeProps={{ className: "font-semibold text-primary underline decoration-gold decoration-2 underline-offset-8" }}
              className="whitespace-nowrap text-ink/80 transition-colors hover:text-primary focus-visible:text-primary"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <AccountControls />
          <Button asChild className="hidden sm:inline-flex">
            <Link to="/academy">احجز الدورة القادمة</Link>
          </Button>
          <Sheet open={menu} onOpenChange={setMenu}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="xl:hidden" aria-label="فتح القائمة">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" dir="rtl" className="bg-background">
              <SheetTitle className="font-display text-primary">{ORG.shortName}</SheetTitle>
              <nav aria-label="قائمة الهاتف" className="mt-8 flex flex-col gap-1">
                {nav.map((n) => (
                  <Link
                    key={n.to}
                    to={n.to}
                    onClick={() => setMenu(false)}
                    activeOptions={{ exact: true }}
                    activeProps={{ className: "bg-secondary font-semibold text-primary" }}
                    className="rounded-md px-3 py-3 hover:bg-muted"
                  >
                    {n.label}
                  </Link>
                ))}
                <Button asChild className="mt-4">
                  <Link to="/academy" onClick={() => setMenu(false)}>احجز الدورة القادمة</Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
