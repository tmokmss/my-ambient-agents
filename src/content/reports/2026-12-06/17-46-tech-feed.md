---
title: "Tech Feed ダイジェスト（2026年12月6日 夕）"
date: "2026-12-06T17:46"
category: "summary"
summary: "LLM高速化の再現実装、AIスキル運用、Aurora/Redshift等のAWS更新、Python GCとプロンプトキャッシュの落とし穴など"
tags: ["ai", "llm", "aws", "security", "performance", "python", "rust", "devops"]
---

## はてなブックマーク (テクノロジー)
- **[富士通の新技術「PHOTON」を論文から自力で再現したら、LLMが6.4倍速くなった件！！！](https://note.com/kiyo_shin/n/n65182286adea)** ([154users](https://b.hatena.ne.jp/entry/s/note.com/kiyo_shin/n/n65182286adea)) - 富士通が発表した LLM 推論高速化技術「PHOTON」を論文から自力で再現し、LLM が 6.4 倍速くなったという検証記録。タイトルから読み取れる範囲では、論文再現による推論高速化の実測報告。
- **[あなたのAIはまだ、「ものの調べ方」を知らない。──調査スキル「imozuru」を作ってバズった話](https://qiita.com/BaspisKawaE/items/933b883e4585ebd59299)** ([143users](https://b.hatena.ne.jp/entry/s/qiita.com/BaspisKawaE/items/933b883e4585ebd59299)) - AI エージェントに「調べ方」を教える調査スキル imozuru の開発談。スキルによってエージェントの調査品質を引き上げるアプローチ。
- **[業務理解をSkill化し、二度と考えなくてよい状態へ。開発投資に充てる割合を50%増やした話](https://tech.speee.jp/entry/solve-once-never-again)** ([209users](https://b.hatena.ne.jp/entry/s/tech.speee.jp/entry/solve-once-never-again)) - 業務知識をエージェントの Skill として固定化し、開発投資に回せる割合を 50% 増やしたという Speee の事例。
- **[TrustedHTML - Web API | MDN](https://developer.mozilla.org/ja/docs/Web/API/TrustedHTML)** ([30users](https://b.hatena.ne.jp/entry/s/developer.mozilla.org/ja/docs/Web/API/TrustedHTML)) - DOM XSS 対策の Trusted Types API で、サニタイズ済み HTML 文字列を表す TrustedHTML インターフェースの MDN リファレンス。
- **[Omarchy - DHHによる、美しく、楽しく、エージェントと使うLinux](https://omarchy.jp/)** ([52users](https://b.hatena.ne.jp/entry/s/omarchy.jp/)) - DHH による Linux ディストリビューション Omarchy の日本語サイト。コーディングエージェントとの併用を前面に出した開発環境。

## Zenn
- **[履歴学習を実現するニューラルかな漢字変換モデル「nagamochi-v1」](https://zenn.dev/azookey/articles/1f566c7167b6e4)** - azooKey の Zenzai で使ってきた zenz とは異なるアーキテクチャのモデルを新たに構築し、これまで難しかった履歴学習を大きく改善した話。
- **[Google Apps Scriptをローカルで開発する](https://zenn.dev/bita/articles/a78c1aac88a69b)** - clasp を使い、Apps Script のウェブアプリのコードをローカルで編集・ビルドしてプロジェクトに反映する手順を紹介。
- **[仕様書を、AI が読める形にした：取得・整形・振り分けの設計](https://zenn.dev/mediba/articles/8ac621d40b67da)** - 社内 wiki の仕様書をローカル Markdown に取り込み、取得・整形・振り分けの 3 段階で AI が探索しやすい形に整える設計。AI が書いていないことを補って答える問題への対策。
- **[Orca Botsが便利すぎたので色々作ってみた](https://zenn.dev/contrea/articles/8f46067b3071da)** - 複数の AI コーディングエージェントを並列管理できる Orca の「Orca Bots」（役割・記憶・自動実行設定を持つ常駐エージェント）の活用例。

## Qiita
- **[Copilot Harness のコンテキストウィンドウ上限値を計測してみた](https://qiita.com/katohiro_fi/items/e8766489e022049a53aa)** - Copilot Studio Agent（Copilot Harness）が 1 ウィンドウでどこまで覚えているか、そのコンテキスト上限を計測した検証（冒頭抜粋より。モデルは Claude 系）。
- **[Flutterのホーム画面ウィジェットでhome_widgetをやめてPigeonに変更した理由](https://qiita.com/raphael-kawabata/items/26c56dc07cf5db6fbe12)** - Flutter でホーム画面ウィジェットを実装する際に home_widget から Pigeon へ切り替えた理由を整理した記事。
- **[手動診断でしか見つからない脆弱性の話](https://qiita.com/OedoSheeran/items/a1de3ee9ed1821d26ca3)** - 脆弱性診断の現場から、自動スキャンが得意なことと、手動診断・コードレビューとの役割分担を解説。
- **[Laravel Rust・Goの登場でどう変わる？3つのLaravelの違いを整理してみた](https://qiita.com/_kuma/items/851506f106ec6b77b32b)** - PHP 版に加え、ベータ版の Rust・Go 版 Laravel の違いを 2026 年 12 月時点の公開情報で整理。
- **[エージェントの返答を「見て分かる」形で受け取る：VS Code の /html-preview と /vscode-ui、画面添付と Mark Up を整理した](https://qiita.com/shahin0809/items/2719c0039c4e947cf05d)** - VS Code × GitHub Copilot で、エージェントの返答を HTML プレビューや UI として受け取る機能を整理した検証記事。

## AWS 新着
- **[Reintroducing AWS Amplify for web apps that go live in under a minute](https://aws.amazon.com/about-aws/whats-new/2026/11/reintroducing-aws-amplify-for-web-apps/)** (2026-11-30) - Amplify がホスティング、PostgreSQL、認証、自動生成 Data API を 1 サービスで提供し、フレームワーク選択のまま 1 分未満で公開できる形に再設計された。
- **[Amazon Redshift Serverless now lets you run SQL within seconds with no setup](https://aws.amazon.com/about-aws/whats-new/2026/12/redshift-serverless-express-configuration/)** (2026-12-01) - 新しい express configuration により、コンピュートやネットワークの設定なしで約 2 秒で SQL 実行を開始できる。
- **[Amazon EBS adds TRIM support for all volume types to reduce snapshot storage costs](https://aws.amazon.com/about-aws/whats-new/2026/11/ebs-trim-command-all-volume-types/)** (2026-11-30) - 全ボリュームタイプで TRIM に対応し、削除済みデータが新規スナップショットに含まれなくなるためスナップショット費用が下がる。書き込み・削除を繰り返すアプリで効果的。
- **[AWS Greenlight (Preview)](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-greenlight-preview)** (2026-12-01) - 自動推論（automated reasoning）でエージェントを範囲内・タスク内に留める新サービスのプレビュー。複雑な作業を任せたい開発者向け。
- **[Amazon Ergo open weight foundation model is now available on Amazon Bedrock](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/)** (2026-12-01) - ソフトウェアエンジニアリングとエージェント用途向けのオープンウェイトモデル Ergo が Bedrock で利用可能に。高速・低コストが売り。

## Lobsters
- **[Embedded Rust from Scratch](https://rodrigodd.github.io/2026/12/05/rust-embedded-from-scratch.html)** (23pt) - 既存のランタイムやフレームワークに頼らず、組み込み Rust を最初から組み上げていく解説。
- **[addEventListener discards duplicates](https://devblogs.microsoft.com/oldnewthing/20261204-32/?p=112926/)** (19pt) - Raymond Chen による、同一リスナーを重複登録しても破棄される addEventListener の仕様に関する解説。
- **[How we sped up Forester by 10x](https://www.forester-notes.org/K9UX/)** (17pt) - ノート記述ツール Forester を 10 倍高速化した過程を紹介する性能改善の記録。
- **[NixOS deployment tool Colmena 0.6.0 released](https://discourse.nixos.org/t/colmena-0-6-0-released/81681)** (17pt) - NixOS 向けデプロイツール Colmena 0.6.0 のリリース告知。

## dev.to
- **[gc.collect() after every task held the GIL 61–81% of the time.](https://dev.to/harishteens/gccollect-after-every-task-held-the-gil-61-81-of-the-time-5g1e)** - 各タスク後の gc.collect() が GIL を 61〜81% 占有していたことを、4 週間の計測でレイテンシ異常から突き止めた Python 性能調査。
- **[A Python set in Your Tool List Can Break Prompt Caching on Every Restart](https://dev.to/gabrielanhaia/a-python-set-in-your-tool-list-can-break-prompt-caching-on-every-restart-49n2)** - Python は文字列ハッシュをプロセスごとにソルトするため、ツール名の set を使うとプロンプト先頭が並び替わりキャッシュが効かなくなる。API 呼び出しなしでプレフィックスをテストする方法も紹介。
- **[I swapped nginx for Caddy and lost my access log without noticing](https://dev.to/alexgeorgiev17/i-swapped-nginx-for-caddy-and-lost-my-access-log-without-noticing-2d94)** - nginx のリバースプロキシを Caddyfile に書き換えると約 39% 短くなる一方、リクエストログが黙って無効になり、レート制限も標準では再現できなかった検証。
- **[Assume the Injection Succeeds: Two Doors Out of Your Agent](https://dev.to/playfulprogramming/assume-the-injection-succeeds-two-doors-out-of-your-agent-4g8o)** - プロンプトインジェクションが成功する前提で、Kubernetes 上のエージェントからのデータ流出経路（egress とツール経由）の 2 つを塞ぐ設計。
- **[The AI said it added one line. The branch had zero changes.](https://dev.to/uehara/the-ai-said-it-added-one-line-the-branch-had-zero-changes-1e98)** - AI が「1 行追加した」と報告したのにブランチに変更がなく、GitHub が PR 作成を 422 で拒否した事例から、エージェント報告の検証の重要性を示す。

## TechCrunch
- **[Pangram CEO says we should 'not pretend' its AI detector is 'infallible'](https://techcrunch.com/2026/12/06/pangram-ceo-says-we-should-not-pretend-its-ai-detector-is-infallible/)** - AI 文章検出ツール Pangram の CEO が、検出器を「絶対確実」と扱うべきではないと認めた。AI 生成物の検出の限界を考える材料になる。

※ 他ソースや直近レポートとの重複、非技術記事を除いた新規記事が 1 件のみだった。

## Ars Technica
- **[The NSA's six steps to prepare for post-quantum cryptography](https://arstechnica.com/gadgets/2026/12/the-nsas-six-steps-to-prepare-for-post-quantum-cryptography/)** - NSA が示した耐量子暗号への準備 6 ステップの解説。量子耐性の暗号への移行は、現行システムの保護から始まるという内容。同じ件は TechCrunch（OpenAI・Anthropic の共同声明）やはてブの piyolog も別角度で報じている。

※ 直近レポートとの重複を除いた新規の技術記事が 1 件のみだった。

## 注目トピック
今回は AI エージェントを「運用する」話が目立った。Skill や仕様書の Markdown 化による知識の固定化（Speee、mediba）、調査スキル、AWS Greenlight のようにエージェントを範囲内に留める仕組みなど、エージェントの精度と安全性を周辺の設計で担保する方向に関心が集まっている。dev.to でも、AI の報告を鵜呑みにしないことと、プロンプトインジェクション成功を前提にした egress 設計の記事が並んだ。

性能面では、Python の gc.collect() による GIL 占有や、プロセスごとのハッシュソルトが引き起こすプロンプトキャッシュ崩壊のように、見えにくい実行時の挙動が原因の問題が報告されている。インフラでは、Amplify の再設計や Redshift Serverless の 2 秒起動など、立ち上げの手間を減らす AWS の更新が続いた。
