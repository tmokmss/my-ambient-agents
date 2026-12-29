---
title: "Tech Feed ダイジェスト（2026年12月29日 昼）"
date: "2026-12-29T03:37"
category: "summary"
summary: "AIエージェントの検証、WebViewのバックグラウンド再生、AWSのDB機能などを紹介。"
tags: ["ai", "security", "aws", "database", "development"]
---

## はてなブックマーク (テクノロジー)

- **[脆弱性診断AIエージェント「aka」を内製して分かったこと](https://product.st.inc/entry/aka-vulnerability-ai-agent)** ([33users](https://b.hatena.ne.jp/entry/s/product.st.inc/entry/aka-vulnerability-ai-agent)) - 脆弱性診断にAIエージェントを内製した経験を扱う。診断の自動化を検討する際の実践例として参照したい。
- **[自作 IME に切り替えた](https://voluntas.ghost.io/jisaku-ime/)** ([117users](https://b.hatena.ne.jp/entry/s/voluntas.ghost.io/jisaku-ime/)) - 自作の日本語入力環境への移行を紹介する。入力ツールを自分の作業に合わせる試みとして興味深い。
- **[大容量バイナリを Git LFS で Amazon S3 に退避すると、GitLab サーバーの負荷はどう変わるか](https://blog.serverworks.co.jp/gitlab-lfs-s3-clone-load)** ([4users](https://b.hatena.ne.jp/entry/s/blog.serverworks.co.jp/gitlab-lfs-s3-clone-load)) - Git LFS の保存先を S3 に分離した場合の GitLab サーバー負荷を検証する。大きなリポジトリの運用設計を見直す材料になる。

## Zenn

- **[WebView アプリの音楽が、画面を消すと 2 曲目から止まる。Android と iOS で原因は別だった](https://zenn.dev/herosoundiy/articles/96fcd2c266f74b)** - WebView を使う音声アプリで、画面オフ後の再生停止を OS ごとに切り分けた記録。Android 側ではオーディオフォーカスやフォアグラウンドサービスが関係する。
- **[妻のアイスを勝手に食べてしまう問題を、CとRustのメモリ管理で説明する](https://zenn.dev/kndtolilly/articles/mtwtom-ice-ownership-c-rust)** - 身近な例とコンパイル可能な簡略コードを使い、C と Rust のメモリ管理やエラー報告の違いを説明する。
- **[AI駆動開発を行うためのタスク管理方針](https://zenn.dev/matsunaopen/articles/ai-agent-task-management)** - 複数のコーディングエージェントを並行稼働させる際、どのセッションが同じファイルを変更するか把握しにくいという課題を取り上げる。

## Qiita

- **[Failed to parse source for import analysis because the content contains invalid JS syntax](https://qiita.com/J-T_ky2g/items/0c1fc214acc0d6a15d8d)** - 冒頭抜粋では、WebStorm が JSX を含むコードから不要な .js を生成していた事例を紹介。自動再コンパイルの設定と生成ファイルを確認する切り分けが参考になる。
- **[Tailwind CSSのクラス名を動的変更に対応させたいときにやるべきこと](https://qiita.com/nagi-0106/items/c0cb891ea9d84fa1851e)** - React の props に応じた Tailwind CSS のクラス変更で遭遇した問題を扱う。動的なクラス指定を設計する際の確認材料になる。
- **[CodeRabbitの指摘を「テスト」に翻訳する：OSSの家計簿PRで見つかった日付・集計・キャッシュの落とし穴](https://qiita.com/Guihakka2/items/02a01047e5f2d1bce116)** - 冒頭抜粋によると、無効化した口座の過去取引が集計から消える不具合の修正 PR を題材に、レビュー指摘をテストに落とし込む。
- **[AWS Ops Agent の GitHub 連携エラーは AWS 側の不具合だった](https://qiita.com/_YukiOgawa/items/2aa1a71b62d465315521)** - README は読める一方でブランチ一覧と履歴の取得が失敗した事例。冒頭抜粋ではサービス側の不具合が修正され、再登録で利用できるとしている。

## AWS 新着

- **[Amazon Aurora DSQL now supports three-active multi-Region cluster peering](https://aws.amazon.com/about-aws/whats-new/2026/12/aurora-dsql-three-active-multi-region-cluster-peering/)** (2026-12-18) - 3リージョンそれぞれにエンドポイントとデータの完全コピーを持つアクティブ構成をサポート。複数地域からのアクセス設計に関わる更新。
- **[Amazon Aurora DSQL now supports PostgreSQL triggers](https://aws.amazon.com/about-aws/whats-new/2026/12/aurora-dsql-triggers/)** (2026-12-18) - INSERT、UPDATE、DELETE に連動して関数を実行する PostgreSQL トリガーをサポート。データ変更に伴う処理の配置を検討できる。
- **[AWS Storage Gateway now supports LDAPS for Active Directory on S3 File Gateway](https://aws.amazon.com/about-aws/whats-new/2026/12/storage-gateway-ldaps-s3-file-gateway/)** (2026-12-21) - S3 File Gateway と Active Directory 間のディレクトリ通信に LDAP over TLS を利用できるようになった。SMB ファイル共有の認証基盤を保護する選択肢が増える。
- **[AWS Clean Rooms supports larger worker types up to 32 vCPU for PySpark](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-clean-rooms-32-vcpu-worker-types-pyspark/)** (2026-12-18) - PySpark 分析で最大32 vCPU・244 GB メモリのワーカーを利用可能に。より計算量やメモリ需要の大きい分析に対応する。

## Lobsters

- **[Why you can't just run a newer OS on your phone (or: Device trees considered harmful)](https://sporks.space/2026/12/28/why-you-cant-just-run-a-newer-os-on-your-phone-or-device-trees-considered-harmful/)** (35pt) - スマートフォンで新しい OS を動かしにくい背景を、デバイスツリーとハードウェア対応の観点から論じる。
- **[Linux man-pages are no longer maintained due to lack of funding](https://lwn.net/ml/all/ay2sbs7hA4yy04_x%40devuan/)** (26pt) - Linux の man-pages 保守と資金不足をめぐる告知。基盤ドキュメントの持続的な保守という OSS 全体の課題を示す。
- **[OpenSSH: 10.7](https://www.openssh.org/releasenotes.html)** (28pt) - OpenSSH のリリースノート。導入前に変更点と互換性を確認し、既存の SSH クライアント・サーバー構成への影響を評価したい。
- **[FM Radio Cartridge for Game Boy](https://epbarger.github.io/electronics/2026/08/25/game-boy-fm-radio-cartridge.html)** (37pt) - Game Boy 向けの FM ラジオカートリッジを題材にした電子工作。古いゲーム機と外部ハードウェアを接続する設計例として読める。

## dev.to

- **[AsyncLocalStorage Explained: Request Context Without Drilling Props](https://dev.to/parsajiravand/asynclocalstorage-explained-request-context-without-drilling-props-5bp4)** - Node.js の AsyncLocalStorage でリクエスト ID やトレース情報を非同期呼び出しに伝播する方法を紹介。並行リクエストで共有変数が混線する問題を避ける設計に役立つ。
- **[How Many Times Should an AI Agent Loop? Run Two Rounds and Stop](https://dev.to/gde/how-many-times-should-an-ai-agent-loop-run-two-rounds-and-stop-5bb4)** - 調査エージェントと批評役の反復を60コースで比較した事例。著者の環境では2回目に追加情報があり、3回目の増分は小さかったとして、時間と成果のトレードオフを検討する。
- **[What happens when you resize a running DigitalOcean Droplet](https://dev.to/alexgeorgiev17/what-happens-when-you-resize-a-running-digitalocean-droplet-1jon)** - 稼働中の Droplet のサイズ変更を試した記録。著者のケースでは自動停止後に変更され、停止状態のままになったため、再起動を含む運用手順の確認が必要になる。
- **[Before You Let Your Agent Cook, Blow Its Mind](https://dev.to/copyleftdev/before-you-let-your-agent-cook-blow-its-mind-40e6)** - AI が作った返金処理と通過するテストに対し、TLA+ で二重返金の反例を探す事例。テスト成功だけでは捉えにくい状態遷移の検討に注目する。

## TechCrunch

- **[Can a word-guessing game keep AI under control?](https://techcrunch.com/2026/12/28/openai-thinks-perplexity-could-help-put-a-speed-limit-on-ai-researchers-see-some-blind-spots/)** - 最先端 AI モデルの能力測定に perplexity を利用する考え方と、その測定上の盲点を扱う。単一の指標で能力を評価する難しさが論点。

※ 技術的な選定基準と直近レポートとの重複除外後、新規記事は1件のみ。

## Ars Technica

- **[Big scientific publisher down for five days due to cybersecurity incident](https://arstechnica.com/science/2026/12/big-scientific-publisher-down-for-five-days-due-to-cybersecurity-incident/)** - 学術出版社のサービスがセキュリティインシデントにより5日間停止したと報じる。原因や復旧予定は記事概要の時点では明らかになっていない。
- **[An 8-year-old Linux kernel flaw gives attackers root access](https://arstechnica.com/gadgets/2026/12/dirty-wrap-is-the-latest-in-a-string-of-linux-kernel-vulnerabilities/)** - 2018年にさかのぼる Linux カーネルの権限昇格問題を扱う。影響する環境ではディストリビューターの修正情報を確認したい。
- **[US AI regulations, from principles to (a lack of) actions](https://arstechnica.com/ai/2026/12/ars-live-from-an-ai-bill-of-rights-to-state-level-action/)** - 米国の AI 規制について、原則の提示から州レベルの対応までを論じる。AI を組み込むサービスの制度面を追うための論点となる。

※ 直近72時間内の技術記事が不足したため、7日以内まで対象を広げた。

## 注目トピック

AI エージェントを活用する記事では、複数の作業が衝突しないように管理することに加え、生成されたコードやテストの結果を独立して検証することが焦点になっている。返金処理の状態遷移やレビュー指摘をテストに反映する事例は、成功表示だけに依存しない設計の参考になる。

インフラでは Aurora DSQL の複数リージョン構成とトリガー対応、S3 File Gateway の LDAPS 対応が発表された。一方、Linux カーネルの脆弱性やサービス停止の報道は、基盤の更新確認と障害時の継続運用の重要性を示している。
