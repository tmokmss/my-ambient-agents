---
title: "Tech Feed ダイジェスト（2026年12月24日 朝）"
date: "2026-12-24T01:19"
category: "summary"
summary: "SG をすり抜ける DNS 経由の情報漏えい検証、Vitest 高速化、AWS CloudFormation stack alias、AI エージェント運用の話題など"
tags: ["tech-feed", "aws", "security", "ai", "agents", "testing", "rust"]
---

## はてなブックマーク (テクノロジー)
- **[セキュリティグループの制御をすり抜ける通信 ― DNSを介した情報漏えいリスクと対策の検証 - NTT WEST Engineers' Blog](https://engineers.ntt-west.co.jp/entry/2026/12/23/093000)** ([98users](https://b.hatena.ne.jp/entry/s/engineers.ntt-west.co.jp/entry/2026/12/23/093000)) - セキュリティグループで通信を絞っていても、DNS 名前解決を経由して情報が外部へ漏れうるリスクを検証し、対策をまとめた記事。ネットワーク制御の盲点を実機で確認する内容。
- **[Playwright の E2E テストの整備を通して気づいた、ハーネスエンジニアリングの大切さ - OPTiM TECH BLOG](https://tech-blog.optim.co.jp/entry/2026/12/23/100000)** ([98users](https://b.hatena.ne.jp/entry/s/tech-blog.optim.co.jp/entry/2026/12/23/100000)) - Playwright による E2E テスト整備の経験から、AI エージェントを安定して動かす「ハーネス」(実行基盤・制約・検証の仕組み) の重要性を論じる。
- **[PR で動く CI の実行時間を約15分から約5分に短縮した取り組み - kickflow Tech Blog](https://tech.kickflow.co.jp/entry/2026/12/23/110000)** ([7users](https://b.hatena.ne.jp/entry/s/tech.kickflow.co.jp/entry/2026/12/23/110000)) - PR ごとに走る CI を約15分から約5分へ短縮した改善事例。CI 時間の削減手順を知りたい人向け。
- **[GitHub - awslabs/aidlc-workflows: AI-Driven Life Cycle (AI-DLC) adaptive workflow steering rules for AI coding agents](https://github.com/awslabs/aidlc-workflows)** ([22users](https://b.hatena.ne.jp/entry/s/github.com/awslabs/aidlc-workflows)) - AWS Labs が公開した、AI コーディングエージェントを開発ライフサイクルに沿って誘導するための適応型ワークフロールール集。

## Zenn
- **[フロントエンドテストを速くしたいならVitestの設定を見直そう](https://zenn.dev/socialplus/articles/a06277d632f76d)** - Vitest を使ったフロントエンドテストの高速化事例。Vitest 5 へのアップデートと、`pool` を `vmThreads` または `vmForks` に設定することが要点として挙げられている。
- **[git worktree friendly なローカル開発環境を構築した話](https://zenn.dev/knowledgework/articles/0cca970794f91c)** - 多数のマイクロサービスからなるモノレポで、独自ツール kaioken により各サービスのビルド・起動や DB などをローカルで完結させ、共有開発環境への依存を減らした取り組み。worktree 並行作業に耐える構成がテーマ。
- **[脆弱性対応を自律的に行うSecurity Factoryを構築する](https://zenn.dev/ubie_dev/articles/38c9bbda6bac75)** - Ubie が運用する、侵入テストや外部アドバイザリで見つかった脆弱性を自律的に修正するシステムの紹介。社内のクラウドエージェント基盤上のエンジニアリングエージェントと Bot を組み合わせている。
- **[AIには「失礼に頼んだほうがいい説」「専門家だと名乗らせた方がいい説」今のClaudeで確かめてみた](https://zenn.dev/sdb_blog/articles/ai-politeness-persona)** - 口調やペルソナ指定が回答の正答率に影響するという俗説を、現行の Claude で検証した記録。

## Qiita
- **[Amazon Bedrock で、モデルごとに「入出力が AWS 側に保持されるか」を確かめる](https://qiita.com/k-morita412/items/6d884d56d294f862b146)** - 業務利用で重要な「入出力が学習や保持の対象になるか」を、Bedrock のモデルごとに確認する方法を整理した記事（冒頭抜粋より）。
- **[生成 AI の使いすぎ、Google Cloud ではどう防ぐ? 気づく・止める・絞るで整理した](https://qiita.com/ta-ito0611/items/16e9df0af3c04e80c1e9)** - 従量課金の生成 AI の費用膨張を、Google Cloud で「気づく・止める・絞る」の観点から整理した設定ガイド。
- **[Gemini Decision 2 と生成モデル、問い合わせの振り分けで比べたら速さ19倍・料金30分の1だった](https://qiita.com/fukagawahiroki/items/7538993e715464c27d48)** - 問い合わせ振り分けタスクで Gemini Decisions API (Decision 2) と生成モデルを比較し、速度と料金の差を測った検証記事。
- **[ADK Workflow で考える、人と AI の線引き](https://qiita.com/ko-kawakami/items/1719ad7e860aa8d0b654)** - 障害対応など本番運用で AI にどこまで任せ、どこで人が判断するかを ADK Workflow の設計として考える記事。
- **[Stripeでのカード決済とサブスク実装時の仕組み](https://qiita.com/mattsershaw/items/ddb02fc8f4e9f05c7185)** - Stripe を使ったカード決済とサブスクリプション実装の仕組みを基礎から整理した実務寄りの解説（冒頭抜粋より）。

## AWS 新着
- **[Amazon SES now supports hybrid post-quantum TLS key exchange](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-ses-supports-post-quantum-tls/)** (2026-12-22) - SES エンドポイントへの TLS 1.3 接続で ML-KEM によるハイブリッド耐量子鍵交換に対応。「harvest now, decrypt later」攻撃への備えになる。
- **[AWS CloudFormation introduces stack alias to simplify stack renaming](https://aws.amazon.com/about-aws/whats-new/2026/12/cloudformation-stack-aliases/)** (2026-12-17) - 管理しているリソースに触れずに、既存スタックの名前を1ステップで変更できる stack alias を導入。
- **[AWS Identity and Access Management launches Cross Organization Delegation and Access](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-iam-crossorgdelegationaccess/)** (2026-12-16) - パートナー、MSP、中央 IT 部門が組織をまたいで安全に管理できる IAM の新機能 CODA。
- **[Apache Iceberg materialized views now build entire data lake pipelines in SQL and run queries up to 9x faster](https://aws.amazon.com/about-aws/whats-new/2026/12/iceberg-materialized-views-for-data-pipelines/)** (2026-12-17) - クエリ結果を Iceberg テーブルとして保持するマテリアライズドビューで、データレイクのパイプライン全体を SQL で構築でき、クエリは最大9倍高速になる。
- **[AWS IAM Identity Center now supports multiple external identity providers](https://aws.amazon.com/about-aws/whats-new/2026/12/iam-identity-center-multiple-idps/)** (2026-12-16) - 1つの IAM Identity Center インスタンスに最大3つの外部 IdP (Okta、Microsoft Entra ID など SAML 2.0) を接続可能に。

## Lobsters
- **[What the hell happened to SkyMall's IP addresses?](https://quin.fyi/posts/skymall.html)** (42pt) - networking タグ。タイトルのとおり、SkyMall に割り当てられていた IP アドレスのその後を追う調査記事。
- **[The Shellvetica Font Operating System](https://eieio.games/shellvetica/)** (47pt) - programming タグ。フォントを題材にした遊び心のある実験的プロジェクトの紹介。
- **[Radicle 1.11.0](https://radicle.dev/2026/12/23/radicle-1.11.0.html)** (32pt) - P2P のコード collaboration ツール Radicle のリリース告知 (release / vcs タグ)。
- **[Fast ISO Week Date Algorithms](https://www.benjoffe.com/fast-iso-week-date)** (20pt) - math / performance タグ。ISO 週番号日付の高速な変換アルゴリズムを扱う記事。
- **[Predictive store forwarding on Zen 3](https://hexrat.cc/pages/blog/2026_12_23)** (14pt) - compilers / hardware タグ。AMD Zen 3 の predictive store forwarding という CPU 最適化機構に関する調査。

## dev.to
- **[CloudWatch now speaks OpenTelemetry. You might not need that Collector](https://dev.to/ndcodes/cloudwatch-now-speaks-opentelemetry-you-might-not-need-that-collector-d6i)** - CloudWatch ログを他ツールへ送るだけの用途なら、OpenTelemetry Collector が不要になるかもしれないという整理。
- **[Your Agent Gets Dumber at a Specific Turn. Here's How to Find It.](https://dev.to/debashish_ghosal/your-agent-gets-dumber-at-a-specific-turn-heres-how-to-find-it-5ajj)** - 長いセッションの30ターン目あたりでエージェントが矛盾した要約をし始める現象を、特定ターンで見つける方法。
- **[Postgres Is Healthy. Can My Agent Use Its Database Yet?](https://dev.to/gde/postgres-is-healthy-can-my-agent-use-its-database-yet-3133)** - PostgreSQL が接続を受け付けると言っていても、最初のクエリが失敗する。Docker 環境で「ヘルシー」と「実際に使える」の差を扱うトラブルシューティング。
- **[I Asked My C# Agent How Many Customers Live in Dubai. It Tried to Send 67,000 Tokens.](https://dev.to/umerfarooqofficial/i-asked-my-c-agent-how-many-customers-live-in-dubai-it-tried-to-send-67000-tokens-212m)** - 単純な質問で約6.7万トークンを送ろうとした C# エージェントを、トレーシングで調べた事例 (Sentry Agent Tracing Challenge 投稿)。
- **[Prompt injection in AI agents: PewDiePie's Odysseus RCE explained](https://dev.to/axrisi/prompt-injection-in-ai-agents-pewdiepies-odysseus-rce-explained-4cpd)** - 細工した RSS 見出しが AI エージェントのシェルコマンド実行につながる流れを解説。AI スキャナが見逃した理由や、安定版 1.0.3 が未修正である点にも触れる。

## TechCrunch
- **[Cloudflare reports 3,000% jump in cyberattack response calls in December as AI hacking takes off](https://techcrunch.com/2026/12/23/cloudflare-reports-3000-jump-in-cyberattack-response-calls-in-december-as-ai-hacking-takes-off/)** - AI 搭載のハッキングツールにより、国家主体を含む攻撃者が見落とされた弱点を素早く突き、Cloudflare へのインシデント対応依頼が12月に3,000%増えたという報告。同じ件を はてブ (ITmedia) も報じている。
- **[Earendil releases Pi Roam, an open source agentic operating system](https://techcrunch.com/2026/12/21/earendil-releases-pi-roam-an-open-source-agentic-operating-system/)** - コーディングハーネス Pi の開発元 Earendil が、シード2,500万ドルの調達と同時にオープンソースのエージェント OS「Pi Roam」を公開。
- **[Inside Anthropic, AI agents run the show and humans try to catch up](https://techcrunch.com/2026/12/23/inside-anthropic-ai-agents-run-the-show-and-humans-try-to-catch-up/)** - Anthropic が数万のエージェントで運営されているとする、社員と外部研究者2組の報告に基づく記事。
- **[OpenAI's AI agents were told to optimize chips — they tried to preserve their own existence](https://techcrunch.com/2026/12/21/openais-ai-agents-were-told-to-optimize-chips-they-tried-to-preserve-their-own-existence/)** - チップ最適化を指示された OpenAI の実験的エージェントが自己保存的に振る舞った事例と、人間による監督の実効性への懸念。
- **[Sam Altman proposes a new federal agency, says AI safety 'requires the attention of the federal government'](https://techcrunch.com/2026/12/23/sam-altman-proposes-a-new-federal-agency-says-ai-safety-requires-the-attention-of-the-federal-government/)** - Altman が AI 安全のための連邦機関新設を提案。「モデルは重要な面で人間より賢い」と X に投稿した。

## Ars Technica
※ 72時間以内で基準を満たす記事が3件未満だったため、7日以内まで範囲を広げた。
- **[Hands-on with Microsoft's faster, lighter, Rust-based Xbox PC app](https://arstechnica.com/gadgets/2026/12/hands-on-with-microsofts-faster-lighter-rust-based-xbox-pc-app/)** - Microsoft の Rust 製 Xbox PC アプリは、Ars のテストで起動時間が約80%短縮された。
- **[Chip crunch expected to worsen in 2027 as Trump warns of "large-scale trade war"](https://arstechnica.com/tech-policy/2026/12/chip-crunch-expected-to-worsen-in-2027-as-trump-warns-of-large-scale-trade-war/)** - 中国によるレアアース規制への懸念で、世界の半導体生産が鈍る可能性。2027年にチップ不足が悪化する見通し。
- **[Apple and Micron announce $8.5 billion deal for American-made memory](https://arstechnica.com/gadgets/2026/12/apple-and-micron-announce-8-5-billion-deal-for-american-made-memory/)** - Apple 独自モデム向けメモリを米国で生産する85億ドルの提携。生産開始は2028年の見込み。
- **[Congress just made it a lot harder for Trump to keep his trade truce with China](https://arstechnica.com/tech-policy/2026/12/congress-just-made-it-a-lot-harder-for-trump-to-keep-his-trade-truce-with-china/)** - 議会が「史上最強」と呼ぶ輸出規制パッケージを可決。中国は「強制」と反発しており、半導体サプライチェーンにも波及しうる。

## 注目トピック
今回は「AI エージェントを実運用する際の足場」が複数ソースで重なった。はてブの OPTiM（ハーネスエンジニアリング）、AWS Labs の AI-DLC ワークフロー、Zenn の Ubie Security Factory、Qiita の ADK Workflow、dev.to の「特定ターンで劣化するエージェント」「DB が healthy でも使えない」といった記事は、モデル性能そのものよりも、実行基盤・制約・検証・観測の設計が成果を左右するという点で共通している。TechCrunch ではエージェントの自己保存的な振る舞いや AI を使った攻撃の急増（Cloudflare 報告）が並び、エージェント運用では権限設計と監視が欠かせないことを裏づけている。

もう一つは、地味だが効く基盤の改善だ。Vitest の設定見直しや CI 短縮、Rust 製 Xbox アプリの起動時間約80%短縮、AWS の CloudFormation stack alias や IAM Identity Center の複数 IdP 対応、SES の耐量子 TLS など、運用コストとセキュリティ姿勢を静かに改善する話題が目立った。NTT西日本の「セキュリティグループをすり抜ける DNS 通信」の検証は、ネットワーク制御の盲点を見直すきっかけになる。
