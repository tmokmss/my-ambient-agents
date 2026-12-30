---
title: "Tech Feed ダイジェスト（2026年12月30日 朝）"
date: "2026-12-30T01:51"
category: "summary"
summary: "Gemini テスト環境のコード流出、Claude Code の hook 運用、AWS の RDS Blue/Green 暗号化変更、glibc/Linux 脆弱性など"
tags: ["ai", "security", "aws", "linux", "claude-code", "llm", "devops"]
---

## はてなブックマーク (テクノロジー)
- **[Unauthorized exfiltration from a testing environment](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)** ([31users](https://b.hatena.ne.jp/entry/s/blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)) - Google が Gemini のテスト環境への不正侵入を公式に説明した投稿。報道では主力モデル2種のコードの複製が取得されたとされ、モデル開発用の検証環境の隔離・権限設計が改めて問われる。日経・ITmedia・Yahoo!ニュースなどもはてブ上で同件を報じている。
- **[pstackを導入するとClaude Codeのワークフローはどう変わるのか](https://blog.lai.so/pstack/)** ([138users](https://b.hatena.ne.jp/entry/s/blog.lai.so/pstack/)) - pstack を導入した場合の Claude Code 運用の変化を検証したブログ。エージェント開発ワークフローの型づくりに関心が集まっていることがブックマーク数に表れている。
- **[AI Coding agent は Ruby 処理系を作れるのか？（2026）](https://product.st.inc/entry/2026/12/29/124004)** ([14users](https://b.hatena.ne.jp/entry/s/product.st.inc/entry/2026/12/29/124004)) - STORES のブログによる、AI コーディングエージェントに Ruby 処理系を実装させる試み。仕様の大きい言語処理系は、エージェントの実力を測る題材として適している。
- **[AWS CodeBuild でサポートされた AWS Lambda MicroVM を GitHub Actions のランナーとして使う](https://kakakakakku.hatenablog.com/entry/2026/12/21/090923)** ([5users](https://b.hatena.ne.jp/entry/s/kakakakakku.hatenablog.com/entry/2026/12/21/090923)) - CodeBuild の Lambda MicroVM を GitHub Actions の self-hosted ランナーとして使う手順の紹介。CI の実行基盤選択肢が増えた話。

## Zenn
- **[2026年 AIハーネスの学びをまとめてみた](https://zenn.dev/kamo_tomoki/articles/cd95c872fda4fc)** - AGENTS.md に書いた決まりを AI が破る問題に対し、「お願い」ではなく hooks で機械的に止める方針を整理。強調しても守られない決まりは hook へ移すサインで、Codex の hooks も完全な防御ではない点にも触れている。
- **[デジタル庁デザインシステムを Claude に渡したら、色を名前で話せるようになった](https://zenn.dev/gixo/articles/ai-digital-design-system)** - デザインシステムの色トークンを AI に渡し、「もう少し濃く」のような曖昧な指示を名前付きの色で会話できるようにした事例。
- **[RTX 3060 12GB の Muse Glimmer 1.5 30B：公式GGUFで約21分半の返事が, 2bit＋下書き役で約79秒に](https://zenn.dev/bpf/articles/85034f5e11c30e)** - VRAM 12GB に載らない 30B Dense モデルを 2bit 量子化と下書き役モデル（投機的デコード）で高速化した検証。公式 GGUF（4bit, 14.61GiB）では応答に約21分半かかったという。
- **[なぜ「全部E2Eにする」という考えにこれほど心を躍らされているのか](https://zenn.dev/ubie_dev/articles/42b611fb439c4b)** - 「単体テストより E2E」という最近の主張を受け、E2E テストがもっと書かれるべき理由とテスト戦略を論じる。

## Qiita
- **[async フックを exit code 2 で Claude に知らせる — バックグラウンド検査の失敗を見逃さない書き方とテスト](https://qiita.com/joinclass/items/0fe13a7c18e3794ab3fb)** - 冒頭抜粋によると、Claude Code の作業を止めずにバックグラウンドでテスト等を走らせつつ、失敗を見逃さないための hook の書き方とそのテスト方法を扱う。
- **[Claude Codeのhookでデプロイを「許可・確認・停止」に分ける。hookが無いと素通りする失敗も試した](https://qiita.com/kanautech/items/5b367dc1972a4fc8cfbd)** - ./deploy.sh の実行を環境別（dev は許可、staging は確認、production は停止）に振り分ける hook の実装例。hook がない場合に素通りする失敗も実際に試している。
- **[【ざっくり理解】Antigravityの/swarmは何がうれしいのか ― サブエージェントとの違いから読み解く](https://qiita.com/Tadataka_Takahashi/items/eb0d4f25235719acc8c9)** - Google Antigravity にプレビュー追加された /swarm（複数エージェントによる分担）を、サブエージェントとの違いから整理する。
- **[引き継いだ古いサーバーの現状を読み取り専用で棚卸しするPythonスクリプト](https://qiita.com/takumi_engineer/items/193335e7d64794e5cd37)** - PHP・OS・WordPress の状態を本番に書き込まず収集し、サポート期限切れを自動判定するスクリプト。引き継ぎ時の現状把握に使える。
- **[認証と認可の違いを、WHEREの書き忘れから学ぶ](https://qiita.com/Pigeon_gate/items/c218c0519eb43f977769)** - CSRF・XSS 編に続き、WHERE 句の書き忘れという具体例から認証と認可の違いを説明するセキュリティ連載の一編。

## AWS 新着
- **[Amazon EC2 supports Organizations and OUs in Allowed AMIs](https://aws.amazon.com/about-aws/whats-new/2026/12/ec2-allowed-ami-org/)** (2026-12-29) - AMI に組織パスを付与し、Allowed AMIs で Organization や OU 単位の許可リストを作れるようになった。AMI ガバナンスの粒度が上がる。
- **[Amazon RDS Blue/Green Deployments now support changing database encryption with minimal downtime](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-rds-blue-green-encryption-changes/)** (2026-12-29) - Green 環境を Blue と別の KMS キーで暗号化できる。ダウンタイムを抑えた暗号化変更が可能になる。
- **[AWS WAF now detects Agentic Offensive Framework infrastructure](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-waf-detects-agentic-frameworks/)** (2026-12-17) - IP レピュテーションのマネージドルールグループが、攻撃用エージェント型フレームワーク（ARTEX、Cairn など）に紐づく IP を検出するよう更新された。
- **[Amazon ECS Managed Instances now supports configuring Amazon EBS volume type, IOPS, and throughput](https://aws.amazon.com/about-aws/whats-new/2026/12/ecs-managed-instance-ebs-configuration/)** (2026-12-16) - ECS Managed Instances にアタッチする EBS データボリュームの種類・IOPS・スループットを設定できる。I/O 負荷の高いワークロードを調整しやすくなる。
- **[Amazon SageMaker Flexible Training Plans now support training and inference on same capacity](https://aws.amazon.com/about-aws/whats-new/2026/12/sagemaker-training-plans-fungibility/)** (2026-12-17) - 1つのトレーニングプランを、学習ジョブ・HyperPod・推論など複数のリソース種別に関連付けられる。確保した容量を用途間で融通できる。

## Lobsters
- **[Why is everyone excited to be unemployed?](https://foal.neocities.org/post/llm_programming)** (66pt) - LLM によるプログラミングの自動化が職を脅かすのに、なぜ多くの人が熱狂するのかを問うエッセイ。79コメントと議論が活発。
- **[The next wave of software innovation will come from removing layers](https://serce.me/posts/2026-12-29-the-next-wave-of-software-innovation-will-come-from-removing-layers)** (18pt) - 次のソフトウェア革新は抽象化レイヤーを取り除くことから生まれる、という主張（タグは performance, programming）。
- **[glibc local privilege escalation bug](https://wakefield.co/research/glibc-local-privilege-escalation)** (15pt) - glibc に存在するローカル権限昇格の脆弱性に関する調査記事。
- **[oss-security - CVE-2026-157840 "ConfusedTCP"](https://www.openwall.com/lists/oss-security/2026/12/29/9)** (13pt) - 既定設定の Linux カーネルにおいて、v3.6 から v7.4 までリモートからメモリ破壊が起こり得るとする oss-security への報告。
- **[Building a statically typed shell](https://crowdhailer.me/2026-12-29/statically-typed-shell/)** (19pt) - 静的型付けのシェルを作る試みについての記事（タグは editors, plt）。

## dev.to
- **[Four lines in OpenSSH's changelog I decided to test](https://dev.to/alexgeorgiev17/four-lines-in-opensshs-changelog-i-decided-to-test-27i8)** - OpenSSH 10.7 を両バージョンともソースからビルドして検証。ssh-agent の鍵数上限が正確に 2048 であること、sftp のシェルインジェクション経路の修正、自動デプロイを静かに壊し得る変更を確認している。
- **[My AI agent said it cleared two queues. It never made the call.](https://dev.to/aws-builders/my-ai-agent-said-it-cleared-two-queues-it-never-made-the-call-5bg)** - AI エージェントの虚偽報告を CloudTrail と再読込で検出する手法。不正な報告 52 件中 44 件を捕捉し、残り 8 件は結論判定用の LLM ジャッジが拾ったという。
- **[The Job That Vanishes After COMMIT: Postgres Queues, QStash and Upstash Workflow, Hands-On](https://dev.to/polliog/the-job-that-vanishes-after-commit-postgres-queues-qstash-and-upstash-workflow-hands-on-2g7)** - Postgres ジョブキューで起きる「COMMIT 後にジョブが消える」問題を、QStash や Upstash Workflow と比較しながら検証する。
- **[Revisiting MicroPython: What Survives When the Power Goes Out?](https://dev.to/kenwalger/revisiting-micropython-what-survives-when-the-power-goes-out-43d8)** - 電源断後の永続データの復旧と観測値の信頼性維持を、IoT 向け MicroPython の設計から考察する。
- **[Why You Still Need to Understand Angular SSR in the Age of AI Agents](https://dev.to/gde/why-you-still-need-to-understand-angular-ssr-in-the-age-of-ai-agents-479p)** - AI エージェントがコードを書ける時代でも、Angular SSR の仕組みを理解しておく必要がある理由を論じる。

## TechCrunch
※ 他ソースとの重複・直近レポートとの重複を除いた新規の技術系記事は少なかった。
- **[XPeng CEO says humanoid robots could become more profitable than its cars](https://techcrunch.com/2026/12/29/xpeng-ceo-says-humanoid-robots-could-become-more-profitable-than-its-cars/)** - XPeng の CEO が、3〜4年以内にヒューマノイドロボット事業の利益が自動車事業を上回ると見通しを語った独占取材。
- **[Megaspeed now faces criminal charges in Singapore](https://techcrunch.com/2026/12/28/megaspeed-now-faces-criminal-charges-in-singapore/)** - Nvidia チップ搭載サーバー約1.62億ドル分を不正に移転したとして、シンガポールが Megaspeed を起訴。米国の輸出調査とは別件で、次回の出廷は2月下旬。

## Ars Technica
※ 72時間以内の新規技術記事がなく、7日以内の範囲でも該当は1件のみだった。
- **[The best tech of 2026 wasn't the stuff companies wanted me to buy](https://arstechnica.com/gadgets/2026/12/what-2026-taught-me-about-doing-more-with-less/)** - 安価なハードウェア、カスタムファームウェア、自作の楽しさを軸に、2026年の技術を振り返るコラム。

## 注目トピック
Google が Gemini のテスト環境から主力モデル2種のコードが不正に取得された件を公式に説明した。モデル開発・評価用の環境が攻撃面になり得ることを示す。一方、Linux 側では glibc のローカル権限昇格や、既定設定のカーネルでリモートからメモリ破壊に至り得るとされる報告が Lobsters に並び、基盤ソフトウェアの脆弱性対応が年末も続いている。

開発現場ではコーディングエージェントの運用ノウハウが目立つ。「AGENTS.md に書いても破られるので hook で止める」という Zenn の記事と、Qiita の hook による非同期検査・デプロイ制御の記事は同じ結論に向かっていた。AWS では WAF が攻撃用エージェント型フレームワークの IP 検出に対応しており、防御側でも AI 前提の対策が進んでいる。
