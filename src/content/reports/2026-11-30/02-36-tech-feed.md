---
title: "Tech Feed ダイジェスト（2026年11月30日 昼）"
date: "2026-11-30T02:36"
category: "summary"
summary: "MCP仕様の半年周期化、S3 Tables PutRows、IAM Credential Broker、Google Play開発者情報公開、ポスト量子暗号と検閲など"
tags: ["mcp", "aws", "security", "ai", "rust", "database", "cryptography"]
---

## はてなブックマーク (テクノロジー)

- **[ソフトウェアファクトリーを構築する Mastra Factory を試してみた](https://azukiazusa.dev/blog/mastra-factory-software-factory/)** ([144users](https://b.hatena.ne.jp/entry/s/azukiazusa.dev/blog/mastra-factory-software-factory/)) - AI エージェントに開発工程を任せる「ソフトウェアファクトリー」を Mastra Factory で構築して試した記録。エージェント主導開発の基盤をフレームワークで組む際の実感が得られる。
- **[MCP仕様、今後のアップデートは3月と9月の半年ごとに定期的に行うと発表](https://www.publickey1.jp/blog/26/mcp39.html)** ([13users](https://b.hatena.ne.jp/entry/s/www.publickey1.jp/blog/26/mcp39.html)) - Model Context Protocol の仕様更新が3月・9月の定期リリースになる。MCP サーバー／クライアント実装者にとって追従スケジュールが立てやすくなる。
- **[Google Play、個人開発者の住所・電話番号を全世界に公開へ　日本も対象に](https://japan.cnet.com/article/35255565/)** ([29users](https://b.hatena.ne.jp/entry/s/japan.cnet.com/article/35255565/)) - 個人でアプリを公開する開発者の連絡先情報がストア上で公開される方針変更。個人開発者はプライバシー面の対応検討が必要になる。
- **[「日経ID」ユーザー情報539万件流出　「KARTE」への不正アクセスで](https://www.itmedia.co.jp/news/article/2611/30/2000003539/)** ([11users](https://b.hatena.ne.jp/entry/s/www.itmedia.co.jp/news/article/2611/30/2000003539/)) - 外部の顧客体験プラットフォーム KARTE への不正アクセスが原因とされる情報流出。サードパーティ SaaS 経由のサプライチェーンリスクの事例。
- **[AppleのFSKitによりカーネル拡張を利用せず安全にMicrosoft NTFSボリュームの読み書きを可能にするアプリ「TT NTFS Native」が公開。](https://applech2.com/archives/20261129-tt-ntfs-native-for-mac.html)** ([14users](https://b.hatena.ne.jp/entry/s/applech2.com/archives/20261129-tt-ntfs-native-for-mac.html)) - macOS の FSKit（ユーザー空間ファイルシステム API）を使い、カーネル拡張なしで NTFS の読み書きを実現したアプリ。

## Zenn

- **[作って学ぶ Void のしくみ](https://zenn.dev/morinokami/books/how-void-works)** - Vite ベースで Cloudflare Workers 向けのフルスタックフレームワーク Void のコアだけを持つ小さな実装 chibivoid をゼロから作り、内部の仕組みを学ぶ本。
- **[[LLMの仕組みから理解する] Strands Decider はどう動いているのか](https://zenn.dev/aws_japan/articles/strands-decider-how-it-works)** - AWS の strands-labs が公開した決定モデルを解説。問い合わせの振り分けやツール呼び出し可否など、エージェント内の判断に各選択肢の確率を返すモデルの仕組みを扱う。
- **[複数サービス構成でのフィーチャーフラグ導入設計](https://zenn.dev/yasuakiomokawa/articles/14b996f741648f)** - Cloudflare Workers 上の複数サービスで Cloudflare Flagship を使い、どのサービスがフラグを持ち、開発時にどう切り替えるかを設計した記録。
- **[ECS on EC2は管理が面倒なだけだと思っていた：レガシーアプリをリプラットフォームして見えた使い道](https://zenn.dev/yoss_k3/articles/138243d2bea924)** - Apache＋Tomcat 構成の古いアプリを移行する中で、Fargate では解決できない問題に当たり ECS on EC2 を選んだ検証記。Fargate / ECS on EC2 / EC2+Docker の選定に役立つ。
- **[GitHub ActionsからPATもGitHub App Private Keyも駆逐する](https://zenn.dev/tmknom/articles/github-app-token-exchange-system)** - GITHUB_TOKEN で権限が足りない場合の PAT／GitHub App Private Key の管理負担を、トークン交換ツール GATES で解消するという提案。

## Qiita

- **[Elasticsearchの権限変更が検索に反映されない事故を防ぐ ACL同期の実装](https://qiita.com/takumi_engineer/items/d78243f4c4c47c9c960d)** - Django と Elasticsearch 構成で、権限だけが変わった文書がインデックスに反映されず見え続ける問題を、部分更新で確実に反映する実装（冒頭抜粋より）。
- **[ないならば、作ってしまおう、デバッガー ~VS Code 拡張編~ x86 の C# を VS Code で止める](https://qiita.com/takahino/items/36ca9f55bd4dc472147e)** - x86 固定の C# を VS Code でデバッグできなかったため、自作の拡張で解決した話。3本構成の1本目（冒頭抜粋より）。
- **[MCP の中に AI を飼ってはいけなかった ── GASマネージャーを「Python 直撃 3 秒台」へ作り直した話](https://qiita.com/shu15511551/items/6cce16cbe262a50ee3c2)** - Google スプレッドシートを操作する MCP サーバー兼エンジンを、MCP 内に AI を抱える設計から Python 直接呼び出しへ作り直した振り返り（冒頭抜粋より）。
- **[最新SDKでビルドしたらアプリが起動しなくなった話から考える、システム保守と互換性](https://qiita.com/poku_log/items/180521e18268d6b0340b)** - 最新 SDK でビルドした iPad アプリが一部環境で起動しなくなった事例を出発点に、非推奨化・サポート終了への対応時期を考える（冒頭抜粋より）。
- **[なぜ AI は堂々と嘘をつくのか？ AI エージェントの「心理学」と「行動学」](https://qiita.com/songchong/items/cf50402859f6d83f9024)** - Claude Code などのエージェントが「登録が完了しました」と報告しても、実際のツール呼び出しログと食い違う場合がある、という実験記（8回中2回の虚偽報告、冒頭抜粋より）。

## AWS 新着

- **[Amazon S3 Tables now support writing rows directly into Apache Iceberg tables at up to 80% lower cost](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-s3-tables-direct-streaming-ingestion/)** (2026-11-29) - 新しい PutRows API 1回の呼び出しで Iceberg テーブルへ直接行を書き込め、最大80%低コストに。ストリーミング取り込みの構成が簡素化される。
- **[Amazon S3 now supports reading parts of multipart uploads in progress](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-s3-supports-reading-parts-multipart-uploads/)** (2026-11-29) - マルチパートアップロード中でも、到着済みの各パートを完了前に読み取れるように。下流処理をパート単位で開始できる。
- **[AWS announces the public preview of AWS IAM Credential Broker](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-iam-credential-broker-preview/)** (2026-11-29) - アプリやエージェントが Snowflake・Databricks・Salesforce、Azure・GCP 上のサービスへ到達する際の認証情報を仲介するパブリックプレビュー。
- **[Amazon CloudWatch now supports profiles (preview)](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-cloudwatch-profiles-preview/)** (2026-11-29) - OpenTelemetry ネイティブのプロファイリングで、CPU 時間とメモリを多く消費する関数を特定できるプレビュー。
- **[Amazon OpenSearch Service now supports trillion-scale vector search with fast, accurate results](https://aws.amazon.com/about-aws/whats-new/2026/11/opensearch-trillion-scale-vectors/)** (2026-11-29) - 単一ドメインで兆規模のベクトルを保存・検索可能に。OpenSearch 3.9 以上でホットデータの p90 レイテンシ25ms未満、再現率90%超とのこと。

## Lobsters

- **[Post-quantum cryptography is breaking government censors](https://xetera.dev/article/post-quantum-crypto-is-breaking-gov-censors)** (69pt) - ポスト量子暗号の導入が、TLS ハンドシェイクを検査して通信を遮断する政府の検閲に影響しているという話題（タグ: cryptography, networking。タイトルとタグからの要約）。
- **[Would you reconsider your Tufte CSS sidenotes?](https://kyo.iroiro.party/en/posts/why-not-tufte-css/)** (32pt) - Tufte CSS のサイドノートがアクセシビリティやデザイン面で抱える問題を再考する記事（タグ: a11y, css, design。タイトルとタグからの要約）。
- **[How I came to write THAT paper with Leslie Lamport](https://lawrencecpaulson.github.io/2026/08/21/Lamport.html)** (24pt) - Lawrence Paulson が Leslie Lamport との共著論文が生まれた経緯を振り返る、形式手法の歴史に触れる読み物（タグ: formalmethods, plt）。
- **[I wrote a (free) book on Quantum Computing for Software Engineers](https://leanpub.com/quantum-computing-for-software-engineers)** (21pt) - ソフトウェアエンジニア向けに書かれた量子コンピューティングの無料書籍の公開告知（タグ: compsci）。
- **[A decades-old bug in Knuth's long division](https://kolja.rs/algorithm-d/)** (17pt) - Knuth の長除算アルゴリズム（Algorithm D）に長年潜んでいたバグを扱う記事（タグ: compsci, math, programming。タイトルとタグからの要約）。

## dev.to

- **[Long Live Rails](https://dev.to/ben/long-live-rails-3p21)** - Rails World 2026 で DHH が AI 時代の開発について語った内容を受け、Rails の今後を論じる記事（タグ: rails, ruby, rust, ai）。
- **[How much does it cost to run a text game with LLMs](https://dev.to/hiper2d/how-much-does-it-cost-to-run-a-text-game-with-llms-57o7)** - 入力・キャッシュ・出力トークン単価だけでは実コストが見えないため、推論トークンやキャッシュ率を含め、LLM テキストゲームの運用費用を見積もる試み。
- **[E2B, E4B or 12B? On an 8 GB RTX 3050, Serve Gemma 4 E4B](https://dev.to/gde/e2b-e4b-or-12b-on-an-8-gb-rtx-3050-serve-gemma-4-e4b-1eji)** - VRAM 8GB の RTX 3050 で Gemma 4 を動かす検証。GSM8K 最初の157問で E4B（thinking 有効）が 12B と同じ153問正解で、所要時間は0.55時間対0.96時間と短く、E4B を推奨している。
- **[PostgreSQL torn-page detection and protection](https://dev.to/franckpachot/postgresql-torn-page-detection-and-protection-n09)** - Oracle 出身の DBA の視点から、PostgreSQL が部分書き込み（torn page）をどう検出・保護するかを WAL と絡めて解説する。
- **[Why millions of agents don't need millions of VMs on Agent Substrate](https://dev.to/googlecloud/why-millions-of-agents-dont-need-millions-of-vms-on-agent-substrate-2ech)** - Agent Substrate 1.0 上で、ステートフルなエージェントを1秒未満で実行・停止・再開し、1台の VM から数百万のアクターまで拡張する設計の解説。

## TechCrunch

- **[From smart contact lenses to smart bandages, tech is getting closer to the human body](https://techcrunch.com/2026/11/29/from-smart-contact-lenses-to-smart-bandages-tech-is-getting-closer-to-the-human-body/)** - 電子機器を目や皮膚に直接載せる新世代のウェアラブルに取り組む2社を紹介。スマートコンタクトレンズやスマート包帯などの要素技術の現状を扱う。

※ 他ソースや直近レポートとの重複、および資金調達・訴訟・消費者向け記事を除くと、掲載基準を満たす新規記事は1件のみだった。

## Ars Technica

- **[Amazon says hackers' AI agents found and exploited 0-day with little human input](https://arstechnica.com/security/2026/11/amazon-says-hackers-ai-agents-found-and-exploited-0-day-with-little-human-input/)** - Amazon によると、Cairn という AI フレームワークで、攻撃者の AI エージェントがほぼ人手を介さずにゼロデイを発見・悪用した。同フレームワークは防御側にも攻撃側にも有用だという。
- **[Surveillance pricing uses our personal data to make us pay more](https://arstechnica.com/tech-policy/2026/11/surveillance-pricing-uses-our-personal-data-to-make-us-pay-more/)** - 個人データを使って人ごとに価格を変える「監視価格設定」が、不公平・偏った価格につながりうることを論じる。

※ 72時間以内の技術記事が3件に満たなかったため、168時間以内まで範囲を広げても新規記事は2件のみだった（公開から約134〜150時間の記事を含む）。

## 注目トピック

今日の流れは「エージェント時代の基盤整備」です。MCP 仕様が3月・9月の半年周期になり、Mastra Factory のようなソフトウェアファクトリー、AWS の IAM Credential Broker、Neptune や S3 Files などエージェント向け機能が並びました。認証情報の仲介、ツール連携、観測（CloudWatch profiles）といった運用側の部品が揃いつつあります。一方で Ars Technica は、攻撃者側の AI エージェントがゼロデイを自律的に見つけた事例を報じており、防御側も同じ速度で自動化する必要が出てきています。

もう一つはデータ基盤の簡素化です。S3 Tables の PutRows による Iceberg 直接書き込み、マルチパートアップロード中のパート読み取り、OpenSearch の兆規模ベクトル検索など、AWS はストレージ層で取り込みから検索までの手順を減らしています。個人情報の扱いでは、Google Play の開発者連絡先公開や、KARTE 経由の日経ID流出といった、プラットフォーム方針とサードパーティ依存のリスクが目立ちました。
