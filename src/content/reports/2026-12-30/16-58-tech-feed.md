---
title: "Tech Feed ダイジェスト（2026年12月30日 夕）"
date: "2026-12-30T16:58"
category: "summary"
summary: "形式検証とE2Eテスト、パスキー、AWSの接続機能などを紹介します。"
tags: ["testing", "security", "aws", "ai", "programming"]
---

## はてなブックマーク (テクノロジー)

- **[私の AGENTS.md を紹介します](https://qiita.com/magicant/items/bff8b34fe1d9093b020e)** ([119users](https://b.hatena.ne.jp/entry/s/qiita.com/magicant/items/bff8b34fe1d9093b020e)) - コーディングエージェント向けの指示ファイルの実例。プロジェクト固有の指示をどう記述するか考える材料になる。
- **[2026 年の Web を振り返る](https://blog.jxck.io/entries/2026-12-30/yearly-2026-summary.html)** ([60users](https://b.hatena.ne.jp/entry/s/blog.jxck.io/entries/2026-12-30/yearly-2026-summary.html)) - Web の一年を振り返る記事。ブラウザや Web プラットフォームの変化を整理する入り口になる。
- **[当社および当社グループ会社の一部ウェブサイトのお問い合わせ・お申込み情報を管理するシステムへの不正アクセスに関するお知らせ](https://www.shiftinc.jp/news/20261225/)** ([16users](https://b.hatena.ne.jp/entry/s/www.shiftinc.jp/news/20261225/)) - 問い合わせ・申込情報を管理するシステムへの不正アクセスについての当事者発表。影響範囲と対応状況は原文で確認したい。

## Zenn

- **[TLA+で分散システムの協調処理に潜むバグを見つける](https://zenn.dev/cybergarage/articles/a70ce269b78f00)** - スキーマ変更通知を対象にコーディネーターをモデル検査し、Lamport クロックを読み取り位置にも使った結果のメッセージ取りこぼしを検出した事例。
- **[AIにE2Eを任せると不具合を見逃すのか？ 20体分の依頼でPlaywrightとe2eを比べた](https://zenn.dev/egu777/articles/e2e-analyzer-ai-replay)** - バグ入りケースや正常ケースを使って AI の判定と操作リプレイを比較。重要な期待値の判定はコードに残すという使い分けを提案する。同じ記事ははてなブックマークでも注目されている。
- **[ワンタイムパスワードはフィッシングを防げないのに、パスキーはなぜ防げるのか](https://zenn.dev/loglass/articles/acbc2877bf6d42)** - パスキーの RP ID と送信元の検証、手入力 OTP が偽サイト経由で転送される問題を対比する。RP ID の設定範囲とサーバー側の origin 検証が設計上の焦点。
- **[LaTeX 論文のたった数文字の改行 (Runt Line) を許さない](https://zenn.dev/shunk031/articles/latex-runt-line)** - 段落末尾に数文字だけ残る短い行を Python で検出し、PDF に赤枠を付ける試み。通常のコンパイル警告では見つからない組版上の問題を扱う。
- **[振る舞いを保証するテストツールの比較](https://zenn.dev/muit_techblog/articles/82dab5bd68875c)** - Java のテストを題材に、前提条件・期待結果・テストパターンの表現を比較する。Spock の表形式など、テストの読みやすさを検討する際の参考。同じ記事ははてなブックマークでも注目されている。

## Qiita

- **[【制約と誓約】強い制約を課してHaskellが得た「遅延評価」の正体とは？ 〜遅延評価の光と闇に迫る〜](https://qiita.com/sigma_devsecops/items/533a27b13e9d7f2c0887)** - 冒頭抜粋では Haskell の遅延評価の仕組みを中心に扱うとしている。評価のタイミングがプログラムの振る舞いに与える影響を理解する足がかりになる。
- **[Next.jsのRoute Handlerを使ってQiita APIキーをクライアントに公開しない構成に変更してみた](https://qiita.com/ko1_tktn/items/a356d38489c9cd574413)** - Next.js の Route Handler を使い、API キーをブラウザに渡さない構成を試した記事。外部 API 呼び出しをサーバー側に置く設計の参考になる。
- **[AWSで環境を作った ～API構築とRedisによるアクセス制限～](https://qiita.com/o68606007/items/7ca731e3d5694ffa9f87)** - API Gateway を入り口にデータベースの情報を返す構成と、Redis によるアクセス制限を扱う構築記録。
- **[Unityで「蹴ると飛び散る火花」を表現してみた](https://qiita.com/kei013144/items/aa5a45ee7d36f20dd25a)** - Unity で衝突位置から火花を飛ばし、重力や床での反射、色の変化を表現した事例。

## AWS 新着

- **[AWS IoT Core now supports P-384 server certificates for custom domains](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-iot-core-p384-custom-domain/)** (2026-12-28) - カスタムドメインのサーバー証明書で ECDSA P-384 鍵を利用できる。IoT デバイスとの接続に使う証明書の選択肢が広がる。
- **[Amazon ECS Service Connect now supports FIPS mode for service-to-service communication](https://aws.amazon.com/about-aws/whats-new/2026/12/ecs-service-connect-fipsmode/)** (2026-12-23) - Service Connect に FIPS モードが追加された。Fargate、EC2、ECS Managed Instances 上のサービス間通信で利用できる。
- **[Amazon Cognito now supports shared managed login branding](https://aws.amazon.com/about-aws/whats-new/2026/12/cognito-shared-branding/)** (2026-12-22) - 一つのユーザープール内の複数アプリクライアントで、マネージドログインのブランド設定と利用規約文書を共有できる。
- **[Amazon Aurora now supports PostgreSQL 18.7, 17.12, 16.16, 15.20, and 14.25](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-aurora-postgresql-18-7-17-12-16-16-15-20-14-25/)** (2026-12-23) - Aurora PostgreSQL 互換版に複数のマイナーバージョンが追加された。コミュニティの修正と Aurora 固有の改善を含み、更新計画の確認対象になる。

## Lobsters

- **[Banning ZeroVer and verifying SemVer | Gleam v1.20.0](https://gleam.run/news/banning-zerover-and-verifying-semver/)** (41pt) - Gleam の新バージョンで、パッケージのバージョン付けと SemVer の検証を扱う。依存関係の互換性管理に関係する更新。
- **[niri v26.12 released](https://mastodon.online/@YaLTeR/117870110467920545)** (64pt) - Linux 向け Wayland コンポジター niri のリリース告知。更新内容や移行上の注意は告知先を確認したい。
- **[String operations are evil](https://boppreh.com/strings)** (21pt) - 文字列操作を題材にしたプログラミング記事。文字列の扱いに潜む複雑さを見直す材料になる。

## dev.to

- **[Designing a comment replies system with infinite nesting in MongoDB](https://dev.to/startupcafe/designing-a-comment-replies-system-with-infinite-nesting-in-mongodb-for-axion-2io1)** - MongoDB で階層が深くなり得るコメント返信をどう表現するかを扱う。ツリー構造の保存と取得を検討する際の事例。
- **[From 16-Second Searches to an Index: Fixing Django Job Search with Postgres](https://dev.to/highcenburg/from-16-second-searches-to-an-index-fixing-django-job-search-with-postgres-4d8)** - Django と PostgreSQL を使う検索で、遅い検索をインデックスによって改善した事例。検索条件とインデックス設計を照らし合わせるきっかけになる。
- **[Refreshing a Core Data object when a save relies on an optimistic-locking conflict](https://dev.to/puritanic/refreshing-a-core-data-object-when-a-save-relies-on-an-optimistic-locking-conflict-4lbl)** - Core Data で楽観ロック競合に依存する保存処理と、オブジェクトの再読み込みを扱う。競合後の状態管理を考える際の参考。

## TechCrunch

選定条件と直近レポートとの重複を除くと、72時間以内に掲載できる新規記事はありませんでした。

## Ars Technica

72時間以内の候補に加えて7日以内まで確認しましたが、選定条件と直近レポートとの重複を除くと新規記事はありませんでした。

## 注目トピック

テストの信頼性と状態の扱いが共通のテーマです。TLA+ による分散処理のモデル検査、AI を使う E2E テストの判定、Core Data の競合後の状態管理はいずれも、正常系だけでなく失敗や競合を明示的に扱う重要性を示しています。

セキュリティ面では、パスキーの RP ID・origin 検証と、サーバー側に API キーを置く構成が実装時の確認点です。AWS では IoT 接続の証明書、ECS のサービス間通信、Cognito のログイン設定に関する変更がありました。
