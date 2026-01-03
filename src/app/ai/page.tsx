"use client";

import { useRouter } from "next/navigation";
import * as React from "react";
import { Brain, MessageSquareText, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getSupabaseClient } from "@/lib/supabase/client";

export default function AiPage() {
  const router = useRouter();
  const [topic, setTopic] = React.useState("最近の仕事");
  const [generated, setGenerated] = React.useState<string>("");
  const [envMissing, setEnvMissing] = React.useState(false);

  React.useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      setEnvMissing(true);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) router.replace("/login");
    });
  }, [router]);

  function mockGenerate() {
    setGenerated(
      [
        "（仮）生成結果",
        "",
        "■ 挨拶文（例）",
        "お疲れさまです。最近は「" + topic + "」周りで色々試していて、少しずつ手応えが出てきました。",
        "",
        "■ 雑談ネタ（例）",
        "この前「" + topic + "」で小さく詰まったんですが、意外と基本に戻るのが一番近道でした。みなさんは最近ハマったことあります？",
      ].join("\n")
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">AI生成（仮UI）</h2>
        <p className="text-sm text-muted-foreground">
          後ほどAPIを接続できるよう、入力と出力の枠組みだけ用意しています。
        </p>
      </div>

      {envMissing ? (
        <div className="rounded-xl border bg-muted/30 p-4 text-sm">
          Supabaseの環境変数が未設定です。.env.local に{" "}
          <code>NEXT_PUBLIC_SUPABASE_URL</code> /{" "}
          <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> を設定してください。
        </div>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              入力
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="topic" className="flex items-center gap-2">
                <MessageSquareText className="h-4 w-4 text-muted-foreground" />
                生成テーマ（例）
              </Label>
              <Input
                id="topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="例：最近のプロジェクト / 休日の過ごし方"
              />
            </div>

            <div className="rounded-xl border bg-muted/30 p-4 text-sm text-muted-foreground">
              ここに「参照する日記期間」「口調」「シーン（挨拶/飲み会）」などの
              オプションを追加する想定です。
            </div>

            <Button onClick={mockGenerate}>
              <Sparkles />
              生成（ダミー）
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>出力</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Textarea
              value={generated}
              readOnly
              placeholder="ここに生成結果が表示されます（現在はダミー）。"
              className="min-h-[260px]"
            />
            <p className="text-xs text-muted-foreground">
              ※ 実装時はここをAPIレスポンスで置き換えます。
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

