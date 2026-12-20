---
title: "Tech Feed ダイジェスト（2026年12月20日 夕）"
date: "2026-12-20T15:13"
category: "summary"
summary: "認可、形式検証、組み込み開発、AWSの運用機能などを紹介します。"
tags: ["security", "aws", "ai", "embedded", "programming"]
---

## はてなブックマーク (テクノロジー)

- **[Authorization: Bearer を書くのをやめて、DPoPを使おう](https://zenn.dev/indigo_san/articles/dpop-instead-of-bearer)** ([106 users](https://b.hatena.ne.jp/entry/s/zenn.dev/indigo_san/articles/dpop-instead-of-bearer)) - Bearerトークンの漏えい時に第三者がそのまま使える問題を起点に、DPoPによる認可を取り上げる。Zennにも同じ記事が掲載されている。
- **[仕様検証に使う形式言語を比較してみた（Z3 / Quint / Alloy / Lean 4 ほか全17種）](https://zenn.dev/neko3cs/articles/formal-spec-verification-tools-comparison)** ([46 users](https://b.hatena.ne.jp/entry/s/zenn.dev/neko3cs/articles/formal-spec-verification-tools-comparison)) - 仕様検証に使える言語やツールを比較する。検証対象や導入目的に合う選択肢を探す際の入口になる。
- **[Terraform 実行基盤にはどんなシークレットが入りうるのか](https://hack.nikkei.com/blog/advent20261220/)** ([17 users](https://b.hatena.ne.jp/entry/s/hack.nikkei.com/blog/advent20261220/)) - Terraformの実行基盤に集まる機密情報を扱う。CI環境や状態管理のアクセス範囲を点検する際の参考になる。
- **[RTX 3060 12GB で Sync-Strata を実測：Qwen4 が4倍速の約100トークン/秒, 125B も約40](https://zenn.dev/bpf/articles/c226ce9dea6851)** ([16 users](https://b.hatena.ne.jp/entry/s/zenn.dev/bpf/articles/c226ce9dea6851)) - 12GB VRAMのPCでローカル推論を試した記録。独自形式のモデルとエンジンを使用し、llama.cppや元のStrataとは互換性がない点に注意したい。Zennにも同じ記事が掲載されている。

## Zenn

- **[ロボット未経験の機械学習エンジニアが、Claude Codeと実機を用いて車載コネクタを「カチッ」と差し込むまでの3日間（前編）](https://zenn.dev/exwzd/articles/20261219_claude_code_ur5e_connector_part1)** - 協働ロボットによるコネクタ挿入を題材に、タスクの概要、先行事例、選択した手法を紹介する前編。
- **[M5Stack との蜜月を目指して](https://zenn.dev/micchiebear/articles/58f75b779194bb)** - M5Stack CoreS3-Lite上で動く会話パートナーをTinyGoで開発した記録。画面表示と応答を備えた組み込みアプリの例として読める。
- **[Raspberry Pi Pico の動かし方](https://zenn.dev/megeton/articles/c534f700abf98d)** - macOSのArduino IDEでPico向けボード設定を行い、初回接続時のBOOTSEL操作を確認したメモ。

## Qiita

- **[V9968 TECH DEMO](https://qiita.com/renatus_xxxx/items/bbfa846e57a08b24c62f)** - V9968の機能を活用したテクニカルデモの開発記録。フィードの冒頭抜粋では、Windows上で手軽に試すためのセットアップが開発の出発点とされている。
- **[自作言語 Palanの紹介](https://qiita.com/tosyama/items/562ae3ac590a9738e2fd)** - シンプルさと安全性を目指す自作言語を紹介する。冒頭抜粋によると現在の動作環境はUbuntuに限られる。
- **[[React] react-hook-form の初期値設定について(defaultValues or values)](https://qiita.com/taki-umi/items/436217d1038a1a724e71)** - 学習記録アプリでの初期値設定につまずいた経験を基に、defaultValuesとvaluesを扱う。冒頭抜粋ではReact 19.2とreact-hook-form 7.90を使用している。

## AWS 新着

- **[SageMaker AI Inference Recommendations adds numeric performance targets](https://aws.amazon.com/about-aws/whats-new/2026/12/sagemaker-ai-performance-targets/)** (2026-12-18) - 推論構成の検討時に、p90レイテンシー、秒間リクエスト数、出力トークン当たりのコストなどの数値目標を指定できる。
- **[Amazon Connect Customer Global Resiliency now moves customer first callbacks to linked AWS Region during a region switch](https://aws.amazon.com/about-aws/whats-new/2026/12/connect-customer-global-resiliency-customer-first-callback)** (2026-12-18) - リージョン切り替え時、待機中のコールバック要求も連携先へ移動する。障害時の問い合わせ継続性を設計する際に確認したい。
- **[Amazon RDS for Db2 now supports CloudWatch Database Insights](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-rds-db2-cloudwatch-database-insights)** (2026-12-17) - データベース負荷、待機イベント、上位SQL、OSメトリクスを一画面で監視できる。
- **[Amazon Aurora DSQL now supports savepoints](https://aws.amazon.com/about-aws/whats-new/2026/12/aurora-dsql-savepoints/)** (2026-12-16) - PostgreSQLのSAVEPOINTなどに対応し、トランザクション全体をやり直さず一部分をロールバックできる。
- **[Amazon CloudWatch Logs subscription filters now support OpenTelemetry Protocol delivery](https://aws.amazon.com/about-aws/whats-new/2026/12/cloudwatch-logs-otlp-delivery/)** (2026-12-16) - サブスクリプションフィルターからHTTP経由でOTLPエンドポイントへログとトレースを直接配信できる。

## Lobsters

- **[Now you can change GNOME default terminal](https://blogs.gnome.org/ignapk/2026/12/07/flatpak-stf-finalizing-terminal-intent/)** (32pt) - GNOMEで既定の端末を変更するための仕組みを扱う。デスクトップ環境と端末アプリの連携に関心がある開発者向け。
- **[Brilliant Computer Chip Diné Weaving](http://www.righto.com/2026/12/navajo-chip-weaving-lm100.html)** (26pt) - 初期の集積回路とDinéの織物を結びつけ、半導体製造の歴史を紹介する。
- **[Progress on Fearless SIMD since v1.0](https://linebender.org/blog/progress-since-fearless-simd-1-0/)** (18pt) - Rust向けSIMDライブラリの1.0以降の進展を紹介する。ベクトル化を利用する性能重視のコードに関係する話題。
- **[Linear scan register allocation in Datalog](https://bernsteinbear.com/blog/lsra-datalog/)** (13pt) - コンパイラの線形走査レジスタ割り当てをDatalogで表現する話題。宣言的なルールで実装を考える題材になる。
- **[Ruby 4.1 Is the Most Memory Efficient Version of Ruby](https://railsatscale.com/2026-12-19-ruby-4-1-is-the-most-memory-efficient-version-of-ruby/)** (12pt) - Ruby 4.1のメモリー効率を扱う。アップグレード時には、自分のワークロードでもメモリー使用量を測定したい。

## dev.to

- **[I fired a burst of requests at DigitalOcean's new quota endpoint](https://dev.to/alexgeorgiev17/i-fired-a-burst-of-requests-at-digitaloceans-new-quota-endpoint-bbf)** - リソース上限を順次作成と同時リクエストで検証。著者の環境では、並列リクエスト時に上限を超える結果が観測されたとしている。
- **[Prompt Injection Evals — Six Models, One Boundary, Nothing Left the Company](https://dev.to/heyvaldemar/prompt-injection-evals-six-models-one-boundary-nothing-left-the-company-30n8)** - 小型モデル6種で隠れた指示への反応を評価した記録。モデルの挙動だけでなく、外部へのデータ送信境界も検討対象にしている。
- **[JavaScript Object.groupBy() in Production in 2026](https://dev.to/jsmanifest/javascript-objectgroupby-in-production-in-2026-replacing-lodash-groupby-and-what-the-edge-195m)** - LodashのgroupByを標準のObject.groupByに置き換える際の型やエッジケースを扱う。
- **[The ADK Hello World on a Laptop CPU, With Gemma 4 on a Cloud TPU](https://dev.to/gde/the-adk-hello-world-on-a-laptop-cpu-with-gemma-4-on-a-cloud-tpu-2ijk)** - ローカルCPU上のADKエージェントからCloud TPU上のvLLMにモデル呼び出しを送る構成を検証。著者は200セッションでの結果と所要時間を報告している。

## TechCrunch

取得できた候補はAIカテゴリの一部に限られ、他カテゴリの取得結果を保存できなかった。直近記事との重複と品質基準を適用した結果、新規候補は見つからなかった。

## Ars Technica

取得できた候補はtechnology-labの一部に限られ、他カテゴリの取得結果を保存できなかった。直近7日以内で未掲載の候補は次の1件。

- **[One of the most critical Windows vulnerabilities ever keeps getting hammered](https://arstechnica.com/security/2026/12/one-of-the-most-critical-windows-vulnerabilities-ever-keeps-getting-hammered/)** - WindowsのNemesIISを巡る攻撃が続いていることを報じる。該当環境の管理者はベンダーの対策情報と自組織の適用状況を確認したい。

## 注目トピック

認可トークンの保護、Terraform実行環境の機密情報、AIエージェントへの入力境界と、信頼境界をどう設計するかが複数の話題に共通する。ツールの挙動だけで安全性を判断せず、権限やデータの流れを併せて確認したい。

AWSでは推論性能目標、OTLP配信、データベース監視やセーブポイントなど、既存ワークロードの運用・設計に影響する機能が追加された。導入前に対象リージョンと利用条件を公式情報で確認したい。
