"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import * as React from "react";
import { CalendarDays, Plus, RefreshCcw, Tag } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getSupabaseClient } from "@/lib/supabase/client";

type DiaryRow = {
  id: string;
  user_id: string;
  title: string;
  content: string;
  category: string | null;
  date: string; // yyyy-mm-dd
  created_at: string;
};

function formatDate(dateStr: string) {
  try {
    return new Date(dateStr).toLocaleDateString("ja-JP");
  } catch {
    return dateStr;
  }
}

export default function DiaryListPage() {
  const router = useRouter();
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [items, setItems] = React.useState<DiaryRow[]>([]);

  const load = React.useCallback(async () => {
    setLoading(true);
    setError(null);

    const supabase = getSupabaseClient();
    if (!supabase) {
      setError(
        "Supabaseの環境変数が未設定です。.env.local に NEXT_PUBLIC_SUPABASE_URL / ANON_KEY を設定してください。"
      );
      setItems([]);
      setLoading(false);
      return;
    }

    const { data: sessionData } = await supabase.auth.getSession();
    if (!sessionData.session) {
      router.replace("/login");
      return;
    }

    const userId = sessionData.session.user.id;
    const { data, error } = await supabase
      .from("diaries")
      .select("id,user_id,title,content,category,date,created_at")
      .eq("user_id", userId)
      .order("date", { ascending: false });

    if (error) {
      setError(error.message);
      setItems([]);
      setLoading(false);
      return;
    }

    setItems((data ?? []) as DiaryRow[]);
    setLoading(false);
  }, [router]);

  React.useEffect(() => {
    void load();
  }, [load]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">日記一覧</h2>
          <p className="text-sm text-muted-foreground">
            あなたのログをカード形式で表示します。
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => void load()} disabled={loading}>
            <RefreshCcw />
            更新
          </Button>
          <Button asChild>
            <Link href="/diary/new">
              <Plus />
              新規投稿
            </Link>
          </Button>
        </div>
      </div>

      {error ? (
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
          {error}
        </div>
      ) : null}

      {loading ? (
        <div className="rounded-xl border bg-muted/30 p-6 text-sm text-muted-foreground">
          読み込み中...
        </div>
      ) : items.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>まだ日記がありません</CardTitle>
            <CardDescription>
              最初の1件を投稿すると、ここに一覧表示されます。
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/diary/new">
                <Plus />
                日記を投稿する
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((d) => (
            <Card key={d.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <CardTitle className="line-clamp-2">{d.title}</CardTitle>
                  {d.category ? <Badge>{d.category}</Badge> : null}
                </div>
                <CardDescription className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <CalendarDays className="h-4 w-4" />
                    {formatDate(d.date)}
                  </span>
                  {d.category ? (
                    <span className="inline-flex items-center gap-1">
                      <Tag className="h-4 w-4" />
                      {d.category}
                    </span>
                  ) : null}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-4">
                  {d.content}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

