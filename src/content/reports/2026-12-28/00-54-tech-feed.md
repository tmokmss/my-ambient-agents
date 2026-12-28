---
title: "Tech Feed ダイジェスト（2026年12月28日 朝）"
date: "2026-12-28T00:54"
category: "summary"
summary: "分散DB負荷試験、パスキーの落とし穴、SQS属性上限100への拡大、SHA-512衝突攻撃、GeminiのAI暗号解析ガードレールなど。"
tags: ["aws", "security", "database", "ai", "rust", "frontend", "cryptography"]
---

## はてなブックマーク (テクノロジー)
- **[分散DBの選定に向けた負荷試験を、新卒で任された4ヶ月 | CyberAgent Developers Blog](https://developers.cyberagent.co.jp/blog/archives/67628/)** ([33users](https://b.hatena.ne.jp/entry/s/developers.cyberagent.co.jp/blog/archives/67628/)) - 分散DB選定のために負荷試験を設計・実施した4ヶ月の記録。ベンチマーク設計や結果の読み解き方など、DB選定の実務的な進め方の参考になる。
- **[データモデリングでドメインを駆動するために葛藤した話 - BASEプロダクトチームブログ](https://devblog.thebase.in/entry/2026/12/23/110000)** ([37users](https://b.hatena.ne.jp/entry/s/devblog.thebase.in/entry/2026/12/23/110000)) - ドメイン駆動設計の中でデータモデリングをどう進めたかという、チーム内の試行錯誤を扱った設計記事。
- **[2026年末のマシン・開発環境まとめ | ik-fib's page](https://ik-fib.com/posts/dev-env-2026/)** ([46users](https://b.hatena.ne.jp/entry/s/ik-fib.com/posts/dev-env-2026/)) - 2026年末時点の個人のマシンと開発環境を整理した記事。他の開発者の環境構成を見比べる材料になる。

## Zenn
- **[パスキーだから安全だとは思うなよ](https://zenn.dev/ncdc/articles/ba2ef5c7d6edbf)** - ゼロから実装したパスキーの登録・認証サイトを使い、パスキーが万能ではないことを調査した記事。半年前から状況が変わった点もあるとされ、実装者が押さえるべき注意点を整理している。
- **[RTX4090で日本語LLMはフルスクラッチできるのか](https://zenn.dev/kiakiraki/articles/4f2592ebe1c6bc)** - Ryzen 9 5950X / 64GB RAM / RTX4090 という個人レベルの計算資源で、日本語LLMをフルスクラッチ学習できるかを検証した記録。
- **[CI/CD をコツコツ改善したら、半分の時間になった](https://zenn.dev/my_vision/articles/2026-ci-improvement)** - MyVision での CI/CD の継続的な改善により、実行時間を半分にした成果報告。
- **[モンスト DB の Aurora 移行奮闘記](https://zenn.dev/mixi/articles/3f3206091ff47f)** - オンプレの MariaDB を4回に分けて Aurora へ移行。DMS（FullLoad + CDC + Validation）を使い、代替手段として percona toolkit も準備した。本番ではタイムアウト差による接続断などの問題が起きた。

## Qiita
- **[配送ステータスの二重送信と順序逆転をPostgreSQLで防ぐ冪等な更新API設計](https://qiita.com/takumi_engineer/items/90cc2c20db45c24cacc2)** - 電波の悪い環境での再送や古い更新の後着に対し、event_id と発生時刻を使って現在値が壊れないようにする更新 API を PostgreSQL と Express で作る（冒頭抜粋より）。
- **[装飾画像のaltは空（alt=""）なんじゃなかったの？](https://qiita.com/ymrl/items/3e5eb0da55a3dfa0cc89)** - デジタル庁デザインシステムβ版の代替テキストのページ更新を受け、装飾画像の alt の扱いを考察するアクセシビリティ記事（冒頭抜粋より）。
- **[AvaloniaとRustでWindows用爆速画像ビューアーを作った](https://qiita.com/radian-jp/items/36f32b6bfac9ea88745b)** - Avalonia と Rust で作った画像・動画ビューア「IMV」の紹介。約11MBの JPEG 70枚の初回表示をエクスプローラーと比較している（冒頭抜粋より）。
- **[エッジ向け日本語TTSが続々登場！M5Stack CoreP4Xでベンチマークしてみた](https://qiita.com/nnn112358/items/71e3ecd63e416d475bf3)** - マイコン上で動く日本語 TTS（sanoTTS-jp、Chibi-TTS、nonkiTTS、Koyori-TTS-Nano、mame-tts、kome-tts など）を M5Stack CoreP4X でベンチマークした（冒頭抜粋より）。
- **[Ruby 4.1で発生する「プロを目指す人のためのRuby入門 改訂2版」との差異について](https://qiita.com/jnchito/items/360dd0a1e5158eacbf4c)** - 2026年12月25日リリースの Ruby 4.1 と、Ruby 3.0 時点で書かれた書籍の記述との差異を整理（冒頭抜粋より）。

## AWS 新着
- **[Amazon SQS now supports up to 100 message attributes](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-sqs-100-message-attributes/)** (2026-12-21) - メッセージ属性の上限が10から100に拡大。標準・FIFO キューの両方でより多くのメタデータを付与できる。
- **[Claude Sonnet 5.6 and Claude Opus 5.6 are now available on AWS](https://aws.amazon.com/about-aws/whats-new/2026/12/claude-sonnet-opus-5-6-aws/)** (2026-12-21) - 日常的なコーディング向けの最新 Claude モデル。Opus 5.6 は複雑なコーディング向けの最上位モデルとされる。
- **[Announcing database cluster groups for Amazon Aurora PostgreSQL (Preview)](https://aws.amazon.com/about-aws/whats-new/2026/12/database-cluster-groups-aurora-postgresql-preview)** (2026-12-17) - 複数の DB クラスターをグループとして管理し、運用とスケールを簡素化するプレビュー機能。
- **[AWS Lambda now supports layers with tag-based access control for all layer versions](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-lambda-layers-resource-tags-abac/)** (2026-12-17) - Lambda のレイヤー自体が AWS リソースになり、タグ付けと IAM ポリシーによる ABAC が可能になった。
- **[Amazon VPC now supports custom rule limits for individual security groups](https://aws.amazon.com/about-aws/whats-new/2026/12/custom-rule-limits/)** (2026-12-21) - セキュリティグループごとにインバウンド／アウトバウンドの最大ルール数を設定でき、グループ単位で上限を変えられる。

## Lobsters
- **[New Collision Attacks on SHA-512](https://eprint.iacr.org/2026/3595)** (17pt) - SHA-512 に対する新たな衝突攻撃を報告する IACR ePrint の論文（タグ: cryptography）。ハッシュ関数の安全性評価に関わる。
- **[JSON Huang: an algorithm for parsing JSON on GPUs. Maps, monoids, and prefix scans](https://chunkofcoal.com/posts/gpu-json/)** (16pt) - map・monoid・prefix scan を使って JSON を GPU 上で並列パースするアルゴリズムの解説（Rust）。
- **[Spooky False Sharing at a Distance](https://orlp.net/blog/spooky-false-sharing/)** (7pt) - 離れた位置でも起こる false sharing を扱うパフォーマンス記事（タグ: mac, performance）。
- **[ARMing Java: digging into an obscure hardware JVM](https://fractalfir.github.io/generated_html/jazelle.html)** (15pt) - ARM の Jazelle というハードウェア JVM 支援を掘り下げる記事。

## dev.to
- **[Auditing encrypted VPC traffic with VPC Flow Logs encryption_details and jq](https://dev.to/googlecloud/auditing-encrypted-vpc-traffic-with-vpc-flow-logs-encryptiondetails-and-jq-5flm)** - Google Cloud の VPC Flow Logs の encryption_details を jq で集計し、暗号化通信を監査する方法。設定確認では見えない実トラフィックを確認できる。
- **[Before Blaming a Docker Sandbox Policy, Count the Requests That Arrived](https://dev.to/gde/before-blaming-a-docker-sandbox-policy-count-the-requests-that-arrived-1n62)** - クライアントが到達できないと報告した際、サービス側のカウンターが1だったという事例から、ポリシーを疑う前に実際に届いたリクエスト数を数える切り分けを説く。
- **[One llama.cpp Commit Makes Gemma 4 E2B Read Prompts 2.59x Faster on an Intel Iris Xe](https://dev.to/gde/one-llamacpp-commit-makes-gemma-4-e2b-read-prompts-259x-faster-on-an-intel-iris-xe-15g7)** - llama.cpp の10月ビルドと12月ビルドを比較。Gemma 4 の1コミットで、プロンプト処理が毎秒387から1,166トークンに向上した。
- **[How I edited a 1-hour documentary with Python, FFmpeg, and 14 build scripts](https://dev.to/kakeroth/how-i-edited-a-1-hour-documentary-with-python-ffmpeg-and-14-build-scripts-5ela)** - Python と FFmpeg のビルドスクリプトで1時間のドキュメンタリーを編集したワークフロー。
- **[A transit router in plain Python, load-tested on App Platform](https://dev.to/remdore/a-transit-router-in-plain-python-load-tested-on-app-platform-2cpm)** - 素の Python で作った乗換ルーターを負荷試験したところ、最初は100リクエスト中42件が失敗した。その原因を詰めていく記録。

## TechCrunch
- **[Google says it's adding guardrails to prevent Gemini from weakening cryptography](https://techcrunch.com/2026/12/27/google-says-its-adding-guardrails-to-prevent-gemini-from-weakening-cryptography/)** - Google が Gemini に暗号を弱める用途を防ぐガードレールを追加。AI モデルの能力制限をめぐる議論の一例。Lobsters の SHA-512 衝突攻撃の話題とも文脈が近い。
- **[Asia-Pacific ends 2026 on high cyber alert](https://techcrunch.com/2026/12/27/asia-pacific-ends-2026-on-high-cyber-alert/)** - 中国の決済分野でAI支援とみられる攻撃があり、域内で個人情報漏えいも相次ぐなど、年末のアジア太平洋地域のサイバー情勢をまとめた記事。
- **[Vodafone says cyberattack affected 'limited information about some customers'](https://techcrunch.com/2026/12/27/vodafone-says-cyberattack-affected-limited-information-about-some-customers/)** - Vodafone が12月22日のサイバー攻撃で一部顧客の限定的な情報が漏えいしたと公表。
- **[Trump warns Republicans that chip export bill would make attack on Taiwan 'inevitable'](https://techcrunch.com/2026/12/27/trump-warns-republicans-that-chip-export-bill-would-make-attack-on-taiwan-inevitable/)** - 新たな半導体輸出規制法案をめぐり、トランプ氏側が共和党議員に強い警告を送ったと報じる。半導体サプライチェーンに影響しうる政策動向。

## Ars Technica
- **[EFF's new browser extension strips Google and Bing down to Just the Links](https://arstechnica.com/gadgets/2026/12/effs-new-browser-extension-strips-google-and-bing-down-to-just-the-links/)** - EFF の新しいブラウザ拡張。Google や Bing の検索結果から AI 要約を除きつつ、有用な検索機能は残す。

※ 72時間以内の技術記事が少なく、7日以内まで広げても過去レポートとの重複を除くと新規記事は1件のみだった。

## 注目トピック
AI と暗号をめぐる動きが複数のソースに現れた。Lobsters では SHA-512 への新たな衝突攻撃の論文が話題になり、TechCrunch は Google が Gemini に暗号を弱める用途への制限を入れたと報じている。AI の能力と安全性の線引きを開発者が意識すべき局面が増えている。

実装面では、冪等な更新 API（Qiita）、SQS メッセージ属性の上限拡大（AWS）、分散 DB の負荷試験（はてブ）、オンプレから Aurora への移行（Zenn）など、データ基盤の信頼性と移行の実務に関する記事が目立った。個人環境での LLM 学習（RTX4090）や llama.cpp の高速化といったローカル推論の話題も並んでいる。
