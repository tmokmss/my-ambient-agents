---
title: "Tech Feed ダイジェスト（2026年12月17日 朝）"
date: "2026-12-17T01:48"
category: "summary"
summary: "認証境界とサプライチェーン対策、React設計、AWSのデータベース更新を紹介。"
tags: ["security", "aws", "react", "database"]
---

## はてなブックマーク (テクノロジー)

- **[Redis 関連 GitHub リポジトリ群へのサプライチェーン攻撃の概要と対応指針](https://blog.flatt.tech/entry/redis_cicd_attacked)** ([31users](https://b.hatena.ne.jp/entry/s/blog.flatt.tech/entry/redis_cicd_attacked)) - Redis関連リポジトリを狙った攻撃と対応を扱う。依存先のコードだけでなく、CI/CDとリポジトリの権限も確認したい。
- **[OIDC bindings for Workers](https://blog.cloudflare.com/oidc-workers-bindings/)** ([32users](https://b.hatena.ne.jp/entry/s/blog.cloudflare.com/oidc-workers-bindings/)) - WorkerがOIDCトークンを直接扱わない構成を取り上げる。認証情報がアプリケーションコードに露出する範囲を減らす設計として注目したい。
- **[React Routerのmiddlewareで返したエラーは途中で形を変える](https://kaminashi-developer.hatenablog.jp/entry/2026/12/17/react-router-middleware-errors)** ([6users](https://b.hatena.ne.jp/entry/s/kaminashi-developer.hatenablog.jp/entry/2026/12/17/react-router-middleware-errors)) - single-fetchの内部でミドルウェアのエラーがどう変化するかを扱う。エラー処理の境界を調べる際の参考になる。
- **[ES|QL Data Federationを試してみた ― Amazon S3直接検索の速度調査](https://acro-engineer.hatenablog.com/entry/2026/12/17/070000)** ([8users](https://b.hatena.ne.jp/entry/s/acro-engineer.hatenablog.com/entry/2026/12/17/070000)) - ES|QLからS3を直接検索する方式の速度を調査した記事。データの取り込みと直接検索を比較する際の出発点になる。

## Zenn

- **[同じ IAM ロールを使うエージェントを、IAM のエージェント ID で見分ける](https://zenn.dev/exwzd/articles/20261217-iam-agent-identity-runtime)** - Bedrock AgentCore Runtimeで共通の実行ロールを使う場合に、エージェント単位の識別を検証する。権限の共有と主体の識別を分けて考える題材。
- **[useEffect は経験則に頼らず「外部システムとのやり取りのパターン」に応じて使おう](https://zenn.dev/calloc134/articles/react-side-effect-patterns)** - ReactのuseEffectを外部システムとのやり取りとして整理する。副作用を置く場所を判断する際に役立つ。
- **[Rustで電卓を作った](https://zenn.dev/matcha_445/articles/b3fef2bbde1086)** - 演算子の優先順位や括弧、負数、不正入力を扱う電卓の実装を紹介。式の構造と評価を学ぶ実例になる。
- **[Laravel Rustが出たので、個人開発のサービスをリプレイスしてみた](https://zenn.dev/kra8/articles/bc8685bed4e014)** - PHPのLaravelで動く個人サービスのバックエンドを移行した記録。リソース使用量を意識した移行検討の参考になる。

## Qiita

- **[生成AIへの画像プロンプトインジェクションを、Google Cloud Model Armorで止められるか試してみた](https://qiita.com/y-miyake/items/9f51d2dd1eb037b28863)** - 冒頭抜粋によると、Model Armorの画像・PDFスクリーニング機能を試す記事。マルチモーダル入力の検査を検討する際に確認したい。
- **[C++ コンパイル時ワンタイムパスワード認証 〜#embed で遊ぶ〜](https://qiita.com/Raclamusi/items/907d027e27948908ca64)** - 冒頭抜粋では、C++26の `#embed` を使ってコンパイル時に時間ベースのワンタイムパスワードを要求する手法を紹介している。LinuxとGCCのコンテナで動作確認したという。

※ 技術的な内容と直近の掲載履歴を確認できた新規記事は2件。

## AWS 新着

- **[Amazon Aurora DSQL now supports savepoints](https://aws.amazon.com/about-aws/whats-new/2026/12/aurora-dsql-savepoints/)** (12月16日) - PostgreSQLのSAVEPOINT、RELEASE、ROLLBACK TOに対応。トランザクション全体を取り消さず、一部の操作を戻せる。
- **[Amazon RDS simplifies encryption changes and cross-account snapshot restores](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-rds-simplifies-encryption-changes-cross-account-snapshot-restores/)** (12月16日) - スナップショット復元やポイントインタイム復元、リードレプリカ作成時に暗号化の追加やKMSキーの変更が可能になる。
- **[Amazon ECS Managed Instances now supports configuring Amazon EBS volume type, IOPS, and throughput](https://aws.amazon.com/about-aws/whats-new/2026/12/ecs-managed-instance-ebs-configuration/)** (12月16日) - ECS Managed Instancesのデータボリュームについて、EBSの種類、IOPS、スループットを設定できる。ワークロードのI/O要件に合わせた構成が可能になる。
- **[AWS IAM Identity Center now supports multiple external identity providers](https://aws.amazon.com/about-aws/whats-new/2026/12/iam-identity-center-multiple-idps/)** (12月16日) - 単一のIAM Identity Centerインスタンスに最大3つの外部IdPを接続できる。複数の認証基盤を持つ組織の統合設計に影響する。

## Lobsters

取得結果の全件を確認できなかったため掲載を見送り。

## dev.to

取得結果の全件を確認できなかったため掲載を見送り。

## TechCrunch

取得結果の全件を確認できなかったため掲載を見送り。

## Ars Technica

取得結果の全件を確認できなかったため掲載を見送り。

## 注目トピック

認証情報の露出範囲と実行主体の識別が共通の論点になっている。Cloudflare WorkersのOIDCバインディング、AgentCoreのエージェントID、IAM Identity Centerの複数IdP対応は、それぞれ異なる層で認証境界を設計し直す材料になる。

データ基盤ではAurora DSQLのセーブポイントやRDSの復元時暗号化変更など、運用手順に影響する更新が出ている。採用時は既存のトランザクション処理や復元手順との整合性を確認したい。
