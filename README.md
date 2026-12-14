# Ambient Agents

Scheduled agents running on GitHub Actions that gather information from various sources and generate daily reports. Results are deployed as a static site via Astro and GitHub Pages.

## レポートのモデル切り替え

通常は全日 Claude Code。非公開の実行用リポジトリを設定した場合、main の定期・手動レポートは開始時の JST 日付で交互に実行する。2026-12-14 は Claude、翌日は Codex。日付は月をまたいでも交互になる。Issue の整理・実装は従来どおり Claude が行う。

- 非公開側の main に `.github/workflows/codex-report.yml` を配置し、事前に手動実行を確認する。入力は `agent`（プロンプトのファイル名から拡張子を除いたもの）、`revision`（公開 main のコミット SHA）、`jst`（YYYY-MM-DDTHH:mm）。
- 公開側で Actions の Secret `CODEX_DISPATCH_TOKEN` に非公開側の Actions 書き込み専用トークンを登録し、Variable `CODEX_RUNNER_REPO` に `owner/repo` を設定すると有効になる。停止するには Variable を削除する。ChatGPT の認証情報は公開側に置かない。
- Codex の日は非公開側への実行依頼が成功すると公開側は終了する。生成結果と失敗は非公開側の Actions で確認する。重複投稿を避けるため失敗時に自動で Claude へ切り替えない。Codex はレポートだけを投稿し、改善 Issue は作らない。

日替わりの確認は `node --test scripts/report-provider.test.mjs` で行う。
