import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let _client: SupabaseClient | null = null;

/**
 * Supabaseクライアントを遅延初期化します。
 * - ビルド/プリレンダー時に環境変数が無いケースでも例外にしない
 * - 実行環境でenvが揃っていれば、初回呼び出し時に生成
 */
export function getSupabaseClient(): SupabaseClient | null {
  if (_client) return _client;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) return null;

  _client = createClient(supabaseUrl, supabaseAnonKey);
  return _client;
}

