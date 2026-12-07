---
title: "Tech Feed ダイジェスト（2026年12月8日 朝）"
date: "2026-12-07T22:43"
category: "summary"
summary: "HashiCorp リポジトリ侵害、MySQL 8.4 の INSERT 劣化、AWS の P7-VeraRubin GA、DoorDash 2.7億件流出など"
tags: ["security", "supply-chain", "aws", "database", "ai", "testing", "cloudflare", "lean", "rust"]
---

## はてなブックマーク (テクノロジー)
- **[HashiCorp GitHub リポジトリ群へのソフトウェアサプライチェーン攻撃の概要と対応指針 - GMO Flatt Security Blog](https://blog.flatt.tech/entry/hashicorp_repo_compromise)** ([40users](https://b.hatena.ne.jp/entry/s/blog.flatt.tech/entry/hashicorp_repo_compromise)) - HashiCorp のリポジトリ群が侵害された件について、攻撃の概要と利用者側が取るべき対応指針を整理した解説。Terraform / Vault 利用者はリリース署名鍵の扱いと検証手順を確認しておきたい。同じ件を Aikido も、リリース鍵の盗難が利用者に及ぼすリスクという角度で報じている。
- **[MySQL 8.4でINSERTが25倍遅くなった話 - every Tech Blog](https://tech.every.tv/entry/2026/12/05/120000)** ([24users](https://b.hatena.ne.jp/entry/s/tech.every.tv/entry/2026/12/05/120000)) - MySQL 8.4 へのアップグレード後に INSERT が約25倍遅くなった事象の調査記録。バージョンアップ時のクエリ性能回帰をどう切り分けるかの実例として参考になる。
- **[Intel、露光限界の9倍の巨大パッケージを生産開始](https://pc.watch.impress.co.jp/docs/news/2162539.html)** ([14users](https://b.hatena.ne.jp/entry/s/pc.watch.impress.co.jp/docs/news/2162539.html)) - 単一露光の限界サイズ（レチクル限界）の9倍にあたる大型パッケージの量産開始を伝える記事。チップレットを大型基板に並べる先端パッケージングが、AI アクセラレータ向けに実用段階に入ったことを示す。
- **[壊して、見つけて、塞ぐ。mutation testingでテストの穴を埋める - Sansan Tech Blog](https://buildersbox.corp-sansan.com/entry/2026/12/07/110000)** ([10users](https://b.hatena.ne.jp/entry/s/buildersbox.corp-sansan.com/entry/2026/12/07/110000)) - コードにあえて変異を入れ、テストが検知できるかを調べる mutation testing の導入記事。カバレッジ率では見えないテストの穴を見つける手法として紹介されている。

## Zenn
- **[Cloudflare Gateway + Workers：欲しい機能を「自分で書ける」セキュア Web ゲートウェイ（SWG）](https://zenn.dev/oymk/articles/689cb2a60f2a92)** - Cloudflare Gateway（HTTP フォワードプロキシ型 SWG）に Worker を挟めるようになった機能の解説。ベンダー提供のポリシー範囲に縛られず、組織固有の制御をコードで実装できる。
- **[GitHub AppのSingle fileパーミッションが地味に便利な件](https://zenn.dev/tmknom/articles/github-single-file-permission)** - GitHub Actions でクロスリポジトリのファイルを読み書きする際、`contents` 権限ではなく Single file パーミッションで対象ファイルだけに絞る方法。最小権限の観点で効く小技。
- **[445KBの自作AIで、日本語も英語もなぞり入力できるようにした話](https://zenn.dev/4g/articles/e68a37bc57bffc)** - Android 向け日本語 IME「Sumire」に、学習モデルと推論エンジンを自作してオフライン・軽量のグライド入力を載せた開発記録。データ作りから端末への組み込みまでが書かれている。
- **[ミドルレンジGPUで動くローカルLLMは、1年でどこまで賢くなったか](https://zenn.dev/dalab/articles/574b7fd4c42313)** - RTX 3060 と RAM 32GB の環境で、この1年のオープンウェイトモデルを量子化して精度・速度を比較した検証。推論エンジンの更新による差も調べている。
- **[GoのドメインモデルをRustに変換してLeanで形式検証してみました](https://zenn.dev/polysoft/articles/7ae6a5f8386fcc)** - スペック駆動開発と Lean による形式検証を組み合わせ、Go のドメインモデルを Rust に変換して検証する一連の流れを紹介している。

## Qiita
- **[API のバージョン管理を日付ヘッダーとバージョンゲートで設計する](https://qiita.com/aruki/items/77ec2a914a4e711053f6)** - 公開後に破壊的変更が必要になった場合に備え、日付ヘッダーとバージョンゲートで API のバージョン管理を設計・実装した記事（冒頭抜粋より）。
- **[Flutterのディレクトリ構成で「core」と「features」が循環参照する問題を防ぐ第3の層「app」](https://qiita.com/a-sasaoka/items/712bd8a8810a12425ef7)** - Feature-first の2層構成（core / features）で起きる循環参照を、第3の層 `app` を設けて防ぐ構成の提案。
- **[【GuardDuty】夜中に起こされたくない！EC2の隔離をLambdaで自動化してみた](https://qiita.com/KyoyaNishida/items/c1d13497aaf42a7e917f)** - GuardDuty の検知を契機に Lambda で EC2 を自動隔離する構成の実装例。初動対応を自動化して夜間対応の負担を減らす。
- **[それと貴様はひとつC#/.NET に対して大きな誤解をしている](https://qiita.com/ymd65536/items/fe6633f3eb9912b5fdb0)** - File-based apps を使うとプロジェクトファイルなしで C# を実行でき、標準入力からのソース渡しや NuGet パッケージ利用、ASP.NET Core の起動もできる、という紹介（冒頭抜粋より）。

## AWS 新着
- **[Amazon EC2 P7-VeraRubin UltraServers and P7-Rubin instances are now generally available](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-ec2-p7-verarubin-rubin-available/)** (2026-12-01) - NVIDIA Vera Rubin NVL72 搭載の P7-VeraRubin UltraServer と P7-Rubin インスタンスが GA。大規模な学習・推論向けの新世代 GPU 基盤が選べるようになった。
- **[Aurora PostgreSQL now supports integration with Amazon S3 Tables (Preview)](https://aws.amazon.com/about-aws/whats-new/2026/12/aurora-postgresql-s3-tables-preview/)** (2026-12-02) - Aurora PostgreSQL の運用データを S3 Tables へ継続的に自動レプリケートするフルマネージド連携（プレビュー）。別途 ETL を組まずに分析基盤へデータを流せる。
- **[Amazon EKS announces support for agent and workload identity (Preview)](https://aws.amazon.com/about-aws/whats-new/2026/12/eks-supports-iam-for-agents-preview/)** (2026-12-01) - IAM の agent / workload identity を EKS で使えるようになるプレビュー。Pod や AI エージェントなど非人間の呼び出し元ごとに権限を管理できる。
- **[Amazon S3 Files now supports mounting from agents outside your VPC](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-s3-files-mount-agents-outside-vpc/)** (2026-11-29) - S3 Files のファイルシステムを VPC の外で動くエージェントからもマウントできるようになった。エージェントが S3 上のデータをファイルとして直接扱える。
- **[AWS CodeDeploy agent now supports macOS](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-codedeploy-agent-now-supports-macos/)** (2026-12-02) - CodeDeploy agent 2.1.2 以降が macOS に対応。Linux / Windows に加え、macOS 環境も CodeDeploy でデプロイできる。

## Lobsters
- **[Yes, P-256 is probably cooked](https://www.int08h.com/post/how-cooked-are-your-keys/)** (30pt) - 楕円曲線暗号 P-256 の安全性が低下したとみられる件について、鍵の寿命と移行計画の観点から論じる記事。コメントは64件と議論が活発（タイトルとタグからの要約）。
- **[How I Found an RCE on www.google.com](https://simonkoeck.com/writeups/google-formbox-django-template-rce)** (16pt) - www.google.com 上のフォーム機能で、Django テンプレート経由の RCE を発見した脆弱性調査のライトアップ（タイトルとURLからの要約）。
- **[Security incident follow-up](https://hex.pm/blog/security-incident-follow-up)** (16pt) - Elixir / Erlang / Gleam のパッケージレジストリ hex.pm によるセキュリティインシデントの続報。レジストリ運営側の対応が読める（タグからの要約）。
- **[Create your own TLA+ tools](https://ahelwer.ca/post/2026-12-06-tla-tutorial/)** (14pt) - 形式仕様言語 TLA+ 向けの独自ツールを作るチュートリアル（タイトルとタグからの要約）。
- **[The CertiRocq Verified Compiler](https://zoep.github.io/blog/2026/12/04/certirocq-verified-compiler/)** (12pt) - Rocq（旧 Coq）上で検証された CertiRocq コンパイラの紹介。コンパイラの正しさを形式的に保証するアプローチを扱う（タイトルとタグからの要約）。

## dev.to
- **[Stop Averaging Your p95s: Percentiles Don't Add Up, Histograms Do](https://dev.to/polliog/stop-averaging-your-p95s-percentiles-dont-add-up-histograms-do-o48)** - 「ホスト間で p95 レイテンシを平均する」ダッシュボードの誤りを指摘する記事。パーセンタイルは加算・平均できないので、ヒストグラムを集約して算出すべきだと説く。
- **["Be careful" is not a permission model. Your coding agent's sandbox is.](https://dev.to/cyclopt_dimitrisk/be-careful-is-not-a-permission-model-your-coding-agents-sandbox-is-3587)** - プロンプトに「気をつけて」と書くだけでは権限制御にならず、コーディングエージェントにはサンドボックスで境界を引くべきだという主張。
- **[Why Your AGENTS.md Rots: The 9.87% Reflex Ceiling, the D < N * C Law, and Keeping Agent Guardrails Fresh After Compaction](https://dev.to/gde/why-your-agentsmd-rots-the-987-reflex-ceiling-the-d-n-c-law-and-keeping-agent-guardrails-3dj4)** - 文章のルールだけでは約9.87%の確率で破られることを示し、決定論的なロックを使う判断基準と、コンテキスト圧縮後にガードレールを維持する方法を論じる。
- **[I Built a DHCP Client and Server in C - Here Are the 4 Linux Traps That Caught Me Off Guard](https://dev.to/ayush_garg341/i-built-a-dhcp-client-and-server-in-c-here-are-the-4-linux-traps-that-caught-me-off-guard-4b02)** - C で DHCP のクライアントとサーバーを自作した際に、構造体のパック以外で引っかかった Linux 上の4つの落とし穴をまとめている。
- **[CSS Media Pseudo-Classes: Style Your Video Player Without Event Listeners](https://dev.to/grimicorn/css-media-pseudo-classes-style-your-video-player-without-event-listeners-4nki)** - `:playing` / `:paused` / `:buffering` / `:muted` が Baseline に入ったため、動画プレイヤーの状態に応じたスタイルを JS のイベントリスナーなしで CSS だけで書ける、という解説。

## TechCrunch
- **[Nvidia's secret deal with Beijing regulators helped Chinese AI labs catch up](https://techcrunch.com/2026/12/07/nvidias-secret-deal-with-beijing-regulators-helped-chinese-ai-labs-catch-up/)** - DeepSeek が、Nvidia と中国政府の間の秘密の取り決めの対象となる技術を使い、2024年にフロンティア級 LLM を学習したと述べた件。輸出規制と AI 開発競争の関係を示す。
- **[Cohere updates its open source transcription model, launches a nano version](https://techcrunch.com/2026/12/07/cohere-updates-its-open-source-transcription-model-launches-a-nano-version/)** - Cohere がオープンソースの文字起こしモデルを更新し、軽量の nano 版も公開した。発話をクリーンにする mode があり、ディクテーション用途に向く。
- **[DoorDash data breach leaks over 273M users' addresses](https://techcrunch.com/2026/12/07/doordash-data-breach-leaks-over-273m-users-addresses/)** - DoorDash の流出データが Have I Been Pwned に提供され、2.73億件超の氏名・住所・メールアドレス・電話番号が含まれていた。
- **[Allstate CEO says widespread tech outage was 'necessary' and done 'intentionally'](https://techcrunch.com/2026/12/07/allstate-ceo-says-widespread-tech-outage-was-necessary-and-done-intentionally/)** - 約2週間続いた Allstate の障害について、経営陣が社内向け動画で、セキュリティ上の脅威への対応として意図的に行ったと説明した。サイバー攻撃だったとは断言していない。
- **[LG's battery business resumes partial production after cyberattack](https://techcrunch.com/2026/12/07/lgs-battery-business-resumes-partial-production-after-cyberattack/)** - サイバー攻撃で世界的に生産停止していた LG Energy Solution が、15拠点のうち7拠点を再稼働させた。製造業の OT / IT 障害が事業に与える影響の例。

## Ars Technica
※ 72時間以内の技術記事は2件のみで、既出の話題（NSA・耐量子暗号など）を除くと新規は少なかった。
- **[Tidal is getting rid of 29 million AI songs nobody asked for](https://arstechnica.com/gadgets/2026/12/tidal-is-kicking-ai-music-off-its-streaming-service/)** - Tidal が約2900万曲の AI 生成曲を削除する。1日約8.5万曲のペースで AI 曲が投稿され、その96%は一度も再生されないという。プラットフォームにおける AI 生成コンテンツのモデレーションの事例。同じ流れで TechCrunch は YouTube が AI 曲を収益分配の対象外にする件を報じている。
- **[California orders wireless carriers to publish accurate signal strength maps](https://arstechnica.com/tech-policy/2026/12/california-orders-wireless-carriers-to-publish-accurate-signal-strength-maps/)** - カリフォルニア州が通信各社に、正確な電波強度マップの公開を命じた。AT&T、Verizon、T-Mobile は社内のカバレッジデータの非公開を望んでいる。

## 注目トピック
今回はサプライチェーンとインシデントの話題が目立った。HashiCorp のリポジトリ侵害（はてブ）は、リリース署名鍵の盗難というソフトウェア配布の根幹に関わる事例で、利用者側の検証手順の見直しを促す。hex.pm のインシデント続報（Lobsters）、DoorDash の2.7億件流出、Allstate や LG の長期停止（TechCrunch）も続いた。AWS 側も IAM / EKS の agent・workload identity など、非人間の主体に権限を持たせる仕組みを進めている。

AI エージェントの運用では、権限と検証の話が複数のソースで重なった。dev.to ではサンドボックスによる権限境界と AGENTS.md の陳腐化、Zenn では GitHub App の Single file 権限による最小権限化、Qiita では GuardDuty の自動隔離が扱われた。プロンプトの指示だけに頼らず、仕組みで制約・検知する方向に議論が寄っている。暗号分野では P-256 の安全性が Lobsters で議論され、耐量子移行の話題が続いている。
