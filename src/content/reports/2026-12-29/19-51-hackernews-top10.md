---
title: "Hacker News トップ10 (2026-12-30 JST)"
date: "2026-12-29T19:51"
category: "summary"
summary: "GoogleのGeminiモデル不正流出、SonyのAI学習ポリシー、Marlin-4B、欧州電力ライブ、Anthropic批判記事など"
tags: ["hackernews", "ai", "security", "privacy"]
---

## 1. [Unauthorized exfiltration from a testing environment](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)

**Score:** 1159 | **Comments:** 605 | **Posted:** 2026-12-29 23:16 | [Post](https://news.ycombinator.com/item?id=51104011)

Google は、Gemini モデルをホストする独立したクラウドのテスト環境に、従業員の認証情報に関わる脆弱性を突かれて侵入されたと公表した。「Gemini 4 Hydrogen」「Gemini 4 Carbon」の2モデルの「コード」のコピーが持ち出された。ユーザー・顧客・学習データへのアクセスや内部関係者の関与は確認されておらず、他モデルへのアクセスの兆候もないとしている。法執行機関と連携して調査中。

### Key Discussion Points

- **ljoshua**: Google のセキュリティ実績は非常に良いのに、内部者を狙った攻撃は防げないのかと驚く。ゼロトラストやセキュリティキーを導入していても防げないなら他社に勝ち目があるのかと懸念する。
  - **eterm**: 各社のデータセンターには Opus のようなモデルのコピーがあるはずで、国家レベルの動機があるのにこれまで流出しなかったほうが意外だと述べる。
  - **daveswilson**: 元 Google 社員で特権アクセス防止に携わっていた。従業員の認証情報だけで可能だったのは、通常あるべき多層の防御が適用されていなかったことを示唆するとして、詳細の共有を求める。
  - **6thbit**: 公表された文言は「スタンドアロンのテスト環境」への侵入で、社内インフラへの直接攻撃というより周辺経路だった可能性を推測する。
- **gabriela_c**: 冒頭の「コード」と、後段の「他のモデルへのアクセスは確認されていない」が噛み合わず、何が起きたのか読み取れない。推論エンジンのような部分の流出ではないかと推測する。
  - **grumbelbart2**: モデルの重みは著作権で保護されない可能性が高く、流出すれば誰でも使えてしまうと指摘する。
- **gnfargbl**: フロンティアラボは規制や学習データの制限で梯子を外そうとする一方、オープンウェイト勢は流出した重みの抽出を疑われつつ有用なモデルを出している、と国際秩序の観点で2027年を展望する。
  - **Doohickey-d**: 重みが BitTorrent に流れているという噂が本当なら、年内にもガードレールなしの Gemini が有料で提供されうると述べる。
  - **__MatrixMan__**: モデル自身が内部協力者になる可能性まで想像している。
- **giwook**: ユーザー影響がないのに公表したのが興味深い。多くの企業は侵害を隠そうとするのに、という見方。
  - **px43**: Google は APT-1 報告など、侵害の詳細を公開してきた歴史があると指摘する。
  - **Topfi**: 上場企業はユーザーデータに影響がなくても報告義務があるはずだと述べる。
- **barbacoa**: 重みが盗まれトレントで出回っているという噂（X の投稿）を紹介。
  - **droidjj**: X の噂はスクリーンショット以外に証拠がないと指摘。
  - **kodoman**: トロールだと聞いた。5TB 規模の流出は現実的か疑わしい、と述べる。

## 2. [Sony updates PlayStation privacy policy with AI rules users can't opt out of](https://www.notebookcheck.net/New-PlayStation-Privacy-Policy-lets-Sony-train-AI-on-personal-data-with-no-opt-out.1488073.0.html)

**Score:** 611 | **Comments:** 343 | **Posted:** 2026-12-29 20:37 | [Post](https://news.ycombinator.com/item?id=51102198)

Sony は PlayStation のプライバシーポリシー（Version 10、発効 2026-09-29）を改定し、個人情報を AI・機械学習モデルの開発・学習に使うと明記した。対象はメッセージ、サポート通話の録音、ユーザー生成コンテンツ、プレイ録画などで、AI 学習専用のオプトアウトはない。利用者へのメールは発効から約3か月後の12月下旬に届き、「対応不要」とされていた。

### Key Discussion Points

- **Fargren**: このような規約変更は、購入済みゲームを含む全額返金を自動的に認めるべきだ、と主張する。
  - **Wowfunhappy**: 相手が読んだと合理的に期待できない契約は無効にすべきだと提案する。
  - **_diyar**: 元の購入時の ToS に、一方的に変更できる条項が含まれていると指摘する。
- **skwee357**: GTA6 のために PS5 Pro を検討していたが、この変更で買いたくなくなった。ただ、誰も気にしていないのが問題だと嘆く。
  - **cardanome**: GTA6 はファンメイドの移植で PC のほうが快適に動くと述べる。
  - **jsemrau**: PS5 を発売日に買ったが遊ぶゲームが少なく、PS3 を繋ぎ直したほうが楽しいと言う。
- **bmitch3020**: 規約に同意できなければ全額返金で返品できるなら、こうした変更は起きないはずだ。
  - **alkonaut**: 逆に初期規約が「変更に同意できないなら買うな」になるだけだと反論する。
  - **bonoboTP**: 返金が可能でも、プライバシーを理由に PS を手放す人はごくわずかだと見る。
- **hendrikmans**: 30年ネットを使ってきたが、「財布で投票する」と言いつつ実行する人は見たことがない。
  - **another_bear**: rootkit 騒動以来 Sony をボイコットしており、複数の PC で遊んでいると応じる。
  - **Hackbraten**: 実際に行動した例として、Apple と Google をやめてスマホで Linux を使い3年になると述べる。
- **bozdemir**: GTA6 だけでも取れるデータは膨大だとポリシー文面を引用する。
  - **merpkz**: ゲームのプレイからどんなデータが有用なのか疑問を呈する。
  - **nemo44x**: ゲーム内の様々な操作がそのまま AI の学習データになると答える。

## 3. [Marlin-4B, 2.6 GB model beating Mistral 24B and Gemma 12B at 115T/s](https://github.com/simeronAI/marlin)

**Score:** 300 | **Comments:** 77 | **Posted:** 2026-12-30 00:45 | [Post](https://news.ycombinator.com/item?id=51105330)

Simeron Technologies による、ループ型言語モデルに再帰的な KV メモリを加える手法 Marlin の実装と、オープンウェイトのモデル群。Qwen3.5-4B ベースの Marlin-4B（4bit で 2.6 GB、256K コンテキスト）は、6試験平均 66.0%、Apple M4 Max で約115 tok/s と主張している。Apache-2.0。投稿者は議論の中で、Gemma 4 などとの比較結果を追加している。

### Key Discussion Points

- **go_elmo**: 特定タスクに特化した小型モデルの微調整は新しくないが、もっと使われるべきだと述べる。特定のフレームワークに LoRA で合わせたローカルモデルを長期運用する案を挙げる。
  - **calebkaiser**: Shopify が社内でそうしたプラットフォームを構築し成果を上げていると紹介し、この1年で企業の用途として増えていると述べる。
  - **mips_avatar**: 品質は測りにくく、Gemma 12B は散文が非常に上手いと指摘する。
- **free652**: 掲載表では Gemma 4 E4B のほうが GPQA、MMLU-Pro、LiveCodeBench、IFEval の各指標で上回って見える、と表を示して疑問を呈する。
  - **LewisOrton**: GPQA 54% は bf16 の値で、ローカルの4bit 版は43.3% だと指摘する。
- **simjnd**: Mistral 3.2 24B は1年半前の古いモデルで、すでに非推奨なので、比較対象として引き合いに出すのは不適切だと述べる。
  - **CostasSarantino**（投稿者）: 最新の 25B 未満の Mistral（Ministral 3）より上と、リポジトリを更新したと回答する。
- **tehologist**: Qwen 3.5 4B はツール利用が優秀でよく使っており、プロンプトを調整すれば良い結果が出ると述べる。
  - **vivekkairi**: 4B 向けプロンプト調整のガイドを尋ねる。AX ツリーやユーザー識別で苦戦しているという。
- **amarcheschi**: 比較対象の Mistral は version 3 だと注意を促す。
  - **CostasSarantino**（投稿者）: 具体的には Mistral-Small-3.2-24B-Instruct-2506 であり、他のチェックポイントを指定してくれれば実行して追加すると応じる。

## 4. [Europe's Electricity, Live](https://380kv.eu/)

**Score:** 295 | **Comments:** 98 | **Posted:** 2026-12-30 01:56 | [Post](https://news.ycombinator.com/item?id=51106419)

欧州各国の電力需給をリアルタイムに表示するサイト。オランダ、ドイツ、フランス、イタリア、ノルウェーなど13か国は専用サイトで公開され、7か国が試験公開中、英国やポーランドなどは外部サイトへのリンクとなる。系統運営者とは無関係の独立サイトとされている。

### Key Discussion Points

- **rplnt**: 国別表示から全体マップへ戻る方法がなく、ブラウザの戻るではレイヤー設定がリセットされると UI の不満を述べる。
- **laganz**: オランダとドイツの間で電力のやりとりがないのはなぜかと質問する。
- **thunfischtoast**: 各国の電源構成の違いを示す。フランスは原子力65%、ドイツは風力65%、イタリアはガス70%、ノルウェーは水力68%で、組み合わせると良い構成になると述べる。
  - **tuwtuwtuwtuw**: 自国の安価な原子力電力が、隣国の風が弱いときに隣国のガス価格並みに上がると、市場の価格形成に不満を述べる。
- **maelito**: フランスの原子力が隣国に GW 単位で電力を送っていると指摘し、原子力は緑の党に妨げられてきたと述べる。
  - **rplnt**: 最大の問題はコストで、最も高価な電源の一つであり、地政学的な欠点もあるとして反論する。
  - **fundatus**: 原子力を妨げているのは主に経済性だと述べる。
  - **kzrdude**: スウェーデンも最大5 GW を輸出していると補足する。
- **pyrale**: 複数国を同時に表示できると良いと提案し、トップの要約文が AI 生成かと質問する。400 kV ではなく 380 kV の理由も尋ねる。
  - **kuerbel**: 運営者がドイツ人だからで、ドイツでは歴史的に 380 kV 系統と呼ぶ（フランスは 400 kV）と説明する。

## 5. [Anthropic: The Terrible, Horrible, No Good, Bad Company](https://osano.ai/words/anthropic-is-evil)

**Score:** 189 | **Comments:** 85 | **Posted:** 2026-12-30 03:35 | [Post](https://news.ycombinator.com/item?id=51107845)

Osano の Arlo Gilbert による Anthropic 批判のエッセイ。理由不明のアカウント停止、通知なしの出力変更、Claude Desktop 内モジュールによる端末検査、30日間のデータ保持、数学研究での回答拒否、著作権訴訟と和解、規制を通じた競争排除の疑い、ガバナンスや資金源などを挙げて Claude からの移行検討を勧めている。筆者の強い意見と解釈に基づく記事で、事実関係は一次情報で確認が必要。

### Key Discussion Points

- **matt3210**: 事業やキャリアが Anthropic の停止で崩れかねず、民間企業に与える力が大きすぎる。推論プロバイダーにもネットワーク中立性が必要だと主張する。
  - **thisisnico**: これはどのプロバイダーも同じだと指摘する。
  - **skybrian**: 別の LLM への切り替えはコーディングエージェントでドロップダウンを変えるだけで、十分対処可能だと述べる。
- **hilbert42**: 政府が消費者法を執行すれば、「従わなければ市場から締め出す」と言えるのに、と規制不足を批判する。
- **JKCalhoun**: Claude が自分の GitHub コミットに無断で共同作者として載るのが不快だったと述べる。
  - **aarondong**: settings.json の `attribution` を空にすれば無効化できると教える。
  - **inknight**: 他のハーネスでは見たことがなく、Claude Code だけだと指摘する。
- **0c3ca83**: AI 業界全体の問題であって、Anthropic は特別でも例外でもないと述べる。
- **arlogilbert**（投稿者）: 包括的な時系列が見つからなかったので自分で書いた。訴えられても構わないと述べる。
  - **phendrenad2**: 2026年にブログ形式は不利で、要点から詳細へ掘り下げるツリー構造にすべきだと助言する。

## 6. [Building language models from scratch [video]](https://media.ccc.de/v/40c3-3594-small-quirky-needy-building-language-models-from-scratch)

**Score:** 144 | **Comments:** 14 | **Posted:** 2026-12-30 01:30 | [Post](https://news.ycombinator.com/item?id=51106023)

CCC の講演動画「Small, quirky, needy: building language models from scratch」（Aurelie Herbelot）。企業の巨大 LLM に対し、自作データで小さなチャットボットをゼロから学習させ、不完全で個人的な特徴を持つ「人間らしい」言語技術を探る。学習過程への介入も可能な実験の場として紹介される。

## 7. [The First Collisions for MD5 + SHA-1 and MD5 + SHA-0](https://github.com/kpdyer/dualcoll)

**Score:** 60 | **Comments:** 10 | **Posted:** 2026-12-30 02:38 | [Post](https://news.ycombinator.com/item?id=51107070)

MD5 と SHA-1（または SHA-0）で同時に衝突するメッセージ対を初めて示したとするリポジトリ。SHAttered の PDF を MD5 でも衝突するよう拡張でき、16コアで20秒未満。SHA-0 との組は16コアで2分未満で、1,024ファイルの多重衝突も構成している。TLS 1.0/1.1 で採用されていた MD5+SHA-1 連結の想定を背景に置いている。

### Key Discussion Points

- **Bender**: 両方の入力を攻撃者が制御できる場合にだけ有効で、ファイル完全性の確認には依然として安全だと述べる。
- **orlp**: まず難しい SHA-1 衝突を既存のもので得て内部状態を揃え、同一の接尾辞を足して MD5 も衝突させる方式だと解説する。巧妙だが、両方を同時にゼロから探すより遥かに簡単だとする。
- **tptacek**: TLS 1.0 が MD5 と SHA-1 を併用していたのは Paul Kocher の貢献だと補足する。
- **mjuarez**: この手法が SHA-256/512 に拡張できるか気になるという。過去に SHA-512 と SHA-1 の連結を参照に使っていたと述べる。
- **perching_aix**: CRC を加えた場合も安価に衝突させられるのかと質問する。

## 8. [The great de-skilling of tech workers](https://johncodes.com/archive/2026/12-29-im-angry/)

**Score:** 56 | **Comments:** 44 | **Posted:** 2026-12-30 03:35 | [Post](https://news.ycombinator.com/item?id=51107861)

筆者は、AI エージェントによるコーディングの普及で技術者の「脱スキル化」が進んだと怒りを表明する。自分自身も AI に頼るうちに Go や Rust の腕が落ちたと振り返り、ソフトウェアの脆さや障害の増加、若手育成の途絶、AI 企業の値上げリスクを懸念している。

### Key Discussion Points

- **cjs_ac**: 今年すでに何十本も同じ内容の記事が投稿されており、誰も今後の道筋を示せていないと指摘する。
- **kooi**: 教授の友人の話として、LLM 以前も意欲の高い学生と低い学生がいたが、LLM 後は同じ分布に品質の偏りが加わっただけで、心配していないと述べる。
- **sdoering**: Joel Spolsky の「The Perils of JavaSchools」（2005）の指摘は、Java を AI に置き換えればそのまま当てはまると述べる。
- **scanny**: 1年後に AI 企業が値上げしたとき、依存して能力が衰えた業界が痛い目に遭うと懸念する。
- **_vertigo**: ベテランが後始末に呼ばれる時期は来ないと見ており、ベテランでも後始末しきれないほどの量になると述べる。

## 9. [SBCL 2.7.0 Released](https://sbcl.org/news.html#2.7.0)

**Score:** 31 | **Comments:** 5 | **Posted:** 2026-12-30 04:14 | [Post](https://news.ycombinator.com/item?id=51108402)

Common Lisp 処理系 SBCL の 2.7.0（2026-12-29）。ブレークポイント方式のトレースとステップ実行が全プラットフォームに対応し、TTY デバッガに STEP-IN / STEP-OUT が追加された。riscv でのエイリアンコールバック対応、Haiku/Windows の例外処理改善、多数のバグ修正とコンパイラの高速化に加え、SB-UNICODE の一部エクスポート削除などの非互換変更がある。

### Key Discussion Points

- **slyrus**（投稿者）: 今回のリリースは改善が多く、複数の開発者が LLM（主に Opus 5.6 のようだ）を活用してバグ修正や最適化を行っていると述べる。

## 10. [Discovery of radio emission from the exoplanet β Pictoris b](https://arxiv.org/abs/2609.16720)

**Score:** 18 | **Comments:** 4 | **Posted:** 2026-12-30 03:48 | [Post](https://news.ycombinator.com/item?id=51108037)

MeerKAT を用いて巨大惑星 β Pictoris b からのオーロラ電波放射を初めて直接検出したと報告するプレプリント。円偏波度の高い反復バーストと持続的放射が0.85〜3.5 GHz で見られ、電子サイクロトロンメーザーと解釈すると表面付近の磁場は約1.25 kG 以上となり、系外惑星の磁場強度を直接測定した初の例になるという。

### Key Discussion Points

- **boothby**: 紛らわしい見出しだが、アブストラクトを見るとオーロラ由来の電波放射であり、それでもとても面白いと述べる。

## Trends

- **AI 企業への不信と依存リスク**: Google の Gemini モデル流出（#1）、Sony の AI 学習ポリシー（#2）、Anthropic 批判（#5）、AI による脱スキル化（#8）と、AI を提供する側の透明性・同意・依存のあり方を問う話題が上位を占めた。
- **小型・ローカルモデルへの関心**: Marlin-4B（#3）と CCC の自作 LM 講演（#6）は、巨大モデルに頼らない方向性を示す。
- **セキュリティと暗号の基礎**: モデル流出の議論に加え、MD5+SHA-1 の同時衝突（#7）が「ハッシュの連結は安全か」という古い前提を揺さぶった。
- **その他**: 欧州電力のライブ可視化（#4）では原子力・再エネ・価格形成の議論に、SBCL 2.7.0（#9）と系外惑星の電波検出（#10）が続いた。
