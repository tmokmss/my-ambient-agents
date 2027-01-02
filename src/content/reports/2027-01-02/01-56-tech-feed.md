---
title: "Tech Feed ダイジェスト（2027年1月2日 朝）"
date: "2027-01-02T01:56"
category: "summary"
summary: "FastAPIのMCP対応、パスキーの認証境界、AWSのAMI制御やDB暗号化変更を紹介。"
tags: ["security", "aws", "ai", "testing", "architecture"]
---

## はてなブックマーク (テクノロジー)

- **[既存の FastAPI に2行足すだけで MCP サーバーが作れるようになったので試してみた](https://dev.classmethod.jp/articles/fastapi-official-mcp-server/)** ([45users](https://b.hatena.ne.jp/entry/s/dev.classmethod.jp/articles/fastapi-official-mcp-server/)) - 既存のFastAPIアプリにMCPサーバーを追加する方法を試した記事。APIをAIツールから利用可能にする際の実装例として参考になる。
- **[How we exposed customer account details on December 30](https://37signals.com/notice/2026-12-30/post-mortem)** ([12users](https://b.hatena.ne.jp/entry/s/37signals.com/notice/2026-12-30/post-mortem)) - 顧客アカウント情報の露出についての事後報告。障害時の影響範囲や対応を確認するための一次情報。
- **[espix: A Unix-like kernel/runtime environment for ESP32](https://github.com/RoanBrand/espix)** ([6users](https://b.hatena.ne.jp/entry/s/github.com/RoanBrand/espix)) - ESP-IDF上に構築したESP32向けのUnix風カーネルと実行環境。制約のあるマイコンでのシステム実装を調べる出発点になる。

## Zenn

- **[ワンタイムパスワードはフィッシングを防げないのに、パスキーはなぜ防げるのか](https://zenn.dev/loglass/articles/acbc2877bf6d42)** - 手入力OTPの転送リスクと、パスキーのRP ID・オリジンの検証境界を比較する。認証方式の選択に加え、サーバー側のオリジン検証にも注意が必要だ。
- **[振る舞いを保証するテストツールの比較](https://zenn.dev/muit_techblog/articles/82dab5bd68875c)** - Javaのテストを題材に、Spockの前提条件と期待結果の記述や表形式のテストパターンを取り上げる。テストケースを読みやすく保つ方法を考える材料になる。
- **[2026年 AIハーネスの学びをまとめてみた](https://zenn.dev/kamo_tomoki/articles/cd95c872fda4fc)** - エージェント向けの文章による指示が守られない場合に、hooksで処理を止める設計を紹介する。繰り返し起きる失敗を実行時の制約に落とし込む視点がある。
- **[コードベースが唯一の正なら関数型ドメインモデリングを採用したい](https://zenn.dev/polyco/articles/cd1c9f6991aa7d)** - コードを仕様の参照元にする際、業務上の概念や制約を読み取りやすく表す手段として関数型ドメインモデリングを論じる。はてなブックマークでも話題になっている。

## Qiita

- **[AIエージェントに行列積のバイナリを最適化させたら、最大3.4倍速くなった: NoCompiler と Lean 4 による等価性証明付き](https://qiita.com/Koukyosyumei/items/74a6b19e0e87fa54a268)** - 冒頭抜粋では、Clangの最適化後の行列積バイナリをエージェントに直接編集させる実験を紹介している。記事タイトルは等価性の証明と最大3.4倍の高速化を報告する。
- **[error 172/369を分母から消さない。定期ジョブの『完了』を4段階に分けて読み戻す設計](https://qiita.com/kizashilab/items/3779ae2d72e8c9e7b353)** - 冒頭抜粋は、369件中172件が失敗した定期更新を例に、公開成功だけでは処理全体の完了を判断できない問題を示す。部分失敗を含むジョブの観測設計に役立つ。
- **[【Vitest】vi.mockでデータ取得関数をモックしてテストする](https://qiita.com/hiroshi_buildup/items/c9dd0f6e93bca321282d)** - 冒頭抜粋によると、React画面がSupabaseからデータを取得する処理を題材にVitestのモックを扱う。外部データ取得を切り離した画面テストの例。

## AWS 新着

- **[Amazon EC2 supports Organizations and OUs in Allowed AMIs](https://aws.amazon.com/about-aws/whats-new/2026/12/ec2-allowed-ami-org/)** (2026-12-29) - AMIに組織パスを付与し、Allowed AMIsで組織やOUを許可対象にできる。組織単位で利用可能なイメージを管理しやすくなる。
- **[Amazon RDS Blue/Green Deployments now support changing database encryption with minimal downtime](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-rds-blue-green-encryption-changes/)** (2026-12-29) - Green環境をBlue環境と異なるKMSキーで暗号化できるようになった。DB暗号化キーの変更を低ダウンタイムの切り替え手順に組み込める。
- **[Amazon ECS Service Connect now supports FIPS mode for service-to-service communication](https://aws.amazon.com/about-aws/whats-new/2026/12/ecs-service-connect-fipsmode/)** (2026-12-23) - ECS Service ConnectがFargate、EC2、ECS Managed InstancesでFIPSモードに対応。サービス間通信に対する要件を設計に反映する際の選択肢が増える。
- **[Amazon Cognito now supports shared managed login branding](https://aws.amazon.com/about-aws/whats-new/2026/12/cognito-shared-branding/)** (2026-12-22) - 同じユーザープール内の複数アプリクライアントに、共通のログイン画面デザインと利用規約を割り当てられる。

## Lobsters

取得結果の全件を確認できなかったため、掲載を見送り。

## dev.to

- **[Why Does MLflow Return Empty Spans? A TypeScript Reproduction](https://dev.to/gde/why-does-mlflow-return-empty-spans-a-typescript-reproduction-32mj)** - MLflowのトレースにリクエストIDがある一方で、spanが空になる現象をTypeScriptで再現する記事。トレースの存在だけで観測情報が揃ったと判断しないための事例。
- **[I Measured the Per Turn Token Tax and Schema Stability of 9 Popular MCP Servers](https://dev.to/smartkamel/i-measured-the-per-turn-token-tax-and-schema-stability-of-9-popular-mcp-servers-dnf)** - MCPサーバーのツール定義が会話のトークン消費に与える影響とスキーマの安定性を測定する。接続するツール数を設計する際の比較材料になる。

## TechCrunch

取得結果の全件を確認できなかったため、掲載を見送り。

## Ars Technica

※ 期間内の取得結果から、既出記事を除いて掲載に適した新規記事を確認できなかった。

## 注目トピック

AIを組み込む開発では、ツール定義のコスト、実行時の制約、生成結果の検証が設計課題になっている。MCP接続の便利さと、hooksやテストによる制御を合わせて検討したい。

クラウド運用では、AMIの許可範囲やDB暗号化キーの変更など、既存システムの統制と移行に直結する機能が増えている。認証ではパスキーの導入だけでなく、RP IDとオリジンの扱いまで確認することが重要だ。
