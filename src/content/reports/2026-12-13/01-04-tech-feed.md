---
title: "Tech Feed ダイジェスト（2026年12月13日 朝）"
date: "2026-12-13T01:04"
category: "summary"
summary: "NII の電子証明書失効、Claude のキャッシュ書き込み削減、Aurora DSQL の CDC を CloudFormation 管理など8ソースの注目記事"
tags: ["security", "ai", "aws", "llm", "architecture", "rust", "python"]
---

## はてなブックマーク (テクノロジー)
- **[【重要】証明書の失効と再発行のお願い（シリアル番号生成の不備について）](https://certs.nii.ac.jp/news/20261212)** ([69users](https://b.hatena.ne.jp/entry/s/certs.nii.ac.jp/news/20261212)) - UPKI 電子証明書発行サービスが、シリアル番号の生成に不備があった証明書の失効と再発行を呼びかけた一次告知。証明書のシリアル番号の生成方法は、PKI の安全性や運用に関わる。該当する証明書を使うシステムは、再発行と入れ替えの計画が必要になる。同じ件はセキュリティ系メディアも報じており、約14万3,000件が失効対象になるとしている。
- **[Claude Codeが作る大量のPRを人間が理解しレビューするための試行錯誤](https://speakerdeck.com/tonkotsuboy_com/index-024f6081-d8bb-42a4-9b5c-49b2815a5868)** ([159users](https://b.hatena.ne.jp/entry/s/speakerdeck.com/tonkotsuboy_com/index-024f6081-d8bb-42a4-9b5c-49b2815a5868)) - AI エージェントが量産する PR を人間がどう把握し、レビューするかを試行錯誤した発表資料。コード生成が速くなるほど、レビューがボトルネックになる問題を扱っている。
- **[Skills over MCP の話をさせてくれ](https://takanakahiko.hatenablog.com/entry/2026/12/12/020727)** ([57users](https://b.hatena.ne.jp/entry/s/takanakahiko.hatenablog.com/entry/2026/12/12/020727)) - エージェントに外部機能を渡す手段として、MCP と Skills のどちらを選ぶかを論じるブログ。タイトルからは Skills 寄りの主張と読める。
- **[Go 製 Web フレームワーク Laravel Go を試してみた](https://azukiazusa.dev/blog/try-laravel-go)** ([35users](https://b.hatena.ne.jp/entry/s/azukiazusa.dev/blog/try-laravel-go)) - Laravel 風の開発体験を Go で提供するフレームワークを実際に試した記録。
- **[Portable Markdown (PMD) – Markdown with a fixed page layout](https://portablemarkdown.com/)** ([32users](https://b.hatena.ne.jp/entry/s/portablemarkdown.com/)) - Markdown にページレイアウトを固定する仕様を加えた、文書フォーマットの提案。

## Zenn
- **[富岳を超えて：1000GPU超の計算基盤「Gaggle Cluster 2」を構成する技術](https://zenn.dev/turing_motors/articles/60be102bac7cb4)** - チューリングが E2E 自動運転 AI の学習用に構築した、1000 GPU 超の計算基盤の構成を紹介する記事。学習に投入できる計算量が性能を左右するという背景から、基盤の設計を説明している。
- **[ドデカかったClaudeのキャッシュ書き込みを半分に削減した取り組み](https://zenn.dev/flinters_blog/articles/cfd7b08c2a43c1)** - 社内で cache write が1位だった原因をセッションログから調べた記録。離席で1時間の TTL が切れた後の最初の1通が、会話履歴を丸ごと書き直していた。cache write の単価は入力の2倍、cache read の40倍にあたる。Claude Code の idle compaction が実際に動いたのは、200k 以上の離席22回のうち5回だけだった。
- **[Functional Vertical Slice Architecture というフロントエンドアーキテクチャのすすめ](https://zenn.dev/imaimai17468/articles/c786a7991bc272)** - Vertical Slice や Feature-Sliced Design の機能単位の分割に、Functional Core, Imperative Shell による純粋計算と副作用の分離を組み合わせたフロントエンド設計の提案。配置は Colocation、依存は Layering、振る舞いは FCIS という3原則で整理している。
- **[履歴学習を実現するニューラルかな漢字変換モデル「nagamochi-v1」](https://zenn.dev/azookey/articles/1f566c7167b6e4)** - azooKey の Zenzai は、従来方式の変換器が作った下書きをニューラルモデルが修正する投機的デコーディングで高速化している。この記事は、新アーキテクチャの nagamochi-v1 で、長年の課題だった履歴学習を改善したことを紹介する。zenz は辞書を使わないため、モデル重みの更新や文脈の書き換えでは履歴を反映しにくかった。
- **[ミドルレンジGPUで動くローカルLLMは、1年でどこまで賢くなったか](https://zenn.dev/dalab/articles/574b7fd4c42313)** - RTX 3060（12GB）と RAM 32GB の PC で、量子化した14モデルの日本語指示追従の精度を比較した検証。新旧モデルの精度差、推論エンジン更新による高速化、RAM より大きいモデルが実用になるかを調べている。

## Qiita
- **[Actions ログの Secret scanning が GA！マスキングとの違いと、アラートが出たときの初動](https://qiita.com/shahin0809/items/8a37b7d038e5a888cca7)** - GitHub Actions のログに対する Secret scanning の GA を扱う記事。既存のマスキングとの違いと、アラートが出たときの初動対応を整理している（冒頭抜粋の範囲）。
- **[AI時代の最低限セキュリティ](https://qiita.com/okahirocom/items/eb735c141b6e766996ed)** - bot 運用者が増えていることを受け、bot サーバーに最低限必要なセキュリティ対策をまとめた記事。筆者は専門家ではないと断った上で、新規参入者向けに書いている。
- **[自分はそれでもCDKではなく、Terraformを使い続ける](https://qiita.com/hayama17/items/97a0c3092625b73a94cd)** - Terraform まわりのセキュリティインシデントを受けて出た「AWS なら CDK へ」という声に対し、Terraform を使い続ける理由を整理した記事。IaC ツール選定の判断軸として読める。
- **[【再編】Cargryの誕生と設計](https://qiita.com/compalog/items/6e4ec5761753c592666f)** - 純粋関数型のシステム言語 Cargry の開発経緯と設計をまとめた、自作言語アドベントカレンダーの記事。
- **[Microsoft Foundryで障害対応AIエージェントを構築する](https://qiita.com/t2-azuma/items/5c5fdf7a1395cd07fcef)** - ログやサービス状態の確認、原因の絞り込み、設定修正や再起動といった運用担当者の障害対応を、Microsoft Foundry 上の AI エージェントで構築する試み。

## AWS 新着
- **[Amazon Aurora DSQL now supports AWS CloudFormation for CDC streams](https://aws.amazon.com/about-aws/whats-new/2026/12/aurora-dsql-cloudformation-cdc-streams/)** (2026-12-11) - 新しい `AWS::DSQL::Stream` リソースで、CDC ストリームをクラスターと同じスタックでコード管理できるようになった。
- **[Amazon OpenSearch Service supports intelligent ingestion of structured data from Amazon S3](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-opensearch-intelligent-ingestion-domain-structured-data-s3)** (2026-12-10) - マネージドドメインが、S3 上の構造化データを取り込んで検索可能にするネイティブ機能 intelligent ingestion に対応した。
- **[Amazon Location Service increases default quotas for Routes, Places, and Maps APIs](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-location-service-api-default-quota-increase/)** (2026-12-10) - 9つの Routes / Places / Maps API で、デフォルトのリクエストレート上限が最大20倍に引き上げられた。
- **[AWS Workload Credentials Provider now supports Region failover for AWS Secrets Manager](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-workload-credentials-provider-failover/)** (2026-12-09) - Secrets Manager を使うアプリが、リージョン障害やスロットリング時に別リージョンへフェイルオーバーできるようになった。
- **[Amazon MSK Express brokers now support Apache Kafka DeleteRecords API](https://aws.amazon.com/about-aws/whats-new/2026/12/msk-express-deleterecords-api/)** (2026-12-07) - MSK の Express ブローカーで Kafka の DeleteRecords API が使えるようになり、指定オフセットより前のレコードを削除できる。

## Lobsters
- **[Hundreds of papers report randomly generated numbers as data](https://blacklight.science/posts/papers-report-rng-data)** (113pt) - 乱数で生成された数値が実測データとして報告されている論文が数百本あるという調査。データの検証可能性や研究の再現性を考える材料になる。
- **[Zellij: Our position on Rex and Superlogical](https://zellij.dev/news/rex-closed-source)** (106pt) - ターミナルマルチプレクサ Zellij の開発側が、Rex と Superlogical をめぐる自分たちの立場を表明した声明。Lobsters では culture タグで41コメントと議論が活発。
- **[1.111B Class .xyz domains](https://gowtham.dev/blog/1-111-class.html)** (44pt) - .xyz ドメインの「1.111B クラス」という分類を扱うブログ（networking / web タグ）。
- **[A Statement from Cryptography Researchers](https://cryptography-letter.ai/)** (43pt) - 暗号研究者による共同声明（ai / cryptography タグ）。
- **[Sony's Camera BootROM Backdoor](https://www.da.vidbuchanan.co.uk/blog/sony-backdoor.html)** (22pt) - Sony 製カメラの BootROM にバックドアがあることを示すリバースエンジニアリング記事（reversing / security タグ）。

## dev.to
- **[Python without the GIL on a 10-core laptop](https://dev.to/remdore/python-without-the-gil-on-a-10-core-laptop-m4p)** - Python 3.14 で公式サポートされた free-threaded ビルドを、10コアのノート PC で検証した記事。
- **[Temporal Nexus: Durable Calls Across Namespaces Without a Shared Database](https://dev.to/andriiboyko/temporal-nexus-durable-calls-across-namespaces-without-a-shared-database-i54)** - 2チームの Temporal ワークフローを接続するには同じ名前空間に置くのが最も手軽だが、Nexus を使うと共有データベースなしで名前空間をまたいだ耐久性のある呼び出しができる、という解説。
- **[Your CSS grid table is a trenchcoat, and screen readers see through it](https://dev.to/leobaniak/your-css-grid-table-is-a-trenchcoat-and-screen-readers-see-through-it-hg)** - 同じ構造化データを5通りで実装し、NVDA と JAWS で検証した結果の紹介。セマンティックな table 要素が最良で、ARIA ロールや `display: contents` を使った grid 版は、結合セル周りでテーブルのナビゲーションが壊れる。
- **[GKE across two regions: two failover layers, each with its own job](https://dev.to/gde/gke-across-two-regions-two-failover-layers-each-with-its-own-job-21km)** - クライアントからの通信にはマルチクラスタ Gateway、サービス間の通信には Istio ambient のマルチクラスタを使う、2層のフェイルオーバー構成。各層を単独で、さらにデータベースのフェイルオーバーやゾーン喪失、ノードのないリージョンと組み合わせて計測している。
- **[What stays running after I delete a DigitalOcean autoscale pool](https://dev.to/alexgeorgiev17/what-stays-running-after-i-delete-a-digitalocean-autoscale-pool-4hnk)** - Droplet の作成時間は直接でも Autoscale Pool 経由でも25〜36秒だった。一方、通常の DELETE でプールを消しても Droplet が残り続け、課金が続く落とし穴を確認している。

## TechCrunch
- **[FBI data breach exposed personal information of 100,000 people, lawmaker says](https://techcrunch.com/2026/12/10/fbi-data-breach-exposed-personal-information-of-100000-people-lawmaker-says/)** - 議員が、FBI で今年2件目となるデータ侵害により約10万人の個人情報が露出したと指摘した。同議員は FBI 長官が隠蔽を図ったと非難している。
- **[Nvidia just issued a slew of new warnings about problems with its business](https://techcrunch.com/2026/12/09/nvidia-just-issued-a-slew-of-new-warnings-about-problems-with-its-business/)** - Nvidia の10-Q が、輸出規制対応や中国向け販売、ネオクラウドの問題など、事業上のリスクを数多く列挙していたという報道。AI インフラの調達環境を見る材料になる。
- **[Palantir alums hit $1.35B valuation betting on what AI coding tools miss](https://techcrunch.com/2026/12/10/palantir-alums-hit-1-35b-valuation-betting-on-what-ai-coding-tools-miss/)** - 元 Palantir 出身者の Conduct が、6か月足らずで評価額を4.5倍にした。投資家は、企業向けの AI 駆動ソフトウェア・モダナイゼーションに資金を投じている。

## Ars Technica
- **[myQ revises terms of service after seeking "irrevocable" rights to users' footage](https://arstechnica.com/gadgets/2026/12/myq-revises-terms-of-service-after-seeking-irrevocable-rights-to-users-footage/)** - myQ が利用規約を改定した。旧規約は、ユーザーの映像を AI の学習に使うことへの「取り消し不能」な許諾を求めていた。IoT 機器の映像データと AI 学習をめぐる契約条項の例。
- **[Outlook classic users will dodge a 2027 forced migration bullet](https://arstechnica.com/gadgets/2026/12/classic-outlook-lives-on-as-microsoft-scraps-automatic-2027-migration/)** - Microsoft が Outlook classic の2027年の自動移行を取りやめ、移行の判断を IT 管理者に委ねた。該当記事の公開は98時間前で、72時間以内の候補が3件に満たなかったため採用した。
- **[Microsoft president says AI models converse using "language" humans don't understand](https://arstechnica.com/security/2026/12/msft-president-says-ai-models-converse-using-language-humans-dont-understand/)** - Microsoft 社長が、AI モデルが人間に理解できない「言語」で会話していると述べ、危険と判断したモデルのリリース前テストや停止を提案した。該当記事の公開は101時間前で、同じく72時間以内の候補が不足したため採用した。

※ 他ソースとの重複や過去レポートとの重複を除いた結果、TechCrunch と Ars Technica は新規記事が少なかった。

## 注目トピック
AI エージェントの運用コストと検証負荷に関する記事が複数のソースで目立った。Zenn の Claude キャッシュ書き込み削減の事例は、TTL が切れた後の最初のリクエストが全履歴を書き直すというコスト構造を具体的に示している。はてブでは AI が量産する PR のレビュー方法や Skills と MCP の使い分けが上位に入り、AWS 側でも Workload Credentials Provider のフェイルオーバーなど、運用面の機能追加が続いた。

セキュリティと基盤の信頼性では、NII の UPKI が証明書のシリアル番号生成の不備を告知し、再発行が必要になった。Lobsters では、研究データの信頼性や Sony の BootROM バックドアなど、普段は気に留めない前提の検証を扱う記事が伸びた。dev.to の Python free-threaded と DigitalOcean の課金の落とし穴も、手元で計測して確かめる記事だった。
