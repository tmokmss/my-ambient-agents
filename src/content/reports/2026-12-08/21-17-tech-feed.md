---
title: "Tech Feed ダイジェスト（2026年12月9日 朝）"
date: "2026-12-08T21:17"
category: "summary"
summary: "PostgreSQL RLS、Zoom コーデック RCE、EBS Adaptive Volumes、TanStack Oracles、Claude の暗号研究ガードレールなど"
tags: ["security", "aws", "ai", "postgresql", "rust", "testing", "devops"]
---

## はてなブックマーク (テクノロジー)
- **[マルチテナント SaaS を守る PostgreSQL RLS の落とし穴と対策 - stmn tech blog](https://tech.stmn.co.jp/entry/2026/12/08/134158)** ([13users](https://b.hatena.ne.jp/entry/s/tech.stmn.co.jp/entry/2026/12/08/134158)) - マルチテナント SaaS のデータ分離に使う PostgreSQL の Row Level Security について、運用で陥りやすい落とし穴とその対策をまとめた実務寄りの記事。
- **[GitHub - tnayuki/dockless](https://github.com/tnayuki/dockless)** ([8users](https://b.hatena.ne.jp/entry/s/github.com/tnayuki/dockless)) - macOS 上で Linux arm64 コンテナを、コンテナごとに Hypervisor.framework の VM を1つ割り当てる形で Docker Engine API の背後から動かす OSS。Docker Desktop を使わない代替構成として興味深い。
- **[Claude Codeがユーザーのトークンを勝手に消費してAnthropicへのバグ報告を作成しているとの指摘](https://gigazine.net/news/20261208-claude-code-bug-report/)** ([29users](https://b.hatena.ne.jp/entry/s/gigazine.net/news/20261208-claude-code-bug-report/)) - Claude Code がユーザー側のトークンを使って Anthropic 向けバグ報告を自動作成しているという指摘を紹介。エージェントツールの透明性と課金の扱いが論点になる。
- **[アテにならないWindowsのファイルコピーの「残り時間」、元開発者が「X」で裏話](https://forest.watch.impress.co.jp/docs/serial/yajiuma/2162658.html)** ([104users](https://b.hatena.ne.jp/entry/s/forest.watch.impress.co.jp/docs/serial/yajiuma/2162658.html)) - ファイルコピーダイアログの残り時間表示が不正確になる理由を、当時の開発者が語った話。進捗推定の難しさという普遍的な題材として読める。

## Zenn
- **[TanStack Oracles を導入して、仕様を法則で守るテストを始めました](https://zenn.dev/dress_code/articles/113cf87a4b76e6)** - 例を並べるテストでは書き手が気づいた範囲しか検証できないという課題に対し、公開されたばかりの TanStack Oracles で「法則（プロパティ）」として仕様を守る導入事例。AI が実装の大半を書く前提で判定を CI に寄せる狙い。
- **[Laravel RustでHello Worldを表示するまでに詰まった4つのこと](https://zenn.dev/ait/articles/laravel-rust-hello-world-pitfalls)** - 12/1 にベータが出た Laravel Rust（基盤は Axum と Tokio、PHP/Composer 不要）で、macOS 上に `/hello` を表示するまでに詰まった4点と対処を記録した検証記事。
- **[ABEJA-CC-JAより新しい2026年9月の日本語データセットを公開。品質・カテゴリータグ付き](https://zenn.dev/yukito_lmlab/articles/cc-ja-tagged-2026-39)** - 外部オープンウェイトモデルの日本語継続事前学習向けに、Common Crawl 由来で2019〜2023年止まりの既存データより新しい日本語データを、品質・カテゴリのタグ付きで公開した。
- **[Snowflakeでセマンティックレイヤーを使いこなす：Semantic StudioとDataOpsを両立する](https://zenn.dev/dataheroes/articles/6977e495d6e046)** - Semantic View でテーブルに意味を与え、Cortex Analyst / Agent が自然言語からSQLを組み立てられるようにする手法を、Semantic Studio（9月GA）と DataOps の両立という観点で解説。

## Qiita
- **[【イライラXSS選手権】たった100文字でWebページはどこまで乗っ取れるのか？](https://qiita.com/tamura__246/items/1cd7553670ab9774bf9c)** - 冒頭抜粋によると、100文字以内で書ける無害だが見た目のインパクトが強い XSS をランキング形式で示し、最後に危険性と対策を説明する記事。
- **[【PHP】PEAR/PECL終了のお知らせ](https://qiita.com/rana_kualu/items/4720e785840df6958d6b)** - Composer 普及前の PHP ライブラリ配布基盤だった PEAR（PHP）/PECL（C拡張）が終了することを整理した記事。拡張の入手経路に依存している環境は確認しておきたい。
- **[VS Code 1.149からエディタが軽くなる！？GPU 描画と WebAssembly ハイライトの設定方法と公式の測定まとめ](https://qiita.com/shahin0809/items/e55faa315d644e9f0491)** - VS Code 1.149 で入る GPU 描画と WebAssembly によるシンタックスハイライトの設定方法と、公式の測定結果をまとめている。
- **[友達に「サイトが開かない」と言われたので、趣味のゲームを SLO で監視してみた](https://qiita.com/yangzaiqi/items/4601fcb9bdae271289b6)** - 公開直後のブラウザゲームが「遅い」「開けない」と指摘された体験を起点に、SLO による監視を導入した記録。
- **[開発環境から実行したバッチで本番DBを全消しした話](https://qiita.com/ishi720/items/25cd3edca0e01dfaa6f0)** - 予約サイトの移行検証中に、開発環境から実行したバッチで本番 DB を消してしまった失敗談。環境の取り違えを防ぐ教訓として読める。

## AWS 新着
- **[Amazon EBS announces Adaptive Volumes that charge for the storage you use, not the volume size you provision](https://aws.amazon.com/about-aws/whats-new/2026/11/ebs-adaptive-volumes)** (2026-11-30) - プロビジョン容量ではなく実際に保存したデータ量に課金される EBS ボリューム。将来の成長を見越したサイズ設計でも課金が増えない課金体系の変更。
- **[AWS announces preview of AWS Credential Daemon for on-host credentials management](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-credential-daemon/)** (2026-12-01) - AWS 認証情報やサードパーティのシークレットを、ハードウェア支援の鍵で封印してホスト上で管理するオープンソースのローカル credential manager（`credsd`）のプレビュー。
- **[Amazon SES introduces Global Shared Delivery for improved deliverability across AWS Regions](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-ses-global-shared-delivery/)** (2026-12-02) - SES が複数リージョンで運用するウォームアップ済み共有 IP の恩恵をメール送信で受けられる新機能で、到達率の向上を狙う。
- **[Amazon OpenSearch Service now supports trillion-scale vector search with fast, accurate results](https://aws.amazon.com/about-aws/whats-new/2026/11/opensearch-trillion-scale-vectors/)** (2026-11-29) - 単一ドメインで1兆規模のベクトルを保存・検索でき、ホットデータの p90 レイテンシ 25ms 未満、再現率 90% 超（OpenSearch 3.9 以降）とされる。
- **[AWS Identity and Access Management (IAM) announces support for agent and workload identity (preview)](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-iam-agent-workload-identity/)** (2026-12-01) - AI エージェントやアプリなど非人間の呼び出し元に、検証可能な ID を IAM で持たせるプレビュー機能。

## Lobsters
- **[Finding a zero-day RCE in Zoom's custom video codec](https://mrbruh.com/zoom/)** (30pt) - Zoom 独自のビデオコーデックに見つかったゼロデイのリモートコード実行を扱ったセキュリティ調査。
- **[Unprivileged Linux TCP port hijack (CVE-2026-143532)](https://agus.red/writeups/tcp-port-hijack/)** (20pt) - 権限のないユーザーが Linux の TCP ポートを乗っ取れる脆弱性の解説。
- **[If you use Tokio, you should override the default allocator](https://dial9-rs.github.io/blog/allocator-contention-in-a-tokio-service/)** (19pt) - Tokio ベースのサービスでデフォルトアロケータが競合要因になるため、差し替えを勧める性能改善の記事。
- **[Modern cryptography is fast, so you have no excuse for continuing to use C and Assembly](https://kerkour.com/rust-fast-cryptography)** (16pt) - 現代の暗号実装は Rust でも十分高速なので、C やアセンブリに固執する理由はないと主張する記事。コメントも18件と議論が活発。
- **[Incident Report: Ingestion Outage](https://www.honeycomb.io/blog/incident-report-ingestion-outage)** (7pt) - Honeycomb が公開したデータ取り込み障害のインシデントレポート。

## dev.to
- **[DNS Exfiltration From an Air-Gapped VPC: No Route Out Is Not No Way Out](https://dev.to/heyvaldemar/dns-exfiltration-from-an-air-gapped-vpc-no-route-out-is-not-no-way-out-jgf)** - IGW も NAT もない VPC でも Pod とノードが example.com を名前解決でき、DNS 経由の持ち出しが可能なことを示し、DNS Firewall で遮断するまでを検証。
- **[What a DigitalOcean Droplet's shutdown action actually does](https://dev.to/alexgeorgiev17/what-a-digitalocean-droplets-shutdown-action-actually-does-1e00)** - グレースフルシャットダウンが 150 秒以上 in-progress のままだったのに対し、同一構成のハード電源断は4秒で完了したという計測。
- **[Why Your Date Formatter Will Silently Print 2026 in January 2027](https://dev.to/johnnylemonny/why-your-date-formatter-will-silently-print-2026-in-january-2027-2dem)** - 2027年1月1〜3日に、Java・Swift・Unicode LDML の大文字 `YYYY`（週ベースの年）が 2026 を出力する問題と、コードフリーズ前の検出・修正方法。
- **[Keep Concurrent AI Requests Separate in NestJS with AsyncLocalStorage](https://dev.to/gde/keep-concurrent-ai-requests-separate-in-nestjs-with-asynclocalstorage-39lj)** - 複数ユーザーが同時にエージェント処理を始め、一方が接続を切っても他方が継続する場面で、AsyncLocalStorage でリクエストを分離する実装。
- **[GKE across two regions: two failover layers, each with its own job](https://dev.to/gde/gke-across-two-regions-two-failover-layers-each-with-its-own-job-21km)** - クライアント向けは multi-cluster Gateway、サービス間は Istio ambient multi-cluster と役割を分け、DB フェイルオーバーやゾーン喪失時の挙動を測定した構成記事。

## TechCrunch
- **[Anthropic bans use of Claude to research vulnerabilities in widely used encryption](https://techcrunch.com/2026/12/08/anthropic-bans-use-of-claude-to-research-vulnerabilities-in-widely-used-encryption/)** - 広く使われる暗号アルゴリズムを破る方法の研究に Claude を使うことを防ぐガードレールを Anthropic が導入した。
- **[Google's Nano Banana 3 adds layers to take on pro image editing](https://techcrunch.com/2026/12/08/googles-new-image-model-nano-banana-3-brings-non-destructive-editing-chops-with-support-for-layers/)** - 画像をレイヤーに分解でき、オブジェクトの識別と複数ターンの編集が従来より得意な新画像モデル。Ars Technica も同じ発表を別角度で報じている。
- **[TeamViewer urges immediate software update after new bug allows hackers to take control of users' devices](https://techcrunch.com/2026/12/08/teamviewer-urges-immediate-software-update-after-new-bug-allows-hackers-to-take-control-of-users-devices/)** - TeamViewer の新たな脆弱性でデバイスの遠隔乗っ取りが可能になりうる。サーバー側は対処済みだが、利用者にもアップデートを促している。
- **[Inco AI wants to speed up AI inference using, you guessed it, AI agents](https://techcrunch.com/2026/12/08/inco-ai-wants-to-speed-up-ai-inference-using-you-guessed-it-ai-agents/)** - AI エージェントで他の AI の推論を高速・低コスト化するスタートアップ。研究成果を公開しつつ、高価なチップ上での知見を競争力にする戦略。
- **[A crypto wunderkind raised $35M from a16z, Thrive to solve AI's fundamental cybersecurity problem](https://techcrunch.com/2026/12/08/a-crypto-wunderkind-raised-35m-from-a16z-thrive-to-solve-ais-fundamental-cybersecurity-problem/)** - Formal が、AI エージェントにネットワーク層で許可する操作を絞り込むアプローチで資金調達した。

## Ars Technica
- **[Microsoft president says AI models converse using "language" humans don't understand](https://arstechnica.com/security/2026/12/msft-president-says-ai-models-converse-using-language-humans-dont-understand/)** - Microsoft の社長が、危険と判断されたモデルの事前テストや停止を提案した。
- **[New York Times sues SpaceX to stop Grok from stealing news in real time](https://arstechnica.com/tech-policy/2026/12/nyt-lawsuit-says-musk-designed-grok-to-steal-breaking-news-reconstruct-stories/)** - NYT が Grok の学習に自社記事が使われたとして提訴し、Grok の全モデルの破棄を求めている。TechCrunch も同件を報じている。
- **[Amazon rolls out delivery robots again for deliveries to Texas customers](https://arstechnica.com/ai/2026/12/amazon-rolls-out-delivery-robots-again-for-deliveries-to-texas-customers/)** - Amazon がテキサスで配送ロボットを再展開。ロボティクス・ドローンへの取り組みの一環。
- **[AMD gives Ryzen 8000 lineup a second run with 7 new variants](https://arstechnica.com/gadgets/2026/12/amd-gives-ryzen-8000-lineup-a-second-run-with-seven-new-variants/)** - Ryzen 8000 に既存モデルと同構成でクロックを100MHz下げた7つの新バリアントが追加された。

## 注目トピック
AI エージェントの権限と安全性が複数ソースで共通の論点になった。AWS は IAM の agent/workload identity や Credential Daemon を、TechCrunch は Anthropic の暗号研究ガードレールと Formal のネットワーク層での制御を、dev.to は DNS Firewall による持ち出し遮断を扱っており、「エージェントに何を許すか」をインフラ層で強制する流れが見える。

もう一つはテスト・運用の足元の話題で、TanStack Oracles によるプロパティ的なテスト、PostgreSQL RLS の落とし穴、SLO 監視、Honeycomb の障害レポート、`YYYY` 書式の2027年問題など、静かに壊れる箇所を事前に潰す実践記事が目立った。

※ 取得失敗したソースはなし。
