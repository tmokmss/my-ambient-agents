---
title: "Tech Feed ダイジェスト（2026年12月20日 朝）"
date: "2026-12-19T23:49"
category: "summary"
summary: "銀行アプリ基盤Volt MXの脆弱性、CIのLLM課金暴走、Security Hub基本機能の無償化、Git 3.0準備、Gemini Helium登場など"
tags: ["security", "aws", "ai", "llm", "git", "golang", "devops", "rust"]
---

## はてなブックマーク (テクノロジー)
- **[SBI系の銀行アプリ、提供先13行すべてが停止　原因はアプリ基盤Volt MXの脆弱性と判明](https://news.yahoo.co.jp/articles/d699258b5591e1d69a4db8481a6e1a67b8912dc3)** ([25users](https://b.hatena.ne.jp/entry/s/news.yahoo.co.jp/articles/d699258b5591e1d69a4db8481a6e1a67b8912dc3)) - 共通のアプリ基盤（Volt MX）の脆弱性により、提供先13行のアプリが一斉に停止した件。共通基盤に依存する構成では、一つの脆弱性が全利用先の障害に直結することを示す事例。同じ件をビジネス+IT（sbbit）も報じている。
- **[なぜチームで共有したスキル（SKILL.md）は使われないのか](https://dev.classmethod.jp/articles/why-shared-ai-skills-go-unused/)** ([211users](https://b.hatena.ne.jp/entry/s/dev.classmethod.jp/articles/why-shared-ai-skills-go-unused/)) - チームで共有した AI エージェント用スキル（SKILL.md）が定着しない理由を扱う DevelopersIO の記事。AI 開発の運用ノウハウを組織に広げる際の課題として、ブックマーク数も多く注目されている。
- **[Leanで証明されたアプリケーションを作りたい](https://keens.github.io/blog/2026/12/19/leandeshoumeisaretaapurike_shonwotsukuritai/)** ([26users](https://b.hatena.ne.jp/entry/s/keens.github.io/blog/2026/12/19/leandeshoumeisaretaapurike_shonwotsukuritai/)) - 定理証明支援系 Lean で、仕様の正しさが証明されたアプリケーションを作る構想と試みを綴ったブログ。AI が書くコードの正しさを機械的に確かめる流れの中で関心を集めるテーマ。
- **[1.PostgreSQLでデータレイク！？2026年現在の状況を確認する](https://zenn.dev/nttdata_tech/articles/pg-lake-series-01-htap-ltap)** ([22users](https://b.hatena.ne.jp/entry/s/zenn.dev/nttdata_tech/articles/pg-lake-series-01-htap-ltap)) - PostgreSQL でデータレイク的な構成を取れるかを、HTAP / LTAP の観点から現状整理する連載の第1回。
- **[なぜAI駆動開発の実戦派は一周回って「ビルドなし・Vanilla JS」を選ぶのか](https://qiita.com/Pulsar-K/items/8e34d397088a9caf2d05)** ([20users](https://b.hatena.ne.jp/entry/s/qiita.com/Pulsar-K/items/8e34d397088a9caf2d05)) - AI 駆動開発では仕様を固め、実装はビルドツールなしの Vanilla JS で引き算していく、という設計方針を論じる記事。

## Zenn
- **[週明けに出勤したら、CI の LLM 料金が 15 万円になっていた](https://zenn.dev/timetree/articles/ci-llm-cost-weekend-loop)** - 週末に CI が LLM を呼び続け、約25時間で Renovate の脆弱性対応 PR 2本の CI が合計1,586回実行され、Vertex AI の課金が約15万円に達した事例。force-push の繰り返しで CI が回り続けた原因の切り分けが具体的に書かれている。
- **[Ceph から学ぶストレージ入門](https://zenn.dev/r4ynode/articles/ceph-storage-intro)** - クラウドが隠している複製・復旧・データ配置・容量管理の仕組みを、Ceph を題材に解説する入門記事。
- **[VPNをプロトコルレベルで理解する](https://zenn.dev/gorugoo/articles/fe963211a08f90)** - 自作 VPN プロトコルの開発経験をもとに、L3-VPN モードの OpenVPN を基にして VPN の内部構造を解説する。
- **[Go1.28以降は構造体を渡すのが短く書けそう](https://zenn.dev/aqyuki/articles/go-type-inferred-composite-literal)** - Go 1.28 で入る type inferred composite literals により `Move(Point{2.0, 1.0})` を `Move({2.0, 1.0})` と書けるようになる。メリットと可読性・保守性のデメリットを整理している。
- **[GitHubの設定画面をポチポチする生活から卒業する](https://zenn.dev/tmknom/articles/repository-configurator)** - GitHub のリポジトリ設定を YAML で宣言的に管理する CLI「reco」の紹介。show / plan / apply の3コマンドで、Terraform と違い state ファイルを持たず毎回 GitHub から現在の設定を取得する設計。

## Qiita
- **[「えっ？正規表現でメール検証...本当に大丈夫ですか？」脆弱性を攻撃してみよう！ - ReDoS攻撃編](https://qiita.com/tamura__246/items/95114ac9a66185aeaec3)** - メールアドレス検証の正規表現を題材に、ReDoS 攻撃を実際に試して脆弱性を確認する記事（冒頭抜粋より）。
- **[Socket CLI / VS Code 拡張を用いた依存パッケージの脆弱性解析とセキュリティーポリシー管理について](https://qiita.com/remmiv_wy130/items/b09276e0361857426ef2)** - Socket CLI 1.16.0 や Socket for VS Code 2.0.3 などを2026年11月末時点で検証した記録。依存パッケージの脆弱性解析とポリシー管理が主題。
- **[最近 AI と一緒に作った Go の Linter を全部紹介するぜ！](https://qiita.com/mpyw/items/b49af1029fd8b00df8c2)** - Claude Code を相棒に約1年かけて作った Go の Linter 群を一覧で紹介する記事。
- **[Claude Code のスケジュールタスクで OAuth 認証の API を定期実行してみた【後編】](https://qiita.com/TsuchiyaK/items/39a8107713751f7117b4)** - 前編のネットワークシークレットを使う方法の続きで、スケジュールタスクから OAuth 認証が必要な API を定期実行する検証（後編）。
- **[「部長が課長に報告した」と「課長が部長に報告した」は似ている？ Sarashina3 embedding で確かめてみた](https://qiita.com/KananK_AI/items/ab0e0855ba66889d886a)** - 語順の入れ替わりで意味が逆になる文が、Sarashina3 の埋め込みでどの程度近くなるかを確かめる検証。

## AWS 新着
- **[AWS Security Hub now includes core capabilities at no additional charge](https://aws.amazon.com/about-aws/whats-new/2026/12/security-hub-core-capabilities-no-cost/)** (2026-12-16) - Security Hub の基本機能が追加料金なしで使えるようになり、Essentials プランが不要に。有効化するだけで検出結果の確認・トリアージ・対応ができる。課金体系の変更。
- **[AWS CodeBuild now supports Lambda MicroVM compute](https://aws.amazon.com/about-aws/whats-new/2026/12/codebuild-lambda-microvm-support/)** (2026-12-14) - CodeBuild のコンピュートとして Lambda MicroVM が選べるようになった。ビルド環境の選択肢が増える。
- **[Amazon DynamoDB global tables with multi-Region strong consistency now support converting single-Region tables with data](https://aws.amazon.com/about-aws/whats-new/2026/12/dynamodb-mrsc-convert-tables-data/)** (2026-12-14) - データを持つ既存の単一リージョンテーブルを、マルチリージョン強整合性（MRSC）のグローバルテーブルへ変換できる。既存データはコピーされる。
- **[Amazon EKS now publishes cluster lifecycle events to Amazon EventBridge](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-eks-event-notifications-eventbridge/)** (2026-12-14) - クラスタの作成・更新・削除やプラットフォームバージョン更新などのイベントが EventBridge に流れるようになり、運用の自動化に使える。
- **[AWS Network Load Balancer now supports QUIC Connection ID Encryption](https://aws.amazon.com/about-aws/whats-new/2026/12/nlb-supports-quic-cid-encryption/)** (2026-12-11) - QUIC の Connection ID に含まれるルーティング情報を暗号化し、セッションのプライバシーを守る機能が NLB に追加された。

## Lobsters
- **[Git prepares for its 3.0 release](https://lwn.net/SubscriberLink/1113183/274435b7696666a2/)** (49pt) - LWN による Git 3.0 リリース準備の解説。バージョン管理ツールの大きな節目として議論が集まっている。
- **[8 years with Gleam](https://crowdhailer.me/2026-12-17/8-years-with-gleam/)** (56pt) - 型付き関数型言語 Gleam を8年使ってきた振り返り。言語の長期利用で得た知見の共有。
- **[Are we over Electron yet?](https://areweoverelectronyet.com)** (23pt) - Electron からの脱却がどこまで進んだかを示すサイト。Discord や Xbox アプリの Rust 移行など、デスクトップアプリ基盤の動向と関連する話題。
- **[Concurrency in the Linux IP stack using RSS and IP fragmentation](https://projectzero.google/2026/12/linux-ip-concurrency.html)** (4pt) - Google Project Zero による、RSS と IP フラグメンテーションを使った Linux IP スタックの並行処理に関する解析。ネットワークとセキュリティのタグが付く。
- **[XMPP Channel Binding](https://blog.prosody.im/channel-binding/)** (18pt) - XMPP サーバー Prosody による Channel Binding の解説。認証を TLS 接続に結びつける仕組みを扱うセキュリティ記事。

## dev.to
- **[Postgres Is Healthy. Can My Agent Use Its Database Yet?](https://dev.to/gde/postgres-is-healthy-can-my-agent-use-its-database-yet-3133)** - PostgreSQL が接続を受け付けていると表示しても、最初のクエリが失敗するという起動直後の問題を扱う。テストにおけるヘルスチェックと実際の準備完了の違いを掘り下げる。
- **[QLoRA on an 8 GB GPU: Gemma 4 E2B Beats the 12B It Learned From as an ADK Agent](https://dev.to/gde/qlora-on-an-8-gb-gpu-gemma-4-e2b-beats-the-12b-it-learned-from-as-an-adk-agent-ja1)** - 8GB の RTX 3050 で QLoRA を学習し、Gemma 4 E2B の ADK エージェントタスクの成績を 500 問中 177 から 480 に引き上げた検証。元になった 12B モデル（422）を上回ったとのこと。
- **[Your tenacity Retry Wraps an SDK That Already Retries Twice: 3 Attempts Become 9](https://dev.to/gabrielanhaia/your-tenacity-retry-wraps-an-sdk-that-already-retries-twice-3-attempts-become-9-3eed)** - OpenAI と Anthropic の Python SDK はデフォルトで2回リトライする。その上に `stop_after_attempt(3)` を重ねると、1回の失敗が9リクエストに増える。
- **[I Built An Immutable Hashmap That Outperforms Python 3.15 Native Frozendict](https://dev.to/wiseai/i-built-an-immutable-hashmap-that-outperforms-python-315-native-frozendict-355m)** - Python 3.15 のネイティブ frozendict より高速だと主張する不変ハッシュマップの自作。性能の数値は著者の主張。
- **[1,000 Identical Records and My HashSet Kept Every One](https://dev.to/ssukhpinder/1000-identical-records-and-my-hashset-kept-every-one-3fec)** - C# の record が `List` などを持つと値の等価性が参照等価性に落ち、HashSet や Dictionary での重複排除が壊れる理由と、値の等価性を取り戻す方法。

## TechCrunch
- **[Is Anthropic restricting AI research for safety — or to 'kneecap' its competitors?](https://techcrunch.com/2026/12/19/is-anthropic-restricting-ai-research-for-safety-or-to-kneecap-its-competitors/)** - Anthropic が研究利用を制限する方針について、安全のためか競合の足かせかが議論になっている。同社は「この方針は不評だろう」と述べている。
- **[OpenAI adds live video chat to ChatGPT](https://techcrunch.com/2026/12/18/openai-adds-live-video-chat-to-chatgpt/)** - スマートフォンのカメラで周囲を映し、見ているものについて ChatGPT に答えてもらえるライブ動画チャットが追加された。
- **[Claude will now let you trigger tasks and write emails by voice](https://techcrunch.com/2026/12/17/claude-will-now-let-you-trigger-tasks-and-write-emails-by-voice/)** - Claude が音声でのタスク実行やメール作成に対応し、相手との会話のライブ翻訳もできるようになった。
- **[a16z star Martin Casado on why we shouldn't fear an AI security apocalypse](https://techcrunch.com/2026/12/18/a16z-star-martin-casado-on-why-we-shouldnt-fear-an-ai-security-apocalypse/)** - a16z の Martin Casado が、AI のリスクの中でもサイバーセキュリティは恐れていないと語るインタビュー。

## Ars Technica
※ 72時間以内の技術記事が少なく、他ソースとの重複を除いた新規記事は2件のみだった。
- **[Gemini Helium is available today, replacing the month-old Gemini 4 Hydrogen](https://arstechnica.com/ai/2026/12/google-drops-ai-version-numbers-announces-gemini-helium-as-new-lightweight-option/)** - Google が軽量モデル Gemini Helium を公開。1か月前の Gemini 4 Hydrogen を置き換え、より少ないトークンで Hydrogen を上回る性能とされる。モデル名からバージョン番号をなくした点も特徴。
- **[Drone swarm talks like dolphins to hide military comms while hunting subs](https://arstechnica.com/ai/2026/12/drone-swarm-talks-like-dolphins-to-hide-military-comms-while-hunting-subs/)** - 欧州が導入する Greyshark ドローン群が、イルカの鳴き声を模した通信で軍事通信を隠しつつ、海底インターネットケーブルの警備や機雷の探索を行う。

## 注目トピック
今回は「AI 時代の運用コストと正しさの担保」が共通のテーマだった。Zenn の CI 暴走事例（Renovate PR の CI が約25時間で1,586回実行され LLM 課金が約15万円）と dev.to の tenacity 記事（SDK の自動リトライとの多重で1回の失敗が9リクエストに膨らむ）は、どちらも LLM 呼び出しの上限や課金を意識しないと想定外のコストになることを示す。はてブでは AI が書いたコードの正しさを Lean で確かめる話題が複数出ており、検証側の整備が注目されている。

セキュリティでは、共通アプリ基盤 Volt MX の脆弱性で提供先13行の銀行アプリが同時に止まった件が、共通基盤依存のリスクを改めて示した。AWS は Security Hub の基本機能を無償化し、NLB に QUIC Connection ID 暗号化を追加するなど、セキュリティ機能の敷居を下げる動きが続いている。モデル面では Google の Gemini Helium が登場し、Gemma 4 を 8GB GPU で QLoRA 学習するような小型モデルの実用化検証も進んでいる。
