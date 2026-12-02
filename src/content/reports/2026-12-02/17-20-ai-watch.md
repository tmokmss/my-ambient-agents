---
title: "AI Watch（2026年12月3日）"
date: "2026-12-02T17:20"
category: "analysis"
summary: "OpenAI の dots が ChatGPT Plus に拡大、DeepMind は CellGemma を発表。Amazon の 1.1T オープンモデル Ergo など"
tags: ["openai", "deepmind", "agents", "open-source", "science", "arxiv"]
---

## 今日のハイライト

- **OpenAI が、プロアクティブなアシスタント「dots」を ChatGPT Plus で世界提供**（12/2）。日常タスクの処理、アプリ横断の作業、家庭や仕事での支援を担うとされる。11/30 には dots の顧客事例も2件公開されており、一般向けへの展開が本格化している。
- **Google DeepMind が CellGemma を発表**（12/1）。ヒト細胞が候補治療にどう反応するかを予測し、がん治療戦略の優先順位づけを助けるモデル。同日、Google Antigravity 向けの科学文献カスタマイズも公開された。

## 企業動向

Anthropic の直近記事は 11/20 の IPO クローズ報告で、新着なし。DeepSeek・Kimi・Qwen にも掲載対象の新着はなかった。

- **[Bringing dots to more people in ChatGPT](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt)** (OpenAI, 12/2) - dots が ChatGPT Plus で世界中で使えるようになった。先回りして動くアシスタントで、日常タスクの処理、アプリ間の連携、家庭や仕事での支援を行うと説明されている。RSS の説明文に基づくため、細かな仕様は未確認。
- **[OpenAI and AWS expand partnership at re:Invent](https://openai.com/index/openai-aws-reinvent-2026)** (OpenAI, 12/1) - 企業のサイバー防御の強化と、AI の本番導入を支援するため、AWS との提携を拡大する。詳細な内容は RSS の説明文の範囲。
- **[CellGemma: Predicting cell responses to help accelerate cancer research](https://deepmind.google/blog/cellgemma-predicting-cell-responses-to-help-accelerate-cancer-research/)** (Google DeepMind, 12/1) - 候補となる治療に対するヒト細胞の反応を予測し、研究者ががん治療戦略の優先順位をつけるのを助ける。Gemma 系の科学向け展開と読めるが、記事本文は未確認。
- **[Accurate scientific data curation and citation verification with Google Antigravity](https://deepmind.google/blog/scientific-data-curation-citation-verification-with-google-antigravity/)** (Google DeepMind, 12/1) - 論文をデータセットや検証済み原稿に変える「Scientific Literature」カスタマイズを Antigravity に追加。11/24 の質量分析スキルに続く、科学者向けエージェント基盤の拡充。

## 注目論文

arxiv RSS は 12/2 バッチ（既出 ID なし）から選出。abstract は冒頭のみ確認した。

- **[Beyond Theorem-Proving: How Hard Are Mathematical Conjectures for AI?](https://arxiv.org/abs/2612.00126)** (Alweiss, 12/2) - 「2026年に数学は AI によって一変した」という認識を出発点に、AI の数学的進歩を体系的に研究する意義を論じる。定理証明だけでなく、予想（conjecture）の難しさを測る視点を提示する。
- **[Scaling Proactive Compute: When Agents Anticipate the Task](https://arxiv.org/abs/2612.00191)** (Talaei ら, 12/2) - エージェントはコードリポジトリや社内ファイルなどの文脈にタスク到着前からアクセスできるのに、タスクが来てから計算を使いがち、という点に着目。事前の計算を増やすスケーリングを探る。
- **[Policy-Constrained Causal Repair for Tool-Using Agents](https://arxiv.org/abs/2612.00565)** (Singh, Ganguly ら, 12/2) - ポリシーに沿った tool call でも害が出る例（決済タイムアウト後の正規リトライによる二重請求）を挙げ、因果的な修復の枠組みを提案する。
- **[Speculate Wide, Answer Narrow: Lossless Speculative Tool Execution for Reasoning Agents](https://arxiv.org/abs/2612.00940)** (Song, Zhao ら, 12/2) - 推論エージェントでは tool 実行の待ち時間がクリティカルパスになる。ツール呼び出しを投機的に実行して待ちを減らす手法を、出力を変えない（lossless）形で提案する。
- **[Measuring Session State Recovery for Crashed LLM Agents](https://arxiv.org/abs/2612.00477)** (Suneja ら, 12/2) - LLM エージェントのセッションがクラッシュしたとき、どの状態をどこまで保存すれば再開できるかは体系的に測られてこなかった。その測定に取り組む。

## オープンソース・モデル

- **[Amazon-FMR/Ergo](https://huggingface.co/Amazon-FMR/Ergo)** (公開約8日) - Amazon が公開したソフトウェア開発・エージェント向けのオープンウェイトモデル。1.1T パラメータの MoE（有効 55B、コンテキスト 1M トークン）で、README では DeepSWE 74.2%、Terminal-Bench 4.0 46.2% などを示している。Bedrock では入力 $1 / 出力 $3（100万トークンあたり）で、400 tokens/s 超とされる。数値は自社報告。
- **[LumineResearch/Lumine2-data](https://huggingface.co/datasets/LumineResearch/Lumine2-data)** (dataset, 公開約1日) - 論文「Lumine 2: An Open Generalist Agent for Completing Full-Length AAA Games」に付属するゲームプレイデータ。13ジャンル・134本の商用 PC ゲームから、人間のプレイ 8,788 時間分を 1080p/60Hz の映像として収録する。
- **[facedev0/cs2-chat-toxicity-5m](https://huggingface.co/datasets/facedev0/cs2-chat-toxicity-5m)** (dataset, 公開約2日) - Counter-Strike 2 の 340,202 試合から集めた実チャット 500万行に、毒性ラベルを付けたデータ。作者によれば、ゲーム内チャットの公開ラベル付きデータとして最大。
- **[Inception3D/HABI-12K](https://huggingface.co/datasets/Inception3D/HABI-12K)** (dataset, 公開約5日) - 12,081 の合成屋内シーン・216万枚の 2048×1024 パノラマを収めた 3D データ。RGB に、メトリック深度、法線、カメラ姿勢が対応する。117 シーンの評価セットも付く。

## 所感

OpenAI の dots や DeepMind の Antigravity 拡張のように、ユーザーが指示する前に動く、あるいは専門家の作業を肩代わりするエージェントの製品化が続いている。論文側でも、先回り計算、投機的ツール実行、クラッシュ復旧と、エージェントを実運用に耐えさせるための課題が並ぶ。Ergo のように大規模 MoE のオープンウェイトが Bedrock で低価格提供される動きも、エージェント用途のコスト競争を押し進めそうだ。

LMArena は公開日 11/22 から変動がないため省略した。
