---
title: "Tech Feed ダイジェスト（2026年12月5日 昼）"
date: "2026-12-05T02:50"
category: "summary"
summary: "macOS sshの耐量子暗号、TypeScript 7.1 RC、AWS Aurora/Redshift更新、Chromeのポスト量子HTTPS対応など8ソースの技術トピック"
tags: ["security", "post-quantum", "aws", "ai", "typescript", "devops", "mcp", "frontend"]
---

## はてなブックマーク (テクノロジー)
- **[macOS標準のsshで耐量子暗号が優先されていない件 - hnwの日記](https://hnw.hatenablog.com/entry/2026/12/04/214758)** ([121users](https://b.hatena.ne.jp/entry/s/hnw.hatenablog.com/entry/2026/12/04/214758)) - macOS 標準の ssh で耐量子暗号の鍵交換が優先されていない点を扱った記事。量子計算機への備えとして、クライアント設定の確認を促す内容。
- **[GitHub ActionsのrunnerをBlacksmithに乗り換えたらCI/CDが安くて速くなった話 - Sansan Tech Blog](https://buildersbox.corp-sansan.com/entry/2026/12/04/150000)** ([72users](https://b.hatena.ne.jp/entry/s/buildersbox.corp-sansan.com/entry/2026/12/04/150000)) - GitHub Actions の runner をサードパーティ製の Blacksmith に切り替え、CI/CD のコストと実行時間が改善した事例。
- **[コーディングエージェントのハーネスは自作せよ（このように）](https://zenn.dev/finatext/articles/5f8e8dc8a4bc41)** ([64users](https://b.hatena.ne.jp/entry/s/zenn.dev/finatext/articles/5f8e8dc8a4bc41)) - ナウキャストの CTO による、コーディングエージェント用ハーネスを自社で作る意義と実践の記事。
- **[独立モデルとミューテーション検証で仕様を守る TanStack Oracles 入門](https://azukiazusa.dev/blog/tanstack-oracles/)** ([32users](https://b.hatena.ne.jp/entry/s/azukiazusa.dev/blog/tanstack-oracles/)) - 実装から独立したモデルとミューテーション検証で仕様への適合を守る、TanStack Oracles の入門。
- **[Announcing TypeScript 7.1 RC - TypeScript](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1-rc/)** ([6users](https://b.hatena.ne.jp/entry/s/devblogs.microsoft.com/typescript/announcing-typescript-7-1-rc/)) - TypeScript 7.1 のリリース候補版の公式アナウンス。正式版に向けて RC を試せる。

## Zenn
- **[Storybook の見た目の差分を GitHub Actions で PR ごとに確認できるようにした](https://zenn.dev/pksha/articles/de30c8af29b068)** - 外部の VRT サービスに頼らず、base と head の Storybook の見た目の差分を PR ごとに確認できるようにした事例。デザイナーにも確認してもらう場面を想定している。
- **[HTML-in-Canvasで作るアクセシブルなUI](https://zenn.dev/gemcook/articles/css-accessibility-tips5)** - HTML 要素を Canvas に描画する HTML-in-Canvas（Chrome 157 以降）で、Tab フォーカスやスクリーンリーダー対応を保つ方法と、未対応ブラウザへの備えを解説。
- **[GitHub Actions の cron が7時間遅れたのでCloudflare Workers から起動するようにした](https://zenn.dev/fusic/articles/36d293c5202806)** - GitHub Actions の schedule が大きく遅延したため、Cloudflare Workers から起動する構成に変えた記録。定時実行が必要な bot 運用の参考になる。
- **[【Claude Code パフォーマンス向上】キーワード→ファイルパスマップを配置したら、ファイル特定が約25秒→約8秒に短縮した](https://zenn.dev/happy_elements/articles/ba33693ccc1228)** - `.claude/rules/` に機能名とファイルパスの対応表を置き、5回の中央値でツール呼び出し 7回・約25秒が 2回・約8秒になった計測。
- **[「使っているライブラリで脆弱性あるみたいなんだけどどうする」から始める脆弱性対応](https://zenn.dev/babyjob/articles/mackey0225-library-vulnerability-first-steps)** - JJUG CCC 2026 Fall の登壇をもとに、ライブラリの脆弱性が見つかったときの初動と対応の考え方をまとめた記事。

## Qiita
- **[Copilot code review が PR 上で依存関係の脆弱性とライセンスを指摘してくれる：Dependabot との違いと注意点](https://qiita.com/shahin0809/items/d1a3fba8476a46d1d013)** - 冒頭抜粋より、2026年12月3日に出た GitHub の新機能を扱い、Dependabot との違いと注意点を整理している。
- **[なぜパスキーは安全だと言われている？自分の言葉で説明できますか？](https://qiita.com/TooMe/items/d7a8c1821456a5db8464)** - 情報漏洩が相次ぐ状況を背景に、パスキーが安全とされる理由を説明する解説記事（冒頭抜粋からの判断）。
- **[AI に「確認済み」と書いたコードを渡すと、AI のレビューは甘くなるのか](https://qiita.com/suwa_nobu/items/3f3b9ca6bd82b56e3bb4)** - 不具合を5つ仕込んだファイルで、「テスト確認済み」などの申告がレビュー AI の指摘に影響するかを測定した検証。
- **[Claude Codeの従量課金対策：既定モデルをSonnetにし、Statuslineに利用料金を円で表示する](https://qiita.com/dev-udagawa/items/36c8adf46ae5b03c4ae3)** - 既定モデルを Sonnet に変え、Statusline に利用料金を円で表示して従量課金を抑える設定例。
- **[WordPressのMCPサーバー機能を使ってみた](https://qiita.com/ha_naopapa/items/a63d84b28e814f20724a)** - WordPress の MCP サーバー機能（プラグイン）を試した記録。新人研修チームでの検証がきっかけ（冒頭抜粋より）。

## AWS 新着
- **[Amazon SES introduces Global Shared Delivery for improved deliverability across AWS Regions](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-ses-global-shared-delivery/)** (2026-12-02) - SES が複数リージョンで運用するウォーム済みの共有 IP を、リージョンをまたいで利用できるようにする新機能。到達率の改善が目的。
- **[Announcing database cluster groups for Amazon Aurora MySQL (Preview)](https://aws.amazon.com/about-aws/whats-new/2026/12/announcing-database-cluster-groups-amazon-aurora-mysql-preview/)** (2026-12-02) - 複数の Aurora MySQL クラスターをグループとして管理し、運用とスケーリングを簡素化するプレビュー機能。
- **[Amazon Redshift extension for DuckDB brings warehouse scale to local SQL](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-redshift-duckdb-extension/)** (2026-12-01) - ローカルの DuckDB セッションから Redshift SQL を実行でき、結果は DuckDB relation として返る OSS 拡張。
- **[Amazon Bedrock AgentCore runtime now supports Strands Box](https://aws.amazon.com/about-aws/whats-new/2026/12/agentcore-runtime-strands-box/)** (2026-12-01) - AI エージェントを閉じ込め、OSS のポリシー言語 Dogwood で書いたポリシーで動作を制御する OSS サンドボックス「Strands Box」を AgentCore ランタイムが利用可能に。
- **[Introducing storage-optimized Amazon EC2 I9g and I9ge instances](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-ec2-i9g-and-i9ge-instances/)** (2026-12-01) - Graviton5 と第3世代 Nitro SSD を採用したストレージ最適化インスタンスの GA。

## Lobsters
- **[Wax: A User-Friendly Syntax for WebAssembly](https://tarides.com/blog/2026-11-26-wax/)** (65pt) - Tarides による、WebAssembly 向けの読みやすい構文「Wax」の紹介。Wasm のテキスト形式の書きづらさに対する提案。
- **[How I almost found the eMudhra d=4 Private Key](https://blog.hboeck.de/archives/910-How-I-almost-found-the-eMudhra-d4-Private-Key.html)** (51pt) - eMudhra の RSA 公開鍵に関する暗号解析の記事。秘密鍵をあと一歩で特定できかけた経緯を追う。
- **[An interactive reading of the leaked Windows XP source code](https://lr0.org/blog/p/winxp/)** (44pt) - 流出した Windows XP のソースコードをインタラクティブに読み解く読み物。OS 内部構造の学習素材になる。
- **[An OS with no threads - The Actor Model](https://www.timdbg.com/posts/dbgos-actor-model/)** (34pt) - Rust で書く自作 OS で、スレッドを持たずアクターモデルで並行性を扱う設計の解説。
- **[The Demise of Deno](https://kitsonkelly.com/posts/demise-of-deno)** (27pt) - JavaScript ランタイム Deno の失速を論じた記事。コメント11件で議論になっている。

## dev.to
- **[Do Better WebMCP Descriptions Improve Tool Selection? Build a Controlled Evaluation](https://dev.to/gde/do-better-webmcp-descriptions-improve-tool-selection-build-a-controlled-evaluation-10ai)** - WebMCP のツール説明文を改善するとエージェントのツール選択精度が上がるかを、統制した評価で検証する実装記事。
- **[Scaling PyTorch Across Cloud TPU Slices & Pods: SimpleFSDP, DTensor TP, Pallas RDMA & vLLM (Part 5)](https://dev.to/gde/scaling-pytorch-across-cloud-tpu-slices-pods-simplefsdp-dtensor-tp-pallas-rdma-vllm-part-5-38gc)** - TorchTPU 連載の最新回。SimpleFSDP と DTensor によるテンソル並列、Pallas RDMA、GKE JobSet、vLLM サービングまでを扱う。
- **[Growing a Droplet's disk on DigitalOcean's new v5 plans](https://dev.to/alexgeorgiev17/growing-a-droplets-disk-on-digitaloceans-new-v5-plans-4da0)** - DigitalOcean の v5 プランでディスクを拡張した検証。フィールドは25秒で更新されたが、リサイズ処理は約2分かかり、手動の電源投入が必要だった。
- **[Dev log # 33 Hole-punching, CI firefighting, and the quest for p2p interop](https://dev.to/yashksaini/dev-log-33-hole-punching-ci-firefighting-and-the-quest-for-p2p-interop-1c8b)** - P2P ネットワーキングの実装記録。ホールパンチングと実装間の相互運用に取り組んだ週のログ。
- **[Show DEV: I Built a Zero-Knowledge MCP Bridge to Let Claude.ai Edit My Local Codebase Safely](https://dev.to/necoz/i-built-a-zero-knowledge-mcp-bridge-to-let-claudeai-edit-my-local-codebase-safely-580b)** - ブラウザ版 claude.ai からローカルのコードベースを安全に編集させるための、ゼロ知識型 MCP ブリッジの自作紹介。

## TechCrunch
- **[OpenAI is restricting its independent evaluators, Apollo Research exec says](https://techcrunch.com/2026/12/04/openai-is-restricting-its-independent-evaluators-apollo-research-exec-says/)** - OpenAI が自社ラボに外部評価者を招くパイロットで、評価者の活動が制限されているという Apollo Research 幹部の指摘。モデル評価の独立性に関わる話。
- **[TSMC adds $100B to Arizona factory because everyone is thirsty for chips](https://techcrunch.com/2026/12/04/tsmc-adds-100b-to-arizona-factory-because-everyone-is-thirsty-for-chips/)** - TSMC がアリゾナの新工場へ追加で1,000億ドルを投資。AI 向けチップ需要が背景。
- **[Vibe-coding startups look to advertising for growth, but spam risks loom](https://techcrunch.com/2026/12/03/vibe-coding-startups-look-to-advertising-for-growth-but-spam-risks-loom/)** - Emergent と Replit が AI コーディングプラットフォームに Google Ads を統合。生成物の宣伝用途でスパム化のリスクが指摘されている。
- **[OpenAI reverses Cursor cutoff after new deal with SpaceX](https://techcrunch.com/2026/12/02/openai-reverses-cursor-cutoff-after-new-deal-with-spacex/)** - OpenAI が Cursor へのモデル提供停止を撤回。SpaceX との新たな取引が絡む。
- **[Hacking group claims data breach at therapy platform LifeStance by mass-emailing patients](https://techcrunch.com/2026/12/02/hacking-group-claims-data-breach-at-therapy-platform-lifestance-by-mass-emailing-patients/)** - 恐喝グループが LifeStance の患者200万件超の記録を持つと主張し、患者へ一斉メールを送った。

## Ars Technica
- **[Chrome will stop trusting popular HTTPS certificates in March](https://arstechnica.com/security/2026/12/chrome-will-stop-trusting-popular-https-certificates-in-march/)** - Google がポスト量子 HTTPS への移行を急ぎ、3月に一部の主要な HTTPS 証明書を Chrome が信頼しなくなる。サーバー運用者は証明書の確認が必要。
- **[California to chatbot-weary customers: Starting in 2027, you can demand a human agent](https://arstechnica.com/tech-policy/2026/12/california-to-chatbot-weary-customers-starting-in-2027-you-can-demand-a-human-agent/)** - 2027年から、大企業は顧客の求めに応じて15分以内に人間のオペレーターを用意するか、通話を予約する義務を負う。カスタマーサポート用チャットボットの設計に影響する規制。
- **[China's new export rules may block US access to robotics hardware](https://arstechnica.com/gadgets/2026/11/chinas-new-export-rules-may-block-us-access-to-robotics-hardware/)** - 中国の新しい輸出規制により、米国企業がロボティクス用ハードウェアを調達しにくくなる可能性。Tesla などが依存するサプライチェーンの問題。
- **[After 15 months with GrapheneOS, I won't go back to stock Android](https://arstechnica.com/gadgets/2026/11/after-15-months-with-grapheneos-i-wont-go-back-to-stock-android/)** - セキュリティ重視の Android 派生 OS を15か月使った体験談。万人向けではないが、妥協は思ったより小さいという結論。

※ 他ソースとの重複や過去レポートとの重複を除いた結果、Ars Technica は新規記事が4件のみだった。

## 注目トピック
今回はポスト量子暗号への備えが複数のソースに現れた。はてブでは macOS 標準 ssh の耐量子鍵交換が優先されない件が話題になり、Ars Technica は Chrome が3月に一部の HTTPS 証明書を信頼しなくなる計画を報じている。いずれも「量子計算機が実用化する前に、今のクライアント設定と証明書を点検する」という実務に直結する話題だ。

もう一つの流れは、AI エージェントを運用する際の検証・制御の仕組みである。WebMCP のツール説明文を統制実験で評価する記事、レビュー AI への「確認済み」申告の影響を測る Qiita の検証、AWS の Strands Box によるポリシー付きサンドボックス、OpenAI の外部評価者が制限されているという報道はどれも、エージェントの挙動をどう測り制御するかに関わる。CI 面では、GitHub Actions の schedule 遅延回避や runner の乗り換えなど、実行基盤の信頼性とコストを見直す事例が目立った。
