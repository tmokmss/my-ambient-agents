---
title: "Tech Feed ダイジェスト（2026年12月5日 夕）"
date: "2026-12-05T17:54"
category: "summary"
summary: "AD 運用の再考、pgvector HNSW のフィルタ落ち、EBS Adaptive Volumes、耐量子 SSH、MongoDB フェイルオーバー実測など"
tags: ["tech-feed", "aws", "ai", "security", "database", "postquantum", "agents"]
---

## はてなブックマーク (テクノロジー)
- **[そろそろ Active Directory は終わりにしようか - Qiita](https://qiita.com/murasamelabo/items/df5879377310054004a7)** ([246users](https://b.hatena.ne.jp/entry/s/qiita.com/murasamelabo/items/df5879377310054004a7)) - AD の各概念を概要・詳細・実機での動きまで説明するドキュメントを紹介する記事。タイトルに反して「オンプレ AD を捨てて Entra ID へ移行しよう」という主張ではなく、仕組みを理解し直す趣旨とのこと。
- **[形式手法特論：Lean における帰納法と Knaster-Tarski の不動点定理](https://speakerdeck.com/ytaka23/kernelvm-hokuriku-09-001)** ([56users](https://b.hatena.ne.jp/entry/s/speakerdeck.com/ytaka23/kernelvm-hokuriku-09-001)) - Kernel VM Study Hokuriku の発表資料。Lean 4 での帰納法と不動点定理の扱いを題材にした形式手法の解説。
- **[Claude Code のサブスクリプションで e2e を動かす](https://zenn.dev/ubie_dev/articles/ec5badae9082af)** ([48users](https://b.hatena.ne.jp/entry/s/zenn.dev/ubie_dev/articles/ec5badae9082af)) - AI エージェント向け E2E テストフレームワーク「e2e」を、外部ハーネスでは使えない Claude サブスクリプションで動かすため、ACP 対応を使って Claude Code 経由で実行する手順を紹介している。
- **[AIが運用する時代のSaaS DB構成考察 - re:Invent 2026での発表を添えて](https://speakerdeck.com/myfinder/agent-native-saas-db-dot-pptx)** ([28users](https://b.hatena.ne.jp/entry/s/speakerdeck.com/myfinder/agent-native-saas-db-dot-pptx)) - AI エージェントが運用する前提での SaaS の DB 構成を考察する発表資料。re:Invent で発表された Aurora 新機能との関係にも触れている。
- **[GitHub - openai/mcpfs: MCP Filesystem Tools](https://github.com/openai/mcpfs)** ([25users](https://b.hatena.ne.jp/entry/s/github.com/openai/mcpfs)) - OpenAI が公開した、MCP のファイルシステム系ツールのリポジトリ。

## Zenn
- **[Functional Vertical Slice Architecture というフロントエンドアーキテクチャのすすめ](https://zenn.dev/imaimai17468/articles/c786a7991bc272)** - 機能変更で複数ディレクトリを横断する、副作用とロジックが混在してテストしづらい、といった React アプリの設計課題に対し、機能単位の垂直スライスと関数型の考え方を組み合わせる構成を提案する。
- **[Unity の落とし穴を CLAUDE.md に7行書いたら、Claude Code が踏む回数が70回中10回→0回になった](https://zenn.dev/masaki_mori72/articles/38499661c3c555)** - 7通りの頼み方を10回ずつ、CLAUDE.md の有無で比較した検証。非推奨の `rb.velocity` など「やってはいけない書き方と代替」を7行書くだけで、古い書き方を踏む回数が減った。比較に使ったスクリプトの作りも解説。
- **[LLMアプリケーション評価のアンチパターン7選](https://zenn.dev/aishift/articles/7246500ac3064f)** - 顧客向け LLM アプリの評価を担当する筆者が、入出力だけでなくユーザー行動ログやフィードバックも使う評価で陥りがちな失敗を7つに整理している。
- **[脆弱性判断AI Agentのおかげで安眠できる](https://zenn.dev/wwwave/articles/9ceb0469e24c1e)** - 毎日大量に公開される脆弱性（報告数は6年で4.3倍）の全件対応は不可能という課題に、自社の利用状況に照らして対応要否を判断させる AI Agent を作り運用を始めた事例。
- **[Skill / MCP と計測でたわむれる](https://zenn.dev/google_cloud_jp/articles/8a7c677525092b)** - google-adk と mcp を使い、Agent Skills と MCP を Gemini 上で実測して比較した検証記録。数値は実行ごとに揺らぐ点を前提に書かれている。

## Qiita
- **[pgvectorのHNSW＋権限フィルタで件数が減る問題をiterative scanで直す](https://qiita.com/takumi_engineer/items/a16fcd39a3d5bd7167b0)** - 権限・テナントで絞り込む RAG では HNSW インデックスが要求件数より少ない行しか返すことがある。原因と `hnsw.iterative_scan` による対処、件数不足を検知するテストまでを動くコードで示す（冒頭抜粋より）。
- **[Databricksのmetric viewがどれだけ使われているか、systemテーブルで数えてみた](https://qiita.com/calderarie/items/893bf161f1d04d426f06)** - Databricks の system テーブルを集計して、自社でメトリックビューがどの程度使われているかを調べた記録。
- **[責任から検証へ ― AI 時代のレビューを考える](https://qiita.com/pyto86pri/items/6b4bf4589d302aa90c11)** - コードをほぼ AI が書くようになった現場で、レビューの役割を「責任の所在」から「検証」へ捉え直す考察（冒頭抜粋より）。
- **[「オブザーバビリティ成熟度チェック」で始めるチームの課題特定と改善アクションの紹介](https://qiita.com/Fendo181/items/20b84f464d480e0eeda1)** - New Relic 等の導入後に「入れただけ」で終わらないよう、成熟度チェックで課題を特定して改善アクションにつなげる方法を紹介。
- **[Copilot Chat にもスキルが来たので エージェントとスキルの使い分けを整理してみる](https://qiita.com/Takashi_Masumori/items/fe06fe3d29959baf4480)** - Microsoft 365 Copilot Chat で SKILL.md / ZIP のアップロードやチャット内生成でスキルが使えるようになった。エージェントとの使い分けを整理している。

## AWS 新着
- **[Amazon EBS announces Adaptive Volumes that charge for the storage you use, not the volume size you provision](https://aws.amazon.com/about-aws/whats-new/2026/11/ebs-adaptive-volumes)** (2026-11-30) - プロビジョニングしたサイズではなく実際に保存したデータ量で課金される EBS ボリューム。将来の成長分を見込んだ大きめのサイズ指定でもコストが膨らまず、課金体系の前提が変わる。
- **[AWS Identity and Access Management (IAM) announces support for agent and workload identity (preview)](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-iam-agent-workload-identity/)** (2026-12-01) - AI エージェントやアプリなど非人間の呼び出し元に検証可能なアイデンティティを付与する IAM の新機能（プレビュー）。EKS でも同種の Pod 向け対応がプレビューで発表されている。
- **[AWS announces preview of AWS Credential Daemon for on-host credentials management](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-credential-daemon/)** (2026-12-01) - AWS 認証情報やサードパーティのシークレットをハードウェア鍵で封印してホスト上で管理する、OSS のローカル認証情報マネージャー `credsd`（プレビュー）。
- **[Amazon OpenSearch Service now supports trillion-scale vector search with fast, accurate results](https://aws.amazon.com/about-aws/whats-new/2026/11/opensearch-trillion-scale-vectors/)** (2026-11-29) - OpenSearch 3.9 以降で単一ドメインに兆単位のベクトルを格納でき、ホットデータの p90 レイテンシ 25ms 未満・再現率 90% 超とされる。
- **[Claude Managed Agents for Amazon Bedrock is now available in preview](https://aws.amazon.com/about-aws/whats-new/2026/12/claude-managed-agents-amazon-bedrock-preview/)** (2026-12-01) - Anthropic が構築した Claude Managed Agents を、AWS が運用するフルマネージドサービスとして既存の AWS 環境内で動かせる（プレビュー）。

## Lobsters
- **[Post-Quantum GitHub SSH](https://bauer.codes/post/2026/12/post-quantum-github-ssh/)** (97pt) - GitHub への SSH 接続を耐量子鍵交換で行う話。ssh クライアント設定で PQ アルゴリズムを使う実践的な内容と見られる（タイトル・タグ security からの推測を含む）。同日 OpenSSH の暗号まわりの変更を扱う記事も上がっている。
- **[My second-hand 5G router came with a Tailscale backdoor named after me](https://blog.euhe.eu/posts/second-hand-router-backdoor/)** (38pt) - 中古の 5G ルーターに、自分の名前が付いた Tailscale バックドアが仕込まれていたというセキュリティ事例。中古ネットワーク機器の初期化の重要性を示す。
- **[ASCII Validation from 2.5 to 114 GB/s with SIMD](https://modulovalue.com/blog/vectorizing-ascii-decoding/)** (14pt) - ASCII 検証を SIMD でベクトル化し、2.5GB/s から 114GB/s まで高速化した過程を追うパフォーマンス記事。
- **[Formally verifying Erlang/Elixir programs with embedded Lean proofs](https://dashbit.co/blog/formally-verifying-erlang-elixir-programs-with-lean)** (19pt) - Dashbit による、Erlang/Elixir のコードに Lean の証明を埋め込んで形式検証する試み。
- **[Easy Anti-Cheat for Linux v2 Brings Fortnite to Linux in Beta](https://onlineservices.epicgames.com/news/eac-linux-v2-brings-fortnite-to-linux-in-beta)** (10pt) - Epic が Easy Anti-Cheat の Linux 向け v2 をベータ公開し、Fortnite が Linux で動くようになる。コメントが15件付き、アンチチート導入の是非で議論になっている。

## dev.to
- **[What happens to MongoDB writes when the primary dies](https://dev.to/alexgeorgiev17/what-happens-to-mongodb-writes-when-the-primary-dies-4c9g)** - プライマリを SIGKILL で落とすと書き込み停止は3回の試行で約10.4秒、グレースフルな step down なら失敗ゼロだったという実測。
- **[Gemma 4 E2B on an Intel Iris Xe Laptop: Vulkan, SYCL, OpenVINO or the CPU?](https://dev.to/gde/gemma-4-e2b-on-an-intel-iris-xe-laptop-vulkan-sycl-openvino-or-the-cpu-437f)** - Core i5-1335U ノートで llama.cpp の3バックエンドを比較。Vulkan と OpenVINO がプロンプト処理約360 tok/s・生成約20.7 tok/s で、SYCL は劣る。推奨は Vulkan。
- **[Declarative WebMCP in React: Read the Form Before Updating State](https://dev.to/gde/declarative-webmcp-in-react-read-the-form-before-updating-state-ogn)** - React の state とブラウザが管理するフォーム値で所有者が食い違う問題を、宣言的 WebMCP の文脈で扱う。
- **[Timestream Is Closed to New Customers. Can Plain Postgres on RDS Take Your Time Series?](https://dev.to/aws-builders/timestream-is-closed-to-new-customers-can-plain-postgres-on-rds-take-your-time-series-4ml8)** - Timestream for LiveAnalytics が新規受付を終了したことを受け、素の RDS Postgres で時系列データを扱えるかを検討する。
- **[Keeping the slow version as a test oracle](https://dev.to/puritanic/keeping-the-slow-version-as-a-test-oracle-3hfg)** - 遅いが明らかに正しい実装を最適化後もテストのオラクルとして残す手法を、Rust を例に解説。

## TechCrunch
- **[The most important indicator in AI hasn't turned red yet](https://techcrunch.com/2026/12/03/the-most-important-indicator-in-ai-hasnt-turned-red-yet/)** - Nvidia を巡る不透明感の中でも GPU レンタル価格が安定しており、AI の計算資源需要がまだ崩れていないことを示す指標として解説。
- **[Inference startup Baseten raises $3B at $30B valuation](https://techcrunch.com/2026/12/03/inference-startup-baseten-raises-3b-at-30b-valuation/)** - 推論基盤の Baseten が前回から半年で評価額を2倍超の300億ドルに。推論インフラへの投資集中を示す。
- **[The biggest obstacle to runaway AI is paying for compute](https://techcrunch.com/2026/12/04/the-biggest-obstacle-to-runaway-ai-is-paying-for-compute/)** - AI エージェントが無制限に拡散するのを妨げる意外な障害として、計算資源の確保と支払いを論じる。
- **[Pebble's $75 ring puts AI agents at your fingertips](https://techcrunch.com/2026/12/05/pebbles-75-ring-puts-ai-agents-at-your-fingertips/)** - Pebble の Index 01 は指輪型デバイスで、AI を使わなくてもメモやリマインダーを取れる。
- **[Aikido quadruples its valuation to $4B, becoming Europe's most valuable cybersecurity startup](https://techcrunch.com/2026/12/03/aikido-quadruples-its-valuation-to-4b-becoming-europes-most-valuable-cybersecurity-startup/)** - 開発者向けセキュリティの Aikido は10か月で売上が400%成長し約1億ドルに。評価額は40億ドル。

## Ars Technica
※ 72時間以内の技術記事が3件に満たなかったため、7日以内（168時間）まで範囲を広げた。
- **[How TikTok turns teenage insecurity into an algorithmic rabbit hole](https://arstechnica.com/tech-policy/2026/12/tiktok-pushed-looksmaxxing-self-harm-videos-to-fake-teen-accounts/)** - 偽の10代アカウントで検証したところ、推薦動画の4本に1本が TikTok 自身の安全ポリシーに違反していた。推薦アルゴリズムの設計責任に関わる調査。
- **[Forget the hyperbole. Here's what Anthropic's encryption paper really means.](https://arstechnica.com/security/2026/12/forget-the-hyperbole-heres-what-anthropics-encryption-paper-really-means/)** - Anthropic の暗号論文が示す新アルゴリズムは極めて非実用的だが、それでも意義がある理由を整理している。
- **[FAA's root-cause analysis of nationwide ground stop may neglect bigger problem](https://arstechnica.com/gadgets/2026/12/us-plan-to-fix-root-cause-of-air-traffic-ground-stop-misses-need-for-oversight/)** - 全米の運航停止の根本原因分析で、FAA は技術的問題を挙げたもののプロセス改善に踏み込んでいないという指摘。ポストモーテムの質という観点で読める。
- **[Amazon takes another shot at productivity software, this time with AI agents](https://arstechnica.com/information-technology/2026/11/amazon-takes-another-shot-at-productivity-software-this-time-with-ai-agents/)** - Amazon が AI エージェントでドキュメント・表計算・プレゼンの編集やコメントを行う生産性ソフトに再挑戦する。

## 注目トピック
エージェント時代のインフラ整備が目立った。AWS では非人間アイデンティティ（IAM の agent/workload identity）、認証情報のホスト管理（credsd）、Claude Managed Agents など、エージェントを安全に動かすための土台が相次いだ。国内でも、CLAUDE.md への7行追記の効果測定、LLM 評価のアンチパターン、AI 時代のレビュー論と、「エージェントの出力をどう検証するか」が共通テーマになっている。

もう一つは耐量子暗号への移行と、データ層の実測記事だ。Lobsters の GitHub SSH 耐量子化や Ars の暗号論文解説が並び、移行の現実的な手順に関心が集まっている。pgvector のフィルタで件数が減る問題や MongoDB のフェイルオーバー実測のように、「ドキュメントに載らない挙動を測る」記事も有用だった。
