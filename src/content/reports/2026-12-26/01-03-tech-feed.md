---
title: "Tech Feed ダイジェスト（2026年12月26日 朝）"
date: "2026-12-26T01:03"
category: "summary"
summary: "Rails→Go 移行、DPoP、Aurora DSQL トリガー、Linux カーネル脆弱性 Dirty Wrap など、開発者向け技術トピックを8ソースから厳選"
tags: ["ai", "security", "aws", "go", "linux", "wasm", "oauth"]
---

## はてなブックマーク (テクノロジー)
- **[無料日本語IME「Exner日本語入力」がリリース、AIが直前の入力から文脈に沿った漢字を提案](https://forest.watch.impress.co.jp/docs/news/2168153.html)** ([113users](https://b.hatena.ne.jp/entry/s/forest.watch.impress.co.jp/docs/news/2168153.html)) - かな漢字変換専用に自作した AI モデルが CPU 上で高速に動作し、Windows / macOS / Linux に対応する無料 IME。小型の専用モデルでローカル推論を成立させる例として興味深い。
- **[俺の飯のタネだったマルウェア解析の仕事はもうAIに奪われた気がする](https://migawari-iv.hatenablog.com/entry/2026/12/25/213021)** ([73users](https://b.hatena.ne.jp/entry/s/migawari-iv.hatenablog.com/entry/2026/12/25/213021)) - マルウェア解析者の立場から、AI によって解析業務の価値がどう変わりつつあるかを振り返る所感。セキュリティ領域での AI 活用の実感が読める。
- **[復旧や対策の後に再び攻撃にあったインシデント事例についてまとめてみた - piyolog](https://piyolog.hatenadiary.jp/entry/2026/12/25/173726)** ([16users](https://b.hatena.ne.jp/entry/s/piyolog.hatenadiary.jp/entry/2026/12/25/173726)) - 一度復旧・対策した後に再攻撃を受けた事例を集めたまとめ。「復旧完了」後の再侵入や残存した侵入経路への備えを考える材料になる。
- **[「Windows Server」で元日0時ちょうどのタスクが実行されないかも、マイクロソフトが注意喚起／回避策は“1分ずらし”](https://forest.watch.impress.co.jp/docs/news/2167905.html)** ([11users](https://b.hatena.ne.jp/entry/s/forest.watch.impress.co.jp/docs/news/2167905.html)) - 元日 0:00 ちょうど指定のスケジュールタスクが実行されない可能性があり、回避策は実行時刻を1分ずらすこと。年越しバッチを運用している場合は要確認。
- **[GitHub - data-privacy-stack/presidio](https://github.com/data-privacy-stack/presidio)** ([12users](https://b.hatena.ne.jp/entry/s/github.com/data-privacy-stack/presidio)) - テキスト・画像・構造化データ中の PII を NLP やパターンマッチで検出・マスキング・匿名化する OSS フレームワーク。LLM に渡す前のデータ整形にも使える。

## Zenn
- **[さようならRails](https://zenn.dev/iototaku/articles/deb065a8ddb58a)** - 13年運用した Rails 製サービスを Codex に頼んで Go へ全面移行。指示から本番稼働まで約2.5時間で、Fargate 最小構成1タスクに収まり、平均メモリは 2,200 MiB から 65 MiB、CPU 使用量は約98%減と実測値が示されている。
- **[その処理 wasm で書く？ JS で書く？](https://zenn.dev/progate/articles/when-to-use-wasm)** - ブラウザ内で git や Node.js を動かす Progate が、計測の結果「wasm にしても思ったほど速くならない処理」があることを踏まえ、wasm/JS の判断基準を整理している。
- **[本当にあなたのアプリケーションに DPoP 認証方式は必要ですか？](https://zenn.dev/yumemi_inc/articles/do-you-really-need-dpop)** - RFC 9449 の DPoP を既存 IdP 付き SPA で有効にした場合に、防げる攻撃と追加実装（Proof 生成・検証、nonce 追従）のコストを比較して導入判断を考える。
- **[AIで実装が速くなるほど、確認が詰まる ── AI前提の開発環境にTiDBを選んだ理由](https://zenn.dev/aircloset/articles/4456f7ea0a979e)** - 実装が速くなる分、確認工程がボトルネックになる問題に対し、AI 前提の開発基盤として TiDB を選んだ背景を述べる CTO 視点の記事。
- **[デジタル庁デザインシステムを Claude に渡したら、色を名前で話せるようになった](https://zenn.dev/gixo/articles/ai-digital-design-system)** - 「もう少し濃く」といった曖昧な色指示を、デジタル庁デザインシステムの色トークンを AI に渡すことで名前ベースで会話できるようにした事例。

## Qiita
※ 冒頭抜粋から読み取れる範囲での紹介。
- **[これであなたもSpannerのインターリーブの使い手に](https://qiita.com/k-nakatani/items/ac5948d6f1546d954ebd)** - 親子テーブルの行を近くに保存するインターリーブについて、行が物理的にどう格納されるかを整理して理解を正す記事。
- **[Slackの通知がここまで変わる。文字だけのメッセージを、Block Kitで表とボタン付きに作り直してみた](https://qiita.com/sakakitani/items/1bb394fa53b15b60572a)** - CI テスト失敗通知を例に、テキスト通知を Block Kit で表とボタン付きに作り直す手順を紹介。
- **[設計の重要性、むしろ高まっていませんか？](https://qiita.com/IshitaTakeshi/items/a40f5fc35e5761c85942)** - エージェントによる開発においてこそ古典的な設計技法が重要になる、という主張を述べる CyberAgent AI Lab の記事。
- **[12,800コミット回して壊れたハーネスと、2026年に見つけたAI活用の道筋](https://qiita.com/nyarlathotep/items/7a908a69f23eab8e1258)** - Claude Code や Codex CLI をルール・スキルで囲い込み続けた1年と、12,800コミットを経ての結論をまとめた振り返り。
- **[GPM主衛星が観測した降水を3Dで可視化してみる](https://qiita.com/satoshi7190/items/f2630fa8c3304f63e0b5)** - 降水観測衛星 GPM の主衛星データを3D で可視化する地理空間の実装記事。

## AWS 新着
- **[Amazon Aurora DSQL now supports PostgreSQL triggers](https://aws.amazon.com/about-aws/whats-new/2026/12/aurora-dsql-triggers/)** (2026-12-18) - INSERT / UPDATE / DELETE を契機に関数を自動実行する PostgreSQL トリガーが DSQL で利用可能に。before/after の指定ができる。
- **[AWS Security Hub now includes core capabilities at no additional charge](https://aws.amazon.com/about-aws/whats-new/2026/12/security-hub-core-capabilities-no-cost/)** (2026-12-16) - Essentials プランなしで Security Hub のコア機能が追加料金なしで使えるようになり、課金体系が変わった。
- **[Amazon CloudWatch Logs subscription filters now support OpenTelemetry Protocol delivery](https://aws.amazon.com/about-aws/whats-new/2026/12/cloudwatch-logs-otlp-delivery/)** (2026-12-16) - サブスクリプションフィルタからログとトレースを OTLP エンドポイントへ HTTP で直接配信できる。
- **[AWS Organizations now protects primary email with multi-party approval](https://aws.amazon.com/about-aws/whats-new/2026/12/multi-party-approval-primary-email/)** (2026-12-22) - 管理アカウントのプライマリメール変更に複数者承認を要求できるようになり、従来 root のみで変更可能だった点が強化された。
- **[AWS WAF now detects Agentic Offensive Framework infrastructure](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-waf-detects-agentic-frameworks/)** (2026-12-17) - IP レピュテーションのマネージドルールが、ARTEX や Cairn などエージェント型攻撃フレームワークに関連する IP を検知対象に追加。

## Lobsters
- **[Gram 3.8.0 released](https://gram-editor.com/posts/release-3.8.0/)** (69pt) - エディタ Gram の新リリース告知。
- **[I Got an E-Ink Keychain Thing](https://abhi.now/blog/an-eink-keychain-thing/)** (59pt) - 電子ペーパー搭載のキーホルダー型デバイスを入手した個人ブログ。ハードウェア系の小ネタ。
- **[IRC docs and links](https://ircdocs.horse/)** (38pt) - IRC プロトコル関連のドキュメントとリンクを集約したサイト。
- **[The Grug Brained AI-Developer: An LLM appendix](https://blog.remote-mcp.com/p/the-grug-brained-ai-developer-an-e3a)** (30pt) - 有名な「Grug Brained Developer」の LLM 開発版の付録として、AI を使った開発での心得をまとめた記事。
- **[My vibe-coded Go WiFi supplicant gets me online](https://michael.stapelberg.ch/posts/2026-12-25-gokrazy-wifi-vibe-supplicant/)** (18pt) - Stapelberg 氏が gokrazy 向けに、AI にバイブコーディングさせた Go 製 WiFi サプリカントで実際に接続できた報告。

## dev.to
- **[LLM as a Judge: I Made the Wrong Answer Longer, and Right Verdicts Fell From 144 to 116 of 160](https://dev.to/vladimir_beskorovainyi/llm-as-a-judge-i-made-the-wrong-answer-longer-and-right-verdicts-fell-from-144-to-116-of-160-2nig)** - 正解が既知の40問で LLM 審判を検証し、回答の長さや順序が判定を歪めること、参照回答とルーブリックで改善できることを示す。
- **[My coding agent doesn't decide when it's done. A 9-line script does, and it has two holes](https://dev.to/dot_phil/my-coding-agent-doesnt-decide-when-its-done-a-9-line-script-does-and-it-has-two-holes-2og3)** - ヘッドレス Claude Code の完了判定を9行スクリプトに任せ、週次上限に達した夜に見つかった2つの穴を検証した記録。
- **[Silent Failure #40: The Address Was Valid and That Was the Problem](https://dev.to/dafili/silent-failure-40-the-address-was-valid-and-that-was-the-problem-58eo)** - pulumi-hcl で `cidrhost("10.0.1.0/24", 2.5)` が想定外のホストを返した件を調べたデバッグ記録。
- **[QLoRA on an 8 GB GPU: Gemma 4 E2B Beats the 12B It Learned From as an ADK Agent](https://dev.to/gde/qlora-on-an-8-gb-gpu-gemma-4-e2b-beats-the-12b-it-learned-from-as-an-adk-agent-ja1)** - 8GB GPU での QLoRA により Gemma 4 E2B のエージェントタスク成功数が 177 から 480/500 に向上し、元の 12B（422）を上回ったという検証。
- **[Your WebMCP Tool List Is Empty. Is It Too Early to Look?](https://dev.to/gde/your-webmcp-tool-list-is-empty-is-it-too-early-to-look-n2h)** - WebMCP でページのツール一覧を取得するタイミングの問題を扱うトラブルシューティング記事。

## TechCrunch
※ 72時間以内かつ技術的な中身のある記事が3件のみだった。
- **[2026 was the year AI pace-quitting became a thing](https://techcrunch.com/2026/12/25/2026-was-the-year-ai-pace-quitting-became-a-thing/)** - 開発速度が安全性を上回ることを懸念して AI 研究者が退職する動きと、規制強化の議論の高まりを解説。
- **[Palo Alto Networks to acquire Terra Security to tackle AI security threats](https://techcrunch.com/2026/12/23/palo-alto-networks-to-acquire-terra-security-to-tackle-ai-security-threats/)** - AI 攻撃者に悪用される前に脆弱性を修正できるようにする目的での買収。
- **[Roblox to pay $75M to settle Texas child safety lawsuit](https://techcrunch.com/2026/12/24/roblox-to-pay-75m-to-settle-texas-child-safety-lawsuit/)** - テキサス州との和解で、Roblox は子どもを有害コンテンツや加害者から守る変更の実装が必要になる。プラットフォームのモデレーション要件に関わる。

## Ars Technica
※ 72時間以内に基準を満たす記事が不足したため、7日以内まで範囲を広げた。
- **[An 8-year-old Linux kernel flaw gives attackers root access](https://arstechnica.com/gadgets/2026/12/dirty-wrap-is-the-latest-in-a-string-of-linux-kernel-vulnerabilities/)** - 2018年12月から存在する Linux カーネルの権限昇格脆弱性「Dirty Wrap」。続くカーネル脆弱性の一つとして報じられた。
- **["Pervert glasses" are just the start of the wearable surveillance nightmare](https://arstechnica.com/tech-policy/2026/12/pervert-glasses-are-just-the-start-of-the-wearable-surveillance-nightmare/)** - スマートグラスに限らず、周囲を常時記録するウェアラブル全般のプライバシー問題を論じる。TechCrunch もオランダ裁判所による Meta 製グラスの販売禁止を報じている。
- **[The best tech of 2026 wasn't the stuff companies wanted me to buy](https://arstechnica.com/gadgets/2026/12/what-2026-taught-me-about-doing-more-with-less/)** - 安価なハードウェアやカスタムファームウェア、DIY の楽しさを振り返る年末記事。

## 注目トピック
AI コーディングエージェントの実運用が成熟し、Zenn の Rails→Go 全面移行（Codex で約2.5時間、メモリ約97%減）やQiita の12,800コミットのハーネス運用記、dev.to の完了判定スクリプト・LLM 審判の偏り検証など、「エージェントをどう制御・検証するか」が主題の記事が複数ソースで目立った。専用の小型モデルをローカルで動かす Exner IME や QLoRA の検証など、小規模モデルの活用も進んでいる。

セキュリティでは、8年越しの Linux カーネル脆弱性 Dirty Wrap、AI 攻撃者を想定した Palo Alto の買収や AWS WAF のエージェント型攻撃フレームワーク検知、再侵入インシデントのまとめなど、AI 時代の攻撃・防御の両面が取り上げられた。また元日 0 時ちょうどの Windows Server タスク問題は、年末年始に向けた実務的な注意点として確認したい。
