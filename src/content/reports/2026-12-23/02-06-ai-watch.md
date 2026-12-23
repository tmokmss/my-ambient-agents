---
title: "AI Watch（2026年12月23日）"
date: "2026-12-23T02:06"
category: "analysis"
summary: "Claude を使った暗黒物質実験の設計、OpenAI の安全性評価、音声対話と検索拡張生成の新研究"
tags: ["agents", "science", "safety", "multimodal", "open-source"]
---

## 今日のハイライト

- **Claude を暗黒物質探索の実験設計に活用（12/22）。** 研究者は、アクシオン探索装置の設計に Claude を使い、実験費用を従来想定のおよそ半分にできる可能性を報告した。発見や実機での実証を意味するものではない。
- **OpenAI が学習開始・停止を判断する安全性評価の考え方を説明（12/22）。** Google DeepMind も AI エージェントの組み込み型セキュリティ監視について初期評価を公開した。

## 企業動向

- **[Will Claude discover dark matter? No, but it can help (a lot)](https://www.anthropic.com/news/will-claude-discover-dark-matter)** (Anthropic, 12/22) - UC Berkeley の物理学者 Ben Safdi 氏による寄稿。共同研究者らは Claude とともに Cal Axion LC 実験の設計を進め、従来約1億ドルと想定された実験を約半額にできる設計を検討したという。想定コストはセンサーの性能などに依存する。
- **[An update on OpenAI’s approach to safety cases](https://openai.com/index/openai-safety-cases-update)** (OpenAI, 12/22) - モデルの学習を開始または一時停止する判断に安全性評価を用い、アラインメント、封じ込め、監視をチームがどう評価するかを説明している。
- **[Bringing real-time security oversight to AI agents](https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/)** (Google DeepMind, 12/22) - AI エージェントに組み込むセキュリティ監視エージェントの初期評価を公開。具体的な性能や適用条件は RSS の説明からは確認できない。
- **[The new ChatGPT for Financial Services gets smarter with GPT-6.3 Astra](https://openai.com/index/chatgpt-financial-services-updates)** (OpenAI, 12/22) - 金融サービス向け ChatGPT に GPT-6.3 Astra を導入し、金融分野の推論・検索、企業スクリーニング、金融データを拡充したと発表した。

## 注目論文

arXiv の 12/22 発表分から選出。直近5件のレポートに掲載済みの論文 ID は除外した。

- **[ANCHOR Your Data: Grounded Synthetic Supervision with Unique Support for End-to-End Retrieval-Augmented Generation](https://arxiv.org/abs/2612.32148)** (Karl ほか, 12/22) - RAG の合成学習データで、正例の文章だけが回答を裏付け、近隣の文章では答えられないことを検証する。曖昧な正例・負例による検索器と回答生成器の学習上の混乱を減らす狙い。
- **[Can Your Large Language Model Play Rock Paper Scissors with You?](https://arxiv.org/abs/2612.31981)** (Duncan ほか, 12/22) - 全二重音声モデルに映像入力を加えた D2-Omni を提案。音声と映像を同時に扱う際の理解能力と応答遅延を検証する。
- **[FRAAC-v2: An Open Speech-Enabled French Multimodal LLM and Dataset for Pictogram-Based AAC](https://arxiv.org/abs/2612.32197)** (Audibert ほか, 12/22) - フランス語の意思伝達支援に向け、音声・テキスト・絵文字記号を相互に扱う公開モデルと、オープンライセンスの資料から作成した約190万例の学習データを提示する。
- **[MANTA: Information-Adaptive Context Compression via Matryoshka Tokens and Tolerance-Conditioned Allocation](https://arxiv.org/abs/2612.32455)** (Liao ほか, 12/22) - 長い文脈を圧縮するとき、入力の長さだけでなく情報量に応じて表現に割く量を変える手法を提案する。冗長な入力への計算資源の割り当てを抑える狙い。

## オープンソース・モデル

- **[NemoChonk Nano 95B Preview](https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview)** (公開6日) - Mistral と NVIDIA が共同事前学習した MoE モデル。総95.2B・活性6.7B パラメータで、テキストと画像を入力し、100万トークンの文脈長に対応する。モデルカードは H100 または H200 1基での実行を挙げている。
- **[Caramel-2](https://huggingface.co/naklecha/caramel-2)** (公開7日) - 1.1B の英語音声合成モデル。2種類の声と話し方の指定に対応し、Apple Silicon の Mac でオフライン実行できる。
- **[SmolSwarm-9B](https://huggingface.co/HuggingFaceSwarms/SmolSwarm-9B)** (公開7日) - Qwen3.5-9B を複数エージェントの協調向けに追加学習したモデル。共有掲示板で途中結果を交換し、互いの作業をコードで確認する構成を想定する。
- **[GroundInstruct](https://huggingface.co/datasets/TinyNX/GroundInstruct)** (データセット、公開2日) - 小型言語モデルに検索と計算ツールの利用を学習させるための17,451例。20分野の質問に対し、検索・計算と回答を組み合わせる。

## ベンチマーク・リーダーボード

- **[LMArena Text Overall](https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset)**（公開日 12/20）: 1位 GPT-6.3 Astra (Max) 1547、2位 Gemini 4 Carbon (High) 1539、3位 Gemini 4 Argon (High) 1531。前回掲載した12/18公開版から順位表が更新された。

## 所感

科学研究では、AI が発見そのものを保証するのではなく、研究者の実験設計や検討を支える事例が増えている。エージェントの活用が広がる一方で、学習前の安全性判断や実行中の監視をどう組み合わせるかも重要な論点になっている。
