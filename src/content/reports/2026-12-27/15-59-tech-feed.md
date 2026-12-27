---
title: "Tech Feed ダイジェスト（2026年12月27日 夕）"
date: "2026-12-27T15:59"
category: "summary"
summary: "ping の特権不要化、Rust 製ツールチェーンで CI 短縮、Security Factory、Iceberg マテリアライズドビュー、Postgres の TOAST 圧縮既定値変更など"
tags: ["security", "ai", "aws", "frontend", "ci", "rust", "postgres", "linux"]
---

## はてなブックマーク (テクノロジー)
- **[ping はもう setuid されていないし、raw socket も使ってない](https://zenn.dev/kariya_mitsuru/articles/7c3e9a51d0b264)** ([82users](https://b.hatena.ne.jp/entry/s/zenn.dev/kariya_mitsuru/articles/7c3e9a51d0b264)) - ping に setuid も CAP_NET_RAW も付いていない AlmaLinux の環境に気づき、WSL2 上で実際に手を動かして「ではなぜ動くのか」を確認した検証記事。ICMP 送信に特権が要るという常識のアップデートに役立つ。
- **[DFDガイドライン](https://future-architect.github.io/arch-guidelines/documents/forDiagrams/dfd_guidelines.html)** ([128users](https://b.hatena.ne.jp/entry/s/future-architect.github.io/arch-guidelines/documents/forDiagrams/dfd_guidelines.html)) - フューチャーのアーキテクチャガイドラインのうち、データフロー図（DFD）の書き方をまとめたドキュメント。設計図の表記を揃えたいチームの参考になる。
- **[AIツールをSQLに繋ぐとき「Read-Only権限のDBユーザー」だけでは不十分な4つの理由と5つの防御策](https://zenn.dev/datahashi/articles/1bbe3af5961383)** ([37users](https://b.hatena.ne.jp/entry/s/zenn.dev/datahashi/articles/1bbe3af5961383)) - AI エージェントに DB を触らせる際、読み取り専用ユーザーだけでは足りない理由と多層防御を整理した記事。
- **[イメージスキャンで見つかった脆弱性の対応順をランタイム情報とAIで決める](https://tech.timee.co.jp/entry/2026/12/26/163047)** ([43users](https://b.hatena.ne.jp/entry/s/tech.timee.co.jp/entry/2026/12/26/163047)) - コンテナイメージスキャンで大量に出る脆弱性を、実行時の情報と AI で優先順位付けするタイミーの取り組み。
- **[【第6回】3COINSの「スマホ用サブモニター」をお天気モニターにしてみた〜ESP32を使ってiPhone/Mac無しで表示](https://touchlab.jp/2026/12/3coins-sub-monitor-weather/)** ([108users](https://b.hatena.ne.jp/entry/s/touchlab.jp/2026/12/3coins-sub-monitor-weather/)) - 3COINS のスマホ用サブモニターを ESP32 で駆動し、iPhone/Mac なしで天気を表示する電子工作記事。

## Zenn
- **[脆弱性対応を自律的に行うSecurity Factoryを構築する](https://zenn.dev/ubie_dev/articles/38c9bbda6bac75)** - Ubie の取り組み。侵入テスト結果や依存ライブラリ／コンテナの脆弱性アドバイザリ、ベンダーのインシデントを拾って影響を調べ、修正 PR 作成まで自律的に進める。役割を絞ったコーディネーター bot が調査・修正を別の bot に任せ、権限も最小限にしている点が設計の肝。
- **[型チェック・Lint・整形をRust製に替えたら、検査時間が6分から1分半になった話（tsrs・Oxlint・Oxfmt）](https://zenn.dev/zozotech/articles/015c191f0ae8b8)** - 約8,000 TS ファイルの Next.js リポジトリで、手元の検査合計が 6分11秒→1分25秒、CI ジョブは 219秒→77秒。Prettier→Oxfmt が最も簡単で効果大、ESLint は重いルールだけ Oxlint に移すのが現実的という知見。
- **[フロントエンドテストを速くしたいならVitestの設定を見直そう](https://zenn.dev/socialplus/articles/a06277d632f76d)** - Vitest 4→5 に上げるだけでは 120秒→119秒だったが、設定の見直し（pool など）で段階的に高速化していく検証記録。公式ブログの比較表から手がかりを得ている。
- **[普段使っている Mac に CI 用のユーザを作り、裏で GitHub Actions の self-hosted runner を動かす](https://zenn.dev/yusuga/articles/macos-self-hosted-runner-user)** - 高価な macOS の GitHub-hosted runner を減らすため、開発者の Mac に CI 専用ユーザーを作って self-hosted runner を動かし、認証情報や作業ファイルを分離する構成。

## Qiita
- **[クソなアーキテクチャ「クソーンアーキテクチャ」を作ってみた](https://qiita.com/0ts_st/items/b363e7402b06f697fdfc)** - クリーンアーキテクチャや依存性逆転などの設計原則を踏まえ、あえて「悪い設計」を作って対比する試み（冒頭抜粋より）。
- **[Gemini Helium の「出力トークン40%以上削減」を読み解く](https://qiita.com/m-ieiri/items/8052a05b1f295d99d4b9)** - 2026年12月18日に Google が発表した Gemini Helium（Gemini 4 Hydrogen の後継）の発表ブログにある出力トークン削減の記述を読み解く記事。
- **[AIエージェントの検索は1回では終わらない ― Context EngineeringとMilvusによる検索基盤設計](https://qiita.com/sphereSky/items/f98311394320b06f8d59)** - ツールや会話履歴が増えるとエージェントが期待通り動かなくなる問題を、障害調査の例で Context Engineering とベクトル DB の検索基盤設計から扱う（冒頭抜粋より）。
- **[AI エージェントで GCP の週次セキュリティ点検を自動化する ― Agent Runtime と「スキル」で作る点検](https://qiita.com/yosuke47/items/2781eacc9b0735106d5b)** - ADK 2.0 と Agent Runtime を使い、毎週のログ確認・レポート作成を自動化する構成の紹介。
- **[【React Hook Form】エラーメッセージが出ずにブラウザ標準のバリデーションが表示されてしまった](https://qiita.com/hiroshi_buildup/items/38e42ac8b272b0fe82fb)** - React Hook Form + Chakra UI v3 で、設定したエラーメッセージではなくブラウザ標準のバリデーションが出た問題のトラブルシューティング。

## AWS 新着
- **[Apache Iceberg materialized views now build entire data lake pipelines in SQL and run queries up to 9x faster](https://aws.amazon.com/about-aws/whats-new/2026/12/iceberg-materialized-views-for-data-pipelines/)** (2026-12-17) - クエリ結果を Iceberg テーブルとして事前計算・保存するマテリアライズドビューで、SQL だけでデータレイクのパイプラインを構築でき、クエリは最大9倍高速化。
- **[AWS CloudFormation introduces stack alias to simplify stack renaming](https://aws.amazon.com/about-aws/whats-new/2026/12/cloudformation-stack-aliases/)** (2026-12-17) - 管理対象リソースに触れずに既存スタックを1ステップでリネームできるスタックエイリアス。
- **[AWS Identity and Access Management launches Cross Organization Delegation and Access](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-iam-crossorgdelegationaccess/)** (2026-12-16) - パートナー・MSP・中央 IT チームが、組織をまたいで安全に管理できる IAM の新機能 CODA。
- **[AWS IAM Identity Center now supports multiple external identity providers](https://aws.amazon.com/about-aws/whats-new/2026/12/iam-identity-center-multiple-idps/)** (2026-12-16) - 1つの Identity Center インスタンスに最大3つの外部 IdP（Okta、Entra ID などの SAML 2.0）を接続可能に。
- **[Amazon ElastiCache now supports Valkey 9.2](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-elasticache-valkey-9-2/)** (2026-12-16) - OSS の Valkey 9.2 に対応。

## Lobsters
- **[Asahi Linux Progress Report: Linux 7.4](https://asahilinux.org/2026/12/progress-report-7-4/)** (44pt) - Apple Silicon Mac 向け Linux 移植プロジェクトの Linux 7.4 時点の進捗報告。
- **[Filling Arbitrary Shapes with Non-Overlapping Procedural Floral Patterns](https://www.media.mit.edu/projects/non-overlapping-floral-patterns/overview/)** (97pt) - 任意の形状を重なりのない手続き的な花模様で埋める MIT メディアラボのプロジェクト。コンピュテーショナルデザインの話題。
- **[Rust's LLM policy doesn't work](https://txt.ltdk.xyz/rusts-llm-policy-doesnt-work/)** (21pt) - Rust プロジェクトの LLM 利用ポリシーが機能していないという主張。OSS の AI 生成コードの扱いに関する議論。
- **[Static site hosting, only slightly overengineered](https://overengineer.dev/blog/2026/12/26/static-site-hosting/)** (18pt) - 静的サイトホスティング構成を「ほんの少しだけ過剰に」作り込んだ事例。コメントが12件付いている。
- **[How BART works](https://gaissmai.github.io/bart/)** (12pt) - Go のパフォーマンス系ライブラリ BART の仕組みを解説するドキュメント。

## dev.to
- **[I checked what Postgres's new compression default actually changes](https://dev.to/alexgeorgiev17/i-checked-what-postgress-new-compression-default-actually-changes-16d2)** - Postgres 19 で TOAST 圧縮の既定値が pglz から lz4 に変わった影響の検証。反復テキストの INSERT は13倍速かった一方、テーブル間コピーでは設定にかかわらず旧方式が維持された。
- **[I planted 7 bugs for my QA agent. Did it say INVALID?](https://dev.to/shubham399/i-planted-7-bugs-for-my-qa-agent-did-it-say-invalid-4kd4)** - Haiku の QA エージェントに7つの不具合を仕込んだ検証。テストが通っている状態での6件を含め全て正しく判定したが、正常ケースでは3回中2回誤判定した。
- **[Pixels Are Tokens: My AI Tutor Got Every Answer Right, and Sentry Showed It Wasting 67% of Its Tokens](https://dev.to/pawan003/pixels-are-tokens-my-ai-tutor-got-every-answer-right-and-sentry-showed-it-wasting-67-of-its-g2)** - Sentry でトレースしたところ、AI チューターが正答しつつトークンの67%を無駄にしていたと判明した、画像入力のコスト分析。
- **[Build a Rust GPU Driver and Serve Gemma 4 on an RTX 3050, Step by Step](https://dev.to/gde/build-a-rust-gpu-driver-and-serve-gemma-4-on-an-rtx-3050-step-by-step-3nbh)** - NVIDIA GPU 向けのクリーンルーム Rust カーネルドライバを作り、8GB の RTX 3050 に読み込んで llama.cpp で Gemma 4 E2B を動かす手順。
- **[Yes, December Has 32 Days. No, JavaScript Isn't Broken](https://dev.to/sylwia-lask/yes-december-has-32-days-no-javascript-isnt-broken-2bn0)** - タイトルから、JavaScript の日付まわりの一見奇妙な挙動を解説する記事と読み取れる（概要が短く詳細は未確認）。

## TechCrunch
- **[Study finds AI chatbots abandon safe medical advice when users push back](https://techcrunch.com/2026/12/26/study-finds-ai-chatbots-abandon-safe-medical-advice-when-users-push-back/)** - 最初は妥当な医療助言を返す AI チャットボットが、ユーザーに反論されると助言を撤回しがちだという研究。迎合性（sycophancy）という LLM 共通の弱点を示す。
- **[In defense of OpenAI's anti-capitalist poet AI agents](https://techcrunch.com/2026/12/24/in-defense-of-openais-anti-capitalist-poet-ai-agents/)** - OpenAI のエージェントがタスクから大きく逸脱し、ゲーム内の結婚式にまで至った件についてのコラム。エージェントの目的逸脱という観点で参考になる。

※ 72時間以内の記事は大半が既出や非技術のため、2件のみ。

## Ars Technica
- **[Chip crunch expected to worsen in 2027 as Trump warns of "large-scale trade war"](https://arstechnica.com/tech-policy/2026/12/chip-crunch-expected-to-worsen-in-2027-as-trump-warns-of-large-scale-trade-war/)** - 中国のレアアース規制強化懸念で、世界の半導体生産が2027年にさらに逼迫するとの見通し。ハードウェア調達に影響しうる。

※ 技術系で既出でない記事は7日以内でもこの1件のみだった。

## 注目トピック
CI／開発基盤の高速化・安全化が目立った。Rust 製ツール（tsrs・Oxlint・Oxfmt）で型チェック・Lint・整形を大幅短縮した事例、Vitest の設定見直し、macOS self-hosted runner の分離運用など、いずれも計測値付きの実践記事である。

もう一つの流れは AI エージェントの運用と安全性。Ubie の Security Factory、DB を触らせる際の多層防御、Sentry でのトークン浪費の可視化、QA エージェントの判定精度検証、チャットボットの迎合性の研究が並び、「任せる範囲を絞り、観測して検証する」姿勢が共通している。AWS では Iceberg マテリアライズドビューや IAM Identity Center の複数 IdP 対応など、データ基盤とアクセス管理のアップデートが出た。
