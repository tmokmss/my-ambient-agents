---
title: "Tech Feed ダイジェスト（2026年12月3日 夕）"
date: "2026-12-03T11:17"
category: "summary"
summary: "NSA の耐量子暗号移行勧告、Aurora のブランチ機能、AI エージェントの評価・運用設計など8ソースの技術トピック"
tags: ["security", "pqc", "ai", "aws", "database", "llm", "rust", "testing"]
---

## はてなブックマーク (テクノロジー)
- **[変化するLLM、壊れるハーネス — 品質を守るための評価と構造化](https://speakerdeck.com/nrslib/llms-evolve-harnesses-break)** ([148users](https://b.hatena.ne.jp/entry/s/speakerdeck.com/nrslib/llms-evolve-harnesses-break)) - モデルの更新に伴ってエージェントのハーネス（プロンプトやツール周りの制御）が壊れる問題を扱うスライド。品質を守るための評価と構造化がテーマ。
- **[プログラマのためのLean 4入門](https://sakurada.github.io/lean-for-programmers/)** ([60users](https://b.hatena.ne.jp/entry/s/sakurada.github.io/lean-for-programmers/)) - 定理証明支援系 Lean 4 をプログラマ向けに解説する入門コンテンツ。AI による形式検証への関心が高まっており、時宜を得た教材。
- **[UUIDだけではユーザーが困るので、表示用IDと連番IDを併用した話（マルチテナント化連載 第6回・代替キー・URL対応編）](https://zenn.dev/counterworks/articles/c4288069df0b62)** ([55users](https://b.hatena.ne.jp/entry/s/zenn.dev/counterworks/articles/c4288069df0b62)) - マルチテナント化の連載で、UUID に加えて表示用 ID と連番 ID を代替キーとして併用する設計を紹介。URL との対応も扱う。
- **[AI駆動開発で、ベロシティは1年かけて2倍、そこから1か月で5倍に —— 開発プロセスの自動化と、要件定義工程への越境](https://tech.smarthr.jp/entry/2026/12/02/170145)** ([115users](https://b.hatena.ne.jp/entry/s/tech.smarthr.jp/entry/2026/12/02/170145)) - SmartHR の開発チームが、AI 駆動開発でベロシティを伸ばした過程を報告。開発プロセスの自動化と、要件定義工程へ踏み込んだ点がポイント。

## Zenn
- **[pnpm + Renovate で役割を分けて、依存パッケージを守るモノレポ運用](https://zenn.dev/reality_tech/articles/pnpm-renovate-202612)** - 相次ぐ npm パッケージ乗っ取りを受け、pnpm の設定、Renovate、pnpm audit の3つに役割を分けて依存管理を仕組み化した事例。運用で詰まった点も紹介している。
- **[コーディングエージェントに docs と ADR を渡したときの規約違反の比較](https://zenn.dev/edash_tech_blog/articles/c3081d65f597ba)** - 同じ規約を docs 形式と ADR 形式の2通りで用意し、エージェントに機能追加させて規約違反の出方を比べた検証記事。
- **[無料のCloudflareでMinecraftサーバーを動かす](https://zenn.dev/yadokani389/articles/workers-ws-minecraft-20261202)** - Cloudflare が Workers で実験的にサポートした Rust の `wasm32-unknown-emscripten` ターゲットを使い、Free プランで Minecraft Java サーバー（Pumpkin）を Durable Object 上で動かす。接続は手元のブリッジ経由。
- **[状態を上書きするか、操作を記録するかで変わるデータモデリング](https://zenn.dev/hacobell_dev/articles/crud-vs-event-based-modeling)** - 業務システムの見積もり機能を題材に、CRUD 型とイベント（操作記録）型のモデリングを比較し、メリット・デメリットと選択基準を整理。
- **[Skills over MCP で作業手順をスキル化し、共通の AGENTS.md を約1/3にした](https://zenn.dev/marvelousu/articles/skills-over-mcp-practice)** - 肥大化した AGENTS.md から作業別の手順を SKILL.md に分離し、MCP リソースとして必要時に取得する構成にした実践記録。

## Qiita
- **[なぜReactの公式ドキュメントにHTML要素が載っているのか](https://qiita.com/uhyo/items/5c9a240f4c6256188090)** - React 公式ドキュメントに HTML 要素のリファレンスが載っている理由を考察する記事（冒頭抜粋より）。React と DOM の関係の理解に役立つ。
- **[RailsでPDFを生成するライブラリを比較（PrawnとFerrum）](https://qiita.com/kozakoza/items/2a3e4a832bbd08a6e680)** - HTML をヘッドレスブラウザ（Ferrum）で PDF 印刷する方法と、Prawn で直接描画する方法を比較する。
- **[Zend_Dateは、ロケールを指定しないとブラウザの言語に合わせて日付を読む](https://qiita.com/nkp25/items/b108590f8a87f13ec7d2)** - `2026-11-12` を `setDate()` で読み込む処理が、ブラウザ言語が英語のユーザーだけでエラーになった原因を追ったトラブルシューティング。ロケール未指定の暗黙依存が落とし穴。
- **[2周年を迎えた MCP の現在地：Skills・Elicitation・Tasks を動かして確かめた](https://qiita.com/Syoitu/items/a8e162345511633f45a4)** - MCP 公開2周年にあたり、Skills over MCP、Elicitation、Tasks を実際に動かして検証した記事（冒頭抜粋より）。
- **[Lean4で『Vibe証明』駆動開発](https://qiita.com/dsol_takatsuru/items/4d3412f4d2b35635af03)** - AI に証明を書かせながら Lean 4 で開発を進めるアプローチの紹介（冒頭抜粋より）。

## AWS 新着
- **[Announcing database branching for Amazon Aurora PostgreSQL (Preview)](https://aws.amazon.com/about-aws/whats-new/2026/12/aurora-postgresql-branching-preview/)** (2026-12-02) - 開発者や AI コーディングエージェントが、本番データに対してデータベース変更を安全に試せるブランチ機能のプレビュー。
- **[Announcing data groups to simplify multi-tenancy in Amazon Aurora (Preview)](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-aurora-data-groups/)** (2026-12-02) - 共有 Aurora PostgreSQL クラスター内でテナントごとのデータを個別に制御できる data groups のプレビュー。
- **[Amazon Athena powered by DuckDB, now available in preview](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-athena-now-powered-by-duckdb)** (2026-12-01) - Athena のサーバーレスクエリに OSS の分析 DB である DuckDB を採用したプレビュー。クエリの高速化が見込める。
- **[Amazon Redshift Serverless now lets you run SQL within seconds with no setup](https://aws.amazon.com/about-aws/whats-new/2026/12/redshift-serverless-express-configuration/)** (2026-12-01) - コンピュートやネットワークの事前設定なしに、約2秒で SQL を実行できる express configuration を追加。
- **[Amazon EC2 P7-VeraRubin UltraServers and P7-Rubin instances are now generally available](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-ec2-p7-verarubin-rubin-available/)** (2026-12-01) - NVIDIA Vera Rubin NVL72 を搭載した UltraServer と、Rubin 搭載インスタンスが GA。

## Lobsters
- **[NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-post-quantum-cryptography-to-protect-nation/)** (136pt) - NSA が耐量子暗号（PQC）への即時移行を勧告した一次情報。同じ件をはてブの複数記事や Lobsters 上の WireGuard の PQ 対応の議論も別角度で扱っている。
- **[Take care redacting WebP images](https://octet-stream.net/b/scb/2026-11-29-take-care-redacting-webp-images.html)** (110pt) - WebP 画像の黒塗り（墨消し）で注意すべき点を扱う記事。形式固有の性質により、見た目を消しても情報が残る可能性がある。
- **[Implementing 128-bit atomics in Cranelift](https://trifectatech.org/blog/implementing-128-bit-atomics-in-cranelift/)** (33pt) - コード生成基盤 Cranelift に 128 ビットのアトミック操作を実装した過程の解説。
- **[Killed any mutants lately?](https://entropicthoughts.com/killed-any-mutants-recently)** (31pt) - ミューテーションテストを実際に回した感想と知見。テストの有効性を測る手法として議論が盛り上がった（コメント17件）。

## dev.to
- **[Reliable Background Jobs in Node.js with BullMQ: Paid Twice, Still No Cake](https://dev.to/shubhradev/reliable-background-jobs-in-nodejs-with-bullmq-paid-twice-still-no-cake-18il)** - ケーキの注文と決済を例に、BullMQ と Postgres で二重実行や取りこぼしを防ぐバックグラウンドジョブの設計を解説。
- **[Cloud SQL disaster recovery across regions: one approval, a fence, and what eight failovers taught us](https://dev.to/gde/cloud-sql-disaster-recovery-across-regions-one-approval-a-fence-and-what-eight-failovers-taught-222f)** - DR レプリカと Cloud Workflow を使い、アラート起動、人の承認、旧プライマリのフェンシングで切り替える構成。8回のフェイルオーバーと16回のスイッチオーバーでの実測を紹介。
- **[Pre-Inference Guardrails & Prompt DLP: Stopping PII, Secrets & Prompt Injection Before Your LLM](https://dev.to/gde/pre-inference-guardrails-prompt-dlp-stopping-pii-secrets-prompt-injection-before-your-llm-8g9)** - LLM に渡す前に PII、シークレット、プロンプトインジェクションを検出する Guardrails/Prompt DLP エンジン（23種のチェックサム検証付き検出器、SIEM 監査）の実装紹介。
- **[My read-only AI agent found 3 AWS root causes in seconds. Then I learned why it was never wrong.](https://dev.to/aws-builders/my-read-only-ai-agent-found-3-aws-root-causes-in-seconds-then-i-learned-why-it-was-never-wrong-1odd)** - SQS、Step Functions、Lambda をわざと壊し、読み取り専用の AI エージェントが2〜6秒で原因を特定。ただし2件は自分のコードが答えを示していたという検証記録。
- **[Moving a CI job off GitHub's runners and onto Droplets](https://dev.to/remdore/moving-a-ci-job-off-githubs-runners-and-onto-droplets-152l)** - GitHub Actions の無料枠を超えた CI ジョブを、DigitalOcean の Droplet 上のセルフホスト実行に移す手順。

## TechCrunch
- **[Perplexity caught an autonomous AI hacker trying to steal tokens](https://techcrunch.com/2026/12/02/perplexity-caught-an-autonomous-ai-hacker-trying-to-steal-tokens/)** - Perplexity が、OSS のハーネス Cairn（既存の攻撃ツール Artex に類似）を使った自律型 AI 攻撃者によるトークン窃取の試みを検知したという報道。
- **[AWS is making Anthropic Claude available on-premises for the first time](https://techcrunch.com/2026/12/02/aws-is-making-anthropic-claude-available-on-premises-for-the-first-time/)** - AWS のフルマネージド AI Factories 経由で、Claude が顧客のデータセンター内で動かせるようになる。推論をオンプレミスで完結させたい企業向け。
- **[AI software factories still need human help, says Sonar CEO Tariq Shaukat](https://techcrunch.com/2026/12/02/ai-software-factories-still-need-human-help-says-sonar-ceo-tariq-shaukat/)** - コード品質ツール Sonar の CEO が、コーディングエージェントに正しい情報とコンテキストを与える人間の役割は当面大きいと語る。
- **[Sequoia, Index, and Bessemer back Ora's $75M bet to make the web ready for AI agents](https://techcrunch.com/2026/12/02/sequoia-index-and-bessemer-back-oras-75m-bet-to-make-the-web-ready-for-ai-agents/)** - Web を AI エージェントが扱える形に整える Ora が7,500万ドルを調達。Google、Anthropic、OpenAI とエージェント研究で協力している。

## Ars Technica
- **[Google reveals Gemini 4 Live and Gemini 4 Live Translate with a major speed boost](https://arstechnica.com/ai/2026/12/google-reveals-gemini-4-live-and-gemini-4-live-translate-with-a-major-speed-boost/)** - Google が音声会話モデル Gemini 4 Live とリアルタイム翻訳版を発表。大幅な高速化が売りで、音声モデルにも Gemini 4 世代が来た。
- **[How new materials can beat copper for internal chip wiring](https://arstechnica.com/science/2026/12/building-nanowires-that-conduct-better-as-they-get-thinner/)** - トランジスタ間の配線が性能のボトルネックになっているなか、細くなるほど導電性が上がるナノワイヤー素材が銅に代わる候補になるという解説。

※ Ars Technica は72時間以内で基準を満たす新規記事が2件のみだった。

## 注目トピック
今回最も多くのソースで目立ったのは、耐量子暗号（PQC）への移行圧力。NSA が即時移行を勧告し、はてブでは国内メディアが大手テック企業の支持を報じ、Lobsters では WireGuard の PQ 対応も議論されていた。dev.to では SSH の鍵交換の検証記事も出ている。暗号資産の棚卸しと PQ ハイブリッド方式の採用検討が、開発者の実務課題になりつつある。

もう一つの流れは、AI エージェントを運用・評価・防御する層の整備。Zenn では docs と ADR の違いによる規約違反の比較、AGENTS.md のスキル化があり、はてブではモデル更新で壊れるハーネスの評価を扱うスライドが上位に入った。AWS ではエージェントが安全に試せる Aurora のブランチ機能が出て、dev.to では LLM 入力前のガードレールが紹介された。一方で TechCrunch は、自律型 AI 攻撃者が実際に観測されたと報じている。エージェントに任せる範囲が広がるほど、検証と権限分離の設計が重要になる。
