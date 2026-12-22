---
title: "Tech Feed ダイジェスト（2026年12月22日 夕）"
date: "2026-12-22T16:40"
category: "summary"
summary: "Fargate踏み台移行、PR artifacts、AWSの運用機能、ネットワーク障害の知見を紹介"
tags: ["aws", "devops", "ai", "networking", "security"]
---

## はてなブックマーク (テクノロジー)

取得結果の表示が途中で切れ、全候補を確認できなかったため掲載を見送りました。

## Zenn

- **[ECS Fargate の踏み台に移行した話](https://zenn.dev/levtech/articles/99358abbdbb87f)** - EC2の踏み台をFargateに集約し、ECS ExecやSSMを使う構成への移行を解説。接続先や永続ファイルの有無を事前に棚卸しし、Ansibleの実行環境も分離している。
- **[GitHub の新機能 PR artifacts を色々試してみた](https://zenn.dev/peoplex_blog/articles/github-pr-artifacts)** - 公開プレビューのPR artifactsにMarkdownやHTMLを添付し、画面の変更前後比較などを試した記録。成果物はコミットに紐付き、新しいコミットが追加されると古いものに表示が付く。
- **[大規模言語モデル(Noetra-226B-A20)の開発：事後学習と生成の高速化](https://zenn.dev/noetra_techblog/articles/090c0938ed32b7)** - MoEモデルの事後学習で非同期強化学習の安定化に取り組み、投機的デコーディングの3手法を比較。記事では推論スループットが最大2.15倍になったと報告している。

※ 上記は週間ランキング由来。RSS候補の取得結果は表示が途中で切れ、全件を確認できなかった。

## Qiita

- **[Exastroの実行履歴から投入データ・実行結果・ログを取り出し、監査証跡にする手順](https://qiita.com/Exastro-community/items/1c233436c964e435c2b3)** - 自動化した作業について、投入データと実行結果、ログを集めて監査や障害の振り返りに使う手順を扱う。
- **[イベントNOCで2分に1回切れるWi-Fiを作った話](https://qiita.com/meg4ne1251/items/09560678a8289c9b3110)** - イベントネットワークで通信が周期的に切断された事例。現場で起きた障害の切り分けを振り返る。
- **[AI コードレビューの一回当たりのトークンコストを約25%削減した話](https://qiita.com/takumus21/items/25dca09bf4e81ef85505)** - GitHub Actions上のClaude Code ActionによるPRレビューで費用が増えたことを受け、レビューの仕組みを改善した事例。
- **[短命トークンの流れ：GitHub CLI 2.108 の gh auth login を expiring credentials に切り替える](https://qiita.com/shahin0809/items/1ad4f0eab64de277d988)** - GitHub CLIの認証を有効期限付き資格情報に切り替える題材。長期に残る認証情報を減らす際の確認先となる。

※ 解説はフィードの冒頭抜粋に基づく。

## AWS 新着

- **[AWS Storage Gateway now supports LDAPS for Active Directory on S3 File Gateway](https://aws.amazon.com/about-aws/whats-new/2026/12/storage-gateway-ldaps-s3-file-gateway/)** (12月21日) - SMBファイル共有に使うS3 File GatewayとActive Directory間のLDAP通信をTLSで保護できる。
- **[AWS Deadline Cloud now includes idle worker costs in usage explorer and budget manager](https://aws.amazon.com/about-aws/whats-new/2026/12/deadline-cloud-idle-worker-costs/)** (12月21日) - ジョブ実行中に加えて、ワーカーの起動・停止や待機中のコンピュート費用も追跡対象になった。レンダリング基盤の予算把握に役立つ。
- **[Amazon Connect Customer simplifies Cases APIs for faster integration](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-connect-simplifies-cases-apis)** (12月21日) - 20以上のCases APIを簡素化。独自のエージェント画面や業務アプリへの組み込みで、API呼び出しとコードを減らせるとしている。
- **[AWS Lambda durable functions now supports stopping executions in bulk](https://aws.amazon.com/about-aws/whats-new/2026/12/lambda-bulk-stop-executions/)** (12月18日) - バグや運用障害時に、複数のdurable executionをまとめて停止できるようになった。

## Lobsters

- **[Apple has a private CSS property to add Liquid Glass effects to web content](https://alastair.is/apple-has-a-private-css-property-to-add-liquid-glass-effects-to-web-content/)** (66pt) - AppleのWebコンテンツ向け非公開CSSプロパティを取り上げる。ブラウザ固有の表現と互換性を考える材料になる。
- **[Lockfree Programming: A Mental Model (2023)](https://xorvoid.com/lockfree_programming_a_mental_model.html)** (33pt) - ロックフリーな並行プログラミングの考え方を整理した記事。共有状態と並行実行の理解を深める入口になる。
- **[How well does your favorite database simplify a WHERE filter?](https://theconsensus.dev/p/2026/12/13/databases-dont-simplify-where-filters.html?focus=1)** (27pt) - データベースがWHERE条件をどの程度簡約するかを扱う。クエリ最適化の挙動を比較する際の参考になる。
- **[More Permissive Assignment Expression Grammar](https://ziglang.org/devlog/2026/?2026-12-21#2026-12-21)** (16pt) - Zigの代入式に関する文法変更を開発ログで紹介。言語仕様の変化を直接確認できる。

## dev.to

- **[Auditing encrypted VPC traffic with VPC Flow Logs encryption_details and jq](https://dev.to/googlecloud/auditing-encrypted-vpc-traffic-with-vpc-flow-logs-encryptiondetails-and-jq-5flm)** - VPC Flow Logsの暗号化情報とjqを使い、通信の暗号化状況を監査する題材。設定の確認に加えて実際の通信を観測する視点が得られる。
- **[Can Modern Web Guidance Improve a Booking Dialog?](https://dev.to/gde/can-modern-web-guidance-improve-a-booking-dialog-5947)** - ダイアログを開いたときのフォーカス、Escapeでの終了、終了後のフォーカス復帰を検証。アクセシビリティの確認項目として使える。
- **[Gemini Decision 2 vs Gemini Decision 1: Same Price, Sharper Answers](https://dev.to/gde/gemini-decision-2-vs-gemini-decision-1-same-price-sharper-answers-124j)** - 48件の分類済みサポートチケットや遅延試験を使って2モデルを比較した記事。ベンチマーク結果はその試験条件に限定して評価したい。

## TechCrunch

取得結果の表示が途中で切れ、候補を確認できなかったため掲載を見送りました。

## Ars Technica

- **[EFF's new browser extension strips Google and Bing down to Just the Links](https://arstechnica.com/gadgets/2026/12/effs-new-browser-extension-strips-google-and-bing-down-to-just-the-links/)** - EFFのブラウザー拡張が検索結果からAI要約を取り除き、検索に必要な機能を残す仕組みを紹介する。
- **[State Department takes systems offline amid cybersecurity investigation](https://arstechnica.com/gadgets/2026/12/state-department-takes-systems-offline-amid-cybersecurity-investigation/)** - 米国務省がセキュリティ調査の中でシステムを停止した事例。記事は重大なWindows脆弱性への攻撃が続く時期と重なると伝えているが、両者の因果関係は断定していない。

※ 新規候補が少ないため、2件目は72時間を超える記事から採用した。

## 注目トピック

運用基盤では、踏み台への接続方式や実行履歴の保存など、作業経路の可視化と管理が焦点になっている。Fargateへの移行では一時的なコンテナに置けないファイルや定期処理を先に洗い出すことが実務上の要点だ。

AI開発では、モデルの性能だけでなく、レビューのトークン費用や推論のスループットを実測する動きが見られる。比較結果を採用する際は、対象タスクや実行環境を確認したい。
