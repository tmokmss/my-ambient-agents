# Ambient Agents

Scheduled agents running on GitHub Actions that gather information from various sources and generate daily reports. Results are deployed as a static site via Astro and GitHub Pages.

## レポートの日替わり実行

通常は全日 Claude Code。Actions 変数 `CODEX_REPORTS` が `true` のときだけ、main の6種類のレポートを開始時の JST 日付で切り替える。2026-12-14 は Claude、翌日は Codex。月末・年末でも交互になる。手動実行も同じルール。Issue の整理・自動実装は引き続き Claude が担当する。

**公開リポジトリでは無効が既定。** [OpenAI のガイド](https://learn.chatgpt.com/docs/auth/ci-cd-auth)は、この認証方法を公開・OSS リポジトリで使用しないよう明記している。以下の分離でもその対象になる。外部記事を処理する生成ジョブには ChatGPT のセッションがあり、信頼できない main のコード、認証情報の漏洩、生成物への混入や認証の破損を完全には防げない。公開ログにデバッグ出力を追加しない。

### 実験用設定

1. GitHub Environments に `codex` と `codex-writer` を作り、両方とも deployment branches を main のみに制限する。以下の2つの Secret はリポジトリ共通の Secrets に登録しない。
2. `codex-writer` に `AUTH_WRITER` を登録する。対象リポジトリだけに Environments 書き込み権限を持つ期限付き fine-grained PAT を使う。この権限は単一 Secret に限定できない。公開鍵の取得と、固定名の Secret の更新を行うジョブだけで使う。
3. `codex` に `CODEX_AUTH_JSON_B64` を登録する。CI 専用の独立した ChatGPT ログインで作った auth.json を改行なしで Base64 化した値。既存の端末とセッションを共有しない。Buzz Digest は既存の YOUTUBE_DATA_API_KEY も使う。
4. 有効化は Actions のリポジトリ変数 `CODEX_REPORTS=true`。削除すると次回から全日 Claude に戻る。すでに実行中の処理は停止しない。

### ジョブの境界と復旧

- `codex-report.yml` は定期・手動実行の呼び出し元からのみ使う。共通の concurrency グループで公開鍵取得から書き戻しまで直列化し、生成ジョブの開始時に Environment Secret を読む。[GitHub の queue 設定](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency)で最大100件を待機させる。
- Codex の標準出力・標準エラーは破棄する。更新した認証情報は GitHub の公開鍵で暗号化し、暗号文だけを別ランナーに渡す。書き戻し側は checkout も生成物の実行もしない。生成失敗時も認証情報が変われば保存を試みる。
- Codex 側では検証済みの新規レポート1件だけを Contents API で追加し、deploy.yml を明示的に起動する。改善 Issue は作らない。失敗時に Claude を自動実行しない。
- 書き戻しに失敗したら切り替えを無効にして待機中の実行を確認し、PAT の失効などを解消した上で新しいセッションを登録する。過去の暗号文を再送しない。公開済みレポートのデプロイだけが失敗したら deploy.yml を再実行する。

日付境界は `node --test scripts/report-provider.test.mjs`、暗号化は PyNaCl 導入済みの環境で `python3 scripts/test-seal-codex-auth.py` で検証できる。
