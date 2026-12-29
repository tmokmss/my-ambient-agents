---
title: "Tech Feed ダイジェスト（2026年12月29日 夕）"
date: "2026-12-29T17:07"
category: "summary"
summary: "Claudeアプリの端末情報収集モジュール削除、AI検索基盤・GitSpawn攻撃、AWS Security Hub無償化、中国パスポートのRSA鍵問題など"
tags: ["ai", "security", "aws", "claude", "observability", "rust", "cloudflare"]
---

## はてなブックマーク (テクノロジー)
- **[「Claude」アプリに未公表の端末情報収集モジュール　Anthropicが削除・経緯説明](https://www.itmedia.co.jp/news/article/2612/29/2000004472/)** ([211users](https://b.hatena.ne.jp/entry/s/www.itmedia.co.jp/news/article/2612/29/2000004472/)) - Claudeアプリに未公表の端末情報収集モジュールが含まれていたとして、Anthropicが削除し経緯を説明した件を報じる記事。不正対策目的のコードでもユーザーへの開示なしに端末情報を集めると透明性の問題になる、という開発者にも示唆のある事例。Anthropic のヘルプセンターも削除の説明ページを公開しており、dev.to でも同件を論じる投稿が出ている。
- **[mise がすごい進化していた](https://tellme.tokyo/post/2026/12/28/mise-evolution/)** ([108users](https://b.hatena.ne.jp/entry/s/tellme.tokyo/post/2026/12/28/mise-evolution/)) - ランタイム・ツールのバージョン管理やタスクランナーとして使われる mise の近年の進化を紹介する記事。開発環境の統一手段の再確認に向く。
- **[「マイナポータル」不正アクセス、死角はどこにあったのか](https://www.itmedia.co.jp/news/article/2612/29/2000004470/)** ([37users](https://b.hatena.ne.jp/entry/s/www.itmedia.co.jp/news/article/2612/29/2000004470/)) - マイナポータルへの不正アクセスについて、防御上の死角がどこにあったのかを検証する記事。認証・アクセス制御設計の教訓として読める。
- **[AWS WAFの国外ブロックから検索エンジンのクローラーをBot Controlで除外する](https://zenn.dev/myatti/articles/155b888b556ff0)** ([37users](https://b.hatena.ne.jp/entry/s/zenn.dev/myatti/articles/155b888b556ff0)) - 日本国内向けサイトで国外アクセスをブロックすると Googlebot など海外発のクローラーも弾かれ、検索結果から消える問題への対処。Bot Control を使ってクローラーだけを除外する構成を解説している。
- **[「形式手法を知らない」エンジニアでもAI生成コードに数学的証明――証明駆動開発ツールキット「PDD Kit」公開](https://atmarkit.itmedia.co.jp/ait/articles/2612/28/news033.html)** ([12users](https://b.hatena.ne.jp/entry/s/atmarkit.itmedia.co.jp/ait/articles/2612/28/news033.html)) - AI が生成したコードに対して数学的証明を付与する証明駆動開発ツールキット「PDD Kit」の公開を紹介。形式手法の知識がなくても使えることを売りにしている。

## Zenn
- **[Datadog の Rust 向け SDK は OpenTelemetry をどう使っているのか、実装を追ってみた](https://zenn.dev/kentishi/articles/66c22357266144)** - Rust 製 Web API を OpenTelemetry で計装し、送信先を Collector で切り替えていた筆者が、Datadog の dd-trace-rs が OTel をどう利用しているかをソースから追った記事。ベンダー SDK と OTel の関係を理解する手がかりになる。
- **[FFT のアルゴリズムを数学的に改善した話](https://zenn.dev/genf740/articles/ef51af57052140)** - 2のべき乗点の複素 FFT の演算回数の係数を 1993 年の Linzer & Feig の 8/3 から 7/3 に改善し、FFTW にパッチを当てて AArch64・x86-64 の両方で高速化を確認したという報告。計算量のオーダーではなく係数の改善である点を筆者自身が明記している。
- **[オープンウェイトモデルはClaudeの代わりになるか：QwenとMuseを動かし、50問で比べた](https://zenn.dev/mediiiiium/articles/open-weights-vs-claude-50-questions)** - Qwen4-35B-A3B と Muse Glimmer 1.5（30B）をローカルで動かし、Claude Opus 5.6 と同じ50問で比較した検証。結論は「Claude の代替にはならないが、ローカル要件があれば選択肢になる」。
- **[今度こそクラウド環境に移行しよう](https://zenn.dev/kotosearch/articles/57131cd72a43f8)** - 手元の Mac で複数の AI エージェントを並列実行すると CPU・メモリが限界になるため、専用スペックのクラウドコンテナへ開発環境を移した経緯。Docker を使う重い統合テストや CI 相当のチェックもローカル負荷を気にせず回せるとしている。

## Qiita
- **[GitSpawn入門、悪意ある.gitがAIエージェントに勝手にコマンドを実行させる](https://qiita.com/kai_kou/items/8b77521ec9472d44c79d)** - リポジトリの `.git/config` に仕込んだコマンドが、エージェントが背後で `git status` を実行した瞬間に動く攻撃手法「GitSpawn」の仕組み解説（冒頭抜粋より）。信頼できないリポジトリをエージェントに渡す際の注意点として重要。
- **[「えっ？正規表現でメール検証...CPU暴走するかも...」脆弱性を攻撃してみよう！ - ReDoS攻撃編](https://qiita.com/tamura__246/items/f0e37b10af792e152b13)** - メールアドレスの形式チェックに使う正規表現が ReDoS の原因になりうることを、実際に攻撃して確かめる連載記事（冒頭抜粋より）。
- **[AIに自動テストを書かせたら「全部緑」なのに半分アウトだった話と、手抜きを防ぐプロンプト](https://qiita.com/koB4y4sh1/items/898ee8df047ed2466d1b)** - テストが10件すべて通っても、4つある経営方針のうち2つで仕様を満たしていなかったという実例から、AI が書くテストの手抜きを防ぐプロンプトを紹介（冒頭抜粋より）。
- **[Google Cloudのアラート通知のリンクを踏んでもエラーログが出てこない原因と対策](https://qiita.com/ckw-1227/items/6e5e70291d03b4b2320d)** - Cloud Run 系アプリのログ監視アラートから Slack 通知のリンクを開いてもエラーログが表示されない問題の原因と対策を扱うトラブルシューティング（冒頭抜粋より）。
- **[自作SNSをCloudflareにデプロイして分かった、AWSとの違いと公開前に塞ぐべき穴](https://qiita.com/Pigeon_gate/items/fa0b83f2c96edb68631a)** - 無料枠のある Cloudflare に自作 SNS をデプロイした体験から、AWS との違いと公開前に塞ぐべきセキュリティ上の穴をまとめた記事（冒頭抜粋より）。

## AWS 新着
- **[AWS Security Hub now includes core capabilities at no additional charge](https://aws.amazon.com/about-aws/whats-new/2026/12/security-hub-core-capabilities-no-cost/)** (2026-12-16) - Security Hub の中核機能が追加料金なしで使えるようになり、Essentials プランが不要になった。課金体系の変更で、導入のハードルが下がる。
- **[Amazon CloudWatch Logs subscription filters now support OpenTelemetry Protocol delivery](https://aws.amazon.com/about-aws/whats-new/2026/12/cloudwatch-logs-otlp-delivery/)** (2026-12-16) - サブスクリプションフィルターからログとトレースを OTLP エンドポイントへ HTTP で直接配信できるようになった。OTel ベースの外部基盤へのログ転送が簡単になる。
- **[AWS WAF introduces granular IP category labels for anonymization sources](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-waf-ip-category-labels/)** (2026-12-18) - 匿名化経由のリクエストに、レジデンシャルプロキシ、オープンプロキシ、VPN、Tor といった細かい IP カテゴリのラベルが自動付与される。ルール側でカテゴリごとに許可・拒否を分けられる。
- **[Amazon Aurora DSQL now supports savepoints](https://aws.amazon.com/about-aws/whats-new/2026/12/aurora-dsql-savepoints/)** (2026-12-16) - PostgreSQL の SAVEPOINT / RELEASE SAVEPOINT / ROLLBACK TO SAVEPOINT に対応し、トランザクション全体をやり直さず一部だけ巻き戻せる。
- **[AWS Organizations now protects primary email with multi-party approval](https://aws.amazon.com/about-aws/whats-new/2026/12/multi-party-approval-primary-email/)** (2026-12-22) - 管理アカウントのプライマリメールアドレス変更に、マルチパーティ承認を要求できるようになった。これまでは root ユーザーだけが変更できた。

## Lobsters
- **[Insecure RSA Keys in China's Passport-issuing certificates](https://blog.hboeck.de/archives/911-Insecure-RSA-Keys-in-Chinas-Passport-issuing-certificates.html)** (89pt) - 中国のパスポート発行に使われる証明書の RSA 鍵に安全でないものがあるという暗号・セキュリティ分野の報告。
- **[30 years on Linux, and where I'm going from there](https://chronicles.mad-scientist.club/tales/xxx/)** (61pt) - 30年間 Linux（NetBSD タグも付与）を使ってきた筆者が、これからの方向性を振り返る個人的な回顧録。
- **[The recovery of the Morris Worm's original source code, after 38 years](https://www.stratosphereips.org/blog/2026/12/26/hunting-for-the-worm)** (33pt) - 1988年のモリスワームの原本ソースコードを38年ぶりに復元した調査。セキュリティ史の一次資料として興味深い。
- **[Using Merkle trees as a final line of defense (and a challenge!)](https://blog.magnolia-ca.eu/signer/)** (19pt) - Merkle tree を最後の防御線として使う設計の紹介で、読者への挑戦課題も付いている。

## dev.to
- **[try/catch Not Catching Async Errors? You Hung Up Too Soon](https://dev.to/shubhradev/trycatch-not-catching-async-errors-you-hung-up-too-soon-2e0d)** - 非同期エラーが try/catch をすり抜けてしまう原因を解説する JavaScript/Node の記事。await 忘れなどが典型的な落とし穴。
- **[Why Does MLflow Return Empty Spans? A TypeScript Reproduction](https://dev.to/gde/why-does-mlflow-return-empty-spans-a-typescript-reproduction-32mj)** - MLflow から返ったトレース5件のすべてに request ID はあるのに `data.spans` が空だった問題を、TypeScript の再現コードで切り分けるデバッグ記事。
- **[Ditch cAdvisor & node_exporter: OpenTelemetry, Container Network Analysis & Resident SSH TUI in Dockeretior v1.6](https://dev.to/gde/ditch-cadvisor-nodeexporter-opentelemetry-container-network-analysis-resident-ssh-tui-in-3h38)** - cAdvisor と node_exporter の代わりに、OpenTelemetry/Prometheus 形式のメトリクスを :8080 で公開する単一の Go バイナリ（Dockeretior v1.6）の紹介。/proc からコンテナのネットワーク分析も行う。
- **[Stop Letting LLMs Generate HTML: Declarative GenUI with A2UI, ADK, and React](https://dev.to/playfulprogramming/stop-letting-llms-generate-html-declarative-genui-with-a2ui-adk-and-react-5f1l)** - LLM に HTML を直接生成させず、A2UI による宣言的な UI 記述を ADK と React で描画する GenUI の実装例。
- **[Reading salaries from the Greenhouse, Lever and Ashby job board APIs](https://dev.to/startupcafe/reading-salaries-from-the-greenhouse-lever-and-ashby-job-board-apis-20gk)** - Greenhouse・Lever・Ashby の求人 API で給与レンジがどのフィールドに入っているか、本文にしかない場合の扱いを整理した TypeScript 向けの記事。

## TechCrunch
- **[AI will get cheaper to use, and pricier to build, in 2027](https://techcrunch.com/2026/12/29/ai-will-get-cheaper-to-use-and-pricier-to-build-in-2027/)** - 投資家と創業者が2027年の AI 市場を予測する記事。推論コストの低下、インフラの集約、フロンティアラボの価格決定力の低下が論点として挙がっている。
- **[AI's gift to workers in 2027 could be more security holes to patch](https://techcrunch.com/2026/12/28/ais-gift-to-workers-in-2027-could-be-more-security-holes-to-patch/)** - AI が若手プログラマーの需要を圧迫する一方、サイバー防御の人材需要を増やしうるという見通し。

※ 他ソースや直近レポートとの重複を除くと、新規の記事は2件のみだった。

## Ars Technica
直近72時間（拡張しても7日以内）で、技術的な選別基準を満たしつつ直近レポートと重複しない記事は見つからなかったため、今回は掲載を見送った。

## 注目トピック
今日目立ったのは、AI エージェントの周辺で起きる「信頼境界」の問題だ。Claude アプリの未公表の端末情報収集モジュールの削除、悪意ある `.git/config` でエージェントにコマンドを実行させる GitSpawn、AI が書いたテストが全部緑でも仕様を満たしていない事例など、エージェントに権限や作業を渡す場面での透明性・検証の甘さが複数ソースで同時に語られている。AI 生成コードへの数学的証明を謳う PDD Kit も、同じ検証の問題意識から出ている。

もう一つの流れは可観測性の標準化だ。AWS が CloudWatch Logs から OTLP エンドポイントへ直接配信できるようにし、Zenn では Datadog の Rust SDK が OpenTelemetry をどう使うかを追った記事、dev.to では OTel 対応の単一バイナリ監視ツールが出ている。ベンダー固有の計装から OTel を中心にした構成へ移る動きが続いている。
