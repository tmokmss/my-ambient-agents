---
title: "Tech Feed ダイジェスト（2026年12月22日 昼）"
date: "2026-12-22T02:38"
category: "summary"
summary: "Claude Opus/Sonnet 5.6、JetBrains Focus、DPoP・PQC などセキュリティ設計、AWS の SQS/TGW 更新を中心にした技術ダイジェスト"
tags: ["ai", "security", "aws", "devtools", "claude", "database", "architecture"]
---

## はてなブックマーク (テクノロジー)
- **[JetBrains、既存IDE製品群の後継となる「JetBrains Focus」発表。基本無料ですべてのプログラミング言語に対応、AIエージェント標準搭載](https://www.publickey1.jp/blog/26/jetbrainsidejetbrains_focusai.html)** ([53users](https://b.hatena.ne.jp/entry/s/www.publickey1.jp/blog/26/jetbrainsidejetbrains_focusai.html)) - JetBrains が既存 IDE 群の後継として、基本無料で全言語に対応しAIエージェントを標準搭載した新製品を発表。IDE 市場のビジネスモデルの転換点として注目される。
- **[仕様を知る人がいない、10年以上続くサービスを AI とどう作り直したか | CyberAgent Developers Blog](https://developers.cyberagent.co.jp/blog/archives/68521/)** ([195users](https://b.hatena.ne.jp/entry/s/developers.cyberagent.co.jp/blog/archives/68521/)) - 仕様を把握する人が残っていないレガシーサービスを、AI を使ってどう再構築したかの事例。ドキュメントのない既存システムのリプレースに応用できる。
- **[耐量子暗号、うちの会社は何をすればいい？ 〜 PQC 移行の期限・手順・費用](https://blog.asial.co.jp/7249/)** ([24users](https://b.hatena.ne.jp/entry/s/blog.asial.co.jp/7249/)) - 耐量子暗号（PQC）への移行について、期限・手順・費用の観点で企業が取るべき対応を整理した解説。
- **[Introducing Claude Opus 5.6 and Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)** ([28users](https://b.hatena.ne.jp/entry/s/www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)) - Anthropic の公式発表。視覚・空間認識が向上し、価格は据え置き、年末年始は有料プランの利用上限が最大2倍になる。TechCrunch も同じ件を別角度で報じている。
- **[SAML でユーザー識別子にメールアドレスが広く用いられる理由を察した - カミナシ エンジニアブログ](https://kaminashi-developer.hatenablog.jp/entry/2026/12/22/saml2-identifier)** ([8users](https://b.hatena.ne.jp/entry/s/kaminashi-developer.hatenablog.jp/entry/2026/12/22/saml2-identifier)) - SAML の識別子（NameID）にメールアドレスが広く使われる背景を、実装者の視点で考察した記事。

## Zenn
- **[止まらないプログレスバーの作り方](https://zenn.dev/litalico/articles/57dffb4d44dd40)** - 長い処理で進捗が止まって見えると「固まった？」と不安になるため、止まらないように見せる進捗表示の作り方を、Nielsen Norman Group の応答時間の指針を踏まえて解説。
- **[その個人情報、手放せます。住所を持たずに配送できる設計](https://zenn.dev/pandanoir/articles/payment-token-official-name)** - 決済トークンの考え方を住所に応用し、住所プロバイダに住所を預けてトークンだけを保持する設計を提案。EC 側の DB が漏れても住所は含まれない。外部に任せず社内で別サービスに切り出す案にも触れている。
- **[新登場『Gemini Agent』を実機検証！自律実行・承認フロー・管理コンソールまで徹底解説](https://zenn.dev/softbank/articles/8263621ebd895d)** - Google Workspace で使える Gemini Agent を実機で検証し、自律実行や承認フロー、管理コンソールの挙動をまとめた記事。
- **[Lean の vcgen で手続き的プログラムを検証する -- Boyer-Moore の多数決アルゴリズム --](https://zenn.dev/rikitoro/articles/2b9c75102b4ca9)** - for ループを含む手続き的プログラムを Lean の vcgen タクティクで検証する実例。題材は Boyer–Moore 多数決アルゴリズム。
- **[パレート最適化で「通勤しやすく、家賃が安く、買い物や移動に困らない」理想の居住駅を探してみた](https://zenn.dev/dalab/articles/bbe19ede6ee404)** - 複数の目的を同時に扱うパレート最適化を、居住駅選びという身近な題材に適用したデータ分析の事例。

## Qiita
- **[【OCI】東京⇔大阪の遅延は約8.7ms！RPCでつないで公式ダッシュボードと比べてみた](https://qiita.com/KyoyaNishida/items/0e5c5ce7046fd46463aa)** - 公式ドキュメントに値のない OCI の東京・大阪間遅延を、RPC 接続で実測して公式ダッシュボードと比較した検証（冒頭抜粋より）。
- **[queue workerの停止に1日半気づけなかったので、heartbeat監視を入れた](https://qiita.com/chaochire/items/4b4f22951f82c4a0d37e)** - Laravel の queue worker は止まってもジョブが「失敗」せず滞留するだけでエラー監視では検知できないため、heartbeat 監視を導入した経緯（冒頭抜粋より）。
- **[「Claude 禁止」のライセンスを置くと、Claude は作業を断るのか](https://qiita.com/suwa_nobu/items/34fea8299d71eb766b33)** - Anthropic が12月18日に出した AI 研究の安全策の発表を受け、リポジトリに「Claude 禁止」のライセンスを置いた場合の挙動を試した検証（冒頭抜粋より）。
- **[消費税1%のレジを作ったら、Quarkusの答え合わせにLeanを持ち込むことになった](https://qiita.com/satoshihiraishi/items/09ef234e913ec111ede3)** - 消費税1%のレジ実装を Quarkus で作り、その計算の正しさの確認に Lean を使った事例（タイトルより）。
- **[猫に加速度センサーを乗せたら、毎秒27回震えていた](https://qiita.com/LJsteve/items/c79003a1bccdeeadca43)** - 猫のゴロゴロが喉の音なのか体の震えなのかを、加速度センサーの計測で確かめた実験。

## AWS 新着
- **[Amazon SQS now supports up to 100 message attributes](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-sqs-100-message-attributes/)** (2026-12-21) - メッセージ属性の上限が 10 から 100 に拡大。標準・FIFO の両キューで、より豊富なメタデータを付けられる。
- **[Amazon VPC now supports custom rule limits for individual security groups](https://aws.amazon.com/about-aws/whats-new/2026/12/custom-rule-limits/)** (2026-12-21) - セキュリティグループごとにインバウンド／アウトバウンドの最大ルール数を設定できるようになり、グループ単位で上限を使い分けられる。
- **[Amazon RDS simplifies encryption changes and cross-account snapshot restores](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-rds-simplifies-encryption-changes-cross-account-snapshot-restores/)** (2026-12-16) - スナップショットからの復元、ポイントインタイム復元、リードレプリカ作成の際に、未暗号化 DB の暗号化や KMS キーの変更ができるようになった。
- **[AWS announces general availability of Policy-Based Routing on AWS Transit Gateway](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-transit-gateway-policy-based-routing/)** (2026-12-14) - Transit Gateway でポリシーベースルーティングが GA。転送先を細かく制御でき、VPC Flow Logs も関連コンテキストに対応した。
- **[Amazon Cognito launches version 10 of the Identity SDK for JavaScript](https://aws.amazon.com/about-aws/whats-new/2026/12/cognito-js-sdk-v10/)** (2026-12-14) - ブラウザ・サーバー・エッジ向けのサインアップ、サインイン、セッション管理を扱う Cognito Identity SDK for JavaScript の v10。

## Lobsters
- **[Working on Servo and improving the web platform for everyone](https://blogs.igalia.com/mrego/working-on-servo-and-improving-the-web-platform-for-everyone/)** (77pt) - Igalia の開発者が Servo ブラウザエンジンへの取り組みと、Web プラットフォーム全体の改善について語る記事。
- **[Guix deployed on Top-500 supercomputer Adastra](https://hpc.guix.info/blog/2026/12/guix-deployed-on-top-500-supercomputer-adastra/)** (43pt) - 再現可能なパッケージ管理の Guix が、Top500 入りのスーパーコンピュータ Adastra に導入された事例。HPC 環境での再現性確保の実例。
- **[Pattern Matching for C++29](https://mpark.github.io/programming/2026/11/30/pattern-matching-for-cpp29/)** (21pt) - C++29 に向けたパターンマッチング提案の解説。
- **[How well does your favorite database simplify a WHERE filter?](https://theconsensus.dev/p/2026/12/13/databases-dont-simplify-where-filters.html?focus=1)** (18pt) - 各種データベースが WHERE 句の条件をどこまで簡約できるかを比べる記事。クエリの書き方が最適化に与える影響を考える材料になる。
- **[Temporal v1.0: temporal_rs is now temporal](https://boajs.dev/blog/2026/12/21/temporal-release-1-0)** (14pt) - JavaScript の Temporal API を実装する Rust 製ライブラリ temporal_rs が、temporal として v1.0 に到達した。

## dev.to
- **[When Does an MLflow Span End for a Streamed Response?](https://dev.to/gde/when-does-an-mlflow-span-end-for-a-streamed-response-24ee)** - ストリーミング応答の途中でイテレータが例外を投げた場合に、MLflow のトレース span がどの時点で終了するかを検証する記事。LLM アプリの可観測性で見落としやすい挙動を扱う。
- **[Bringing NVIDIA Run:ai Control Plane Ideas to Docker Compose](https://dev.to/gde/bringing-nvidia-runai-control-plane-ideas-to-docker-compose-node-pools-fair-share-borrowing-51d2)** - NVIDIA Run:ai の OSS コントロールプレーンから、GPU 効率化、フェアシェア割り当て、3層ポリシーなどの設計を、Kubernetes なしの Docker Compose 環境に取り入れた事例。
- **[Homebrew Bash segfaults in subshells when LANG is unset on macOS](https://dev.to/puritanic/homebrew-bash-segfaults-in-subshells-when-lang-is-unset-on-macos-c7j)** - macOS で LANG が未設定のとき、Homebrew 版 Bash がサブシェルでクラッシュする問題の原因を、ビルドの仕方との関係から切り分けたメモ。
- **[Diff size is not a risk metric. Capability is.](https://dev.to/cyclopt_dimitrisk/diff-size-is-not-a-risk-metric-capability-is-570i)** - 差分の行数でレビューの厳しさを決める慣習を批判し、変更が持つ権限や能力でリスクを判断すべきだと論じる記事。
- **[Can Canvas Compress a JPEG to 100 KB? A Browser Test](https://dev.to/dwightdev/can-canvas-compress-a-jpeg-to-100-kb-a-browser-test-a3i)** - ブラウザの Canvas で JPEG を 100KB 以下に圧縮できるかを試し、品質を下げるかサイズを縮めるかの選択を検証した記事。

## TechCrunch
- **[Microsoft CEO blasts AI labs for creating a cybersecurity crisis — then cashing in on it](https://techcrunch.com/2026/12/21/microsoft-ceo-blasts-ai-labs-for-creating-a-cybersecurity-crises-then-cashing-in-on-it/)** - Nadella が個人ブログで、AI ラボがサイバーセキュリティ上の危機を生みながら、その対策製品で収益を上げていると批判した。
- **[OpenAI is loosening restrictions on its models for cybersecurity pros](https://techcrunch.com/2026/12/21/openai-is-loosening-restrictions-on-its-models-for-cybersecurity-pros/)** - 企業側の不満を受け、OpenAI が防御側の迅速なパッチ適用を支援する新しいサイバーセキュリティ向けモデルを公開し、制限を緩和した。
- **[OpenAI wants partners for GPT-Ada, a powerful unreleased AI model](https://techcrunch.com/2026/12/21/openai-wants-partners-for-gpt-ada-a-powerful-unreleased-ai-model/)** - OpenAI が未公開の強力なモデル GPT-Ada を試す協力先を募集している。

## Ars Technica
- **[Vibe coders take on Strava's $80 "Year in Sport" paywall](https://arstechnica.com/ai/2026/12/vibe-coders-take-on-stravas-80-year-in-sport-paywall/)** - Strava が年間まとめを有料化したのに対し、開発者が無料のデータエクスポートを使って共有用カードを生成するツールを AI 支援で作っている。

※ 他ソースとの重複や既出を除いた新規記事が少なく、Ars Technica は1件のみ。

## 注目トピック
Claude Opus 5.6 / Sonnet 5.6 の公開が、はてブ・TechCrunch・AWS（Bedrock）で同時に取り上げられた。同時に OpenAI の新しいセキュリティ向けモデルや、Nadella による AI ラボ批判など、AI とサイバーセキュリティの関係が引き続き大きな話題になっている。

設計面では、Zenn の「住所を持たずに配送できる設計」や SAML、PQC といった、機密情報を持たない・認証基盤を見直すという流れが目立つ。また JetBrains Focus や AI による既存サービスの再構築のように、AI エージェントを前提にした開発環境や開発プロセスの変化も続いている。
