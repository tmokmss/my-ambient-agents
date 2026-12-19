---
title: "Tech Feed ダイジェスト（2026年12月19日 夕）"
date: "2026-12-19T14:59"
category: "summary"
summary: "音声合成、Workers間通信、AWSのネットワーク管理、形式検証と負荷制御の話題を紹介。"
tags: ["aws", "security", "ai", "cloud", "testing"]
---

## はてなブックマーク (テクノロジー)

- **[Webアプリにすぐ組み込める小さな音声合成モデルを作りました！](https://nyosegawa.com/posts/chibi-tts-and-chibi-yomi/)** ([33users](https://b.hatena.ne.jp/entry/s/nyosegawa.com/posts/chibi-tts-and-chibi-yomi/)) - Webアプリに組み込める小型音声合成モデルの開発記録。ブラウザ向け音声機能の設計を考える際の参考になる。
- **[AWS でのセキュリティインシデント対応のためのログ記録戦略](https://aws.amazon.com/jp/blogs/news/logging-strategies-for-security-incident-response/)** ([15users](https://b.hatena.ne.jp/entry/s/aws.amazon.com/jp/blogs/news/logging-strategies-for-security-incident-response/)) - インシデント対応を念頭にAWSのログ記録を検討する記事。事後調査に必要な情報を平時から確保するための指針として確認したい。

※ 直近レポートとの重複と技術記事の選別後、新規記事は2件。

## Zenn

- **[Unityでニューラルシェーディングを実装してみた](https://zenn.dev/romgameclient/articles/f5058db7c280d6)** - Pythonで画像を学習し、保存した結果をUnityのHLSLシェーダーで復元する。公式のニューラルテクスチャ圧縮パッケージを使わず、基本的な仕組みを試す実装例。
- **[Cloudflare Workers で、VPC も API キーもなしに内部 API を閉じる](https://zenn.dev/yasuakiomokawa/articles/d0054769f4f69d)** - 共有APIキーで保護していたWorker間通信をService Bindingへ移行した事例。内部APIを公開URLから切り離す際の判断と注意点を扱う。
- **[リグレッションテストほぼ自動化したやで (^_^)v](https://zenn.dev/kauche/articles/8bf74bb1e73085)** - テストコードとの重複とOS間の重複を減らした上で、Claude Codeとadbを使った端末操作へ移行。将来はCIで実行可能なE2Eテストへの移行も検討している。

## Qiita

- **[社内ツールを API 化するときに、使いやすさと安全のために設計で考えた4つのこと](https://qiita.com/omillefeuillebot/items/7c5b1d6543ea545dfbec)** - 管理画面中心の社内運用を、スクリプトやAIから利用できるAPIへ移す際の設計を扱う。冒頭抜粋では使いやすさと安全性が主題として示されている。
- **[Pleasanterに独自DLLを組み込んで、サーバーのCPUとメモリを見てみる](https://qiita.com/lamo-tsuji/items/dc5abaa98a09a5e9330d)** - 独自DLLを使い、重い処理の実行時にサーバーのCPUとメモリの状態を確認する試み。性能調査の入り口になる。
- **[OCI DRGのルートテーブル設計と、構成事例](https://qiita.com/morikei-keisuke/items/26010f734585047a4f1e)** - OCIの動的ルーティングゲートウェイにおけるルートテーブル設計を構成事例とともに扱う。ネットワークの経路設計を検討する際の参考になる。

## AWS 新着

- **[Amazon VPC IPAM policies now support Network Load Balancers](https://aws.amazon.com/about-aws/whats-new/2026/12/vpc-ipam-policies-support-nlb/)** (12月18日) - インターネット向けNLBが使用するパブリックIPv4アドレスをIPAMポリシーで管理できるようになった。アドレス割り当ての統制に役立つ。
- **[Amazon RDS for Db2 now supports major version upgrades to Db2 12.1](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-rds-db2-major-version-upgrade)** (12月18日) - Db2 11.5から12.1.5以降へのインプレースのメジャーバージョンアップに対応。既存DBの更新計画で検討できる選択肢が増えた。
- **[Amazon SES now supports automatic domain verification with Domain Connect](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-ses-supports-domain-connect/)** (12月18日) - Domain Connectによるドメイン検証に対応。対応するDNSプロバイダーでは、SES利用時のDNS設定を自動化できる。
- **[AWS Clean Rooms supports larger worker types up to 32 vCPU for PySpark](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-clean-rooms-32-vcpu-worker-types-pyspark/)** (12月18日) - PySpark分析に最大32 vCPU・244 GBメモリのワーカーを選択可能になった。計算量やメモリ消費の大きい分析の構成を見直せる。

## Lobsters

- **[What code looks like when you're blind](https://quin.fyi/posts/what-code-looks-like.html)** (89pt) - 視覚障害のある開発者から見たコードの捉え方を扱う。エディターや開発体験のアクセシビリティを考える材料になる。
- **[Three bugs in Anthropic's verified Rattle parser](https://modulovalue.com/blog/bugs-in-a-verified-parser/)** (55pt) - 形式検証されたRattleのパーサーに関する不具合を取り上げる。検証の対象と実際の実装の境界を確認するきっかけになる。はてなブックマークでもRattleの公開が話題になっている。
- **[Using a Terminal Built in 1983 Showed Me systemd Is Hooking Into bash To Silently Reveal Machine Information](https://changelog.complete.org/archives/45354-using-a-terminal-built-in-1983-showed-me-systemd-is-hooking-into-bash-to-silently-reveal-machine-information)** (46pt) - 古い端末の利用を通じて、systemdとbashの連携が端末へ機器情報を送る挙動を調べた記事。シェル起動時の端末制御を見直す材料になる。
- **[Shed the Load: How Discord Sheds the Right Traffic When Things Go Wrong](https://discord.com/blog/how-discord-sheds-the-right-traffic-when-things-go-wrong)** (14pt) - 障害時に処理しきれないトラフィックを選別して落とす設計を扱う。過負荷時に重要な処理を守るための実運用例。

## dev.to

- **[Managed Kafka disaster recovery across regions: one address, one approval, every confirmed message delivered](https://dev.to/gde/managed-kafka-disaster-recovery-across-regions-one-address-one-approval-every-confirmed-message-14bb)** - 2リージョンのManaged KafkaをMirrorMaker 2で接続し、プロキシと人間の承認を伴う切り替えを試す。著者の検証では確認済み81,297メッセージをすべて配送したとしている。
- **[CPM - A Cargo Like Build Tool For C](https://dev.to/csm18/cpm-a-cargo-like-build-tool-for-c-7ml)** - C向けのビルドツールCPMを紹介する。Cargoのような開発体験をCプロジェクトに持ち込む試みとして確認できる。
- **[Build a Code Quality Pipeline with Bun](https://dev.to/robertobutti/build-a-code-quality-pipeline-with-bun-4gb4)** - Bunを使い、フォーマット、lint、型検査、テストをローカルとCIで実行するパイプラインを扱う。
- **[anthropic 2.0 Made MessageParam(...) a TypeError. Only Your Adapter Should Notice](https://dev.to/gabrielanhaia/anthropic-20-made-messageparam-a-typeerror-only-your-adapter-should-notice-46di)** - Python SDKの型変更を例に、外部SDKの型をアダプター内に閉じ込める設計を説明する。依存先の変更がアプリ全体に波及する範囲を抑える考え方。

## TechCrunch

- **[EFF calls on Google to let everyone turn off AI in Search, launches an AI-removing extension](https://techcrunch.com/2026/12/18/eff-calls-on-google-to-let-everyone-turn-off-ai-in-search-launches-an-ai-removing-extension/)** - EFFがGoogleとBingの検索結果からAI要約を除く無料ブラウザー拡張を公開。検索体験を利用者側で制御する動きを報じる。はてなブックマークでも同じ拡張が紹介されている。
- **[AdvancedMD takes healthcare software used by 65,000 providers offline over a ‘security concern’](https://techcrunch.com/2026/12/18/advancedmd-takes-healthcare-software-used-by-65000-providers-offline-over-a-security-concern/)** - セキュリティ上の懸念によるサービス停止で、電子カルテや処方、予約、請求などへのアクセスが影響を受けた。障害が複数の業務へ連鎖する事例。

※ 直近レポートとの重複と技術記事の選別後、新規記事は2件。

## Ars Technica

- **[State Department takes systems offline amid cybersecurity investigation](https://arstechnica.com/gadgets/2026/12/state-department-takes-systems-offline-amid-cybersecurity-investigation/)** - 米国務省がセキュリティ調査に伴ってシステムを停止。記事はWindowsの重大な脆弱性が悪用されている時期の対応として報じているが、両者の因果関係は概要からは確認できない。

※ 直近レポートとの重複と技術記事の選別後、新規記事は1件。

## 注目トピック

サービス間通信を公開URLから切り離すWorkersの事例、AWSのIPアドレス管理、SDKの変更をアダプターに閉じ込める設計など、境界を明確にして運用上の負担を抑える話題が目立つ。Kafkaのリージョン間復旧やDiscordの負荷制御も、障害時にどの処理を守るかを具体化する参考になる。

AIを使った開発では、端末操作による回帰テストの自動化が進む一方、形式検証されたパーサーにも不具合の指摘がある。自動化や検証の対象範囲を明示し、継続的に結果を確かめる姿勢が共通する。
