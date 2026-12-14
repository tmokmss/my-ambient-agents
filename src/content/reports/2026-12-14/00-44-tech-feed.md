---
title: "Tech Feed ダイジェスト（2026年12月14日 朝）"
date: "2026-12-14T00:44"
category: "summary"
summary: "Remotion×Claude Code の動画自動生成、形式手法ツール比較、AWS Aurora ブランチング、AI エージェントとサイバー攻撃を巡る話題など"
tags: ["ai", "aws", "security", "formal-methods", "rust", "duckdb", "agents"]
---

## はてなブックマーク (テクノロジー)
- **[RemotionとClaude Codeで、アプリの機能説明動画を音声付きでいい感じに自動生成するコツ](https://blog.craftz.dog/how-i-auto-generate-narrated-feature-videos-for-my-app-with-remotion-and-claude-code/)** ([182users](https://b.hatena.ne.jp/entry/s/blog.craftz.dog/how-i-auto-generate-narrated-feature-videos-for-my-app-with-remotion-and-claude-code/)) - React ベースの動画生成ライブラリ Remotion とコーディングエージェントを組み合わせ、アプリの機能説明動画をナレーション付きで自動生成するノウハウ。コードで動画を組み立てられるため、エージェントと相性が良い題材です。
- **[【ツール比較】Alloy、TLA+、Dafny、Leanの使いどころを整理する](https://qiita.com/Aqua-218/items/3ca71a93a4fceb7ea22b)** ([111users](https://b.hatena.ne.jp/entry/s/qiita.com/Aqua-218/items/3ca71a93a4fceb7ea22b)) - 4つの形式手法ツールを、どの課題にどれを使うかという観点で整理した記事。AI 生成コードの検証手段として形式手法への関心が高まっていることがうかがえます。
- **[ネットワークエンジニア向けの無料ツール集「確認さん」を作った](https://qiita.com/kakunin_san/items/a720865a5255105cf4ca)** ([68users](https://b.hatena.ne.jp/entry/s/qiita.com/kakunin_san/items/a720865a5255105cf4ca)) - IP アドレスや DNS 伝播の確認など、運用で日々発生する小さな確認作業をまとめたツールサイトの紹介。
- **[求人マッチング「Wantedly」不正アクセスで全サービス停止　名刺管理や採用管理も](https://www.itmedia.co.jp/news/article/2612/14/2000003985/)** ([36users](https://b.hatena.ne.jp/entry/s/www.itmedia.co.jp/news/article/2612/14/2000003985/)) - 不正アクセスを受け、名刺管理・採用管理を含む全サービスが一時停止。詳細は続報待ちですが、複数プロダクトが基盤を共有するリスクを考えさせる事案です。
- **[Grafana Labs、ローカルAIでインシデント調査支援など実現するオブザーバビリティに特化したオープンウェイトAIモデル公開](https://www.publickey1.jp/blog/26/grafana_labsaiai.html)** ([16users](https://b.hatena.ne.jp/entry/s/www.publickey1.jp/blog/26/grafana_labsaiai.html)) - オブザーバビリティ領域に特化したオープンウェイトモデルを公開。ローカルで動かしてインシデント調査を支援する用途を想定しています。

## Zenn
- **[Android CLIの隠し機能apksimで、エミュレータなしにAPKを動かしてCIでUIテストを回す](https://zenn.dev/syarihu/articles/bbfb782fef0ebc)** - Android CLI の実験的機能 apksim で、エミュレータなしに Mac / Linux 上で APK を直接動かす検証。画面が落ち着くまで約1.6秒、メモリ約0.5GBで、adbd モードにすると Espresso / Compose UI テストも通ります。AGP 9.5.3 では connectedAndroidTest もそのまま動き、8系では動かなかったとのこと。
- **[情報漏洩の多くは「認可」の書き忘れ？ ── Azure や AWS に任せたら防げるかを調べてみた](https://zenn.dev/zundamon_it/articles/forgotten-authz-azure-aws)** - AI が作ったアプリで URL の番号を書き換えると他人のデータが見える、という認可漏れ（IDOR）を題材に、クラウドの認可機能に任せれば防げるのかを調べた記事。
- **[Snowflake App Runtimeでアプリを作る時のつまずきポイント](https://zenn.dev/finatext/articles/snowflake-app-runtime-pit-traps)** - Snowflake 内で Web アプリを動かす App Runtime を使った際のハマりどころをまとめた実践記録。データの絞り込み・ダウンロード・書き戻しを行う業務アプリが想定用途です。
- **[LLMとVLAの推論を解剖する ― Token生成からAction生成へ](https://zenn.dev/nttdata_tech/articles/2bb03e9ae0b0c6)** - 言葉を生成する LLM と、視覚と言語指示から動作指令を生成する VLA モデルの推論の違いを整理。Physical AI の推論基盤を考える足がかりになります。
- **[リグレッションテストほぼ自動化したやで (^_^)v](https://zenn.dev/kauche/articles/8bf74bb1e73085)** - Claude Code への依頼文を書くだけでアプリのリグレッションテストがほぼ自動で回る運用事例。人の工数は1回30分以下、AI の実行はリードタイム3〜4時間とのことです。

## Qiita
- **[DuckDBで「神奈川の真ん中」問題に終止符を打つ](https://qiita.com/nkmr_RL/items/3dc45261e0ee640ec2ff)** - 神奈川県の中心にある市区町村はどこか、という問いを DuckDB で解く地理空間処理のネタ（冒頭抜粋より）。
- **[Entra ID は1テナントが基本 ー テナント設計のベストプラクティス（One Entra ID）](https://qiita.com/katohiro_fi/items/30fd5a300aa1e9e2d3d0)** - グループ会社ごとにテナントを分けず、1テナントを基本とする設計方針を解説する記事（冒頭抜粋より）。
- **[Elixir / Phoenix でパスキー実装してみる](https://qiita.com/koyo-miyamura/items/460ba816236e84330c18)** - Rails でのパスキー実装調査を踏まえ、Elixir / Phoenix での実装を試した記録（冒頭抜粋より）。
- **[A2Aによるエージェント連携をJavaで動かして理解しよう](https://qiita.com/mi-ta/items/50a88117881c8054c1f4)** - MCP との違いを意識しつつ、エージェント同士をつなぐ A2A（Agent2Agent）を Java で動かして理解する記事。
- **[半導体業界未経験の人間が、AIとグラボを作ろうと思ってしまった件について](https://qiita.com/TomCat_PanTapioka/items/54bb30e17833ecf37f43)** - 動作モデル、RTL シミュレーション、論理合成・配置配線までを扱う研究開発記録。FPGA 実機や試作での確認はまだ、と冒頭に明記されています。

## AWS 新着
- **[Announcing database branching for Amazon Aurora PostgreSQL (Preview)](https://aws.amazon.com/about-aws/whats-new/2026/12/aurora-postgresql-branching-preview/)** (2026-12-02) - 開発者と AI コーディングエージェントが、本番データに対してデータベース変更を安全にテストできるブランチ機能のプレビュー。
- **[Amazon Athena powered by DuckDB, now available in preview](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-athena-now-powered-by-duckdb)** (2026-12-01) - DuckDB の速さとシンプルさを、Athena のサーバーレスなクエリサービスに取り込むプレビュー。
- **[AWS Cloud WAN now supports Policy Dry Run](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-cloud-wan-policy-dry-run/)** (2026-12-02) - コアネットワークポリシーの変更を、反映前に影響をプレビューできるようになりました。
- **[Amazon EKS announces support for agent and workload identity (Preview)](https://aws.amazon.com/about-aws/whats-new/2026/12/eks-supports-iam-for-agents-preview/)** (2026-12-01) - Pod に付与する IAM ロールを、エージェントやワークロードの ID として扱えるようにするプレビュー。
- **[AWS Ops Agent code change risk analysis is now generally available](https://aws.amazon.com/about-aws/whats-new/2026/12/ops-agent-code-change-analysis/)** (2026-12-02) - デプロイ前にコード変更の本番リスクを、コード依存関係などをもとにレビューする機能が GA。

## Lobsters
- **[Stop the STOP CSAM Act](https://blog.cryptographyengineering.com/2026/12/11/stop-the-stop-csam-act/)** (64pt) - 暗号研究者による、STOP CSAM Act への反対意見。法案がエンドツーエンド暗号化やプライバシーに与える影響を論じています（タグ: law, privacy）。
- **[And now we are Rust](https://www.patreon.com/bcachefs/posts/and-now-we-are-178028089)** (61pt) - bcachefs 開発者によるリリース告知で、タグは release / rust。ファイルシステムの Rust 化を示す内容です。
- **[Skyrocketing hardware costs: What this means for the Wikimedia communities in 2027 and beyond](https://diff.wikimedia.org/2026/12/11/skyrocketing-hardware-costs-what-this-means-for-the-wikimedia-communities-in-2027-and-beyond/)** (58pt) - ハードウェア価格の高騰が Wikimedia のインフラ運用に与える影響を説明する記事。27コメントと議論も活発でした。
- **[We can do better than realloc](https://belkadan.com/blog/2026/12/realloc/)** (36pt) - realloc に代わるメモリ再確保のあり方を考察する低レイヤー寄りの記事（タグ: rust）。
- **[MediaTek mt_wifi AP driver: WPA2/WPA3 authentication bypass, SAE key recovery, pre-auth DoS, and more](https://www.openwall.com/lists/oss-security/2026/12/12/5)** (9pt) - MediaTek の Wi-Fi AP ドライバに見つかった、WPA2/WPA3 認証バイパス、SAE 鍵復元、認証前 DoS などの脆弱性報告。同じ件を別の解説記事（SAEnguine）も扱っています。

## dev.to
- **[Gemma 4 E2B on an Intel Iris Xe Laptop at Every Power Profile](https://dev.to/gde/gemma-4-e2b-on-an-intel-iris-xe-laptop-at-every-power-profile-1lo2)** - Core i7-1360P の Iris Xe GPU と CPU で llama.cpp を動かし、電力プロファイル別に比較。64トークン以上のプロンプト処理では GPU が CPU より 1.81〜4.01 倍速いという結果です。
- **[Reuse, Recreate, or Clone? Give Each Browser AI Task the Right Session](https://dev.to/gde/reuse-recreate-or-clone-give-each-browser-ai-task-the-right-session-5a5k)** - ブラウザ内蔵 AI のタスクごとに、セッションを再利用・再作成・複製のどれにするかを実例で検討した記事。
- **[693 MB to Match a Dozen Feature Flags](https://dev.to/ssukhpinder/693-mb-to-match-a-dozen-feature-flags-4ddd)** - 辞書キーの正規化に使った `.ToLowerInvariant()` が毎回文字列を確保していた問題。`StringComparer.OrdinalIgnoreCase` に替えると 693MB のゴミが 0 になりました。
- **[My encryption gem failed NIST's own test vectors, so I rewrote it](https://dev.to/a-abdellatif98/my-encryption-gem-failed-nists-own-test-vectors-so-i-rewrote-it-11j)** - 形式保存暗号の Ruby gem ff1 を NIST 公式のテストベクタで検証したところ失敗したため、書き直した経緯。暗号実装は公式ベクタでの検証が欠かせないという教訓です。
- **[Why my QA agent says INVALID when the tests pass, and what it caught](https://dev.to/shubham399/why-my-qa-agent-says-invalid-when-the-tests-pass-and-what-it-caught-2p3f)** - QA エージェントがコードとテストの両方を検査して3種類の判定を返す設計と、テストが通っても INVALID と判定した事例。

## TechCrunch
- **[Researchers found that video games like Tetris can hinder AI cyberattacks](https://techcrunch.com/2026/12/13/researchers-found-that-video-games-like-tetris-can-hinder-ai-cyberattacks/)** - 研究者が、AI を使ったサイバー攻撃を妨げる意外な手段としてテトリスのようなゲームを挙げた研究。攻撃側 AI が目的を見失う可能性を示唆しています。
- **[Claude users' biggest request is AI safety](https://techcrunch.com/2026/12/13/claude-users-biggest-request-is-ai-safety/)** - Anthropic が Claude / Claude Code の利用者 490,074 人に生活への影響や要望を尋ね、最も多かった要望が AI の安全性だったという調査。
- **[Ex-OpenAI and Anthropic safety insiders turn to lawmakers to rein in former employers](https://techcrunch.com/2026/12/12/ex-openai-and-anthropic-safety-insiders-turn-to-lawmakers-to-rein-in-former-employers/)** - 元安全担当者らが、競争圧力で安全対策が後退したとして、フロンティア AI の開発を遅らせる立法を求めています。
- **[The quiet DC outfit that helped crack open Megaspeed says it's 'just the tip of the iceberg'](https://techcrunch.com/2026/12/13/the-quiet-dc-outfit-that-helped-crack-open-megaspeed-says-its-just-the-tip-of-the-iceberg/)** - 約60人の DC のグループが Megaspeed の件の解明に貢献。チップ密輸問題は一般に思われているより大きい、と語っています。
- **[Zoox co-founder's newest project is a shape-shifting delivery robot](https://techcrunch.com/2026/12/11/zoox-co-founders-newest-project-is-a-shape-shifting-delivery-robot/)** - Zoox 共同創業者の Hyprlabs が、配達手数料を無くす事業モデルを掲げる変形型の配達ロボットを開発しています。

## Ars Technica
- **[Kodak revives microfilm production as analog backup with 500-year shelf life](https://arstechnica.com/gadgets/2026/12/kodak-revives-microfilm-production-as-analog-backup-with-500-year-shelf-life/)** - Kodak がマイクロフィルムの生産を再開。サイバー攻撃やデジタルデータ消失への備えとなるアナログバックアップで、保存期間は500年とされます。
- **[Amazon will release mobile AI gadgets in 2027. Customers "want it," Panay says.](https://arstechnica.com/gadgets/2026/12/amazon-will-release-mobile-ai-gadgets-in-2027-customers-want-it-panay-says/)** - Amazon の Panos Panay が、2027年にスマートグラスなど複数のフォームファクタの携帯型 AI デバイスを出すと示唆しました。

※ Ars Technica は過去レポートとの重複を除くと新規の技術記事が少なく、72時間超の記事も含めて2件のみでした。

## 注目トピック
AI エージェントを前提にした「検証」と「統制」への関心が広がっています。形式手法ツール（Alloy / TLA+ / Dafny / Lean）の使い分け記事がはてブで伸び、Aurora PostgreSQL のブランチングや Cloud WAN の Policy Dry Run のような「本番に影響を与えず試す」機能が AWS から出ています。EKS のエージェント／ワークロード ID や Ops Agent のコード変更リスク分析も同じ流れで、AI が書き AI が動かす前提で、安全に確かめる仕組みを整える動きです。

セキュリティ面では、AI 攻撃に対するテトリス妨害の研究、MediaTek Wi-Fi ドライバの脆弱性、Wantedly の不正アクセスによる全サービス停止などが目立ちました。dev.to の NIST テストベクタ検証や C# のアロケーション削減のように、公式のテストベクタや計測で事実を確かめる地道な記事にも学びが多い一日でした。
