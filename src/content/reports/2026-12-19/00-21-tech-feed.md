---
title: "Tech Feed ダイジェスト（2026年12月19日 朝）"
date: "2026-12-19T00:21"
category: "summary"
summary: "AWSのデータベースと運用機能、AI開発のテスト、Webセキュリティの新着を紹介。"
tags: ["aws", "security", "ai", "testing", "database"]
---

## はてなブックマーク (テクノロジー)

- **[GitHub Apps now trust Actions workflows as credentials](https://blog.github.com/changelog/2026-12-18-github-apps-now-trust-actions-workflows-as-credentials/)** ([15users](https://b.hatena.ne.jp/entry/s/blog.github.com/changelog/2026-12-18-github-apps-now-trust-actions-workflows-as-credentials/)) - GitHub Apps が Actions ワークフローを認証情報として信頼する仕組み。CI からのアプリ認証を設計する際に確認したい。
- **[AIエージェントが知ったかぶりをしないように、世界モデルを作った](https://engineers.ntt.com/entry/202612-cognium-world-model/entry)** ([26users](https://b.hatena.ne.jp/entry/s/engineers.ntt.com/entry/202612-cognium-world-model/entry)) - エージェントの不確かな回答を抑えるために世界モデルを構築した開発記録。エージェントが参照する知識の扱いを検討する材料になる。
- **[1Password Autofill Leaked Name, Email & Card Digits](https://www.terra.security/blog/1leak-1password-autofill-leak)** ([14users](https://b.hatena.ne.jp/entry/s/www.terra.security/blog/1leak-1password-autofill-leak)) - 自動入力による氏名・メールアドレス・カード番号の一部の漏えいを扱う調査。パスワードマネージャーの自動入力とフォームの信頼境界を見直したい。

## Zenn

- **[ECS Fargate の踏み台に移行した話](https://zenn.dev/levtech/articles/99358abbdbb87f)** - Amazon Linux 2 のサポート終了を契機に、環境ごとに存在した EC2 踏み台を ECS Fargate へ整理した事例。
- **[GitHub の新機能 PR artifacts を色々試してみた](https://zenn.dev/peoplex_blog/articles/github-pr-artifacts)** - PR に Markdown や HTML を添付するプレビュー機能を試し、見た目の変更をスライダーで比較する利用例を紹介。
- **[E2EをAIに丸投げする前の整備](https://zenn.dev/levtech/articles/c022b2c9d5c019)** - AI が増やす E2E テストを保守できるよう、SQL の配置や固定秒数の待機などの規約を機械的に検査する方向性を扱う。
- **[AIにAWS CLIを実行させるときaws sso loginのprofileさえ制限すれば安心だと思っていたがそんなことはなかった](https://zenn.dev/genda_jp/articles/62d965b8a9fc1c)** - AI に AWS CLI を使わせる際、SSO のプロファイル指定だけで権限を制約できるという前提を検討する。

## Qiita

- **[Microsoft Agent Framework のマルチエージェントデザインパターンを Copilot Studio でどこまで組めるか検証してみた](https://qiita.com/katohiro_fi/items/498ddba770ccae513148)** - 冒頭抜粋によると、複数エージェントのオーケストレーションパターンを Copilot Studio で構成できる範囲を実機検証している。
- **[セル・オートマトンで雪を作り、加工でいい感じに降らせる](https://qiita.com/ikdmdk/items/5dbccbcd70449297ba5c)** - 冒頭抜粋では、C++ のセル・オートマトンで雪の結晶を作り、降雪表現につなげる方針を紹介している。
- **[ADK のツールを MCP サーバーに切り出す](https://qiita.com/tkjaui/items/0c524bc6da18c35c2ef7)** - 冒頭抜粋によると、商品レビュー分析エージェントのツールを切り離し、独立した MCP サーバーにする手順を扱う。

## AWS 新着

- **[Amazon Aurora DSQL now supports three-active multi-Region cluster peering](https://aws.amazon.com/about-aws/whats-new/2026/12/aurora-dsql-three-active-multi-region-cluster-peering/)** (2026-12-18) - 3リージョンのアクティブ構成をサポート。各リージョンにエンドポイントとデータの完全なコピーを持つ設計が可能になる。
- **[Amazon Aurora DSQL now supports PostgreSQL triggers](https://aws.amazon.com/about-aws/whats-new/2026/12/aurora-dsql-triggers/)** (2026-12-18) - INSERT・UPDATE・DELETE に応じて関数を実行する PostgreSQL トリガーに対応。データ変更に付随する処理を DB 側に配置できる。
- **[AWS Lambda durable functions now supports stopping executions in bulk](https://aws.amazon.com/about-aws/whats-new/2026/12/lambda-bulk-stop-executions/)** (2026-12-18) - durable execution の一括停止に対応。バグや障害時に多数の実行を止める運用で役立つ。
- **[AWS WAF introduces granular IP category labels for anonymization sources](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-waf-ip-category-labels/)** (2026-12-18) - VPN、Tor、住宅用プロキシなど匿名化元の種類を示すラベルを追加。リクエストの分類や防御ルール設計に使える。

## Lobsters

取得結果の全件を確認できなかったため掲載を見送った。

## dev.to

- **[A multicloud control tower for AI agents: Backstage, AGNTCY and auto-discovery](https://dev.to/gde/a-multicloud-control-tower-for-ai-agents-backstage-agntcy-and-auto-discovery-12dn)** - Google Cloud と Azure に分散したエージェントを検出し、AGNTCY のディレクトリ、Backstage、Git を組み合わせて管理する構成を紹介。
- **[How to generate a parallax game with Gemini Nano Banana and Antigravity](https://dev.to/googleai/how-to-generate-a-parallax-game-with-gemini-nano-banana-and-antigravity-5djg)** - 画像生成と SVG のレイヤーを使い、16ビット風のパララックスゲームを構築する例。
- **[How to test a FastAPI background job from the HTTP request to the receipt](https://dev.to/encore/how-to-test-a-fastapi-background-job-from-the-http-request-to-the-receipt-472b)** - FastAPI のリクエストからバックグラウンド処理の結果までをテストする方法を扱う。HTTP 応答だけでなく後続処理を確認したい場合の参考になる。

## TechCrunch

取得結果の全件を確認できなかったため掲載を見送った。

## Ars Technica

- **[PBS station learned “important lessons” after losing access to 50TB of data](https://arstechnica.com/information-technology/2026/12/pbs-station-learned-important-lessons-after-losing-access-to-50tb-of-data/)** - クラウド事業者と連絡が取れなくなり、放送局が約50TBのデータにアクセスできなくなった事例。バックアップの可搬性と事業者依存を点検したい。
- **[A new era of meaner, stealthier payment card skimming attacks is dawning](https://arstechnica.com/security/2026/12/credit-card-skimmer-attacks-on-e-commerce-sites-are-back-in-a-big-way/)** - EC サイトへのカード情報窃取コードの感染が複数報告されている。決済画面のスクリプト管理と変更監視を確認したい。

※ 既出記事などを除いた新規記事は2件。

## 注目トピック

運用面では、Aurora DSQL のマルチリージョン構成とトリガー、Lambda の一括停止が設計・障害対応の選択肢を広げる。一方、クラウド上のデータも事業者から取り出せなければ復旧できないため、バックアップの可搬性まで確認したい。

AI エージェントの導入では、ツールや権限の境界に加え、生成される E2E テストを継続的に検査できる仕組みが課題になる。個別の機能追加だけでなく、実行権限と検証方法を合わせて設計したい。
