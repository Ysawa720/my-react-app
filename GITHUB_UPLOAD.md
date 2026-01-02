# GitHubへのアップロード手順

## 1. Gitのインストール（まだの場合）

1. https://git-scm.com/download/win からGit for Windowsをダウンロード
2. インストーラーを実行してインストール
3. PowerShellを再起動

## 2. Gitの初期設定（初回のみ）

```bash
git config --global user.name "あなたの名前"
git config --global user.email "your.email@example.com"
```

## 3. リポジトリの初期化とコミット

プロジェクトディレクトリで以下のコマンドを実行：

```bash
# Gitリポジトリを初期化
git init

# すべてのファイルをステージング
git add .

# 初回コミット
git commit -m "Initial commit: React + TypeScript + Vite app"
```

## 4. GitHubでリポジトリを作成

1. https://github.com にログイン
2. 右上の「+」ボタンをクリック → 「New repository」を選択
3. リポジトリ名を入力（例: `my-react-app`）
4. 「Public」または「Private」を選択
5. 「Initialize this repository with a README」は**チェックしない**（既にローカルにファイルがあるため）
6. 「Create repository」をクリック

## 5. リモートリポジトリの追加とプッシュ

GitHubでリポジトリを作成した後、表示されるコマンドを実行：

```bash
# リモートリポジトリを追加（YOUR_USERNAMEとYOUR_REPO_NAMEを置き換え）
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# メインブランチを設定
git branch -M main

# GitHubにプッシュ
git push -u origin main
```

## 代替方法：GitHub CLIを使用（より簡単）

GitHub CLIがインストールされている場合：

```bash
# GitHubにログイン
gh auth login

# リポジトリを作成してプッシュ（すべて自動）
gh repo create my-react-app --public --source=. --remote=origin --push
```

