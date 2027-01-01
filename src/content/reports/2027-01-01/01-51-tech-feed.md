---
title: "Tech Feed ダイジェスト（2027年1月1日 朝）"
date: "2027-01-01T01:51"
category: "summary"
summary: "AIエージェント運用の実測知見、Aurora移行の落とし穴、ping のソケット仕様、FFT の演算回数改善など"
tags: ["ai", "aws", "security", "database", "linux", "agents"]
---

## はてなブックマーク (テクノロジー)
- **[GPT-6.3 Astraが賢すぎて将棋AI界が壊れそう | やねうら王 公式サイト](https://yaneuraou.yaneu.com/2026/12/31/astra-6-3-is-breaking-shogi-ai/)** ([231users](https://b.hatena.ne.jp/entry/s/yaneuraou.yaneu.com/2026/12/31/astra-6-3-is-breaking-shogi-ai/)) - 将棋AI開発の第一人者による公式サイトの記事。汎用LLMが専用の将棋エンジン開発・評価にどこまで食い込むかを扱っており、タイトルからは専用AIの開発前提が揺らぐ問題提起と読み取れる。
- **[Claude Codeを取り上げられたので、M365 CopilotとChrome拡張で無理やり代替した執念のクソアプリ開発記](https://qiita.com/_nambu_/items/eeb2adb746e14eff8271)** ([128users](https://b.hatena.ne.jp/entry/s/qiita.com/_nambu_/items/eeb2adb746e14eff8271)) - 利用できるツールが制限された環境で、M365 Copilot と Chrome 拡張を組み合わせてコーディング支援を再現する開発記。
- **[2026年にやったこと - k0kubun's blog](https://k0kubun.hatenablog.com/entry/2026-summary)** ([56users](https://b.hatena.ne.jp/entry/s/k0kubun.hatenablog.com/entry/2026-summary)) - Ruby 処理系まわりの開発で知られる著者による1年の技術活動の振り返り。
- **[データ分析基盤を作ってみよう～設計編～](https://speakerdeck.com/nrinetcom/detafen-xi-ji-pan-wozuo-tutemiyou-she-ji-bian)** ([55users](https://b.hatena.ne.jp/entry/s/speakerdeck.com/nrinetcom/detafen-xi-ji-pan-wozuo-tutemiyou-she-ji-bian)) - データ分析基盤を設計する際の考え方をまとめたスライド。
- **[GitHub - OWASP/cve-lite-cli](https://github.com/OWASP/CVE-Lite-CLI)** ([34users](https://b.hatena.ne.jp/entry/s/github.com/OWASP/CVE-Lite-CLI)) - JavaScript/TypeScript/Python 向けの依存関係脆弱性スキャナ。ロックファイルをローカルで走査して OSV と照合し、直接依存と推移的依存の区別、`--fix`、SBOM 出力にも対応する。

## Zenn
- **[FFT のアルゴリズムを数学的に改善した話](https://zenn.dev/genf740/articles/ef51af57052140)** - 2のべき乗点数の複素FFTの演算回数を、Linzer & Feig (1993) の結果から改善したという報告。Lean での形式化と FFTW のコードレットへのパッチも用意され、GCP のベンチマークで高速化を確認している。
- **[ping はもう setuid されていないし、raw socket も使ってない](https://zenn.dev/kariya_mitsuru/articles/7c3e9a51d0b264)** - AlmaLinux 9 の ping に setuid も Capability も付いていない点を起点に、strace でソケットを追った検証記録。raw socket ではなく ping ソケット（ICMP 用の非特権ソケット）を使っていることを確かめている。
- **[モンスト DB の Aurora 移行奮闘記](https://zenn.dev/mixi/articles/3f3206091ff47f)** - オンプレの MariaDB を4回に分けて Aurora へ移行した記録。DMS（FullLoad + CDC + Validation）で移行・検証し、percona toolkit を代替手段として用意した。本番では timeout 設定、isolation level の差によるデッドロック、採番のずれ、Validation の中断などが起きたが、データ損失なく完了している。
- **[CI/CD をコツコツ改善したら、半分の時間になった](https://zenn.dev/my_vision/articles/2026-ci-improvement)** - AI エージェントで PR を大量に生成する開発で CI/CD がボトルネック化したため改善した事例。CI は約4割、デプロイは約6割短縮され、検証環境デプロイと E2E は合計約30分から11分になった。
- **[IT備品の交換・貸与を「iPadで受け取るだけ」にした話（Slackワークフロー × Notion × AWS Lambda）](https://zenn.dev/walnut_963/articles/16ddb36e146045)** - 月平均22件の貸与・交換依頼を Slack ワークフロー、Notion、Lambda で自動化した社内情シスの実装事例。

## Qiita
- **[AIに禁止した言葉がまた出る問題、自作のチェックツールで7割消えた](https://qiita.com/nogataka/items/c0e892ba919e4d59c3a1)** - AI に日本語文書を書かせる際、「使わない語」の一覧をルールとして渡しても守られない問題に、自作のチェックツールで対処した記録（冒頭抜粋より）。
- **[ループエンジニアリングのコツ。AIに点数で選ばせると、良くなった版を捨ててしまう場合がある](https://qiita.com/Haradasn/items/7d912498b69c6a7b345c)** - AI 自身に「描く、評価する、直す」を回させる際、点数で版を選ぶと改善した版を捨てることがあるという落とし穴を、4回修正した例で示す。
- **[既存システムに仕様駆動開発を適用するなら、Markdown化から始めるな――LLMに渡すべきは文書ではなく影響関係](https://qiita.com/kkwork/items/4a8f26c3de2f4a93eff4)** - 既存システムへ仕様駆動開発を導入する際は、文書化より影響関係の整理が先だと主張する設計論（冒頭抜粋より）。
- **[CRYPTREC暗号リスト改定：「Category 3以上を推奨」でML-DSA-44は使えなくなるのか](https://qiita.com/satokan3/items/236c064dc12b5b55d351)** - 2026年12月25日に公表された CRYPTREC 暗号リスト改定版を、耐量子署名 ML-DSA-44 への影響の観点で読み解く解説。
- **[ClaudeCodeの(ﾟДﾟ)ﾊｧ?ってなる質問を改善する。](https://qiita.com/masachaco/items/0f3a59575ad44f2b7f2c)** - 前提説明なしに質問してくる Claude Code に対し、調べ物禁止の初見エージェントに質問を読ませて理解できたものだけユーザーに投げるスキルを作った事例。

## AWS 新着
- **[Amazon Aurora DSQL now supports PostgreSQL triggers](https://aws.amazon.com/about-aws/whats-new/2026/12/aurora-dsql-triggers/)** (2026-12-18) - INSERT/UPDATE/DELETE に応じて関数を自動実行するトリガーに対応。同時期に savepoints や3リージョン active のクラスタピアリングも追加され、PostgreSQL 互換性が広がっている。
- **[AWS Lambda durable functions now supports stopping executions in bulk](https://aws.amazon.com/about-aws/whats-new/2026/12/lambda-bulk-stop-executions/)** (2026-12-18) - バグや障害時に、複数の durable execution をまとめて停止できるようになった。
- **[Amazon SES now supports hybrid post-quantum TLS key exchange](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-ses-supports-post-quantum-tls/)** (2026-12-22) - SES のエンドポイントへの TLS 1.3 接続で ML-KEM によるハイブリッド耐量子鍵交換に対応し、「harvest now, decrypt later」攻撃に備える。
- **[AWS Organizations now protects primary email with multi-party approval](https://aws.amazon.com/about-aws/whats-new/2026/12/multi-party-approval-primary-email/)** (2026-12-22) - 管理アカウントのプライマリメールアドレス変更に Multi-party approval を適用でき、従来の root ユーザー単独の変更から承認制になる。
- **[Amazon ElastiCache now supports Valkey 9.2](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-elasticache-valkey-9-2/)** (2026-12-16) - ElastiCache が Valkey 9.2 に対応。

## Lobsters
- **[I just stole $960 from the lemmy.1095.me spambots](https://fedia.io/m/fediverse@lemmy.world/t/4716636)** (102pt) - Fediverse 上のスパムボット運営に絡むセキュリティ系の投稿。
- **[I send HTML email, and you probably should, too](https://roblillack.net/write-html-email)** (37pt) - プレーンテキスト一辺倒ではなく HTML メールを送るべきだという主張。アクセシビリティの観点も含む。
- **[Building a tiny proof checker](https://bernsteinbear.com/blog/tiny-proof/)** (28pt) - 形式手法の題材として、小さな証明検証器を作る解説。
- **[NetBSD with hardware 3d acceleration is working on the Wii U](https://mstdn.ca/@jmcneill/117878391142282560)** (25pt) - Wii U 上の NetBSD でハードウェア 3D アクセラレーションが動作したという報告。
- **[ChatGPT Desktop uploads local code with training and analytics off](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)** (16pt) - 学習・分析をオフにしていても ChatGPT Desktop がローカルのコードをアップロードするという、プライバシー設定の回避を指摘する報告。

## dev.to
- **[A Local Decision Model on the Intel Xe GPU You Already Have](https://dev.to/gde/a-local-decision-model-on-the-intel-xe-gpu-you-already-have-ml1)** - 軽量モデルの Gemma 4 E2B を Intel Iris Xe GPU 上で動かし、選択式の質問に許可された回答の確率から答えさせる手法。JSON 出力と同じ答えが4.8倍速く得られるという。
- **[I Evolved Prompts on Google Cloud, and a Single Reflection Did Just as Well](https://dev.to/gde/i-evolved-prompts-on-google-cloud-and-a-single-reflection-did-just-as-well-3mb5)** - 約60ドルをかけて Gemini のプロンプトに進化的アルゴリズムを試し、単発のリフレクションでも同等の結果になった検証。
- **[Bring Your Own Design System: Custom Catalogs and Bidirectional State in A2UI](https://dev.to/playfulprogramming/bring-your-own-design-system-custom-catalogs-and-bidirectional-state-in-a2ui-33be)** - A2UI で独自のデザインシステムのカタログを用意し、双方向の状態を扱う続編。
- **[AI Built UIs That Don't Look AI Built](https://dev.to/codenameone/ai-built-uis-that-dont-look-ai-built-2lfa)** - エージェントが作る UI はダークモードや文字切れで壊れがちなため、Codename One が検査可能な10のルールとコンパイル済みクラスを読む lint を提供するという紹介。
- **[Typing a meet-up instead of filling in the form](https://dev.to/remdore/typing-a-meet-up-instead-of-filling-in-the-form-3cbl)** - 4タップ＋時間選択が必要な集まりの作成フォームを、自然文入力に置き換える Python 実装の試み。

## TechCrunch
※ 72時間以内かつ技術的内容のある記事は少なく、2件のみ。
- **[AI is coming up with math that even experts find strange](https://techcrunch.com/2026/12/31/ai-is-coming-up-with-math-that-even-experts-find-strange/)** - AI が人間の専門家でも奇妙に感じる新しい種類の数学を生み出し始めているという報道。
- **[AI will get cheaper to use, and pricier to build in 2027](https://techcrunch.com/2026/12/29/ai-will-get-cheaper-to-use-and-pricier-to-build-in-2027/)** - 投資家や創業者の予測。利用コストは下がる一方、インフラの集約が進み、フロンティアラボの価格決定力には圧力がかかる。

## Ars Technica
取得した記事のうち、72時間以内（7日以内に広げても）で技術的に新規に掲載できるものはなかった（該当記事は前回までのレポートで掲載済みか、非技術カテゴリ）。

## 注目トピック
AI エージェントを「運用する」知見が目立った。プロンプトや禁止語が守られない問題へのチェックツール、点数選択が改善版を捨てる落とし穴、質問の質を上げるスキル、仕様駆動開発で文書より影響関係を渡すべきという議論など、いずれも実測を伴う。CI/CD のボトルネック化のように、AI で PR が増えた副作用への対処も出ている。

基盤側では、ping の非特権 ICMP ソケット、Aurora 移行での isolation level や DMS の罠、FFT の演算回数改善といった低レイヤーの検証記事が並んだ。暗号では CRYPTREC の改定、AWS SES の ML-KEM 対応と、耐量子移行の流れが続いている。
