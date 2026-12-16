---
title: "Tech Feed ダイジェスト（2026年12月16日 昼）"
date: "2026-12-16T04:14"
category: "summary"
summary: "コーディングエージェントを狙うワーム、IIS 脆弱性の大規模悪用、Go の LLM 時代の貢献方針、AWS の Private CA 同期発行など"
tags: ["ai", "security", "aws", "go", "devops", "frontend"]
---

## はてなブックマーク (テクノロジー)
- **[今すぐ Lean を使うのをやめてください - cannorin.net](https://www.cannorin.net/blog/2026-12-16-lean)** ([241users](https://b.hatena.ne.jp/entry/s/www.cannorin.net/blog/2026-12-16-lean)) - 形式検証言語 Lean を扱った論考。ここ数日 Lean や AI による証明が話題になっており、その流行に一石を投じる内容とみられる（タイトルからの推測）。
- **[Pull request artifacts are now in public preview](https://blog.github.com/changelog/2026-12-15-pull-request-artifacts-public-preview/)** ([31users](https://b.hatena.ne.jp/entry/s/blog.github.com/changelog/2026-12-15-pull-request-artifacts-public-preview/)) - GitHub が Pull Request に成果物（artifacts）を紐付ける機能をパブリックプレビューにした。レビュー時にビルド成果物などを確認する運用に影響する。
- **[AIでも間違える？？SELECTとUPDATEの実行計画の違い - iimon TECH BLOG](https://tech.iimon.co.jp/entry/2026/12/16)** ([26users](https://b.hatena.ne.jp/entry/s/tech.iimon.co.jp/entry/2026/12/16)) - SELECT と UPDATE で DB の実行計画がどう異なるかを扱う。AI が実行計画を誤って判断する例を題材にしているようだ。
- **[ミノ駆動氏が提唱する「目的駆動設計」。AIに「SOLID原則で」と指示してもコードは良くならない理由 - レバテックLAB](https://levtech.jp/media/detail_994/)** ([25users](https://b.hatena.ne.jp/entry/s/levtech.jp/media/detail_994/)) - AI にコードを書かせる際、原則名を指示するだけでは設計が良くならないという問題提起。目的を軸にした設計を提案している。
- **[SaaS管理「ジョーシス」不正アクセス、コロプラで二次被害　認証情報悪用され社内ファイル名流出](https://www.itmedia.co.jp/news/article/2612/16/2000004065/)** ([15users](https://b.hatena.ne.jp/entry/s/www.itmedia.co.jp/news/article/2612/16/2000004065/)) - SaaS 管理サービスへの不正アクセスから、連携先企業で認証情報が悪用された。SaaS 連携のトークンや認証情報の管理を見直すきっかけになる事例。

## Zenn
- **[AIにAWS CLIを実行させるときaws sso loginのprofileさえ制限すれば安心だと思っていたがそんなことはなかった](https://zenn.dev/genda_jp/articles/62d965b8a9fc1c)** - IAM Identity Center 環境で、読み取り専用 profile に制限しても権限が分離できない落とし穴を解説。AI エージェントに AWS CLI を使わせる際の権限設計に直結する。
- **[週明けに出勤したら、CI の LLM 料金が 15 万円になっていた](https://zenn.dev/timetree/articles/ci-llm-cost-weekend-loop)** - 無人の週末に CI が LLM を呼び続けて約15万円が消えた事例。原因と再発防止策を振り返る。
- **[半年前からCrashlyticsをほぼ開かなくなった話](https://zenn.dev/kauche/articles/abd42586d7eff0)** - Crashlytics の BigQuery エクスポートを使い、判定は BigQuery とシェルだけで行う。LLM は推定原因の1行と修正にだけ使い、状態は DB を持たず GitHub issue に置く設計。
- **[AIエージェントの品質評価 ～ここがむずかしいよAIエージェント～](https://zenn.dev/simplex/articles/f420835fd98a65)** - エージェントの評価軸を、正確性・有用性・実行時間・実行コストの総合として整理。Skills の導入で実行時間や精度がどう変わるかも論点にしている。
- **[60超の事業・約6,500テーブルを支えるDMMのデータ基盤、OKFとモノレポでメタデータ管理を始めました](https://zenn.dev/dmmdata/articles/dmm-metadata-management)** - 約10PB・約6,500テーブルの BigQuery 基盤に AI エージェントを接続するため、モノレポでメタデータを管理する構成を紹介。設計上の悩みの現在地も書かれている。

## Qiita
- **[PDFの広告がうざいので調べていたら入れた覚えのないVPNが動いてて流石に激鬱](https://qiita.com/Sabakan0123/items/cc7fee4a8901f321d8b8)** - 広告経由で入れた PDF コンバータ系アプリの調査が発端で、意図せず VPN が動いていた体験談（冒頭抜粋より）。身近なアプリ経由のセキュリティリスクを示す。
- **[【OCI】RPC接続で通信トラブルが発生したらどうする？Network Visualizer・Path Analyzer・Flow Logを原因調査の観点で比較してみた](https://qiita.com/m3-kawashima/items/7a8a508437545ef15c86)** - OCI のリージョン間 RPC 接続の通信トラブルを、3つの診断ツールで切り分けて比較する後編（トラブルシューティング編）。
- **[AIが生成したソースコードがライセンス違反しないためにできること：スキャン編](https://qiita.com/nao_sato/items/0366b97bf7463329c5b1)** - AI 生成コードの動作や脆弱性は見ても、ライセンスは軽視されがちという問題意識から、スキャンによる対策を扱う（冒頭抜粋より）。
- **[SnowflakeのデータをコピーせずにOracle AI Data Platform（AIDP）の外部カタログからSQLで読んでみてみた](https://qiita.com/shirok/items/abc040a3c1a95492dc6c)** - データをコピーせずに外部カタログ経由で Snowflake を SQL から参照する検証。分散したデータ基盤を取り込みなしで使う構成を試している。
- **[量子クラウドって実際どうなの？第6の発見：待ち時間の短縮に工夫が必要](https://qiita.com/imh1104/items/0286091bf4b0e2f22028)** - 量子クラウドでは動作確認の実行環境に「待ち」が入るため、ソフトウェア開発側で待ち時間を減らす工夫が要る、という観点の考察（冒頭抜粋より）。

## AWS 新着
- **[AWS Private CA now supports synchronous issuance and higher request rates](https://aws.amazon.com/about-aws/whats-new/2026/12/private-ca-synchronous-issuance/)** (2026-12-15) - 証明書の同期発行と高いリクエストレートに対応。アプリ、ワークロード、デバイスが証明書を即時に取得できる。
- **[AWS CodeBuild now supports Lambda MicroVM compute](https://aws.amazon.com/about-aws/whats-new/2026/12/codebuild-lambda-microvm-support/)** (2026-12-14) - CodeBuild のコンピュートとして Lambda MicroVM が選べるようになった。ビルド環境の選択肢が増える。
- **[Amazon S3 Tables now support up to 100,000 tables per table bucket](https://aws.amazon.com/about-aws/whats-new/2026/12/s3-tables-100k-per-bucket/)** (2026-12-08) - テーブルバケットあたりの上限が1万から10万に拡大。リージョンあたり100バケットとの組み合わせで最大1,000万テーブルを作れる。
- **[AWS Network Load Balancer now supports QUIC Connection ID Encryption](https://aws.amazon.com/about-aws/whats-new/2026/12/nlb-supports-quic-cid-encryption/)** (2026-12-11) - QUIC の Connection ID が運ぶルーティング情報を暗号化し、セッションのプライバシーを守る。
- **[AWS Network Firewall now detects Agentic Offensive Frameworks](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-network-firewall-agentic-offensive-frameworks)** (2026-12-14) - アクティブ脅威防御のマネージドルールに、攻撃用エージェントフレームワーク（ARTEX、Cairn など）の IoC が追加された。AI 駆動の攻撃への対策が製品機能に入った例。

## Lobsters
- **[Go Contributions in the LLM Era](https://go.dev/blog/llm-era)** (118pt) - Go プロジェクト公式ブログによる、LLM 時代のコントリビューションの考え方。AI 支援で増える貢献をどう受け入れるかという OSS 運営の論点を扱う。はてブでも36usersを集めている。
- **[The Apparent End Of The Road For Oracle VirtualBox](https://www.phoronix.com/news/Oracle-VirtualBox-Apparent-End)** (106pt) - Oracle の VirtualBox 開発が事実上終わりに近づいているという Phoronix の報道。開発チーム解雇の噂があり、仮想化基盤の選定に影響しうる。国内メディアも同じ件を報じている。
- **[MNT Research: AI Policy](https://mntre.com/media/reform_md/2026-12-12-mnt-ai-policy.html)** (104pt) - ハードウェアメーカー MNT Research が公表した、自社プロジェクトにおける AI の扱いに関する方針。
- **[RFD 801 Technical Review at Oxide](https://rfd.shared.oxide.computer/rfd/0801)** (57pt) - Oxide Computer が RFD（設計文書）の形で公開した、技術レビューの進め方。
- **[apfmt: A Pretty Expressive Rust formatter](https://spirali.github.io/blog/apfmt/)** (35pt) - 表現力の高い pretty printing アルゴリズムを使った Rust フォーマッタ。

## dev.to
- **[How frame generation works, from building one for my Steam Deck](https://dev.to/maksim_romanov/i-wanted-to-understand-frame-generation-so-i-built-one-for-my-steam-deck-4lcg)** - フレーム生成の仕組みを理解するため、Steam Deck 向けに Rust で自作した記録。
- **[Your React Compiler Is Opting Out and Not Telling You](https://dev.to/johnnylemonny/your-react-compiler-is-opting-out-and-not-telling-you-3ckl)** - React Compiler は安全と証明できないコンポーネントを黙ってスキップし、ビルドは成功のまま残る。この無言のバイルアウトを見つけ、CI で失敗させる方法。
- **[I Tested 40 Prompt Injection Attacks on My AWS AI SRE. 12 Worked. Then I Fixed It.](https://dev.to/aws-builders/i-tested-40-prompt-injection-attacks-on-my-aws-ai-sre-12-worked-then-i-fixed-it-1ojl)** - 読み取り専用の AI SRE に40種のプロンプトインジェクションを試し、12件で根本原因を誘導された。対策後は 0/40 になり、レイテンシ増もなかったという。
- **[Why Your AGENTS.md Rots: The 9.87% Reflex Ceiling, the D < N * C Law, and Keeping Agent Guardrails Fresh After Compaction](https://dev.to/gde/why-your-agentsmd-rots-the-987-reflex-ceiling-the-d-n-c-law-and-keeping-agent-guardrails-3dj4)** - 散文のルールは9.87%の確率で破られるとして、決定論的なロックとの損益分岐や、コンテキスト圧縮後にガードレールを保つ方法を論じる。
- **[Build a query language in Go: from PEG grammar to SQL](https://dev.to/manuelarte/build-a-query-language-in-go-from-peg-grammar-to-sql-3n9f)** - クエリパラメータ式の REST フィルタを、PEG 文法でパースして SQL に変換する小さなクエリ言語として実装する。

## TechCrunch
- **[A new kind of cyberattack is targeting coding agents](https://techcrunch.com/2026/12/15/a-new-kind-of-cyberattack-is-targeting-coding-agents/)** - 標的の設定ファイルを書き換えるワームが、AI エージェントがセッション開始のたびに設定を読む性質を悪用する。エージェントの設定ファイルが攻撃面になる。
- **[Allstate finally admits massive tech outage was caused by AI-driven cyberattacks](https://techcrunch.com/2026/12/15/allstate-finally-admits-massive-tech-outage-was-caused-by-ai-driven-cyberattacks/)** - Allstate が、大規模な障害の原因は AI 駆動のサイバー攻撃だったと認めた。調査は継続中で、重大な財務影響はないとしている。
- **[Neuralwatt says it can double inference capacity without new power plants — here's how](https://techcrunch.com/2026/12/15/neuralwatt-says-it-can-double-inference-capacity-without-new-power-plants-heres-how/)** - データセンターが追加電力なしで推論処理量を2倍にできると主張するソフトウェア。電力が制約になる AI インフラの課題への一手。
- **[Kara raises $8.2M to cool AI chips with lab-grown diamonds](https://techcrunch.com/2026/12/14/kara-raises-8-2m-to-cool-ai-chips-with-lab-grown-diamonds/)** - AI チップの冷却が高コストなボトルネックになっており、人工ダイヤモンドを冷却に使うスタートアップが資金を調達した。
- **[OpenAI's Skydive offers high-speed voice-controlled computer use](https://techcrunch.com/2026/12/14/openais-skydive-offers-high-speed-voice-controlled-computer-use/)** - OpenAI のモデルに声で直接指示して PC を操作できる「Skydive」。Computer use の入力手段が音声に広がる。

## Ars Technica
- **[One of the most critical Windows vulnerabilities ever keeps getting hammered](https://arstechnica.com/security/2026/12/one-of-the-most-critical-windows-vulnerabilities-ever-keeps-getting-hammered/)** - NemesIIS と呼ばれる Windows の重大な脆弱性が、依然として大量に悪用されている。TechCrunch も、Microsoft 製 Web サーバーの欠陥で米政府系サイトが攻撃された件を別角度で報じている。
- **[Apple's messy compliance with Russia sanctions hits developers who left country](https://arstechnica.com/tech-policy/2026/12/apples-messy-compliance-with-russia-sanctions-hits-developers-who-left-country/)** - Apple が国籍を考慮せず、アカウント復旧の条件としてアプリの削除を求めている。国外へ移った開発者に影響が出ており、プラットフォーム規約と制裁対応の問題。
- **[Backblaze customer found a tracking pixel that sent user file names to LinkedIn](https://arstechnica.com/information-technology/2026/12/backblaze-customer-found-a-tracking-pixel-that-sent-user-file-names-to-linkedin/)** - Backblaze の管理画面に入っていたトラッキングピクセルが、ユーザーのファイル名を LinkedIn に送信していた。2021年にも Facebook ピクセルを誤って追加していた。（7日以内に範囲を広げて採用）
- **[Microsoft finally addresses years of complaints about Windows Search](https://arstechnica.com/gadgets/2026/12/microsoft-finally-addresses-years-of-complaints-about-windows-search/)** - Windows 11 のタスクバー検索が WebView2 ベースのシェルとプレビューペインをやめる。長年の性能不満への対応。（7日以内に範囲を広げて採用）

※ 新規で技術的な Ars Technica 記事が72時間以内に少なかったため、7日以内まで範囲を広げた。

## 注目トピック
AI コーディングエージェントを巡るセキュリティが複数ソースで目立った。TechCrunch は設定ファイルを書き換えるワームを、AWS は Network Firewall の攻撃エージェントフレームワーク検出を報じている。dev.to ではプロンプトインジェクションの実測、Zenn では AWS CLI の権限分離の落とし穴が取り上げられた。エージェントに渡す権限と、エージェントが読む設定の信頼性が主な攻撃面になっている。Allstate が障害の原因を AI 駆動の攻撃と認めた件も、この流れの延長にある。

OSS と開発基盤では、Go 公式ブログの LLM 時代のコントリビューション方針と、VirtualBox の先行き不安が Lobsters で上位に並んだ。AI 運用では Zenn の CI 料金暴走（15万円）や AI エージェントの評価軸の記事のように、コストと品質を仕組みで制御する実践報告が増えている。
