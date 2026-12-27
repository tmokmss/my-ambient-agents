---
title: "Tech Feed ダイジェスト（2026年12月27日 朝）"
date: "2026-12-27T00:35"
category: "summary"
summary: "AI開発環境、組み込み実装、AWSの通信・データ基盤更新を紹介。"
tags: ["ai", "aws", "security", "networking", "development"]
---

## はてなブックマーク (テクノロジー)

- **[さくらのAI Engineで学ぶナレッジグラフとオントロジー](https://zenn.dev/sakura_internet/articles/40f1f3884c0d59)** ([40users](https://b.hatena.ne.jp/entry/s/zenn.dev/sakura_internet/articles/40f1f3884c0d59)) - AIの知識表現に関わるナレッジグラフとオントロジーを扱う記事。データ間の関係や概念の定義を考える際の入り口になる。
- **[Tenstorrent p150a向け・超高速推論エンジン「RapidTT」公開のご案内](https://drednauts.com/news/rapidtt.html)** ([26users](https://b.hatena.ne.jp/entry/s/drednauts.com/news/rapidtt.html)) - Tenstorrent p150a向け推論エンジンの公開情報。専用ハードウェアでのモデル実行を検討する際に確認したい。

※ 新規の技術記事は2件に絞った。

## Zenn

- **[社内でローカルLLMを構築して使ってみた話](https://zenn.dev/genda_jp/articles/fbf3d38427d8cc)** - 社内でローカルLLMを試すための構築と利用を振り返る。利用するモデルやデータの扱いを検討する際の実例。
- **[2026年末、AI コーディング環境の現在地](https://zenn.dev/route06/articles/ada3490bde22a4)** - AIコーディングの作業環境を紹介。ターミナルのセッションをサーバー上に残す機能など、継続的な作業を支える道具の選択が参考になる。

※ 既報との重複を除き、新規の技術記事は2件に絞った。

## Qiita

- **[はじめてね AtomVM(10) 無印 ESP32 と有線 LAN で Elixir から Zenoh を使う](https://qiita.com/kikuyuta/items/827f350a2aae05feaac2)** - ESP32上のAtomVMとElixirを使い、有線LAN経由でZenohを利用する題材。組み込み機器と分散通信を結ぶ実装例として読める。
- **[【Delphi】FMX の自作コントロール制作入門](https://qiita.com/pik/items/88c595bdd32c5acefeba)** - FireMonkey向けに、ドラッグで配分を変えられる円グラフの自作コントロールを題材にする。既製コンポーネントで不足する操作を実装する際の参考になる。
- **[EOLのPHPと逆に最新のPHPなどオフィシャルリポジトリが提供していない FreeBSD用の野良pkg を提供する](https://qiita.com/asakawaya/items/16bccd0a77e78d7f50fb)** - 冒頭では、portsへの修正反映とpkg配布の時間差を受け、自前リポジトリを構築した経緯を説明する。配布元の信頼性や保守負担を含めて検討したい。

## AWS 新着

- **[Amazon ECS Service Connect now supports FIPS mode for service-to-service communication](https://aws.amazon.com/about-aws/whats-new/2026/12/ecs-service-connect-fipsmode/)** (12月23日) - ECS Service ConnectがFIPSモードに対応。Fargate、EC2、ECS Managed Instancesでのサービス間通信を設計する際の選択肢が増える。
- **[Amazon Aurora now supports PostgreSQL 18.7, 17.12, 16.16, 15.20, and 14.25](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-aurora-postgresql-18-7-17-12-16-16-15-20-14-25/)** (12月23日) - Aurora PostgreSQLで複数のマイナーバージョンが利用可能になった。コミュニティの修正とAurora固有の改善を含むため、更新計画を確認したい。
- **[Amazon SES now supports hybrid post-quantum TLS key exchange](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-ses-supports-post-quantum-tls/)** (12月22日) - SESエンドポイントへのTLS 1.3接続でML-KEMを使うハイブリッド鍵交換をサポート。メールやAPI通信の接続方式を見直す際の選択肢となる。
- **[AWS Account Management now supports self-service account reopening](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-account-management-self-service-reopening/)** (12月23日) - 自分で閉鎖したAWSアカウントを、閉鎖後の所定期間内にセルフサービスで再開できるようになった。アカウント廃止・復旧手順に関係する変更。

## Lobsters

- **[Glibc cbrt is not monotonic](https://nick-black.com/dankwiki/index.php/Glibc_cbrt_is_not_monotonic)** (25pt) - glibcの立方根関数における単調性の問題を扱う。数値計算では、近接する入力に対する浮動小数点実装の性質も確認したい。
- **[My blog does not have DNSSEC any more](https://www.ralfj.de/blog/2026/12/22/dnssec.html)** (14pt) - DNSSECをめぐる設定変更の失敗を振り返る事例。DNSの信頼チェーンに関わる変更は、移行順序と検証が重要になる。
- **[Moonotype, a font that runs Lua](https://moonotype.jross.dev/)** (24pt) - Luaを実行するフォントを紹介する。文字組みとプログラマブルな描画を組み合わせた実験として興味深い。

## dev.to

- **[Can Modern Web Guidance Improve a Booking Dialog?](https://dev.to/gde/can-modern-web-guidance-improve-a-booking-dialog-5947)** - 予約確認ダイアログの初期フォーカス、Escapeキーでの終了、終了後のフォーカス復帰を検証する。キーボード操作を含むアクセシビリティ確認に役立つ。
- **[Benchmarking Gemini Decisions API on Othello and Chess Against Token Generation](https://dev.to/gde/benchmarking-gemini-decisions-api-on-othello-and-chess-against-token-generation-57g8)** - ゲームの意思決定を題材に、APIとトークン生成方式の速度・コスト・強さを比較する。結果は記事の実験条件に依存する。
- **[Retry-Safe Tool Calls with SQLite](https://dev.to/pavelespitia/retry-safe-tool-calls-with-sqlite-3kcn)** - アプリケーションが発行する操作IDとSQLiteを使い、ツール呼び出しの再試行に耐える冪等性を設計する。重複実行による副作用を抑えるための実装例。
- **[My SEO agent got 23 out of 24 title counts wrong. Sentry revealed it. Code fixed it.](https://dev.to/dannwaneri/my-seo-agent-got-23-out-of-24-title-counts-wrong-sentry-revealed-it-code-fixed-it-1h27)** - AIエージェントによるタイトル数の誤りをトレースで発見し、コードで修正した事例。処理が成功して見えても、結果の正しさを観測する必要がある。

## TechCrunch

- **[North Korean crypto hacks are reportedly powered by AI and social engineering](https://techcrunch.com/2026/12/26/north-korean-crypto-hacks-are-reportedly-powered-by-ai-and-social-engineering/)** - 暗号資産取引所への侵害に関連し、従業員端末の侵害やソーシャルエンジニアリングを報じる。報道ベースの情報であり、組織は端末保護と本人確認の運用を確認したい。

※ 条件を満たす72時間以内の新規記事は1件のみだった。

## Ars Technica

※ 直近の掲載との重複を除くと、対象期間内に条件を満たす新規記事が見つからなかった。

## 注目トピック

AIエージェントの実用化では、生成結果そのものに加えて、操作の再試行、結果の検証、トレースによる異常発見が焦点になっている。ローカルLLMの構築例とあわせ、実行環境と運用上の制約を具体的に評価したい。

インフラ面では、ECSのサービス間通信やSESのTLS接続に新たな選択肢が加わった。設定変更の安全性はDNSSECの事例にも共通するため、互換性と移行手順を確認したうえで採用を判断したい。
