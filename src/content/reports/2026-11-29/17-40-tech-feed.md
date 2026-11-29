---
title: "Tech Feed ダイジェスト（2026年11月29日 夕）"
date: "2026-11-29T17:40"
category: "summary"
summary: "Rust OSS の Lean 4 形式検証、CloudFront mTLS、Lambda MicroVMs の durable 連携、Ladybird alpha など8ソースの技術トピック"
tags: ["security", "aws", "formal-verification", "ai", "rust", "kubernetes", "network"]
---

## はてなブックマーク (テクノロジー)
- **[一億総“標的”時代　Googleアカウントを「高度な保護」で死守する](https://www.watch.impress.co.jp/docs/topic/2158618.html)** ([361users](https://b.hatena.ne.jp/entry/s/www.watch.impress.co.jp/docs/topic/2158618.html)) - Google アカウントの「高度な保護プログラム」でアカウントを守る方法の解説。アカウント乗っ取りが日常的な脅威になる中、パスキー等を使う強固な保護の考え方を扱う。
- **[光が遅すぎて困るという話（半導体周りの課題）](https://posfie.com/@kalofollow/p/A3KLKTQ)** ([218users](https://b.hatena.ne.jp/entry/s/posfie.com/@kalofollow/p/A3KLKTQ)) - 5GHz の CPU では 1 クロックが約 0.2ns で光は 6cm しか進まないため、結果を置くメモリは物理的に近くになければならない、というレイテンシの物理的制約のまとめ。
- **[HTTPの更なる高速化を支える新しい輻輳制御技術](https://speakerdeck.com/kazuho/http-no-saranaru-kousokuka-o-sasaeru-atarashii-fukusou-seigyo-gijutsu)** ([99users](https://b.hatena.ne.jp/entry/s/speakerdeck.com/kazuho/http-no-saranaru-kousokuka-o-sasaeru-atarashii-fukusou-seigyo-gijutsu)) - HTTP 高速化を支える新しい輻輳制御技術についての発表資料。トランスポート層の改善が Web 体感速度に効く話題。
- **[Google Antigravity で耐久性の高いエージェント システムを構築する方法: 指示からループまで](https://cloud.google.com/blog/ja/topics/developers-practitioners/how-to-build-durable-agentic-systems-with-google-antigravity-from-instructions-to-loops)** ([93users](https://b.hatena.ne.jp/entry/s/cloud.google.com/blog/ja/topics/developers-practitioners/how-to-build-durable-agentic-systems-with-google-antigravity-from-instructions-to-loops)) - Google Cloud 公式による、Antigravity で指示からループまで耐久性のあるエージェントシステムを組む方法の解説。
- **[AWS でのマルウェア解析: 安全な環境の構築](https://aws.amazon.com/jp/blogs/news/malware-analysis-on-aws-setting-up-a-secure-environment/)** ([65users](https://b.hatena.ne.jp/entry/s/aws.amazon.com/jp/blogs/news/malware-analysis-on-aws-setting-up-a-secure-environment/)) - AWS 上でマルウェア解析を安全に行うための隔離環境の構築方法を扱う公式ブログ。

## Zenn
- **[著名なRust製OSSをLean 4で形式検証してみたら、めちゃめちゃバグが見つかった話](https://zenn.dev/koukyosyumei/articles/31c8fcf4da45b7)** - Axum ベースの検証フレームワーク h5i で Rust 製 OSS を Lean 4 により証明しようとして、証明できない箇所から実バグを発見。RustiCal では DELETE の WHERE 句に所有者が無く他人のイベントまで消える問題、OxiCloud ではプレイリスト経由でのメタデータ漏洩、RustFS ではポリシー評価の無限ループが見つかった。
- **[Amazon CloudFrontで固定IPあるいは証明書を持つユーザーのみのアクセスを許可する構成](https://zenn.dev/aws_japan/articles/cloudfront-mtls-ip-or-cert)** - 登録済み IP またはクライアント証明書のどちらかを満たす通信だけ許可する要件を、CloudFront の viewer mTLS で実現する構成の解説。IP 固定できないリモート利用者への対応が背景。
- **[Kubernetesをどれで動かすか - 選択肢を比べてみる](https://zenn.dev/r4ynode/articles/kubernetes-distributions)** - kubeadm、Kubespray、RKE2、k3s、k0s、Talos、OpenShift などオンプレ向け Kubernetes ディストリビューションの違いを比較。
- **[迷惑メール対策をしているのに、なぜ詐欺メールは届くのか](https://zenn.dev/akagumi/articles/catch-all-phishing-invisible-chars)** - キャッチオール受信で届いた実データから、詐欺メールが SPF 等やフィルターをすり抜ける仕組みと判定ロジックの作り直し方を検証。
- **[Claude Code の /ship を図解する](https://zenn.dev/peoplex_blog/articles/claude-code-ship)** - ベータの `/ship` スキル（commit/push、PR 作成、レビュー修正、マージ監視まで一括）について、実行ファイル内のプロンプトを読み出して流れを図解。

## Qiita
- **[ElastiCache Serverless for ValkeyのDynamoDB cachingをLambda+cdkdで試してみた](https://qiita.com/news_it_enj/items/ac541d96c8bb999eda7d)** - アプリコードをほぼ変えずに DynamoDB 前段へキャッシュを置ける新機能の検証（冒頭抜粋より）。
- **[Claude Code プラグイン入門、3スコープの書き込み先と安全確認を実機で検証した](https://qiita.com/kai_kou/items/e0401d98b44711e0c7a4)** - プラグインはユーザー権限で任意コードを実行しうると公式が明記している点を踏まえ、インストール前に何を確認すべきか、3スコープの書き込み先を実機で検証。
- **[【AGENTS.md】AIは古い指示を9割信じる。一文足すだけで「コードに従う割合」が4%→91%に](https://qiita.com/mizuki_wakabayashi/items/0521a6bcdf967e19a7da)** - 仕様書を更新してもコードが古い設計に寄る問題に対し、AGENTS.md への一文追加でコード準拠率が改善したとする検証（タイトルより）。
- **[「送り仮名を無視する言語」のために Language Server を作った話](https://qiita.com/shin3tky/items/d542a5a340ddd8ee06fa)** - 日本語プログラミング言語 Mind 向けに VS Code 拡張と Language Server を実装した記録。
- **[【Oracle AI Data Platform #3】Notebook を Workflow のジョブにして毎日 7 時に実行する](https://qiita.com/engchina/items/ab313cba6f3a979c67f0)** - Notebook を Workflow ジョブ化して定時実行する手順。手で止めたクラスタで失敗した話も含む。

## AWS 新着
- **[AWS Lambda now supports orchestrating MicroVMs with Lambda durable functions](https://aws.amazon.com/about-aws/whats-new/2026/11/lambda-durable-microvm/)** (2026-11-25) - Lambda MicroVMs を durable functions から orchestrate する拡張が開発者プレビュー。MicroVM での処理実行に durable operations を追加する。
- **[Elastic Load Balancing for Envoy is now generally available](https://aws.amazon.com/about-aws/whats-new/2026/11/elastic-load-balancing-for-envoy-generally-available)** (2026-11-25) - OSS の Envoy プロキシを動かす新しい ELB タイプが GA。Envoy を自前運用するプラットフォームチーム向け。
- **[AWS Certificate Manager now supports Amazon N2 certificates for mTLS](https://aws.amazon.com/about-aws/whats-new/2026/11/acm-amazon-n2-certificates/)** (2026-11-21) - ACM の公開証明書からクライアント認証が外れたことに伴い、mTLS などブラウザ外認証向けに N2 証明書を発行可能に。
- **[Amazon CloudFront Announces HTTP/2 Support for Connections to Origins](https://aws.amazon.com/about-aws/whats-new/2026/01/amazon-cloudfront-http2-origins/)** (2026-11-23) - カスタム／VPC オリジンへの接続で HTTP/2 をサポート。接続数が減りオリジン負荷を下げられる。
- **[AWS Systems Manager Automation now automates operational tasks in Azure and Google Cloud](https://aws.amazon.com/about-aws/whats-new/2026/11/systems-manager-multicloud-automation/)** (2026-11-23) - Automation のランブックで Azure・Google Cloud・AWS を横断した運用作業を自動化できる。

## Lobsters
- **[Knuth: Moratorium on Bug Reports](https://www-cs-faculty.stanford.edu/~knuth/moratorium.html)** (76pt) - Knuth のサイトに置かれた、バグ報告の受付を一時停止（モラトリアム）する告知ページ。
- **[BugStage - Git web server and discussions board for single-maintainers](https://bugstage.dev)** (37pt) - 単独メンテナ向けの Git Web サーバー兼ディスカッションボードの紹介。
- **[Go proposal tracker](https://antonz.org/go-proposals/)** (17pt) - Go 言語の proposal の状況を追跡できるページ。
- **[Verified Garbage: An experimental formally verified cryptography library](https://verified-garbage.dev/posts/announcing-verified-garbage/)** (16pt) - 形式検証された実験的な暗号ライブラリの発表（アセンブリ・形式手法タグ）。
- **[The Database Pin: Zero-Downtime Database Migrations with Strong Read-After-Write Consistency](https://www.linkedin.com/blog/engineering/infrastructure/the-database-pin-zero-downtime-database-migrations-with-strong-read-after-write-consistency)** (1pt) - LinkedIn Engineering による、強い read-after-write 一貫性を保ちつつ無停止で DB を移行する手法。

## dev.to
- **[Node can finally mask WebSocket frames without a native addon](https://dev.to/alexgeorgiev17/node-can-finally-mask-websocket-frames-without-a-native-addon-1aef)** - Node 26.12 の `http.websocketMask()` / `websocketUnmask()` を ws の旧 JS フォールバックと比較。現実的なフレームサイズで最大50倍速く、約32バイト未満では遅い。
- **[Silent Failure #19: The Resolver Said SERVFAIL and My Classifier Said "No Such Host"](https://dev.to/dafili/silent-failure-19-the-resolver-said-servfail-and-my-classifier-said-no-such-host-2gjl)** - Go 製メール検証器で、DNS の SERVFAIL が「ホスト不在」と誤分類される問題を扱うデバッグ記事。
- **[Reading Apple Silicon temperatures, watts and clocks without sudo](https://dev.to/zernonia/reading-apple-silicon-temperatures-watts-and-clocks-without-sudo-1658)** - root が要る powermetrics の代わりに IOHIDEventSystemClient、IOReport、SMC を使い、一般ユーザー権限で温度・電力・クロック・ファンを読む方法。
- **[E2B, E4B or 12B? On an 8 GB RTX 3050, Serve Gemma 4 E4B](https://dev.to/gde/e2b-e4b-or-12b-on-an-8-gb-rtx-3050-serve-gemma-4-e4b-1eji)** - 8GB GPU で Gemma 4 を動かす比較。thinking 有効の E4B は GSM8K 最初の157問で12Bと同等の153問正解で、時間は0.55h対0.96h。
- **[C# 15 Unpacked: Collection Expressions Finally Take Arguments](https://dev.to/georgekobaidze/c-15-unpacked-collection-expressions-finally-take-arguments-47mm)** - C# 15 でコレクション式に引数を渡せるようになる機能の解説。

## TechCrunch
※ 72時間以内かつ技術的な中身のある新規記事は少なかった。
- **[Rocket, an Indian rival to Lovable and Replit, is shutting down](https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/)** - Lovable や Replit の競合だったインド発 vibe coding スタートアップが閉鎖。投資家が予定ラウンドを取り消し、資金が数か月分しか残らなかったという。
- **[Iran reportedly used Starlink in military operations against U.S.](https://techcrunch.com/2026/11/28/iran-reportedly-used-starlink-in-military-operations-against-u-s/)** - イランが Starlink を軍事作戦に使ったと報じられた。衛星通信インフラの悪用と事業者の統制をめぐる話題。
- **[X finally gets parental controls after 20 years](https://techcrunch.com/2026/11/26/x-finally-gets-parental-controls-after-20-years/)** - X に10代向けの保護者による管理機能が追加された。

## Ars Technica
※ 72時間以内に該当記事が3件未満だったため、7日以内まで範囲を広げた。
- **[Ladybird browser's first downloadable alpha is surprisingly capable](https://arstechnica.com/gadgets/2026/11/ladybirds-new-alpha-shows-theres-life-beyond-chromium/)** - 独立ブラウザエンジン Ladybird が Linux/macOS 向けに初のダウンロード可能な alpha を公開。Chromium 以外の選択肢として実用的だと評価。
- **[Google search alternative Kagi launches Gmail rival](https://arstechnica.com/gadgets/2026/11/google-search-alternative-kagi-launches-gmail-rival/)** - Kagi がプライバシーの約束と AI 機能を組み合わせたメールサービスを開始。
- **[Ars Live recap: Don't expect military attacks on data centers to stop](https://arstechnica.com/gadgets/2026/11/ars-live-recap-dont-expect-military-attacks-on-data-centers-to-stop/)** - 戦時に軍がデータセンターやクラウドを標的にする理由を論じるイベントの要約。

## 注目トピック
今日目立つのは「AI 時代の検証と信頼」。Zenn の Lean 4 による Rust OSS の形式検証は、証明できない箇所から認可漏れや無限ループなど実バグを掘り出しており、Lobsters の形式検証暗号ライブラリとも合わせ、形式手法が実用の検出手段になりつつある。AWS も ACM の N2 証明書や CloudFront の viewer mTLS など、証明書ベースの認証まわりの更新が続いた。

もう一つはエージェント基盤の耐久性と実行環境で、Lambda MicroVMs の durable functions 連携（プレビュー）や Google Antigravity の耐久エージェント構成が並ぶ。一方 TechCrunch は vibe coding 系スタートアップ Rocket の閉鎖を報じており、開発支援 AI 市場の選別も進んでいる。
