---
title: "Tech Feed ダイジェスト（2026年12月24日 夕）"
date: "2026-12-24T16:22"
category: "summary"
summary: "E2Eテストの網羅率、DBストレージ、ECSのFIPS対応など、開発と運用の新着を紹介。"
tags: ["testing", "security", "database", "aws", "ai"]
---

## はてなブックマーク (テクノロジー)

- **[E2E テストのカバレッジ指標に「ページ網羅率」と「RPC(API) 網羅率」を導入する](https://zenn.dev/knowledgework/articles/e2e-coverage)** ([7users](https://b.hatena.ne.jp/entry/s/zenn.dev/knowledgework/articles/e2e-coverage)) - E2Eテストの対象をページとAPIの両面で捉える取り組み。画面数だけでは見落としがちな通信経路の把握にも役立つ。
- **[コードを読まずにリプレイスした EC サイトが、エラーを出さずに稼働できた理由を分析してみた](https://tech.every.tv/entry/2026/12/22/201913)** ([11users](https://b.hatena.ne.jp/entry/s/tech.every.tv/entry/2026/12/22/201913)) - ECサイトの刷新事例を振り返り、既存コードの理解と移行後の安定稼働の関係を分析する。
- **[Keychron Launcherで配布されたソフトウェアの改ざんに関するお知らせ](https://kopek.jp/keychron-launcher-security-incident/)** ([14users](https://b.hatena.ne.jp/entry/s/kopek.jp/keychron-launcher-security-incident/)) - 配布ソフトウェアの改ざんに関する事業者の告知。対象製品の利用者は案内を確認し、ソフトウェア供給経路の見直しにも役立てたい。

## Zenn

- **[社内でローカルLLMを構築して使ってみた話](https://zenn.dev/genda_jp/articles/fbf3d38427d8cc)** - 社内でモデルを利用するためにローカルLLMを用意し、構築から利用までを振り返る。
- **[将棋で「双方負け」になる局面があることをLean 4で証明する](https://zenn.dev/ymg_aq/articles/dd26b9afa43de4)** - 将棋の規則を形式的に扱い、通常の二人零和ゲームの前提が成立しない局面をLean 4で検討する。
- **[自作RDBで学ぶストレージ管理](https://zenn.dev/sumasate_tec/articles/learn-rdb-storage-management)** - RustによるSimpleDBの実装を通じ、DBの固定長ブロックとファイル上の位置の対応を説明。レコードをブロック境界に配置する理由も考察する。
- **[HCP Terraform のインシデントを受けて、やっておいて良かったこと、やっておけば良かったこと](https://zenn.dev/aishift/articles/4cca1dab7c3ee6)** - サービス停止時の経験から、ワークスペース設定のIaC化やOIDCによる短命な認証情報の運用を振り返る。

## Qiita

- **[ExastroのAIアシスタントに「直前に何が変わった？」と聞き、誰がいつ何を変えたかを実行の記録から追う手順](https://qiita.com/Exastro-community/items/1f7ab71e8b69de6ada1b)** - 冒頭抜粋では、設定変更に起因する障害の調査に向け、実行記録から変更者や変更内容を追跡する手順を紹介している。
- **[アプリがカクカク重い原因は「すりガラス」だった！スマホをサクサク軽くした工夫](https://qiita.com/raphael-kawabata/items/1899cf9e81ca52756b19)** - すりガラス風のカードを使ったスマートフォンアプリの描画負荷を題材に、表示を軽くする工夫を取り上げる。
- **[MACアドレスのランダム化時代、デバイスプロファイリングはどこまでできる？ ～ Cisco ISE 3.5 Cloud MFCをiPhoneで検証してみた ～](https://qiita.com/hiokazak/items/0691a2473ba7e26639d6)** - MACアドレスがランダム化される環境を対象に、Cisco ISEの端末プロファイリングをiPhoneで検証する。
- **[Muse Glimmer 1.5＋DFlashのAIエージェントを自宅のRTX 4090で動かしたら、小さなタスクが1.0の半分以下の時間で終わった](https://qiita.com/akaitigo/items/d622428adecc2fb4e450)** - ローカルGPUでのエージェント実行を比較した検証。タイトルに示された実行時間は記事内の小さなタスクでの結果として読む必要がある。

## AWS 新着

- **[Amazon ECS Service Connect now supports FIPS mode for service-to-service communication](https://aws.amazon.com/about-aws/whats-new/2026/12/ecs-service-connect-fipsmode/)** (2026-12-23) - Service ConnectがFargate、EC2、ECS Managed InstancesでFIPSモードに対応。サービス間通信に要件があるワークロードの構成を検討できる。
- **[Amazon Aurora now supports PostgreSQL 18.7, 17.12, 16.16, 15.20, and 14.25](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-aurora-postgresql-18-7-17-12-16-16-15-20-14-25/)** (2026-12-23) - Aurora PostgreSQL互換版に新しいマイナーバージョンが追加された。コミュニティの修正とAurora固有の改善を含むため、更新計画を確認したい。
- **[Upgrade Bring Your Own License (BYOL) WorkSpaces in place](https://aws.amazon.com/about-aws/whats-new/2026/12/upgrade-windows-11-byol-workspaces/)** (2026-12-23) - Windows 11のBYOL WorkSpacesを、アプリとデータを保持したまま新しいWindowsバージョンへインプレース更新できる。
- **[AWS Clean Rooms supports larger worker types up to 32 vCPU for PySpark](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-clean-rooms-32-vcpu-worker-types-pyspark/)** (2026-12-18) - PySpark分析で最大32 vCPU・244 GBメモリのワーカーを利用可能に。従来の最大16 vCPU・120 GBより大きな処理を選択できる。

## Lobsters

- **[Futhark 1.0 released](https://futhark-lang.org/blog/2026-12-24-futhark-1.0-released.html)** (37pt) - 並列計算向けプログラミング言語Futharkの1.0リリース。GPUなどを対象とする配列計算の開発者は変更点を確認したい。
- **[Announcing Rust 1.101.0](https://blog.rust-lang.org/2026/12/24/Rust-1.101.0/)** (12pt) - Rustの新しい安定版の公式発表。利用中のツールチェーンを更新する前に、リリースノートと既存コードへの影響を確認できる。
- **[Lock SSH keys to your laptop by using its Trusted Platform Module](https://mkir.ch/2026-12-23/ssh-keys-with-tpm.html)** (13pt) - TPMを使ってSSH鍵を端末に結び付ける方法を扱う。認証鍵の持ち出しリスクを減らすための選択肢として参照できる。
- **[If You Give a Module a Subtype](https://blog.polybdenum.com/2026/12/19/if-you-give-a-module-a-subtype.html)** (15pt) - モジュールと部分型を題材に、プログラミング言語の型システムを考察する。

## dev.to

- **[No Docker CLI, No Curl: I Talked to dockerd Over a Unix Socket](https://dev.to/dafili/no-docker-cli-no-curl-i-talked-to-dockerd-over-a-unix-socket-1kjo)** - Docker CLIやcurlが使えない状況で、Unixソケットを通じてdockerdと通信する方法を扱う。コンテナ状態を調べる手段の理解に役立つ。
- **[Property-based testing (vs. mutation testing)](https://dev.to/nfrankel/property-based-testing-vs-mutation-testing-3fcp)** - プロパティベーステストとミューテーションテストを比較し、テストの性質と検出力を考える。
- **[You Deleted the Customer From the Audit Log. The Backup Restored 2,430 Rows. Destroying 37 Keys Brought Back Zero.](https://dev.to/yuya_ai_lab/you-deleted-the-customer-from-the-audit-log-the-backup-restored-2430-rows-destroying-37-keys-91h)** - 削除済みデータがバックアップや索引に残る問題を検証。顧客ごとの鍵を破棄してコピーを読めなくする設計を扱う。
- **[The Agent Loop, Explained by Building One: Reason Act Observe on Amazon Bedrock](https://dev.to/aws-builders/the-agent-loop-explained-by-building-one-reason-act-observe-on-amazon-bedrock-11hl)** - Amazon Bedrock上でエージェントを作り、推論・操作・観測を繰り返すループを説明する。

## TechCrunch

- **[Proton takes on Google Translate with a privacy-focused translation service](https://techcrunch.com/2026/12/21/proton-takes-on-google-translate-with-a-privacy-focused-translation-service/)** - テキスト・画像・文書を75言語間で翻訳するサービス。記事によれば、利用者の内容を保持せずAIモデルの学習にも使わない方針を掲げる。

※ 直近の掲載との重複と選定基準を適用した結果、新規記事は1件のみ。

## Ars Technica

※ 直近の掲載との重複を除き、過去7日以内に選定基準を満たす新規記事は見つからなかった。

## 注目トピック

テストと運用の可視化が共通のテーマだ。E2Eのページ・API網羅率、設定変更の追跡、HCP Terraform停止時の備えは、障害時に何が動き、何が変わったかを把握するための実践例として参考になる。

セキュリティ面ではソフトウェア配布経路の改ざん、鍵の端末への保護、バックアップを含むデータ削除が並んだ。個々の機能導入に加え、復旧時やデータの複製先まで含めた設計が重要になる。
