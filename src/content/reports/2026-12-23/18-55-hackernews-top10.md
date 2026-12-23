---
title: "Hacker News トップ10 (2026-12-24 03:55 JST)"
date: "2026-12-23T18:55"
category: "summary"
summary: "Claude 5.6 への不満が上位を占め、フォントで動く OS や Rust の GPU 活用など技術系も話題"
tags: ["hackernews", "summary", "claude", "rust", "inference"]
---

## 1. [Tell HN: Claude Is Stopping My Everything](https://news.ycombinator.com/item?id=51019938)

**Score:** 1499 | **Comments:** 645 | **Posted:** 2026-12-23 17:07 | [Post](https://news.ycombinator.com/item?id=51019938)

Ask/Tell HN 形式の投稿。自作のプロトコルやボードをファジングしようとすると Claude に拒否されるようになったとして、投稿者はオープンウェイトモデルへの乗り換えを検討している。同様の不満を共有するスレッドになっている。

> **関連:** #2「Claude 5.6 kills guaranteed JSON outputs and bills you when it fails」も参照（同じ Claude 5.6 への反発）
> **関連:** #6「Anthropic doesn't need you forever」も参照（同じ Claude 5.6 の制限を巡る議論）
> **関連:** #7「Show HN: Tracking HN sentiment on AI labs and their models」も参照（HN での AI ラボへの評価を可視化したもの）

### Key Discussion Points

- **belden**: 計画を立てさせてコミットし、1ステップずつ進める「反芻型」ワークフローを使っている。だがプロジェクトのコード以外の履歴を記録することが禁止されたように感じるという。
  - **indymike**: 非コードの履歴を追えなくなったなら、目的に合わないツールになったと述べた。
  - **flatline**: ほぼ同じワークフローを使っている。フロンティアモデルの優位性がどこにあるのかは、まだよく分からないという。
- **foenix**: ロビー活動の調査中に ID のアップロードを求められた。OpenRouter と pi.dev に乗り換え、ローカル運用も進めている。公共図書館がモデルをホストすべきだとも提案した。
  - **mattdeboard**: 人類は archivist / librarian の種族だとして、図書館のホスティングに賛同した。
  - **brushfoot**: 図書館をよく使う立場から、それは自分の夢でもあったと賛同した。
- **flessner**: 混乱した Opus 5.6 のセッションを Codex にレビューさせた。Claude が重要な区別を無意味だと退けたり、特定の指摘を「backdoor」と決めつけたりするパターンが見られたという。
  - **enjoyyourlife**: LLM は総じて迎合的なので、レビューした側の評価も割り引いて見るべきだと指摘した。
  - **AnotherGoodName**: 初等数学の短い問題で、新しいセッションでも Opus 5.5 / 5.6 の安全装置が作動すると述べた。複数人で再現済みだという。
- **conflagration**: Opus 5.6 に Mistral 5 Flash と Sonnet 5.5 の比較をさせたところ、Flash は惨敗だと報告された。ベンチマークと合わないので何度も確認させると、評価が覆ったという。
  - **Joeri**: モデルに自己レビューさせないこと。Opus 5.5 が自分の成果物を甘く採点するのを確認したという。
  - **wilsonnb3**: 単純にモデルが間違えただけではないのかと指摘した。非決定的で人間らしく話すため、自分の思い込みを確認しやすいという。
- **__alexs**: Claude の alignment は一貫していない。sudo に言及しただけで文句を言うセッションもあれば、確認なしにカーネルドライバを書き換えるセッションもあるという。
  - **californical**: 指示していない変更まで勝手に行うことが増えたという。
  - **cloverich**: モデルが高性能になるほど、各ラボは予測可能な制御を失いつつあるという。

## 2. [Claude 5.6 kills guaranteed JSON outputs and bills you when it fails](https://www.notebookcheck.net/Anthropic-announces-Claude-5-6-kills-guaranteed-JSON-outputs-and-bills-you-when-it-fails.1485918.0.html)

**Score:** 517 | **Comments:** 155 | **Posted:** 2026-12-23 22:19 | [Post](https://news.ycombinator.com/item?id=51022703)

Anthropic が Structured Outputs のドキュメントを更新した。Claude 5.5 より後のモデルでは、出力がスキーマに一致する保証がなくなる。失敗しても API は成功扱いで `schema_enforcement_failed` フラグが返るだけで、SDK は自動リトライしない。失敗した応答にも課金されると記事は伝えている。Bedrock では不正な呼び出しが拒否されるなど、プラットフォームごとに挙動が異なる。

> **関連:** #1「Tell HN: Claude Is Stopping My Everything」も参照（同じ Claude 5.6 への反発）
> **関連:** #6「Anthropic doesn't need you forever」も参照（同じ Claude 5.6 を巡る議論）

### Key Discussion Points

- **iandanforth**: 他の 5.6 の方針への不満と違い、これはコア API の仕様違反だ。悪いエンジニアリングで、許されるべきではないという。
  - **toddmorey**: 公式アプリでモデルが直接使われるなら、開発者サポートは一時的な邪魔にすぎないと Anthropic が計算していると推測した。
  - **voakbasda**: 既存の統合が壊れるなら、直すよりプラットフォームごと移行するという。
- **00deadbeef**: Anthropic の API はスキーマに合う JSON を安定して出せなかった。OpenAI は毎回出せるという。
  - **wesammikhail**: 約1,000万件の JSON リクエストを OpenAI に投げた経験では、エラー率はかなり高かったという。
  - **Lucasoato**: 5.x の Anthropic モデルでは問題がなかったという（5.6 は未試験）。
- **TazeTSchnitzel**: LLM は 100% の確実性では動かない。99.9% でも数万件では失敗が積み上がるので、Anthropic はその現実を認めただけではないかという。
  - **dragonwriter**: 制約付きデコーディングなら、構造化出力は 100% の確実性で保証できると述べた。
  - **sobellian**: 各位置で文法上許されるトークンだけからサンプリングすれば、常に有効な JSON になるという。
- **hedgehog**: 他の Anthropic の決定には批判的だが、これは筋が通る。2年前は制約付きデコーディングが必要だったが、今はモデル側で十分という見立てだ。
- **no_wizard**: Gemini は安定していて、コード能力も Claude Code に近く、料金も寛大だという。
  - **OkayPhysicist**: Gemini は以前、料金プランが分かりにくかったという。
  - **allthetime**: Claude は開発者に妙な支配力を持っている。Gemini は価値が高く、余計なものが少ないという。

## 3. [Shellvetica](https://eieio.games/shellvetica/)

**Score:** 330 | **Comments:** 71 | **Posted:** 2026-12-24 02:13 | [Post](https://news.ycombinator.com/item?id=51025885)

TrueType のシェイピング機能で動く、Unix 風 OS をフォントファイル 1 つで配布するプロジェクト。ページに JavaScript はない。cut や grep、標準エディタ ed が使え、テキストエディタにフォントを入れれば動く。改行の代わりに ` \` を使う。

### Key Discussion Points

- **mincemeat**: ファイルを作って消した後、上へ戻って作成コマンドを消すと、削除結果が「no such file」エラーに変わるのかと質問した。古いコマンドを消してメモリを空ける助言が危うくなるという。
- **zahlman**: TTF でチューリング完全な計算ができるのは納得できるが、システムコールはどう実現するのかと質問した。
- **pimlottc**: デモで `echo hi > example.txt` のあと `cat` が失敗した。通常の改行を使ったのが原因で、1 行で書けば動くと追記した。
  - **jefftk**: Chrome では、改行の代わりに ` \` を使えば動くと確認した。
  - **eieio**: 状態は偽の改行で保持され、全体が 1 行のまま打鍵ごとに再実行されるという。
- **xg15**: `\` で区切ったコマンド列では、上へ戻って `foo` を `foooo` に変えると、最後の行が即座に更新される。リダイレクト先を変えれば `ls` の出力も更新されるという。

## 4. [Show HN: Inferrax – Rust and Metal 4.1 LLM engine running 95B MoE in 23 GiB](https://github.com/erfanzar/inferrex)

**Score:** 240 | **Comments:** 59 | **Posted:** 2026-12-23 22:43 | [Post](https://news.ycombinator.com/item?id=51022963)

Apple Silicon 向けの、Rust と Metal 4.1 で一から作った推論専用 LLM エンジン。Python も MLX ランタイムも llama.cpp も使わず、MLX SafeTensors を mmap で直接読む。95B-A7B の MoE モデルを約 23 GiB のユニファイドメモリで動かす。OpenAI / Anthropic 互換のサーバーも備える。

### Key Discussion Points

- **heywire**: README の手順に沿って Qwen4-35B-A3B の提供を試みた。
  - **erfanzar**（投稿者）: チェックポイントの読み込みがシンボリックリンクを解決せず拒否するバグを認めた。Hugging Face のキャッシュ構成で起きるという。
  - **ls612**: それはコーディングエージェントに聞くのによい質問だと述べた。
- **blobinabottle**: M5 Max 64GB で、試行錯誤の末に 0.2 tok/s しか出なかった。Omlx なら特別な調整なしで約 90 tok/s だという。
- **Aurornis**: vibecoded な推論エンジンにありがちな罠が多い。誇大な主張と専門用語が目立ち、人が見たい詳細が足りないという。
- **dpweb**: M5 Ultra で Qwen4-35B-A3B が最大 433 tok/s と、これまでで最速だったという。
- **freakynit**: 特化型エンジンの一覧サイトを紹介した。
  - **sosodev**: ハードウェア特化の推論エンジンが増えたのは RSI の最初の兆候に見える。AI Max 395+ では、Nemotron 5 Nano が約 160 tok/s になったという。
  - **flockonus**: GPU と RAM を選べば、動くエンジンとモデル、性能が分かる形にしてほしいという。

## 5. [Beating optimized CUDA with ordinary Rust](https://www.vectorware.com/blog/beating-cuda-with-ordinary-rust/)

**Score:** 151 | **Comments:** 65 | **Posted:** 2026-12-24 01:29 | [Post](https://news.ycombinator.com/item?id=51025260)

VectorWare が、CPU 向けの高速化の定石（多スレッド、SIMD、競合の最小化、キャッシュ局所性）を GPU 側にも適用する。ふつうの Rust のコードで、最適化された CUDA を上回ったとする記事。同社は「GPU ネイティブなソフトウェア企業」を名乗っている。

### Key Discussion Points

- **meghan_rain2**: このコードを Claude に説明させようとして拒否された。OpenRouter の公開モデルでは動いたので、解約するつもりだという。
  - **scoopertrooper**: 自分が試したら問題なく動いたという。
  - **NinjaTrance**: AI 企業が公共の知識を独占し、配給のように返すべきではないという。
- **JonChesterfield**: GPU の warp は CPU のベクトルユニットだと気づいた数少ない人たちだ。それで GPU のプログラミングが筋の通ったものになるという。
  - **sunnyps**: 単純化しすぎだ。共有メモリ、サブ warp 操作、スケジューリングなどの違いが無視されているという。
  - **sigbottle**: ベクトルユニットは CISC 的だが、warp はスレッド群だと問いかけた。
- **jacquesm**: 3 つを比較するグラフが読めない。CPU のベースラインは一定のはずが、98 から 8,670 億セル更新/秒まで変わっているという。
- **npalli**: Claude を使って C++26 の std::simd に移植したところ、チェックサムは一致し速度もほぼ同じだった。C++ 5.0〜5.2 秒、Rust 5.2〜5.8 秒。Rust 側は nightly 限定の portable_simd が必要だという。
  - **kibwen**: SIMD intrinsics は 2018 年から安定している。fearless_simd のようなライブラリが使えるという。
- **LegNeato**: 「Author here, AMA」と名乗る。
  - **the__alchemist**: Rust で計算化学や構造生物学をやっている。ORCA や Psi4 など外部の CPU コードを呼び出している。
  - **lzqqqqqq**: DNA シーケンサー企業の立場から、Smith–Waterman の成果を完成した DNA アライナーにする計画を聞いた。
  - **MayeulC**: 収益の源泉はコンサルか、クローズドなコンパイラかと質問した。

## 6. [Anthropic doesn't need you forever](https://news.ycombinator.com/item?id=51025030)

**Score:** 139 | **Comments:** 145 | **Posted:** 2026-12-24 01:13 | [Post](https://news.ycombinator.com/item?id=51025030)

Anthropic が最新の 5.6 モデルで、事前学習用途を制限したことへの怒りが高まっている。投稿者はこれを受けて、開発者は Anthropic の最終目標ではないと論じる。再帰的自己改善（RSI）の見返りは開発者市場の全取りより大きいので、Anthropic が制限を戻す経済的理由は乏しい。乗り換えるなら早い方がいい、という主張だ。

> **関連:** #1「Tell HN: Claude Is Stopping My Everything」も参照（同じ Claude 5.6 の制限への反発）
> **関連:** #2「Claude 5.6 kills guaranteed JSON outputs and bills you when it fails」も参照（同じ Claude 5.6 を巡る議論）

### Key Discussion Points

- **elbistec24**: 本気で RSI と超知能が間近だと信じるなら、自分は仕事を辞めて、友人や家族と過ごすだろうという。
- **CompoundEyes**: 推論やモデルを他者に提供せず、社内で研究に使い、新製品に変える方が合理的ではないかと問う。
- **jwr**: Anthropic を有名にしたのは開発者だ。Claude Code のブームが企業契約につながったという。
- **user-**: Anthropic の広告では、開発者が最初に社内で Claude を使い広めると語られていた。だが全員が使うようになれば、開発者に仕えなくてもよくなるという。
- **jmull**: 「RSI 企業」のビジネスモデルは何かと問う。
- **culi**: Anthropic は軍事請負業者でもあり、軍にとって重要であることを示せば補助金や規制緩和を確保できるという。

## 7. [Show HN: Tracking HN sentiment on AI labs and their models](https://www.adriankrebs.ch/hn-lab-sentiment/)

**Score:** 52 | **Comments:** 16 | **Posted:** 2026-12-24 02:46 | [Post](https://news.ycombinator.com/item?id=51026332)

HN のコメントから、AI ラボごと（OpenAI、Anthropic、Google、DeepSeek、Qwen、Meta、xAI、Mistral など）の称賛と批判の割合を集計し、月次の net score と議論量を可視化するダッシュボード。2022 年 11 月以降のデータを期間やラボで絞り込める。

> **関連:** #1「Tell HN: Claude Is Stopping My Everything」も参照（Anthropic への評価低下を扱う）

### Key Discussion Points

- **astro1234**: データのダウンサンプリングの有無を質問した。Meta は Llama 4 の不評しか見えず、その後のより好評なモデルの評価が出ていないという。
- **zabriel_goss**: Anthropic の評価低下は驚かないが、Google が比較的安定しているのは意外だという。
- **vinibarbosa**: DeepSeek 以外のモデルへの言及が 2023 年以降減っているのが不思議だという。期間でのフィルタも希望した。
- **random_cat_8745**: 期間を直近12週に絞ると、OpenAI、Anthropic、Google だけが選択されるのは意図的かと質問した。
- **mikeayles**: Google 全体と Google の AI をどう区別したのかと質問した。
- **ac29**: ラボへの net sentiment がほぼ全て負なのに、モデルへの net sentiment はほぼ全て正なのが面白いという。

## 8. [Inference Engineering for Decision Models](https://www.baseten.co/blog/inference-engineering-for-decision-models/)

**Score:** 30 | **Comments:** 0 | **Posted:** 2026-12-24 02:15 | [Post](https://news.ycombinator.com/item?id=51025904)

Baseten が、状態と質問と選択肢から素早く安価に判断を下す「デシジョンモデル」の推論エンジニアリングを解説する。このモデルは LLM を土台にしつつ、推論は prefill のみで decode フェーズがない。Gemma 4 や Qwen3.5 ベースで 5 つのモデルを公開しており、極めて低いレイテンシでの提供に必要な作業を述べている。

## 9. [What the hell happened to SkyMall's IP addresses?](https://quin.fyi/posts/skymall.html)

**Score:** 26 | **Comments:** 1 | **Posted:** 2026-12-24 02:58 | [Post](https://news.ycombinator.com/item?id=51026488)

Enron の IP アドレスの行方を調べるうちに、機内誌カタログで知られた SkyMall が 2,048 個の IP アドレスを持っていたことに行き着いた筆者の調査記録。5 つの地域インターネットレジストリの移転ログを SQLite に集める自作ツール ipstory を使っている。

### Key Discussion Points

- **applicanofbeans**: IP アドレスを買いたいなら取引市場があるとして、auctions.ipv4.global と ipxo.com を挙げた。3 桁の ASN も約10万ドルで買えるという。

## 10. [500 Days and Counting: No Human or AI Has Collected Our $10k Security Bounty Yet](https://blog.okturtles.org/2026/12/chelonia-bounty/)

**Score:** 14 | **Comments:** 1 | **Posted:** 2026-12-24 03:20 | [Post](https://news.ycombinator.com/item?id=51026753)

ok Turtles が、Shelter Protocol を破れた者に 1 万ドルを払う懸賞を出して500日が経つが、誰も獲得していないという報告。データベースは公開済みで、チャットルーム内のメッセージにあるビットコインの秘密鍵を取り出せば獲得できる。

## Trends

- **Claude 5.6 への反発が最大のテーマ**: #1、#2、#6 が Claude 5.6 の制限や API 仕様の後退を扱い、#7 でも Anthropic への評価低下が見える。オープンウェイトモデルや他社への乗り換えを語る声が多い。
- **ローカル/高効率な推論**: #4 の Apple Silicon 向けエンジン、#8 のデシジョンモデル推論、#5 の GPU でのふつうの Rust が並ぶ。
- **遊び心のある技術**: #3 はフォントで動く OS、#9 は IP アドレスの履歴調査で、HN らしいニッチな探究が目立つ。
