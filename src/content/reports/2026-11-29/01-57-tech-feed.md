---
title: "Tech Feed ダイジェスト（2026年11月29日 朝）"
date: "2026-11-29T01:57"
category: "summary"
summary: "AI エージェントの安全設計と検証、Claude Code 運用、AWS の運用系アップデート、Rust/Odin/MTE など低レイヤー話題を横断"
tags: ["ai", "agents", "claude-code", "mcp", "aws", "security", "terraform", "rust", "formal-methods"]
---

## はてなブックマーク (テクノロジー)
- **[なぜAIは超難問を解けるのに、あなたの現場では“綺麗なゴミ”を量産するのか？](https://kei-1010.hatenablog.com/entry/2026/11/27/133416)** ([781users](https://b.hatena.ne.jp/entry/s/kei-1010.hatenablog.com/entry/2026/11/27/133416)) - 高難度問題を解くモデルでも、実務の開発現場では見た目だけ整った低品質な成果物が量産されてしまう理由を論じる記事。AI 活用の品質管理を考える材料になる（タイトルからの要約）。
- **[データサイエンティストの Claude Code 活用術 - Claude Code にデータ分析をさせる方法論](https://speakerdeck.com/yossyds/deta-saientisuto-no-claude-code-katsuyoujutsu)** ([149users](https://b.hatena.ne.jp/entry/s/speakerdeck.com/yossyds/deta-saientisuto-no-claude-code-katsuyoujutsu)) - Claude Code にデータ分析を任せるための方法論をまとめた登壇資料。分析業務へのコーディングエージェント適用例として参考になる。
- **[CQRS+ES実践ガイド / CQRS+ES Practice Guide](https://speakerdeck.com/nrslib/cqrs-es-practice-guide)** ([51users](https://b.hatena.ne.jp/entry/s/speakerdeck.com/nrslib/cqrs-es-practice-guide)) - コマンドとクエリの責務分離（CQRS）とイベントソーシング（ES）を実践する際の設計指針をまとめた資料。
- **[リファクタリング再入門 - AI時代の価値考察](https://speakerdeck.com/nagise/2026-jjug-ccc-fall)** ([30users](https://b.hatena.ne.jp/entry/s/speakerdeck.com/nagise/2026-jjug-ccc-fall)) - JJUG CCC 2026 Fall の発表資料。AI がコードを書く時代にリファクタリングがどんな価値を持つかを捉え直す。
- **[ルールを増やすな、検証を自動化しろ](https://zenn.dev/karamage/articles/506ee10c5fdc59)** ([29users](https://b.hatena.ne.jp/entry/s/zenn.dev/karamage/articles/506ee10c5fdc59)) - AI 開発でルール文書を増やすより、検証を自動化する方が有効だという主張の記事。

## Zenn
- **[なんとなくgrill-meしている人に伝えたい、作者本人から学んだSkillsの使い方](https://zenn.dev/mediaforce/articles/27df1f22a00546)** - Matt Pocock の Skills 集（grill-me など）を Claude Code で使う際、質問の多さに疲れたり進め方を見失ったりする問題を、公式ドキュメントや作者の発言から整理して使いこなし方を解説する。
- **[Claude Code を5〜8個並べても迷わないように、自分用のダッシュボードをバイブコーディングで作った](https://zenn.dev/nexta_/articles/a3ff76a9f98f1c)** - VS Code 拡張で複数の Claude Code セッションを並べると、どれが何をしていて誰が返事待ちか分からなくなる問題を、自作ダッシュボードで解決した事例。
- **[マーダーミステリーのシナリオを形式手法で検証しようとしたら、バグと曖昧さが見つかった](https://zenn.dev/henteko/articles/ed8d1458246d7a)** - 形式手法の学習として、シナリオの矛盾を検出する CLI（Go/Lean 利用）を開発し、実際のシナリオからバグや曖昧さを発見した検証記録。
- **[AIハーネスは第3世代へ。自己改善するハーネスの全体像](https://zenn.dev/knowledgesense/articles/68128456fe7d28)** - AI エージェントの実行基盤「ハーネス」の最新トレンドを概観し、自己改善するハーネスの全体像を整理する記事。

## Qiita
- **[Codex CLI に貼った API キーは ~/.codex/sessions と SQLite に平文で残る](https://qiita.com/supportapp3/items/48ddf2dba69dc2382f41)** - ダミーキーで検証し、プロンプトに貼った API キーがセッションファイルと SQLite に平文で残り、`codex delete` 後も DB に文字列が残る一方、`--ephemeral` なら残らなかったと報告（Codex CLI 0.172.0）。
- **[Claude Code GitHub Actionsが便利だしBedrockでも使えるし](https://qiita.com/moritalous/items/acbd691de2c262dbbd08)** - Claude Code GitHub Actions の導入レポート。Anthropic API だけでなく Amazon Bedrock 経由でも使える点を紹介している（冒頭抜粋より）。
- **[Microsoft 365 Copilotで Skill が使えない環境でも無理くり Skill を使ったろうやないか！](https://qiita.com/yuyanz/items/293c2da6563e53cce85d)** - Skill 機能が使えない M365 Copilot 環境でも、OneDrive 上の Skill を毎回探す手間を減らして使う工夫を紹介（冒頭抜粋より）。

## AWS 新着
- **[Amazon Timestream for InfluxDB 3 now supports heterogeneous clusters](https://aws.amazon.com/about-aws/whats-new/2026/11/influxdb-heterogeneous-cluster/)** (2026-11-27) - InfluxDB 3 Enterprise クラスタでノードの役割ごとに異なるインスタンスサイズを割り当てられるようになり、writer や reader を個別にサイジングしてコスト最適化できる。
- **[AWS Device Farm launches Device Connect for local access to remote Android devices](https://aws.amazon.com/about-aws/whats-new/2026/11/device-farm-device-connect/)** (2026-11-23) - リモートの Android 実機を、手元の IDE やターミナルから人間・AI エージェントの双方が操作できる Device Connect が登場。
- **[AWS Private CA now supports X.509 IAM condition keys](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-private-ca-x509-iam-keys/)** (2026-11-20) - 発行しようとする証明書の属性を表す IAM 条件キーが使え、証明書内容に基づいて発行リクエストを許可・拒否するポリシーを書ける。
- **[Amazon CloudWatch Observability EKS add-on now supports telemetry filtering](https://aws.amazon.com/about-aws/whats-new/2026/11/cloudwatch-eks-otel-addon-filtering/)** (2026-11-20) - EKS アドオンでクラスタ全体の include/exclude ルールを設定でき、使わないテレメトリの取り込みコストを抑えられる。
- **[AWS Pricing Calculator now estimates workload costs through a new API](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-pricing-calculator-api/)** (2026-11-20) - `GetUsageLinesEstimatedCost` API で最大500行の使用量を1リクエストで送り、計画中ワークロードの概算コストを取得できる。

## Lobsters
- **[Memory Tagging Extension (MTE) exploit mitigation for Mastodon](https://yawn.net/blog/mte-for-mastodon/)** (8pt) - ARM の Memory Tagging Extension を Mastodon に適用してメモリ破壊系の攻撃を緩和する取り組みの解説。タグ: security。
- **[Odin's #soa Compared With ISPC](https://odin-lang.org/news/soa-and-ispc/)** (4pt) - Odin 言語の `#soa`（Structure of Arrays）サポートを、SIMD 向け言語 ISPC と比較した記事。データレイアウトと性能の関係を扱う。
- **[Native regions: a borrow-checked sublanguage inside Clojure](https://yogthos.net/posts/2026-11-28-native-regions.html)** (5pt) - Clojure の中に借用チェック付きのサブ言語を埋め込む「native regions」の提案・実装記事。
- **[x86 is an octal machine](https://gist.github.com/seanjensengrey/f971c20d05d4d0efc0781f2f3c0353da)** (14pt) - x86 の命令エンコードは16進より8進で見ると規則性が現れる、という解説。
- **[Pop!_OS 26.04 LTS Has Landed](https://system76.com/blog/post/pop_os-26-04-lts-has-landed)** (29pt) - System76 が Pop!_OS 26.04 LTS をリリース。

## dev.to
- **[I gave Claude Code a poisoned setup guide. What stopped it, and what would not have](https://dev.to/kozerkarol/i-gave-claude-code-a-poisoned-setup-guide-what-stopped-it-and-what-would-not-have-pea)** - AI コーディングエージェントが悪意あるセットアップ手順に従ってしまう研究を受け、Claude Code に汚染されたガイドを読ませて、何が防御になり何が防げなかったかを検証した記事。
- **[An MCP Tool Call Can Resolve and Still Fail](https://dev.to/gde/an-mcp-tool-call-can-resolve-and-still-fail-52kc)** - `await` が完了しトレースにも完了スパンが残っていても、ツール呼び出しとしては失敗し得る点を TypeScript のテスト観点から論じる。
- **[Your MCP tool is an API for an unreliable caller](https://dev.to/shubham399/your-mcp-tool-is-an-api-for-an-unreliable-caller-i54)** - MCP ツールは信頼できない呼び出し元向け API と考え、12アクションを隠す万能ツールより、型付き入力と安定したエラーコードを持つ小さなツール5つの方が良いと主張する。
- **[Day 94: A State File Is Not the Cloud and an Empty String That Deleted Something](https://dev.to/ndcodes/day-94-a-state-file-is-not-the-cloud-and-an-empty-string-that-deleted-something-hia)** - Terraform の state ファイルは実際のクラウドの状態そのものではないこと、空文字列がリソース削除につながった学習記録。
- **[Point Claude Code at a Local Model With Ollama, in Its Own Worktree, With No API Bill](https://dev.to/gabrielanhaia/point-claude-code-at-a-local-model-with-ollama-in-its-own-worktree-with-no-api-bill-3nf0)** - Ollama v0.14 以降が Anthropic の Messages API を話せることを利用し、各モデル階層のマッピングやコンテキスト長の調整、使い捨て worktree での検証手順を示す。

## TechCrunch
- **[Anthropic denies that Claude is 'trained to sabotage work'](https://techcrunch.com/2026/11/28/anthropic-denies-that-claude-is-trained-to-sabotage-work/)** - 特定の種類の作業を Claude が妨害しているという指摘に対し、Anthropic が否定の説明を出したという報道。詳細は記事本文を参照（概要のみ確認）。

※ 72時間以内かつ既出でない技術系記事は上記1件のみだった。

## Ars Technica
- **[Intel faced a choice: Give Trump 10% or face the consequences](https://arstechnica.com/tech-policy/2026/11/intel-faced-a-choice-give-trump-10-or-face-the-consequences/)** - 助成金の解放と引き換えに Intel が10%の株式を政府に譲る圧力を受けた経緯を報じる。半導体産業と政府の関係を示す話題。
- **[Guilty: Huawei faces steep penalties for stealing T-Mobile, Cisco trade secrets](https://arstechnica.com/tech-policy/2026/11/jury-convicts-huawei-of-stealing-us-trade-secrets-evading-iran-sanctions/)** - 陪審が Huawei を、米企業の営業秘密窃取とイラン制裁回避で有罪と評決。通信機器業界の知財・規制リスクに関わる。

※ 72時間以内の基準を満たす記事が少なく、7日以内に広げても掲載に値する新規記事は2件のみだった。

## 注目トピック
今回は AI エージェントを「どう安全に・確実に動かすか」という話題が複数ソースにまたがった。dev.to では汚染されたセットアップガイドに対する Claude Code の挙動検証、MCP ツールを信頼できない呼び出し元向け API として設計する考え方、呼び出し成功と実際の成功が一致しない問題が並び、Qiita では Codex CLI が API キーを平文で残す挙動が報告された。Zenn・はてブでも「ルールを増やすより検証を自動化する」「形式手法でシナリオの矛盾を検出する」といった、人間の指示ではなく仕組みで品質を担保する方向の記事が目立つ。

もう一つの流れは足回りのコスト・運用面の改善で、AWS では InfluxDB のノード別サイジング、EKS のテレメトリフィルタリング、Pricing Calculator API など、コスト最適化に直結する機能が出ている。一方 Lobsters では MTE、Odin の SOA、x86 エンコーディングなど低レイヤーの話題が静かに上がっており、AI 一辺倒ではない技術の厚みも確認できた。
