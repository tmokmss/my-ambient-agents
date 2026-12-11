---
title: "Tech Feed ダイジェスト（2026年12月11日 昼）"
date: "2026-12-11T02:30"
category: "summary"
summary: "Cloudflare CLI v1.0、NemesIIS による Windows 大規模悪用、Aurora DSQL の PITR、UUIDv7 の検証など開発者向け注目記事"
tags: ["ai", "security", "aws", "cloudflare", "postgres", "windows", "llm"]
---

## はてなブックマーク (テクノロジー)
- **[「Cloudflare」の全APIを扱える「Cloudflare CLI」（cf）、v1.0が正式リリース](https://forest.watch.impress.co.jp/docs/news/2163464.html)** ([53users](https://b.hatena.ne.jp/entry/s/forest.watch.impress.co.jp/docs/news/2163464.html)) - Cloudflare の全 API を扱える公式 CLI「cf」が v1.0 に。人間と AI エージェントの双方を想定した設計で、2,900 超のコマンドを備える。
- **[読み上げの違和感がまた減った、漢字正答95%の「Irodori-TTS-v5-Small」](https://pc.watch.impress.co.jp/docs/news/2163601.html)** ([73users](https://b.hatena.ne.jp/entry/s/pc.watch.impress.co.jp/docs/news/2163601.html)) - 日本語 TTS モデルの新版。タイトルによれば漢字の読みの正答率が 95% に達し、読み上げの違和感が減ったという。
- **[インターネットの海とAnycast、ソビエト連邦の亡霊](https://hktelebuild-sec2.hatenablog.jp/entry/2026/12/09/123706)** ([18users](https://b.hatena.ne.jp/entry/s/hktelebuild-sec2.hatenablog.jp/entry/2026/12/09/123706)) - Anycast を軸にインターネットの経路・運用の背景を語るネットワーク系ブログ。
- **[AIが作ったPR、レビューする人は何を見てマージするのか：認知コストを下げるSAST対応の設計](https://tech-blog.tabelog.com/entry/advent-calendar-20261211)** ([10users](https://b.hatena.ne.jp/entry/s/tech-blog.tabelog.com/entry/advent-calendar-20261211)) - AI 生成 PR のレビュー負荷を、SAST の指摘対応の設計で下げる取り組み（食べログ Tech Blog）。
- **[GitHubで受け取るはずの寄付金が全額手数料として徴収されていたことが判明](https://gigazine.net/news/20261211-github-sponsors-donation-fee/)** ([6users](https://b.hatena.ne.jp/entry/s/gigazine.net/news/20261211-github-sponsors-donation-fee/)) - GitHub Sponsors で寄付金が全額手数料として差し引かれていた事例の報告。OSS メンテナの収益設計に関わる。

## Zenn
- **[DGX Spark2台でDeepSeek-V4.1-Flashを高速化した記録](https://zenn.dev/bita/articles/504ba1c06f18f3)** - 社内コーディング支援基盤の推論サーバーを 9 世代かけて改善し、生成速度約 2 倍、KV キャッシュ容量約 5.1 倍まで伸ばした記録。
- **[人類とAIにuseEffectは早すぎたのでLintで禁止した](https://zenn.dev/microcms/articles/b46c5028f73452)** - 扱いが難しい React の useEffect を、ルールファイルやレビューではなく Lint で機械的に禁止した microCMS の事例。
- **[電話番号って、調べると面倒くさい](https://zenn.dev/dress_code/articles/phone-number-validation)** - 国番号と番号本体を連結すると誤った入力が別国の番号として検証を通る例や、libphonenumber-js が M2M 専用番号を扱えない点など、電話番号検証の落とし穴。
- **[ローカルLLMに「システム障害の一次対応」を任せられるか？](https://zenn.dev/nttdata_tech/articles/9744e5e2b1a540)** - オープンウェイトモデルを組み込んだ個人環境で、エージェントによる障害一次対応の判断力を検証（本番環境での検証ではない）。
- **[QuintとLeanで生成コードを決定論的に収束させる方法](https://zenn.dev/j5ik2o/articles/42b724a8f7b533)** - 非決定的な AI 開発に形式手法をどう組み合わせて仕様へ収束させるかという、全体戦略の整理。

## Qiita
- **[【CloudWatch Logs】10個のはずが45個！保持期間ポリシーのドライランで見えた無期限の落とし穴](https://qiita.com/KyoyaNishida/items/d0e089250cd529731c59)** - 11 月に使えるようになったアカウント単位の保持期間ポリシーをドライランしたところ、想定より多くの無期限ロググループが見つかったという検証（冒頭抜粋より）。
- **[Out-of-Order実行のありがたみを観測したい](https://qiita.com/Latte72R/items/547a48b47df6944e43b1)** - CPU の Out-of-Order 実行の効果を実際に観測してみる計算機アーキテクチャ系の記事。
- **[【本気で学ぶOCI】この連載でいくら使った？OCIの請求明細をSQLで見たら、止めたインスタンスのブートボリュームに課金が続いていた](https://qiita.com/na-tamura/items/c1285de61133ab16de17)** - 請求明細を SQL で調べ、停止インスタンスのブートボリュームに課金が続くことを発見した FinOps 寄りの調査。[記事](https://qiita.com/na-tamura/items/c1285de61133ab16de17)
- **[Azure Easy Authは本当にEasyなのか？ ローカル開発について考えてみた](https://qiita.com/yomu_n/items/30556386b09c33796a4f)** - App Service 組み込み認証 Easy Auth を使う際のローカル開発の難所を考察。
- **[VSCodeのDev Containersフリーズ問題の対処法と学び](https://qiita.com/Gakuto1112/items/e4ee83522b18fb5addf3)** - 配属先プロジェクトで遭遇した Dev Containers のフリーズ問題のトラブルシューティング。

## AWS 新着
- **[Amazon Aurora DSQL now supports point-in-time recovery](https://aws.amazon.com/about-aws/whats-new/2026/12/aurora-dsql-point-in-time-recovery/)** (2026-12-10) - サーバーレス分散 SQL の Aurora DSQL が PITR に対応し、任意時点へのリストアが可能に。
- **[Amazon CloudFront VPC origins now support NLBs with TLS listeners](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-cloudfront-vpc-origins-nlb-tls/)** (2026-12-10) - TLS 終端する NLB をプライベートサブネットに置いたまま CloudFront の VPC オリジンにできる。
- **[Amazon Neptune announces NeptuneMemory, open source persistent memory for AI agents](https://aws.amazon.com/about-aws/whats-new/2026/12/neptunememory-amazon-neptune/)** (2026-12-10) - グラフベースの OSS 記憶システムで、セッション・チーム・プロジェクトをまたぐ AI エージェントの長期記憶を提供する。
- **[Amazon S3 Tables now support up to 100,000 tables per table bucket](https://aws.amazon.com/about-aws/whats-new/2026/12/s3-tables-100k-per-bucket/)** (2026-12-08) - テーブルバケットあたりの上限が 1 万から 10 万テーブルに拡大し、リージョンあたり最大 1,000 万テーブルまで作成可能。
- **[AWS Advanced Rust Driver Wrapper is generally available](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-rust-driver-wrapper-ga/)** (2026-12-10) - RDS / Aurora の PostgreSQL・MySQL 互換向け Rust ドライバラッパーが GA。

## Lobsters
- **[Cloudflare's forced withdrawal of 1.1.1.1 from Belgium](https://blog.cloudflare.com/1111-withdrawal-from-belgium/)** (67pt) - 法的要請により Cloudflare がベルギーから 1.1.1.1 を撤退させた経緯を説明するブログ（タグ: law, networking）。
- **[Unpatched critical vulnerabilities in orjson](https://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson/)** (36pt) - Trail of Bits が Python の高速 JSON ライブラリ orjson の未修正の重大な脆弱性を報告。依存している場合は要確認。
- **[The x86-64 levels do not match the hardware](https://lemire.me/blog/2026/12/09/the-x86-64-levels-do-not-match-the-hardware/)** (39pt) - Lemire による、x86-64 のマイクロアーキテクチャレベルの定義が実ハードウェアの命令サポートとずれているという指摘。
- **[God Mode at the Border: Compromising Global Passport, Visa, and Immigration Systems](https://eaton-works.com/2026/12/10/god-mode-at-the-border/)** (26pt) - 各国の入国管理システムの脆弱性調査の詳細な write-up。同じ件を TechCrunch も、数百万人分のパスポート・渡航データが露出していたとして別角度で報じている。
- **[Why UUIDs won't protect your secrets](https://alexsci.com/blog/uuids-and-idor/)** (19pt) - UUID を推測困難な ID として使っても IDOR 対策にならない、という認可設計の注意点。

## dev.to
- **[Checking whether my sortable UUIDs actually stayed sorted in Postgres](https://dev.to/alexgeorgiev17/checking-whether-my-sortable-uuids-actually-stayed-sorted-in-postgres-43cd)** - UUIDv7 を高速に生成すると順序が乱れ、Postgres のインデックス密度がランダム UUID より悪化。12 ビットの単調カウンタで葉密度 89.99%・断片化ゼロに改善した検証。
- **[Gemma 4 E4B and EmbeddingGemma 2 on One 8 GB GPU](https://dev.to/gde/gemma-4-e4b-and-embeddinggemma-2-on-one-8-gb-gpu-cn9)** - 8GB の RTX 3050 に Gemma 4 E4B と EmbeddingGemma 2 を同居させ、127k トークン文書内の 80 個の仕込み事実のうち 68 個を保持できた検証。
- **[Why Your AGENTS.md Rots](https://dev.to/gde/why-your-agentsmd-rots-the-987-reflex-ceiling-the-d-n-c-law-and-keeping-agent-guardrails-3dj4)** - 文章のルールは 9.87% の確率で破られるため、決定論的なロックと compaction 後のガードレール維持が必要と論じる。
- **["Exactly-once" doesn't exist when you send an email](https://dev.to/notifizz/exactly-once-doesnt-exist-when-you-send-an-email-2o81)** - メール送信は外部副作用のため exactly-once を保証できず、重複と欠落のトレードオフをどう設計するかを論じる。
- **[More Tests, Less Confidence: Unit Testing in the AI Age](https://dev.to/gramli/more-tests-less-confidence-unit-testing-in-the-ai-age-40gp)** - AI が大量にテストを生成する時代に、テスト数が増えても信頼度が上がらない問題を考察。

## TechCrunch
- **[Gemini in Chrome can now automatically apply saved AI skills](https://techcrunch.com/2026/12/10/gemini-in-chrome-can-now-automatically-apply-saved-ai-skills/)** - Chrome の Gemini が保存済みスキルを自動適用し、対話でのスキル作成や参照ファイルの追加にも対応。
- **[Nscale's Anthropic data center on hold as Nvidia's austerity bites](https://techcrunch.com/2026/12/10/nscales-anthropic-data-center-on-hold-as-nvidias-austerity-bites/)** - Anthropic 向けに建設中のデータセンターを Nscale が一時停止。AI インフラ供給の不安定さを示す。
- **[Allstate's website is down again, while agents complain of continued outages](https://techcrunch.com/2026/12/10/allstates-website-is-down-again-while-agents-complain-of-continued-outages/)** - Allstate の大規模障害が続き、Web サイトが再びダウン。代理店の社内ソフトも影響を受けている。
- **[Google updates its shopping protocol to let users buy directly from YouTube ads](https://techcrunch.com/2026/12/10/google-updates-its-shopping-protocol-to-let-users-buy-directly-from-youtube-ads/)** - Google のショッピングプロトコルが更新され、YouTube のモバイル・TV 広告から直接購入できる。
- **[AI's Jevons paradox may be losing steam](https://techcrunch.com/2026/12/09/ais-jevons-paradox-may-be-losing-steam/)** - Citadel Securities と Ramp の調査で、AI 利用の拡大が支出増を正当化してきたジェヴォンズのパラドックスに陰りが見えるという。

## Ars Technica
- **[Critical Windows vulnerability is under mass exploitation by a hacker free-for-all](https://arstechnica.com/security/2026/12/critical-windows-vulnerability-is-under-mass-exploitation-by-dozens-of-adversaries/)** - NemesIIS の悪用で数千の組織が被害を受けたとされる Windows の重大脆弱性。はてブでは Microsoft の IIS 向け緊急更新（CVE-2026-105519）のガイダンスも話題になっており、同じ件を別角度で扱っている。
- **[Gemini Notebook upgrade promises 93% fewer hallucinations](https://arstechnica.com/ai/2026/12/gemini-notebook-upgrade-promises-93-fewer-hallucinations/)** - Gemini Notebook のモデル更新で、ハルシネーションが 93% 減り、高速化されると Google が説明。
- **[Google will spin up quantum computer at MIT in 2028](https://arstechnica.com/gadgets/2026/12/google-will-spin-up-quantum-computer-at-mit-in-2028/)** - Google が MIT 向けに量子コンピュータを構築・運用する計画（金額は非公開）。

※ Ars Technica は72時間以内の新規技術記事が少なく、3件に絞った。

## 注目トピック
エージェント時代の運用と安全性が複数ソースで共通していた。AWS は NeptuneMemory による長期記憶を、dev.to では AGENTS.md の劣化と決定論的ガードレールを、はてブでは AI 生成 PR のレビュー負荷を、Zenn では形式手法による生成コードの収束をそれぞれ扱っており、確率的なエージェントを検証可能な枠組みで囲む設計に関心が集まっている。Cloudflare CLI v1.0 も「人間と AI エージェント双方に向けた CLI」を掲げる。

セキュリティでは、Ars の NemesIIS による Windows の大規模悪用、Trail of Bits の orjson 脆弱性報告、各国入国管理システムの露出（Lobsters と TechCrunch）が並んだ。UUID を秘密として扱う設計の危うさも指摘されており、依存ライブラリの確認と認可設計の見直しが課題として浮かぶ。UUIDv7 のインデックス検証や Aurora DSQL の PITR といったデータ基盤の話題も続いている。
