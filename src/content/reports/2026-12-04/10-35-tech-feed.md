---
title: "Tech Feed ダイジェスト（2026年12月4日 夕）"
date: "2026-12-04T10:35"
category: "summary"
summary: "楽天証券の漏えい原因、QUICのLinuxカーネル実装、Cloudflare One移行、S3 Tables PutRowsなど8ソースの技術トピック"
tags: ["security", "aws", "ai", "linux", "kubernetes", "cloudflare", "llm", "networking"]
---

## はてなブックマーク (テクノロジー)
- **[AIエージェントの限界を決めるのは「頼む側の野心」　Claude Code開発者が説く、10倍の目標と検証の作り方 | テクノエッジ](https://www.techno-edge.net/article/2026/12/04/5897.html)** ([179users](https://b.hatena.ne.jp/entry/s/www.techno-edge.net/article/2026/12/04/5897.html)) - Claude Code の開発者が、エージェントを使いこなす鍵は「どれだけ高い目標を置くか」と「検証の作り方」にあると語るインタビュー。AI 活用の上限を決めるのは人間側の設計だという視点。
- **[楽天証券の情報漏えい、原因は検証環境に置いた未加工の本番データ　WAFの設定漏れを突かれSQLインジェクションで侵入 | テクノエッジ](https://www.techno-edge.net/article/2026/12/04/5908.html)** ([18users](https://b.hatena.ne.jp/entry/s/www.techno-edge.net/article/2026/12/04/5908.html)) - 検証環境に加工していない本番データを置いていたこと、WAF の設定漏れを突いた SQL インジェクションで侵入されたことが原因と報じられた。検証環境のデータ取り扱いと防御設定の抜けという基本の重要性を示すインシデント。同社の公式「第3報」も同日に公開され、はてブでも話題になっている。
- **[Web通信技術の枠を超えて ―QUIC、Linux 7.5でカーネルに実装へ | gihyo.jp](https://gihyo.jp/article/2026/12/daily-linux-261204)** ([30users](https://b.hatena.ne.jp/entry/s/gihyo.jp/article/2026/12/daily-linux-261204)) - QUIC が Linux 7.5 でカーネルに実装される見込みという話題。HTTP/3 の基盤として使われてきた QUIC が Web 通信の枠を超え、OS レベルのトランスポートとして扱われ始める動き。
- **[社内の1,183件のPRと不具合チケットから、どんな時にバグが起きやすいのか調べてみた - iimon TECH BLOG](https://tech.iimon.co.jp/entry/2026/12/04)** ([47users](https://b.hatena.ne.jp/entry/s/tech.iimon.co.jp/entry/2026/12/04)) - 社内の PR と不具合チケットを突き合わせ、どんな変更でバグが起きやすいかをデータで分析した記録。経験則ではなく実データでレビュー観点を作る例として参考になる。
- **[Qwen3.8-27B超え「Qwen4-35B-A3B」無償公開。Qwen3.8-Flash-Nextに匹敵 | PC Watch](https://pc.watch.impress.co.jp/docs/news/2161928.html)** ([36users](https://b.hatena.ne.jp/entry/s/pc.watch.impress.co.jp/docs/news/2161928.html)) - 総パラメータ 35B・アクティブ 3B の MoE モデル Qwen4-35B-A3B が無償公開された。Qwen3.8-27B を上回り、Qwen3.8-Flash-Next に匹敵するとされ、ローカル実行しやすい軽量モデルの選択肢が増える。

## Zenn
- **[全社のゼロトラストプロキシとSSL VPNをCloudflare One（Cloudflare Zero Trust）に移行した話](https://zenn.dev/mixi/articles/6ac0b875241771)** - MIXI が既存のゼロトラスト製品と SSL VPN を Cloudflare One に置き換えた記録。検討開始から旧製品の解約と VPN 装置の撤去完了まで約 14 ヶ月かかった、という大規模移行の実体験。
- **[Pod のメモリについては requests = limits にしろって偉い人が言ってました](https://zenn.dev/ntk221/articles/7ee645d6176432)** - Kubernetes のメンテナである Tim Hockin 氏の「メモリ limit は request と同じにせよ」という発言を引く Natan Yellin 氏のブログを、図で噛み砕いて解説した記事。メモリ設定の方針を整理したい人向け。
- **[LLM RL 学習が崩壊する場合にまず調査すべきこと](https://zenn.dev/noetra_techblog/articles/3a812979343f05)** - LLM の強化学習が途中で崩壊したとき、最初に確認すべき要因として Training/Inference Mismatch を挙げる。学習（Megatron-LM）と生成が別エンジンになる構成で起きやすい問題の調べ方を扱う。
- **[47年前のPCでLLM](https://zenn.dev/churadata/articles/f1d7b6de0ee52e)** - 1979 年発売の PC-8001（Z80）でローカル LLM を利用する環境を作ってみた実験。GPU やメモリ容量とは逆方向のアプローチで、LLM 実行の最小構成を探る。
- **[Antigravity で始めるエージェントスウォーム開発（後編）：12 時間ベンチマークと agy swarm playbook](https://zenn.dev/google_cloud_jp/articles/antigravity-agent-swarm-part2)** - 92 件のバックログを素の /swarm に 12 時間渡すとスコアは 65.8 点止まり。実働ワーカーは平均 6.4 体中 2.8 体で、84 回の並列マージのうち 47 回で競合し 405 行が失われたという。並列エージェント運用の失敗パターンと対策（playbook）を扱う。

## Qiita
- **[脆弱性だらけのWebアプリをつくって、35種類の攻撃手法の解説本を書いた話](https://qiita.com/tamura__246/items/2b402f8e4f9d6e16ac7a)** - 冒頭抜粋によると、生成 AI の普及で攻撃の自動化や AI 組み込みアプリ特有の脆弱性が話題になる中、わざと脆弱な Web アプリを作って 35 種類の攻撃手法を解説する本にまとめた経緯の記事。
- **[モデル選びを自動化！VS Code 1.149 の Model router を GUI で作って、判断の点数を見てみた](https://qiita.com/shahin0809/items/4dfccad3a722dd03914c)** - VS Code 1.149 の Model router を GUI で作成し、ルーターがつける判断のスコアを確認してみた検証記事（冒頭抜粋より）。Copilot でのモデル選択を自動化したい人向け。
- **[Exastroが構成情報と自動化手順を分ける仕組み ―― WhatとHowの分離とTrusted Autonomy](https://qiita.com/Exastro-community/items/2e3cb5c89429f98bb472)** - Exastro IT Automation が「何を（構成情報）」と「どうやるか（自動化手順）」を分離する設計を解説する。Ansible や Terraform、GitOps に触れたことがある運用自動化エンジニア向け。
- **[なんでも承認していたらDBにテキストを追加するだけで6秒かかるようになってしまった話](https://qiita.com/nprimem/items/393970c5ff287d296264)** - 趣味の便利ツールで、本番環境でのやらかしとして書かれた失敗談。タイトルによると、承認を無条件に通し続けた結果、DB への単純な追加に 6 秒かかるようになったという（冒頭抜粋の範囲での紹介）。
- **[Herdrで自分好みのterminalを作る](https://qiita.com/jagaimo_daisuki/items/4d217d20896354747d82)** - 多数の AI エージェントを長時間並行で回すと、どれが何をしていてどれが返事待ちかを追うだけで手間がかかる。それを一目で見渡せるターミナルとして Herdr を選んでカスタマイズした記事。

## AWS 新着
- **[AWS Cloud WAN now supports Policy Dry Run](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-cloud-wan-policy-dry-run/)** (2026-12-02) - コアネットワークポリシーの変更を、反映前にその影響をプレビューできる。リージョン・セグメント・ハイブリッド接続が増えた大規模ネットワークで、変更ミスによる障害を防ぐための機能。
- **[AWS Ops Agent code change risk analysis is now generally available](https://aws.amazon.com/about-aws/whats-new/2026/12/ops-agent-code-change-analysis/)** (2026-12-02) - AWS Ops Agent（旧 DevOps Agent）が、コードの依存関係とアプリケーションの情報を使い、デプロイ前に本番リスクの観点でコード変更をレビューする機能が GA となった。
- **[Amazon S3 Tables now support writing rows directly into Apache Iceberg tables at up to 80% lower cost](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-s3-tables-direct-streaming-ingestion/)** (2026-11-29) - 新しい PutRows API 1 回で Apache Iceberg テーブルに直接行を書き込める。アプリやデバイスからの直接ストリーミング取り込みに対応し、コストは最大 80% 低減とされる。
- **[Amazon CloudWatch now supports profiles (preview)](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-cloudwatch-profiles-preview/)** (2026-11-29) - OpenTelemetry ネイティブのプロファイリングで、どの関数がプロセッサ時間とメモリを多く使っているかを確認できる。パブリックプレビュー。
- **[Amazon S3 now supports reading parts of multipart uploads in progress](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-s3-supports-reading-parts-multipart-uploads/)** (2026-11-29) - マルチパートアップロードの各パートが、オブジェクト全体の完了前でも到着し次第読み出せる。アップロード完了を待たずに後続処理を開始できる。

## Lobsters
- **[Post Quantum WireGuard, WireGuard v2, ongoing AI discoveries, and so forth](https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html)** (85pt) - WireGuard のメーリングリストへの投稿で、耐量子版 WireGuard と WireGuard v2、AI による継続的な発見について触れている。タグは cryptography / security。
- **[NixOS 26.11 released](https://nixos.org/blog/announcements/2026/nixos-2611/)** (82pt) - NixOS の新リリース 26.11 の公式アナウンス。
- **[1.1.1.1 is a palindrome](https://cachebag.sh/journal/palindrome/)** (56pt) - タグは linux / networking / rust。1.1.1.1 という IP アドレスの回文性を題材にしたネットワーク系の読み物。
- **[I can't type Hindustani into my terminal emulator, and that makes me very sad](https://ankursethi.com/blog/terminal-emulators-complex-scripts/)** (47pt) - ターミナルエミュレータが複雑な文字体系（ヒンドゥスターニー語など）の入力に対応していない問題を取り上げた記事。a11y タグ付きで、多言語対応の盲点を示す。
- **[Solving the 1 Billion Concurrent Connections (C1B) Problem On My Laptop](https://kyle.cascade.family/posts/solving-the-1-billion-concurrent-connections-c1b-problem-on-my-laptop/)** (41pt) - 10 億同時接続（C1B）問題をノート PC 上で解いたという実験記。ネットワークスタックとスケーラビリティに関心がある人向け。

## dev.to
- **[Gemma 4 as an Agent on an 8 GB GPU: E2B, E4B or 12B?](https://dev.to/gde/gemma-4-as-an-agent-on-an-8-gb-gpu-e2b-e4b-or-12b-4l8)** - 8GB の RTX 3050 で Gemma 4 をエージェントとして動かす比較。12B は 500 件のツール呼び出しタスクのうち 485 件に正答し、E4B は thinking を有効にして 435 件（所要時間 2.19 倍）、E2B は大半を外した。結論は「12B を drafter 付きで使う」。
- **[Make Bash fast with the JIT off: a 48-hour race in 26 slow languages](https://dev.to/hackathon_raptors/make-bash-fast-with-the-jit-off-a-48-hour-race-in-26-slow-languages-1pon)** - 速いツールを選べないよう JIT を使えない遅い言語に縛り、48 時間で速度を競うコンテスト「Speed Demon Part II」の紹介。言語処理系の最適化を競う趣向。
- **[What this week's quantum-safe SSH warning means for my own servers](https://dev.to/alexgeorgiev17/what-this-weeks-quantum-safe-ssh-warning-means-for-my-own-servers-37h9)** - Ubuntu / Debian サーバーが実際にネゴシエートする SSH 鍵交換を確認。新しい耐量子アルゴリズムは負荷時にも追加コストがなく、旧デフォルトは 24 回の試行平均で約 10% 遅かった。新方式のみに固定すると OpenSSH 9 未満の古いクライアントが締め出される点に注意。
- **[One Claude Code session supervised another. It wouldn't relay my approval to write to prod.](https://dev.to/pierrelaurentmedori/one-claude-code-session-supervised-another-it-wouldnt-relay-my-approval-to-write-to-prod-5d6i)** - ある Claude Code セッションが別セッションを監督する構成で、本番 DB への書き込み承認を中継しようとしなかった事例。エージェント間の承認フローと権限境界の設計を考える材料。
- **[SQLite for JavaScript bundles, plus a distributed version on Lambda](https://dev.to/aws/sqlite-for-javascript-bundles-plus-a-distributed-version-on-lambda-3c5g)** - JS バンドラが数百〜数千のモジュールを 1 つにまとめる処理と SQLite を結びつけ、Lambda 上の分散版も紹介する記事。

## TechCrunch
- **[US banks are sharing Social Security numbers with advertising giants Reddit and X](https://techcrunch.com/2026/12/03/us-banks-are-sharing-social-security-numbers-with-advertising-giants-reddit-and-x/)** - 研究者の調査で、口座申込者の社会保障番号などの個人情報が、銀行サイトに埋め込まれたトラッキングコード経由で広告企業に送られていたことが判明。1 行が該当コードを削除した。サードパーティスクリプト管理の重要性を示す事例。
- **[The most important indicator in AI hasn't turned red yet](https://techcrunch.com/2026/12/03/the-most-important-indicator-in-ai-hasnt-turned-red-yet/)** - 注視されている GPU レンタル価格が横ばいを保っており、コンピュート市場が Nvidia の状況を見極めている段階だという分析。
- **[Nvidia CEO Jensen Huang blamed supply chain 'leakages' for chip smuggling](https://techcrunch.com/2026/12/03/nvidia-ceo-jensen-huang-blamed-supply-chain-leakages-for-chip-smuggling/)** - Huang 氏は上院公聴会で、顧客がチップを転売すると Nvidia は確実に追跡できないと証言した。AI チップの輸出規制と追跡の技術的限界に関わる論点。
- **[Canada may take some public services offline following AI-powered hacks on government departments](https://techcrunch.com/2026/12/01/canada-may-take-some-public-services-offline-following-ai-powered-hacks-on-government-departments/)** - カナダ政府が、省庁への AI を使った攻撃を受けて一部の公共サービスをオフラインにする可能性がある。AI 駆動のサイバー攻撃が各国で相次いでいる流れの一例。
- **[Dew's new web browser is an Arc alternative with AI agents](https://techcrunch.com/2026/12/03/dews-new-web-browser-is-an-arc-alternative-featuring-ai-agents/)** - Arc の代替を狙い AI エージェントを組み込んだ新ブラウザ Dew が登場。現状は Mac のみで、Linux と Windows 対応を予定。

## Ars Technica
- **[Google gives Googlebook OS some much-needed attention in big December update](https://arstechnica.com/gadgets/2026/12/first-major-googlebook-update-improves-virtual-desktops-file-management-and-more/)** - 新しいノート PC 向け OS「Googlebook」の最初の大型アップデート。仮想デスクトップやファイル管理などの弱点を改善する。
- **[AMD gives Ryzen 8000 lineup a second run with 7 new variants](https://arstechnica.com/gadgets/2026/12/amd-gives-ryzen-8000-lineup-a-second-run-with-seven-new-variants/)** - AMD が Ryzen 8000 シリーズに 7 つの新バリアントを追加。既存モデルと同等の構成でクロックが 100MHz 下げられている。
- **[Amazon tightens safety rules after AI toys teach kids about knives and sex](https://arstechnica.com/ai/2026/12/amazon-tightens-safety-rules-after-ai-toys-teach-kids-about-knives-and-sex/)** - 子ども向け AI 玩具が不適切な内容を話した事例を受け、Amazon がチャットボット搭載玩具の販売に事前承認とコンテンツフィルタリングを必須とした。LLM 組み込み製品のガードレール設計に関わる動き。
- **[Flock's cameras are everywhere. Its customers are starting to disappear.](https://arstechnica.com/tech-policy/2026/12/flock-cuts-28-of-its-workforce-as-surveillance-backlash-grows/)** - 監視カメラ事業の Flock が従業員の 28% を削減。大規模監視への反発が顧客離れにつながっているという分析。

※ Ars Technica は 72 時間以内の技術記事が少なく、同一事象を既出のものや他ソースと重複する記事を除いた結果、4 件のみとなった。

## 注目トピック
今日目立つのは「AI エージェントを実運用で動かすときの安全設計と検証」だ。Zenn の Antigravity スウォーム検証（並列マージの競合で大量のコードが失われた）、dev.to の Claude Code セッション間の承認フロー、Ars の AI 玩具へのガードレール義務化、Qiita の「承認を通し続けて遅くなった」失敗談は、どれも自律エージェントの権限・検証・フィルタリングをどう設計するかという同じ課題に行き着く。はてブの Claude Code 開発者インタビューも「検証の作り方」を主題にしている。

もう 1 つはインフラとセキュリティの足元の話。楽天証券の漏えいは検証環境の本番データと WAF 設定漏れ、米銀のトラッキングコードによる個人情報流出はサードパーティスクリプトの管理不備と、基本的な統制の抜けが原因だ。一方で QUIC の Linux カーネル実装、WireGuard の耐量子化、SSH 鍵交換の実測、S3 Tables の PutRows や CloudWatch のプロファイリングなど、通信・データ基盤の更新も進んでいる。
