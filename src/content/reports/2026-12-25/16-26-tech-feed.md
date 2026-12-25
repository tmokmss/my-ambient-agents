---
title: "Tech Feed ダイジェスト（2026年12月25日 夕）"
date: "2026-12-25T16:26"
category: "summary"
summary: "ログへのカード情報残存、Claude 5.6 の AWS 提供、Aurora クラスタグループ、Roc の sans-io など 8 ソースの技術ダイジェスト"
tags: ["security", "aws", "ai", "testing", "database", "rust", "frontend"]
---

## はてなブックマーク (テクノロジー)
- **[セカスト通販、クレカ情報5.4万件漏えい　全ケタ＋セキュリティコードも　ログに6か月間記録「適切でなかった」](https://www.itmedia.co.jp/news/article/2612/25/2000004406/)** ([267users](https://b.hatena.ne.jp/entry/s/www.itmedia.co.jp/news/article/2612/25/2000004406/)) - カード番号の全桁とセキュリティコードがアプリケーションログに約6か月間残っていたという漏えい事案。ログ出力時のマスキングと保持設計を見直す教訓になる。同件は ASCII.jp も報じている。
- **[なぜテスト環境に「本番データ」が？　楽天証券、プロがあきれた「3つの侵入ルート」](https://www.itmedia.co.jp/news/article/2612/25/2000004391/)** ([52users](https://b.hatena.ne.jp/entry/s/www.itmedia.co.jp/news/article/2612/25/2000004391/)) - テスト環境に本番データが置かれていたことが問題視された事例を、侵入ルートの観点で解説する記事。環境分離とデータ取り扱いの設計を考える材料になる。
- **[BFFに頼らずセキュアにAccess Tokenを管理したい - クロスマート Tech Blog](https://xmart-techblog.hatenablog.com/entry/2026/12/25/110138)** ([53users](https://b.hatena.ne.jp/entry/s/xmart-techblog.hatenablog.com/entry/2026/12/25/110138)) - SPA で BFF（Backend For Frontend）を使わずに Access Token を安全に扱う方法を検討した記事。トークン保管の設計判断の参考になる。
- **[ローカル開発環境をDependabotで安全に更新する](https://songmu.jp/riji/entry/2026-12-25-local-dev-updates-with-dependabot.html)** ([12users](https://b.hatena.ne.jp/entry/s/songmu.jp/riji/entry/2026-12-25-local-dev-updates-with-dependabot.html)) - 開発用ツール類の更新を Dependabot に任せ、サプライチェーンリスクを抑えつつ追従する運用の提案。
- **[僕もAIも高速なコードを書く | gihyo.jp](https://gihyo.jp/article/2026/12/human-and-ai-high-speed-coding)** ([93users](https://b.hatena.ne.jp/entry/s/gihyo.jp/article/2026/12/human-and-ai-high-speed-coding)) - 人間と AI がそれぞれ高速なコードを書くというテーマの連載記事。パフォーマンスを意識した実装を AI とどう進めるかを扱う。

## Zenn
- **[モンスト DB の Aurora 移行奮闘記](https://zenn.dev/mixi/articles/3f3206091ff47f)** - オンプレの MariaDB を 4 回に分けて Aurora へ移行した記録。AWS DMS（FullLoad + CDC + Validation）を使い、切り戻しにも DMS を用意し、代替として percona toolkit を整備した。本番ではオンプレ側 timeout が DMS 推奨値より短く接続断が起きるなど、リハーサルで出なかった問題も紹介されている。
- **[CI/CD をコツコツ改善したら、半分の時間になった](https://zenn.dev/my_vision/articles/2026-ci-improvement)** - AI に PR ベースで開発を任せる体制で膨らんだ CI/CD のフラストレーションを、段階的な改善で半分の時間に短縮した成果報告。
- **[Go 1.28 で答えが変わる、小さな変更の詰め合わせ](https://zenn.dev/mattn/articles/162d0bfd272384)** - リリースノート下書きにある `strconv.Unquote` の修正（16進・8進エスケープを含むシングルクォートの rune リテラルで正しい UTF-8 を返す）など、既存コードの結果が変わりうる小変更をまとめる。
- **[なぜ「全部E2Eにする」という考えにこれほど心を躍らされているのか](https://zenn.dev/ubie_dev/articles/42b611fb439c4b)** - 「単体テストを捨てて E2E に寄せる」という最近の議論を受け、E2E をもっと書くべきという立場でテスト戦略を論じる。
- **[コーディングエージェントとライブラリの進化](https://zenn.dev/sisiodos/articles/25b075a80f269f)** - コード生成の限界費用が下がると、エージェントが既存ライブラリを使わず直接実装を選ぶ場合があり、再利用の経済的動機が変わるという考察。

## Qiita
（※ 各項目は冒頭抜粋から読み取れる範囲の紹介）
- **[GitHub Copilot Evals 入門：自作の Agent Skills を VS Code でテストする](https://qiita.com/shahin0809/items/662f4ddafac261257a78)** - 自作 Agent Skills を VS Code 上で評価（Evals）する手順を検証する記事。
- **[GeminiはExcelやPowerPointをそのまま読めるのか？PDFに変換した場合と比べてみた](https://qiita.com/y-miyake/items/c147793e293dfc984f54)** - 2026年11月の Gemini API 更新で xlsx / pptx を直接渡せるようになった点を、PDF 変換経由と比較する検証。
- **[ADK？LangGraph？今さら聞けないAIエージェントのフレームワーク11種を比べてみた【Google Cloud】](https://qiita.com/na-tamura/items/f5df5b80a3ecc6fce4f4)** - 主要な 11 種のエージェントフレームワークを、用途やクラウドとの相性、放置した際の自律動作範囲などで比較。
- **[AIが書いたコードの説明が読めないので、「読める形」にする skill を作って比べてみた](https://qiita.com/27am/items/fdef6cceff9d38c28e50)** - Java 7 経験者が Claude Code の出力説明を読みやすくする skill を作り、効果を比較した記録。
- **[AIエージェントにインフラの構築・運用を安全に任せる手順：ExastroのAIアシスタントとAnsibleで実行前・実行中・実行後の統制を確かめる](https://qiita.com/Exastro-community/items/9cb749ebbb94cb30c68b)** - AI にインフラ変更を任せる際の、実行前・中・後の統制と変更の説明可能性を Exastro と Ansible で確かめる手順。

## AWS 新着
- **[Claude Sonnet 5.6 and Claude Opus 5.6 are now available on AWS](https://aws.amazon.com/about-aws/whats-new/2026/12/claude-sonnet-opus-5-6-aws/)** (2026-12-21) - 日常的なコーディングや業務向けの最新 Claude として Sonnet 5.6 / Opus 5.6 が AWS で利用可能に。Opus 5.6 は複雑なコーディング向けの最上位モデルと説明されている。
- **[Announcing database cluster groups for Amazon Aurora PostgreSQL (Preview)](https://aws.amazon.com/about-aws/whats-new/2026/12/database-cluster-groups-aurora-postgresql-preview)** (2026-12-17) - 複数の Aurora PostgreSQL クラスタをグループとして管理し、運用とスケーリングを簡素化する新機能のプレビュー。
- **[AWS Lambda now supports layers with tag-based access control for all layer versions](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-lambda-layers-resource-tags-abac/)** (2026-12-17) - Lambda レイヤーが独立したリソースとなり、作成・更新・削除やタグ付け、IAM ポリシーによるタグベースのアクセス制御ができるようになった。
- **[Amazon RDS simplifies encryption changes and cross-account snapshot restores](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-rds-simplifies-encryption-changes-cross-account-snapshot-restores/)** (2026-12-16) - スナップショットやポイントインタイム復元、リードレプリカ作成時に、未暗号化インスタンスの暗号化や KMS キーの変更が可能に。
- **[Amazon Aurora DSQL now supports savepoints](https://aws.amazon.com/about-aws/whats-new/2026/12/aurora-dsql-savepoints/)** (2026-12-16) - SAVEPOINT / RELEASE SAVEPOINT / ROLLBACK TO SAVEPOINT に対応し、トランザクション全体を巻き戻さず部分的にやり直せる。

## Lobsters
- **[Roc is sans-io](https://arjunbajaj.com/roc-is-sans-io/)** (33pt) - Roc 言語が I/O を言語側に閉じ込めない sans-io 的な設計であることを論じる記事（programming タグ）。
- **[New Floating Point Parsing/Formatting Implementation](https://ziglang.org/devlog/2026/?2026-12-24#2026-12-24)** (16pt) - Zig の devlog より、浮動小数点の解析・整形の新実装に関する報告。
- **[AirDrop Me If You Can](https://calif.io/research/airdrop)** (13pt) - AirDrop を対象としたセキュリティ調査（security タグ）。
- **[What if I told you Matrix can be 100% metadata private?](https://matrix.org/blog/2026/12/24/metadata-private-matrix/)** (9pt) - Matrix 公式ブログによる、メタデータを完全に秘匿できる構成の紹介。
- **[Ruby 4.1.0 Released](https://www.ruby-lang.org/en/news/2026/12/25/ruby-4-1-0-released/)** (6pt) - Ruby 4.1.0 のリリース告知。

## dev.to
- **[One llama.cpp Commit Makes Gemma 4 E2B Read Prompts 2.59x Faster on an Intel Iris Xe](https://dev.to/gde/one-llamacpp-commit-makes-gemma-4-e2b-read-prompts-259x-faster-on-an-intel-iris-xe-15g7)** - Intel Iris Xe 上の Gemma 4 E2B で、llama.cpp の 10 月ビルドと 12 月ビルドを比較。プロンプト処理が 387 から 1,166 tok/s に向上し、主因は Gemma 4 関連の 1 コミットだと報告している。
- **[Before Blaming a Docker Sandbox Policy, Count the Requests That Arrived](https://dev.to/gde/before-blaming-a-docker-sandbox-policy-count-the-requests-that-arrived-1n62)** - クライアントが到達できないと言うのに受信側のカウンタが 1 のままだった事例から、ポリシーを疑う前に実際に届いたリクエスト数を数えて切り分けることを説く。
- **[The Payment Webhook Arrived Twice. Did You Credit the User Twice?](https://dev.to/azaleakuts/the-payment-webhook-arrived-twice-did-you-credit-the-user-twice-3p6f)** - 入金処理がコミット後に 200 を返す前にクラッシュすると、Webhook の再送で二重入金になる問題と、その防ぎ方を扱う。
- **[Serverless Data Pipelines Are a Trap Below 1 TB](https://dev.to/aws-builders/serverless-data-pipelines-are-a-trap-below-1-tb-mhc)** - Glue や EMR Serverless は小規模データではコスト・複雑さの面で割に合わないとして、DuckDB 等の選択肢を提案する。
- **[Fixing "can't find crate" for Rust proc macros on macOS 27](https://dev.to/puritanic/fixing-cant-find-crate-for-rust-proc-macros-on-macos-27-14oj)** - macOS 27 へ更新後、Rust のリリースビルドで proc macro の crate が見つからなくなる問題の対処法。

## TechCrunch
※ 72時間以内の技術記事で、過去レポートとの重複を除くと該当は 1 件のみだった。
- **[Popular to-do app Things now works with ChatGPT and Claude](https://techcrunch.com/2026/12/24/popular-to-do-app-things-now-works-with-chatgpt-and-claude/)** - ToDo アプリ Things が MCP 経由で ChatGPT や Claude から連携可能に。タスク作成やプロジェクト整理、スケジュール管理を AI アシスタントから指示できる。

## Ars Technica
※ 72時間以内では候補が足りなかったため 7 日以内まで範囲を広げた。
- **[EFF's new browser extension strips Google and Bing down to Just the Links](https://arstechnica.com/gadgets/2026/12/effs-new-browser-extension-strips-google-and-bing-down-to-just-the-links/)** - EFF の新しいブラウザ拡張が、Google や Bing の検索結果から AI 要約を取り除き、有用な検索機能は残してリンクだけの表示にする。
- **[State Department takes systems offline amid cybersecurity investigation](https://arstechnica.com/gadgets/2026/12/state-department-takes-systems-offline-amid-cybersecurity-investigation/)** - 米国務省が、重大な Windows 脆弱性の悪用が続くなかで調査のためシステムをオフラインにした。

## 注目トピック
ログや環境分離の設計ミスによる情報漏えい（セカスト通販のカード情報ログ残存、楽天証券のテスト環境の本番データ）が国内で続き、機密データをログに出さない設計とテスト環境の分離が改めて論点になっている。AWS 側でも RDS の暗号化変更や Lambda レイヤーのタグベースアクセス制御など、セキュリティ運用を細かく制御する機能が追加された。

もう一つの流れは AI 開発の周辺領域の広がりで、Claude 5.6 の AWS 提供、Copilot Evals による skill の評価、エージェントフレームワークの比較、エージェントが既存ライブラリより直接実装を選ぶという考察など、AI を前提にしたツールと設計の話題が各ソースに並んだ。一方で Aurora への DMS 移行や Docker での切り分け、Webhook の冪等性といった基本に根ざした実務記事の価値も変わらず高い。
