"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import * as React from "react";
import { Brain, LogIn, LogOut, NotebookPen, Plus, UserPlus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { getSupabaseClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const active = pathname === href || pathname?.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      className={cn(
        "text-sm font-medium text-muted-foreground hover:text-foreground transition-colors",
        active && "text-foreground"
      )}
    >
      {children}
    </Link>
  );
}

export function SiteHeader() {
  const router = useRouter();
  const [isAuthed, setIsAuthed] = React.useState<boolean | null>(null);

  React.useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      setIsAuthed(false);
      return;
    }
    let alive = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!alive) return;
      setIsAuthed(!!data.session);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthed(!!session);
    });
    return () => {
      alive = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  async function onSignOut() {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <NotebookPen className="h-4 w-4" />
            </div>
            <span className="text-sm font-semibold tracking-tight">
              LogScript
            </span>
          </Link>

          <nav className="hidden items-center gap-4 md:flex">
            <NavLink href="/diary">日記</NavLink>
            <NavLink href="/ai">AI生成</NavLink>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          {isAuthed ? (
            <>
              <Button asChild variant="outline" className="hidden sm:inline-flex">
                <Link href="/diary/new">
                  <Plus />
                  新規投稿
                </Link>
              </Button>
              <Button asChild variant="ghost" className="hidden sm:inline-flex">
                <Link href="/ai">
                  <Brain />
                  AI
                </Link>
              </Button>
              <Button variant="ghost" onClick={onSignOut}>
                <LogOut />
                ログアウト
              </Button>
            </>
          ) : (
            <>
              <Button asChild variant="ghost">
                <Link href="/login">
                  <LogIn />
                  ログイン
                </Link>
              </Button>
              <Button asChild>
                <Link href="/signup">
                  <UserPlus />
                  会員登録
                </Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

