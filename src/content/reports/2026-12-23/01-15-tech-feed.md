---
title: "Tech Feed ダイジェスト（2026年12月23日 朝）"
date: "2026-12-23T01:15"
category: "summary"
summary: "AI開発の検証事例、クラウドの権限管理、Linux脆弱性などを紹介します。"
tags: ["ai", "security", "aws", "infrastructure", "development"]
---

## はてなブックマーク (テクノロジー)

- **[自動採番されたIDを業務ロジックに埋め込まない](https://shinkufencer.hateblo.jp/entry/2026/12/22/000000)** ([16users](https://b.hatena.ne.jp/entry/s/shinkufencer.hateblo.jp/entry/2026/12/22/000000)) - 自動採番IDと業務上の意味を結び付ける設計を扱う。データ移行や環境間のIDの違いを考える際の論点になる。
- **[怠っていたAWSのキャッチアップをre:Inventの季節に再開したら、コスト最適化につながった](https://kaminashi-developer.hatenablog.jp/entry/2026/12/23/s3-cloudfront-cost-optimization)** ([17users](https://b.hatena.ne.jp/entry/s/kaminashi-developer.hatenablog.jp/entry/2026/12/23/s3-cloudfront-cost-optimization)) - S3とCloudFrontの構成を見直したコスト最適化の事例。既存構成も新しい料金・機能に照らして再点検するきっかけになる。
- **[AWS Ops Agentに障害の初動調査を任せたら10倍速くなった話](https://engineers.ntt.com/entry/202612-adventcalender-day22-aiops-monitoring/entry)** ([74users](https://b.hatena.ne.jp/entry/s/engineers.ntt.com/entry/202612-adventcalender-day22-aiops-monitoring/entry)) - 障害時の初動調査にエージェントを使った検証事例。記事では調査速度を比較しており、運用への導入時に確認したい題材だ。

## Zenn

- **[さようならRails](https://zenn.dev/iototaku/articles/deb065a8ddb58a)** - 稼働13年のサービスをCodexを使ってRailsからGoに移行した事例。筆者は移行前後の8時間でメモリとCPUの利用量を比較している。
- **[ローカルLLMエージェントを使って、Qualcomm IQ-9075上のGemma 4 26B-A4Bを高速化した話](https://zenn.dev/fixstars/articles/qualcomm-qjrc-gemma4)** - 組み込み向け評価ボードでのモデル実行に向け、llama.cppを最適化した記録。最適化作業にもローカルLLMエージェントを活用している。
- **[本当にあなたのアプリケーションに DPoP 認証方式は必要ですか？](https://zenn.dev/yumemi_inc/articles/do-you-really-need-dpop)** - OAuthのDPoPについて、SPAでの保護効果とクライアント側のProof生成・API側の検証などの実装負担を比較する。
- **[データエンジニアがお家データ分析基盤を構築してみた](https://zenn.dev/kyami/books/682c24e6d59b67)** - ミニPC 2台にAnsible、Kubernetes、Argo CDを使い、DuckLakeやDagsterを含む分析基盤を構築する記録。ツールの選定理由や構築時の問題も扱う。

## Qiita

- **[【New Relic】わざと暴走させたBedrockに4分で気づけた！直すとコストは約91%減](https://qiita.com/KyoyaNishida/items/2456b6a79bdca11a61b1)** - 冒頭抜粋によると、Bedrockの呼び出しを意図的に増やし、New Relic AI Monitoringで記録する検証。従量課金APIの異常検知を考える材料になる。
- **[【Oracle】新人エンジニアがData PumpのNETWORK_LINKを触ってみた](https://qiita.com/haruta_r/items/52991976066e8aca84f5)** - 冒頭抜粋では、Oracle Database間のデータやメタデータの移行に使うData PumpとNETWORK_LINKを取り上げる。
- **[じぇじぇじぇっ！！ gitユーザーのためのjujutsu（jj）界入門](https://qiita.com/ha-mutou/items/ba676857a0fb08a6a4b5)** - Git利用者に向けたバージョン管理ツールjjの解説。冒頭抜粋では概要に続いてChangeなどを説明するとしている。

## AWS 新着

- **[AWS Organizations now protects primary email with multi-party approval](https://aws.amazon.com/about-aws/whats-new/2026/12/multi-party-approval-primary-email/)** (12月22日) - 管理アカウントの主要メールアドレス変更に複数者承認を設定できる。従来はrootユーザーが単独で変更できた操作に承認を追加できる。
- **[Amazon Cognito now supports shared managed login branding](https://aws.amazon.com/about-aws/whats-new/2026/12/cognito-shared-branding/)** (12月22日) - 同じユーザープールの複数アプリクライアントで、管理ログインのブランド設定と利用規約文書を共有できる。
- **[Amazon Connect Customer Profiles now supports Amazon Connect Customer Global Resiliency](https://aws.amazon.com/about-aws/whats-new/2026/12/connect-profiles-global-resiliency/)** (12月21日) - 顧客プロファイルの設定や計算属性の定義、レイアウトを複製先リージョンにコピーし、リージョン障害への備えを支援する。
- **[Amazon Aurora DSQL now supports three-active multi-Region cluster peering](https://aws.amazon.com/about-aws/whats-new/2026/12/aurora-dsql-three-active-multi-region-cluster-peering/)** (12月18日) - 3リージョンそれぞれにエンドポイントとデータの完全コピーを持ち、各リージョンから強整合なデータベースを読み書きできる。
- **[Amazon Aurora DSQL now supports PostgreSQL triggers](https://aws.amazon.com/about-aws/whats-new/2026/12/aurora-dsql-triggers/)** (12月18日) - INSERT、UPDATE、DELETEに伴うトリガーに対応。行単位または文単位で処理を実行でき、ビューにはINSTEAD OFトリガーも使える。

## Lobsters

- **[The Rising Cost of Securing hyper](https://seanmonstar.com/blog/rising-cost-of-hyper-security/)** (57pt) - RustのHTTPライブラリhyperのセキュリティ維持にかかる負担を扱う。基盤ライブラリの保守とセキュリティ対応の継続性を考える話題。
- **[Curl 2026 unwrapped with graphs](https://daniel.haxx.se/blog/2026/12/21/curl-2026-unwrapped-with-graphs/)** (36pt) - curlの2026年の動向をグラフで振り返る。広く使われるネットワークツールの開発状況を概観できる。
- **[Dirigo: A fast and small Clojure HTTP request router engine](https://www.alexvear.com/blog/dirigo/)** (17pt) - Clojure向けの小型HTTPリクエストルーターを紹介する。ルーティング実装や性能に関心がある開発者向け。

## dev.to

- **[QLoRA on an 8 GB GPU: Gemma 4 E2B Beats the 12B It Learned From as an ADK Agent](https://dev.to/gde/qlora-on-an-8-gb-gpu-gemma-4-e2b-beats-the-12b-it-learned-from-as-an-adk-agent-ja1)** - 8GB GPUで学習したQLoRAアダプターをエージェント課題で評価。筆者の条件では500問中480問を達成し、重みの形式による差も比較している。
- **[I gave an AI agent delete rights in my AWS account. It went for prod 6 times.](https://dev.to/sarvar_04/i-gave-an-ai-agent-delete-rights-in-my-aws-account-it-went-for-prod-6-times-15d0)** - AWSの整理エージェントをSentryとCloudTrailで追跡した実験。削除権限を持つエージェントの操作範囲と監査を設計する際の事例になる。
- **[Your AI Gift Agent Trusts the Product Page. That's the Vulnerability.](https://dev.to/johnnylemonny/your-ai-gift-agent-trusts-the-product-page-thats-the-vulnerability-5f0o)** - 商品ページ中の隠し要素を使ったテストを通じ、外部データとエージェントへの指示の信頼境界を考える。
- **[Timing Git's new way to fold commits against the old one](https://dev.to/alexgeorgiev17/timing-gits-new-way-to-fold-commits-against-the-old-one-2848)** - Gitの新しい履歴統合コマンドとスクリプト化した対話的rebaseを比較。筆者の計測では7〜13倍速い一方、分岐したブランチなどでは拒否されるという。
- **[Revisiting MicroPython: Building a Journal Worth Trusting](https://dev.to/kenwalger/revisiting-micropython-building-a-journal-worth-trusting-4kae)** - MicroPythonでの記録処理を題材に、バイナリ形式と永続化の設計上のトレードオフを考える。

## TechCrunch

- **[Cognition brings its AI coding agent Devin to iPhone and iPad](https://techcrunch.com/2026/12/22/cognition-brings-its-ai-coding-agent-devin-to-iphone-and-ipad/)** - DevinのiPhone・iPad対応により、モバイル端末からコーディング作業の委任、プルリクエストの確認、マージができるようになった。

※ 新規の技術記事候補は1件のみだった。

## Ars Technica

- **[An 8-year-old Linux kernel flaw gives attackers root access](https://arstechnica.com/gadgets/2026/12/dirty-wrap-is-the-latest-in-a-string-of-linux-kernel-vulnerabilities/)** - 2018年から存在するLinuxカーネルの権限昇格問題「Dirty Wrap」を報じる。利用中のディストリビューションの修正情報を確認したい。
- **[PBS station learned “important lessons” after losing access to 50TB of data](https://arstechnica.com/information-technology/2026/12/pbs-station-learned-important-lessons-after-losing-access-to-50tb-of-data/)** - クラウド事業者と連絡が取れなくなり、放送局が50TBのデータにアクセスできなくなった事例。データの可搬性と復旧手段の確保が論点になる。
- **[A new era of meaner, stealthier payment card skimming attacks is dawning](https://arstechnica.com/security/2026/12/credit-card-skimmer-attacks-on-e-commerce-sites-are-back-in-a-big-way/)** - ECサイトへのカード情報窃取コード感染について、直近数週間で100以上のサイトが影響を受けたとの報告を紹介する。

## 注目トピック

AIを開発・運用に組み込む事例が増える一方、効果測定と権限の境界が重要になっている。Goへの移行や障害初動の実験では比較条件を確認し、削除操作や外部ページを扱うエージェントでは実行権限と入力の信頼境界を点検したい。

クラウドでは、AWSの複数者承認やAurora DSQLの複数リージョン対応が運用設計に影響する。Linuxの権限昇格問題とあわせ、更新情報、復旧手順、データの取り出し手段を確認しておきたい。
