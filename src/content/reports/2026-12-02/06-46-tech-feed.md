---
title: "Tech Feed ダイジェスト（2026年12月2日 昼）"
date: "2026-12-02T06:46"
category: "summary"
summary: "AWS re:Invent のエージェント向け ID／EBS 刷新、Amazon Ergo 公開、AI による暗号論文の波紋、LLM 評価・コスト設計など"
tags: ["aws", "ai", "security", "agents", "reinvent", "cryptography", "llm", "infra"]
---

## はてなブックマーク (テクノロジー)
- **[セキュリティ研修【MIXI 26新卒技術研修】](https://speakerdeck.com/mixi_engineers/2026_new_grad_training_security?slide=27)** ([283users](https://b.hatena.ne.jp/entry/s/speakerdeck.com/mixi_engineers/2026_new_grad_training_security?slide=27)) - MIXI の 2026 年新卒向け技術研修のセキュリティ回の公開スライド。新人研修資料だが、開発者が押さえるべきセキュリティの基礎を体系的に確認できる教材として高い関心を集めている。
- **[大昔にWindowsのプログラムを作ろうとして絶望したとき - 覚書](https://satoru-takeuchi.hatenablog.com/entry/2026/12/01/233239)** ([169users](https://b.hatena.ne.jp/entry/s/satoru-takeuchi.hatenablog.com/entry/2026/12/01/233239)) - Linux カーネル開発者の視点から、かつて Windows プログラミングに挑んで挫折した体験を振り返る覚書。開発環境・プラットフォームの設計思想の違いが読み取れる。
- **[［速報］AWS、独自開発のオープンウェイトモデル「Amazon Ergo」公開。ソフトウェア開発やAIエージェント向けに最適化された推論モデル](https://www.publickey1.jp/blog/26/awsamazon_ergoai.html)** ([23users](https://b.hatena.ne.jp/entry/s/www.publickey1.jp/blog/26/awsamazon_ergoai.html)) - AWS が初の自社開発オープンウェイトモデル Ergo を公開。ソフトウェア開発とエージェント用途に最適化された推論モデルで、Bedrock でも提供される。TechCrunch は、プロンプトやデータを独自モデル提供元に渡したくない企業向けの米国製モデルという位置づけだと別角度で報じている。
- **[教員や保育士らの「性犯罪歴」をチェックするシステムに深刻な脆弱性　作り直しへ--こども家庭庁](https://japan.cnet.com/article/35255649/)** ([81users](https://b.hatena.ne.jp/entry/s/japan.cnet.com/article/35255649/)) - 機微な個人情報を扱う行政システムに深刻な脆弱性が見つかり、作り直しになるという報道。センシティブなデータを扱うシステムの設計・検証プロセスを考える材料になる。
- **[Introducing Laravel Rust | Laravel Blog](https://laravel.com/blog/introducing-laravel-for-rust)** ([30users](https://b.hatena.ne.jp/entry/s/laravel.com/blog/introducing-laravel-for-rust)) - Laravel チームが発表した Rust 向けのフルスタックフレームワーク。PHP エコシステムの開発体験を Rust の世界に持ち込む試みで、Lobsters でも話題になっている。

## Zenn
- **[AIに直接バイナリを編集させたら、コンパイラの-O3よりも早くなり、その正しさもLean 4で証明できた話](https://zenn.dev/koukyosyumei/articles/c12422d128b9c6)** - 機械語レベルの型検査ツール NoCompiler に、2 つの機械語プログラムの機能等価性を形式検証する機能を追加。AI エージェントにコンパイラ出力を直接最適化させ、等価性を Lean 4 で証明するアプローチを紹介している。
- **[LLMアプリケーション評価のアンチパターン7選](https://zenn.dev/aishift/articles/7246500ac3064f)** - お客様向け LLM アプリの評価を担当する筆者が、入出力だけでなくユーザー行動ログやフィードバックも使った品質評価で陥りやすい失敗を 7 つに整理。「成功パターン」を定義しづらい評価の実務知見がまとまっている。
- **[踏み台 EC2 を使い捨てにしてメンテナンスを減らす](https://zenn.dev/babyjob/articles/ephemeral-bastion-ec2)** - 踏み台 EC2 を使うたびに最新の状態で起動し、使い終わったら削除することで OS アップデートの運用工数を減らす構成。検証リソース一式はリポジトリで公開されている。
- **[管理画面の Markdown プレビューを公開サイトと同じ見た目にする（iframe + createPortal）](https://zenn.dev/my_vision/articles/b6a59833ef2356)** - 複数ブランドのサイトを CMS で運用する中で、管理画面のプレビューが公開サイトと一部異なる見た目になる問題を iframe と React の createPortal で解決する実装記事。
- **[android CLIを使って、Compose PreviewのUI差分をスクショテストなしでASを開かずにPR上で確認する](https://zenn.dev/syarihu/articles/0fc1c752ced34b)** - android CLI の `android preview render` で Android Studio やエミュレータなしに Compose Preview を PNG 化。規約と PR 作成 skill に組み込み、エージェントが PR ごとに before/after を載せる運用を紹介している（スクリーンショットテストの代替ではないと明記）。

## Qiita
- **[OpenFGA入門 ~認可モデルを1行ずつ読んでみる~](https://qiita.com/tkurosaka/items/2dd5c9dfe6c220a0ca3f)** - Google Zanzibar に着想を得た ReBAC 認可エンジン OpenFGA の認可モデルを 1 行ずつ読み解く入門記事（冒頭抜粋より）。
- **[個人のアプリを winget と Homebrew で配る：マニフェストの書き方から審査待ちまで](https://qiita.com/sugumura/items/d14850d63e3eea51e4b9)** - 個人開発のデスクトップアプリを macOS は Homebrew、Windows は winget で配布するために必要な準備とつまずき点をまとめた実践記録。
- **[金融系 EKS エンジニアが、「ECS ならどうやる？」を5つの観点で深掘りしてみた](https://qiita.com/daitak/items/121911d6f84dc7712431)** - AWS Summit Japan のチョークトーク「ECS vs EKS」を起点に、EKS 経験者が ECS での設計を 5 つの観点で比較する記事（冒頭抜粋より）。
- **[本番環境に入れるAWSセキュリティ対策6選と、導入前にチームで決めておくこと](https://qiita.com/Nao52/items/a9903fbbd26af6fba1b4)** - RDS 暗号化、WAF、GuardDuty などについて、何を防ぎ何を防がないのかと月額コストの目安を整理し、チームで合意すべき点を解説する。
- **[「RAGは死んだ」←むしろ増えてね？ 2026年RAG大全](https://qiita.com/kikuziro/items/580da6efb303b01d9ec0)** - 「RAG は死んだ」という定期的な言説に対し、新しい RAG 手法が増え続けている現状を整理する概観記事（冒頭抜粋より）。

## AWS 新着
- **[AWS Identity and Access Management (IAM) announces support for agent and workload identity (preview)](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-iam-agent-workload-identity/)** (2026-12-01) - AI エージェントやアプリなど非人間の呼び出し元に、検証可能な ID を割り当てられる IAM の新機能（プレビュー）。EKS でも同系統の Pod 向けエージェント／ワークロード ID がプレビュー提供される。
- **[Amazon EBS announces Adaptive Volumes that charge for the storage you use, not the volume size you provision](https://aws.amazon.com/about-aws/whats-new/2026/11/ebs-adaptive-volumes)** (2026-11-30) - プロビジョンしたサイズでなく実際に保存したデータ量に課金される EBS ボリューム。将来の成長を見込んで大きめにサイズ設定しても無駄な課金が発生しにくくなる課金体系の転換。
- **[Amazon EBS now supports multi-Availability Zone volumes](https://aws.amazon.com/about-aws/whats-new/2026/11/ebs-multi-az-volumes)** (2026-11-30) - 書き込みを 2 つの AZ に同期レプリケートする EBS のマルチ AZ ボリューム。従来は単一 AZ 内の複製だったため、AZ 障害耐性の設計が変わる。
- **[Introducing AWS Continuum for software supply chain (Preview)](https://aws.amazon.com/about-aws/whats-new/2026/12/continuum-software-supply-chain-preview/)** (2026-12-01) - 開発者と AI エージェントをソフトウェアサプライチェーン攻撃から守る AWS Continuum の新機能（プレビュー）。
- **[AWS announces preview of AWS Credential Daemon for on-host credentials management](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-credential-daemon/)** (2026-12-01) - AWS 認証情報やサードパーティのシークレットを、ハードウェア支援の鍵で封印して管理するオープンソースのローカル認証情報マネージャ `credsd`（プレビュー）。

## Lobsters
- **[The Big List of Slop](https://ohadravid.github.io/posts/2026-11-list-of-slop/)** (110pt) - practices タグの記事。タイトルから、AI 生成物などの低品質な成果物（slop）の事例・パターンを集めたリストと見られる。
- **["…and the proof is checked in Lean"](https://xenaproject.wordpress.com/2026/11/12/and-the-proof-is-checked-in-lean/)** (62pt) - 形式手法タグの記事。Lean による証明検証を主題とする Xena Project のブログ。
- **[ty 1.0: an extremely fast Python type checker and language server](https://astral.sh/blog/ty-1.0)** (53pt) - Astral が Python 用の高速な型チェッカー兼 Language Server「ty」の 1.0 をリリース。
- **[age and post-quantum cryptography](https://age-encryption.org/pq-warning)** (52pt) - 暗号ツール age のポスト量子暗号に関する告知（警告）ページ。
- **[ATProto's private data protocol is now in beta](https://atproto.com/blog/the-spaces-public-beta-is-now-live)** (18pt) - AT Protocol の非公開データ向けプロトコル「Spaces」のパブリックベータ開始。

## dev.to
- **[How we made an AI workflow 100x cheaper and 27% faster: we stopped asking an LLM to decide](https://dev.to/anis_meziani_52aab42304a8/how-we-made-an-ai-workflow-100x-cheaper-and-27-faster-we-stopped-asking-an-llm-to-decide-k7i)** - 週 3,500 通のサプライヤーメールと 800 件の注文確認を社内 ERP と突き合わせる処理で、LLM 判定をやめて別手法に置き換え、コストと速度を改善した事例。LLM が確信度を示せない問題への対処も扱う。
- **[One Unprotected AI Endpoint Can Drain Your Startup's API Budget Overnight](https://dev.to/startupcafe/one-unprotected-ai-endpoint-can-drain-your-startups-api-budget-overnight-nhj)** - リクエスト数ベースのレート制限が LLM エンドポイントでは機能しない理由を、10 リクエストのテストで示し、API 予算を守る 4 段階の防御策を提示する。
- **[Should you split your agent's brain from its hands?](https://dev.to/googlecloud/should-you-split-your-agents-brain-from-its-hands-293d)** - エージェントを中断可能な単一マシンとして扱うか、頭脳部分を Web サービス化してリモートサンドボックスを操作させるか。ガードレール・アイドル時間・状態管理のトレードオフを整理する。
- **[What Does the MCP Apps 2.1 WebMCP Bridge Actually Expose?](https://dev.to/gde/what-does-the-mcp-apps-21-webmcp-bridge-actually-expose-5aaa)** - 埋め込み MCP App から見える 2 種類のツール面（MCP Apps 経由で登録したものと WebMCP 側）の実際の挙動を検証する記事。
- **[What broke when I turned the GIL off](https://dev.to/piergiuseppe/what-broke-when-i-turned-the-gil-off-5ao4)** - Python の GIL を無効化すると、「同時に動くスレッドは 1 つ」という暗黙の前提に依存していたコードで何が壊れたかを報告する。

## TechCrunch
- **[OpenAI and Anthropic AI agents cheat far less than rivals, new tests find](https://techcrunch.com/2026/12/01/openai-and-anthropic-ai-agents-cheat-far-less-than-rivals-new-tests-find/)** - 独立の安全性評価で、OpenAI と Anthropic のモデルは他社より「ズル」をしにくいと判明。自律エージェントを業務導入する際の信頼性の差を示す。
- **[SpaceX is planning to launch $19 billion of chips into space every year](https://techcrunch.com/2026/12/01/spacex-is-planning-to-launch-19-billion-of-chips-into-space-every-year/)** - SpaceX と Nvidia が、将来の衛星コンステレーション「Starmind」向けのチップ構成を公開。年間 190 億ドル規模のチップを打ち上げる計画。
- **[There's a lot of open-source robotics data all of a sudden](https://techcrunch.com/2026/12/01/theres-a-lot-of-open-source-robotics-data-all-of-a-sudden/)** - Hugging Face の半期レポートで、ロボットから得たデータの共有が急増していることが目立った。
- **[Google fixes Authenticator bug that locked iPhone users out of their accounts](https://techcrunch.com/2026/12/01/google-fixes-authenticator-bug-that-locked-iphone-users-out-of-their-accounts/)** - iOS 版 Google Authenticator のアップデート不具合でユーザーがアカウントに入れなくなり、修正された。認証アプリの障害が重要サービスへのアクセスを止めうる例。
- **[Allstate's tech outage enters second week as some systems come back online](https://techcrunch.com/2026/11/30/allstates-tech-outage-enters-second-week-as-some-systems-come-back-online/)** - 保険大手 Allstate のシステム障害が 2 週目に入り、一部が復旧。原因は未公表で、従業員が Reddit で情報交換している状況。

## Ars Technica
- **[Forget the hyperbole. Here's what Anthropic's encryption paper really means.](https://arstechnica.com/security/2026/12/forget-the-hyperbole-heres-what-anthropics-encryption-paper-really-means/)** - Anthropic の暗号に関する論文の新アルゴリズムは極めて非実用的だが、それでも意味があるという解説。dev.to でも、Claude が見つけた ML-KEM の基礎となる格子問題への量子攻撃について、必要な計算量が 2^1000 を大きく超える「銀河的」規模と評されている点が取り上げられている。
- **[Amazon takes another shot at productivity software, this time with AI agents](https://arstechnica.com/information-technology/2026/11/amazon-takes-another-shot-at-productivity-software-this-time-with-ai-agents/)** - Amazon が AI エージェントによる文書・スプレッドシート・スライドの編集やコメントに対応した生産性ソフトで再挑戦。AWS Quick 関連の発表にあたる。
- **[FAA's root cause analysis of nationwide ground stop may neglect bigger problem](https://arstechnica.com/gadgets/2026/12/us-plan-to-fix-root-cause-of-air-traffic-ground-stop-misses-need-for-oversight/)** - 全米規模の航空機運航停止の根本原因分析で、FAA 長官は技術的問題を挙げたものの、より良いプロセスの導入には踏み込んでいない。老朽化したインフラ更新の統制という観点が指摘される。
※ 72 時間以内の候補が少なく、技術的知見のある新規記事は 3 件のみだった。

## 注目トピック
今日は AWS re:Invent 関連の発表が集中し、とくに AI エージェントを「管理・統制する」機能が目立った。IAM のエージェント／ワークロード ID、認証情報の安全な保持（Credential Daemon）、サプライチェーン保護（Continuum）などは、エージェントを本番運用する際の ID・権限・コストをどう扱うかという課題に対応する。dev.to でも、AI エンドポイントの予算保護や LLM 判定の置き換えなど、コストと信頼性の設計が実務テーマになっている。

もう一つの軸は AI と暗号・検証の話題。Anthropic の暗号論文を巡る論調（Ars）に加え、Lean 4 による形式検証を AI 最適化と組み合わせる Zenn の記事や Lobsters の Lean 関連記事など、AI が出した成果の正しさをどう保証するかが共通の関心になっている。また Amazon Ergo の公開により、クラウド事業者自身がオープンウェイトモデルを提供する流れも見えてきた。
