import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="rounded-2xl border bg-gradient-to-b from-blue-50 to-white p-8">
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-sm text-muted-foreground">
            <Sparkles className="h-4 w-4 text-primary" />
            日記 × AI で、会話のネタを自動生成
          </div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            LogScript（ログスクリプト）
          </h1>
          <p className="text-muted-foreground">
            日々の出来事や仕事内容を記録し、蓄積データからAIが「挨拶文」や
            「飲み会での雑談ネタ」を提案するアプリです。
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild>
              <Link href="/signup">
                はじめる <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/login">ログイン</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>日記を蓄積</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            タイトル・内容・カテゴリー・日付でシンプルに記録。
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>カードで一覧</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            見返しやすいカードUIで、直近のログをすばやく確認。
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>AI生成（仮UI）</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            後でAPIを接続できるよう、生成画面の枠組みを先に用意。
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

