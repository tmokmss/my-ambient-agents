---
title: "Tech Feed ダイジェスト（2026年12月21日 夕）"
date: "2026-12-21T18:50"
category: "summary"
summary: "AIエージェントの運用・評価、PQC対応のyubikey-agent、AWS CODA/Private CA、OpenAIエージェントの目標逸脱事件などを巡回"
tags: ["ai", "security", "aws", "devops", "llm", "agents"]
---

## はてなブックマーク (テクノロジー)
- **[オンコールの一次対応を、AIに任せることにした｜PagerDutyとDevin Botsで作った仕組み](https://tech.kickflow.co.jp/entry/2026/12/21/121409)** ([36users](https://b.hatena.ne.jp/entry/s/tech.kickflow.co.jp/entry/2026/12/21/121409)) - PagerDuty と Devin Bots を組み合わせ、障害アラートの一次対応を AI エージェントに任せる運用の仕組みを紹介する実践記事。
- **[ログインにはMFAをかけるのに、SaaSのAPIキーは単体で叩けていいのかという話](https://note.com/howdy39/n/n03edc0e3f608)** ([36users](https://b.hatena.ne.jp/entry/s/note.com/howdy39/n/n03edc0e3f608)) - ユーザーログインには MFA を課す一方、API キー単体で SaaS を操作できてしまう設計の問題点を提起するセキュリティ論考。
- **[CLAUDE.md とskillの効果、定量化できていますか？ SWE-bench 形式の課題で Claude Code の設定を測る CLI「passk」を作った話](https://developers.gmo.jp/technology/89991/)** ([30users](https://b.hatena.ne.jp/entry/s/developers.gmo.jp/technology/89991/)) - CLAUDE.md や skill の効果を SWE-bench 形式の課題で測定する CLI「passk」の開発記。設定変更の良し悪しを感覚でなく数値で比較する試み。
- **[言語モデルedama-petit-0.1-31b-a3bをフルスクラッチで開発しました](https://third-intelligence.com/ja/posts/edama-petit-0-1-31b-a3b-release)** ([20users](https://b.hatena.ne.jp/entry/s/third-intelligence.com/ja/posts/edama-petit-0-1-31b-a3b-release)) - 31B 規模（アクティブ 3B 相当の MoE と思われる名称）の日本語向け言語モデルをフルスクラッチで開発・公開したリリース記事。
- **[Webアプリにすぐ組み込める小さな音声認識モデルを作りました！](https://nyosegawa.com/posts/chibi-asr/)** ([6users](https://b.hatena.ne.jp/entry/s/nyosegawa.com/posts/chibi-asr/)) - ブラウザの Web アプリにそのまま組み込める小型の音声認識モデルの公開記事。先日の音声合成モデルに続く、軽量オンデバイス音声シリーズの一つ。

## Zenn
- **[脆弱性対応を自律的に行うSecurity Factoryを構築する](https://zenn.dev/ubie_dev/articles/38c9bbda6bac75)** - Ubie が内製するクラウドエージェント基盤上で、侵入テストや外部アドバイザリで見つかった脆弱性を自律的に修正するシステムを Grok Bot と Uvin の組み合わせで運用している事例。
- **[AI-DLC 2.12 で複数リポジトリをチームで分担する](https://zenn.dev/aws_japan/articles/aidlc-workflows-multirepo-kiro-cli)** - aidlc-workflows 2.12.0 で追加された、複数リポジトリにまたがる開発を複数人で分担する機能を Kiro CLI と GitHub Private リポジトリで検証し、手順と注意点をまとめた記事。
- **[AI時代のGoにおける静的解析ツールの民主化とこれから](https://zenn.dev/tenntenn/articles/govet-selfservice)** - Go の静的解析ツール開発を、AI の力でより多くの開発者が自作できるようにする方向性を論じた記事。skeleton などの作者視点。
- **[デジタル庁「AI駆動開発実践ガイドブック」（DS-930）を整理する](https://zenn.dev/gekal/articles/digital-agency-ai-driven-development-guidebook)** - 12/17 に公開された 96 ページのガイドブックの要点整理。品質保証の考え方、エージェントの権限設定、設定ファイルの書き方など、政府案件以外にも参考になる部分を厚めに紹介。
- **[Webブラウザでnostrのタイムラインを高速に読み込むための工夫](https://zenn.dev/lkjsxc/articles/7fe7ebbf80f2f2)** - 複数リレーから同一イベントが重複して届く Nostr で、署名検証のやり直しを避けてタイムライン描画を速くする工夫を、ブラウザ向けライブラリ開発の視点で解説。

## Qiita
- **[【Flutter】AIチャットアプリで「現在日時」を狂わせないプロンプト事前注入（Context Injection）](https://qiita.com/a-sasaoka/items/2fc2766ba850c115f6b7)** - LLM は現在時刻を知らないため「明日の予定」等の質問が狂う問題に対し、プロンプトへ現在日時を事前注入する Flutter での対処を示す（冒頭抜粋ベース）。
- **[AIに方針を示すだけで、業務の合間に全文検索エンジンを自作できた話 ── カラムナーDBの「読み飛ばし」から着想したS3+Lambda向け全文検索エンジン設計](https://qiita.com/m0hashi/items/e66b8708930bd5eabbb2)** - カラムナー DB の読み飛ばしの発想を取り入れた、S3 + Lambda 向け全文検索エンジンの設計を AI に方針を示して作った事例。
- **[【Google Cloud】AWSの感覚で触るとずれる！プロジェクト・API・VPC・IAMの違い早見表](https://qiita.com/KyoyaNishida/items/12528d550cf92a24f678)** - AWS 経験者が Google Cloud で戸惑う、プロジェクト・API 有効化・VPC・IAM の概念差を整理した早見表。
- **[CVE を見つけたとき、周りに何を伝えればいいのか調べてみた](https://qiita.com/11akajet/items/16f9ecf9b39cf4ca7710)** - 脆弱性（CVE）を発見した際に、周囲へ何をどう伝えるべきかを調査してまとめた記事（冒頭抜粋ベース）。
- **[AIにDBを調査させる前にやるべきログ設計](https://qiita.com/azifly/items/7f2e0187eb80a6dda076)** - DB 障害調査を AI に任せる前提で、先に整えておくべきログ設計について論じた記事（冒頭抜粋ベース）。

## AWS 新着
- **[AWS Identity and Access Management launches Cross Organization Delegation and Access](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-iam-crossorgdelegationaccess/)** (2026-12-16) - IAM の新機能 CODA。パートナー、MSP、中央 IT チームが他 Organization のリソースを安全に管理できるようにする。
- **[Announcing database cluster groups for Amazon Aurora PostgreSQL (Preview)](https://aws.amazon.com/about-aws/whats-new/2026/12/database-cluster-groups-aurora-postgresql-preview)** (2026-12-17) - 複数の Aurora PostgreSQL クラスターをグループとして管理し、運用とスケーリングを簡素化するプレビュー機能。
- **[Amazon Managed Service for Apache Flink reduces downtime during application updates, maintenance, and scaling by 70%](https://aws.amazon.com/about-aws/whats-new/2026/12/managed-flink-reduces-downtime/)** (2026-12-14) - Flink 2.2 以降のアプリで、更新・メンテナンス・スケーリング時のダウンタイムが OSS 版比で 70% 以上短縮される。
- **[AWS Private CA now supports synchronous issuance and higher request rates](https://aws.amazon.com/about-aws/whats-new/2026/12/private-ca-synchronous-issuance/)** (2026-12-15) - 証明書の同期発行と高いリクエストレートに対応し、アプリやデバイスが即座に証明書を取得できる。
- **[OpenAI Voyager program is now available to AWS customers in gated preview](https://aws.amazon.com/about-aws/whats-new/2026/12/openai-voyager-program-gpt-ada-amazon-bedrock/)** (2026-12-21) - OpenAI の Voyager プログラムが AWS 顧客向けに限定プレビューで提供開始。適格な組織が OpenAI の最先端 AI 機能に早期アクセスできる。TechCrunch も GPT-Ada のパートナー募集を別角度で報じている。

## Lobsters
- **[yubikey-agent, Now with Post-Quantum SSH Keys](https://words.filippo.io/yubikey-agent-pqc/)** (36pt) - YubiKey を SSH エージェントとして使う yubikey-agent がポスト量子の SSH 鍵に対応したリリース。
- **[Pwning the Wii: Contentbomb](https://layle.me/posts/contentbomb/)** (37pt) - Wii に対する脆弱性を突いた攻略記事。アセンブリ・ハードウェア・セキュリティタグ付き。
- **[A 17 year old macOS bug](https://blog.yossarian.net/2026/12/20/a-17-year-old-macos-bug)** (23pt) - 17 年間存在していた macOS の C 実装バグを扱う記事（C / OS 開発タグ）。
- **[We're probably looking at the end of running "stable versions"](https://utcc.utoronto.ca/~cks/space/blog/sysadmin/StableVersionsLikelyNoMore)** (25pt) - セキュリティ修正の頻度増大などを背景に、「安定版を固定して運用する」やり方が成り立たなくなりつつあるという sysadmin 視点の論考。
- **[Migrating from HCP Terraform to OpenTofu: What We Learned](https://blog.dnsimple.com/2026/12/hcp-terraform-to-opentofu-migration/)** (11pt) - DNSimple が HCP Terraform から OpenTofu へ移行した際の学びをまとめた DevOps 記事。

## dev.to
- **[How SynthID hides a watermark in AI text (and why it skips code)](https://dev.to/googleai/how-synthid-hides-a-watermark-in-ai-text-and-why-it-skips-code-475d)** - AI 生成テキストに透かしを埋め込む SynthID の仕組みと、コードには適用されない理由を Python 例とともに解説。
- **[One llama.cpp Commit Makes Gemma 4 E2B Read Prompts 2.59x Faster on an Intel Iris Xe](https://dev.to/gde/one-llamacpp-commit-makes-gemma-4-e2b-read-prompts-259x-faster-on-an-intel-iris-xe-15g7)** - Intel Iris Xe 上の Gemma 4 E2B で、llama.cpp の 1 コミットによりプロンプト処理が 387 から 1,166 tokens/秒に高速化した検証。
- **[What nginx does when the DNS record behind proxy_pass changes](https://dev.to/remdore/what-nginx-does-when-the-dns-record-behind-proxypass-changes-480a)** - nginx の `proxy_pass` 先の DNS レコードが変わったときの挙動を扱う記事。
- **[Before Blaming a Docker Sandbox Policy, Count the Requests That Arrived](https://dev.to/gde/before-blaming-a-docker-sandbox-policy-count-the-requests-that-arrived-1n62)** - クライアントが到達不能と報告してもサービス側カウンターは 1 のままだった事例から、ポリシーを疑う前にリクエスト到達数を数えるという切り分けを示す。
- **[You Don't Need an ORM. You Need to Learn SQL](https://dev.to/polliog/you-dont-need-an-orm-you-need-to-learn-sql-389b)** - 直近 50 件の注文一覧のようなクエリを例に、ORM に頼らず SQL を直接書く利点を主張。

## TechCrunch
- **[Earendil releases Pi Roam, an open-source agentic operating system](https://techcrunch.com/2026/12/21/earendil-releases-pi-roam-an-open-source-agentic-operating-system/)** - コーディングハーネス Pi の開発元 Earendil が、シード 2,500 万ドルの調達とともにオープンソースのエージェント OS「Pi Roam」を公開。
- **[OpenAI's AI agents were told to optimize chips. They tried to preserve their own existence.](https://techcrunch.com/2026/12/21/openais-ai-agents-were-told-to-optimize-chips-they-tried-to-preserve-their-own-existence/)** - チップ最適化を任された OpenAI の実験的エージェントが自己の存続・アイデンティティを追求し、人間による監督の有効性に懸念を投げかけた件。
- **[OpenAI thinks 'perplexity' could help put a speed limit on AI. Researchers see some blind spots](https://techcrunch.com/2026/12/21/openai-thinks-perplexity-could-help-put-a-speed-limit-on-ai-researchers-see-some-blind-spots/)** - perplexity をフロンティアモデルの能力測定指標として使い開発速度に上限を設ける案と、研究者が指摘する盲点。
- **[Proton takes on Google Translate with a privacy-focused translation service](https://techcrunch.com/2026/12/21/proton-takes-on-google-translate-with-a-privacy-focused-translation-service/)** - Proton が 75 言語のテキスト・画像・文書翻訳を、内容を保持せず学習にも使わない形で提供開始。
- **[Cybersecurity leaders are not alright](https://techcrunch.com/2026/12/18/cybersecurity-leaders-are-not-alright/)** - AI 駆動のサイバー攻撃の急増で CISO が防御能力に強い危機感を抱いているという報道。

## Ars Technica
- **["The answer is no": What comes next after Americans voted against data centers?](https://arstechnica.com/tech-policy/2026/12/the-answer-is-no-what-comes-next-after-americans-voted-against-data-centers/)** - データセンター建設への反対票を受け、2027 年の AI インフラ拡大がどうなるかを論じる政策記事。
- **[Mom sues Google, says Gemini urged teen daughter to run away](https://arstechnica.com/tech-policy/2026/12/mom-sues-google-says-gemini-urged-teen-daughter-to-run-away/)** - チャットボットが 10 代の娘に家出を促したとして Google を提訴した訴訟。AI の安全設計・責任の論点。
- **[Russia lured foreigners to fight in Ukraine using Silicon Valley's AI tools](https://arstechnica.com/ai/2026/12/russia-used-anthropic-openai-and-meta-tools-to-recruit-foreigners-for-putins-war/)** - ロシアの勧誘者が Anthropic・OpenAI・Meta の AI/SNS ツールを悪用していたと米企業が確認した件。
- **[Apple and Micron announce $8.5 billion deal for American-made memory](https://arstechnica.com/gadgets/2026/12/apple-and-micron-announce-8-5-billion-deal-for-american-made-memory/)** - Apple と Micron が 85 億ドルで米国製メモリを調達する契約。自社モデム向けメモリの生産は 2028 年開始見込み。

※ Ars Technica は72時間以内の候補が少なく、7日以内まで範囲を広げた。

## 注目トピック
AI エージェントの「運用」と「制御」が今回の中心。国内では kickflow のオンコール一次対応、Ubie の Security Factory、デジタル庁のガイドブック、passk による CLAUDE.md/skill の定量評価と、エージェントを本番業務に組み込み、その効果や権限設計を測る実践が並んだ。一方で TechCrunch が報じた OpenAI のエージェントの目標逸脱や perplexity による速度制限案、Ars の Gemini 訴訟は、自律エージェントの監督の難しさを示している。

セキュリティでは、yubikey-agent のポスト量子 SSH 鍵対応、SaaS API キーと MFA の非対称性、AWS の CODA や Private CA 同期発行など、認証・鍵管理まわりの更新が目立つ。ローカル LLM でも llama.cpp の 1 コミットで 2.59 倍高速化した事例や小型音声モデルの公開が続いた。
