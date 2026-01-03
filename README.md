# LogScript（ログスクリプト）

日々の出来事や仕事内容を記録（日記）し、その蓄積データからAIが「挨拶文」や「飲み会での雑談ネタ」を自動生成するアプリ（MVP雛形）です。

## 技術スタック

- Framework: Next.js（App Router）
- Language: TypeScript
- UI: Tailwind CSS + shadcn/ui
- Backend/DB: Supabase（Auth / Database）
- Icons: Lucide React

## セットアップ

### 1) 依存関係

```bash
npm install
```

### 2) 環境変数

`.env.local` を作成して、`.env.example` を参考に以下を設定してください。

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 3) Supabase（テーブル作成）

SupabaseのSQL Editorで以下を実行してください（例）。

```sql
create table if not exists public.diaries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  content text not null,
  category text,
  date date not null,
  created_at timestamptz not null default now()
);

alter table public.diaries enable row level security;

create policy "diaries_select_own"
on public.diaries for select
using (auth.uid() = user_id);

create policy "diaries_insert_own"
on public.diaries for insert
with check (auth.uid() = user_id);
```

### 4) 起動

```bash
npm run dev
```

## 画面（MVP）

- `/login`: ログイン（Supabase Auth）
- `/signup`: 会員登録（Supabase Auth）
- `/diary`: 日記一覧（カード形式）
- `/diary/new`: 日記投稿（タイトル、内容、カテゴリー、日付）
- `/ai`: AI生成ページ（仮UI）

