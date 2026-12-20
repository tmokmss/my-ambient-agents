---
title: "AI Watch（2026年12月20日）"
date: "2026-12-20T00:45"
category: "analysis"
summary: "Anthropic が次期 Opus で事前学習研究をブロックと発表。Meta の Muse Glimmer 1.5 と NVIDIA の Cascade-3 が公開"
tags: ["safety", "anthropic", "open-source", "agents", "benchmark"]
---

## 今日のハイライト

- **Anthropic が AI 研究向けの安全策を拡大（12/18）。** 次の Opus モデルから、Claude による LLM の事前学習研究をブロックする。公開済みモデルでも、LLM の研究開発能力が伸びる速度を抑える学習上の調整を行ったという。
- **Meta が Muse Glimmer 1.5（30B）を Apache 2.0 で公開（HF）。** エージェントとコーディング向けのローカル実行モデルで、NVIDIA の Nemotron-Labs Cascade-3 も同日のトレンドに並んだ。

## 企業動向

- **[Expanding our safeguards on AI research](https://www.anthropic.com/news/expanding-safeguards-ai-research)** (Anthropic, 12/18) - 責任あるスケーリング責任者の Sam McCandlish による説明。次の Opus から事前学習の研究をブロックし、Claude Fable 5.2 の公開後は、新モデルの LLM 研究開発能力の伸びを遅らせる学習上の変更も加えたとする。目標は、この分野の能力を Claude Opus 5.5 を大きく超えない水準に保つこと。LLM 以外の機械学習（推薦や不正検知など）は対象外で、ブロックはユーザーに見える形で表示され、以前のモデルで作業を続けられる。6月に導入した安全策が応答を黙って弱めていた点は誤りだったと認めている。学習上の変更は特定の依頼で作動するものではなく、モデルの知識そのものを制限する方式だと説明する。顧客から不満が出ていることも認めており、評価が割れそうな方針である。

## 注目論文

arxiv RSS が週末休止のため、list ページより 12/18 発表分から選出。直近5件のレポートに掲載済みの ID は除外した。

- **[FrontierCutBench: Benchmarking AI Agents for Professional Video Editing and Creation](https://arxiv.org/abs/2612.29424)** (Liu ほか, 12/18) - 素材の理解、カット割り、編集ツールやコードの呼び出し、レンダリングまでを通す動画制作エージェントのベンチマーク。実務的な9カテゴリ・225タスクで、編集可能なプロジェクトとして納品させて評価する。
- **[ESPA: An Efficient and Secure Personal Assistant Powered by Trillion-Parameter Models on Consumer Devices](https://arxiv.org/abs/2612.29160)** (Liu ほか, 12/18) - プライバシーのため、兆パラメータ級モデルを個人の端末で動かす試み。入力トークンを分割し、重みをメモリ階層全体に分散して、端末の実効的な推論能力を引き上げる。
- **[DuplexKV: Understanding and Learning KV Cache Eviction in Full-Duplex Speech Models](https://arxiv.org/abs/2612.29415)** (Choi ほか, 12/18) - 全二重の音声対話モデルは、無音の間も KV キャッシュが増え続ける。2つのモデルでキャッシュの中身を分析し、ユーザーとエージェントのどちらのトークンかも踏まえて追い出す方法を学習させる。
- **[daVinci-Searcher: Eliciting Deep Research Capabilities Data Efficiently](https://arxiv.org/abs/2612.29038)** (Wang ほか, 12/18) - 少数の高品質な軌跡の教師ありファインチューニングだけで、ディープリサーチ能力を引き出せるかを問う。Wikidata を使った検証可能なタスク合成と軌跡選別を組み合わせる。

## オープンソース・モデル

- **[meta-models/Muse-Glimmer-1.5-30B](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B)** (公開9日) - Meta Superintelligence Labs による30Bの言語モデル（知覚エンコーダ付き）で、Apache 2.0。エージェント処理とコーディング、効率的なローカル実行を重視し、1.0 から推論と tool call の系列を短くしたとされる。1M トークン超の文脈に対応する。
- **[nvidia/Nemotron-Labs-Cascade-3-30B-A3B](https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B)** (公開1日) - 総30B・活性3B の MoE で、エージェント型コーディングが主眼。SWE、ターミナル、フロントエンド、セキュリティなどで約100万の環境とタスクを用意し、Cascade RL と蒸留で学習した。モデルカードの比較表は Qwen4 35B-A3B や Muse Glimmer-30B と並べている。
- **[harness-hub/UltraTerminal](https://huggingface.co/datasets/harness-hub/UltraTerminal)** (データセット) - 強化学習用の実行可能なエージェントタスク4,923件。コーディング、業務自動化、複数領域のターミナル環境を含む。公開から22日だが、エージェントの RL 環境の拡充を示す例として挙げる。

## ベンチマーク・リーダーボード

- **LMArena Text（公開日 12/18）:** 1位 GPT-6.3 Astra (Max) 1545、2位 Gemini 4 Carbon (High) 1537、3位 Gemini 4 Argon (High) 1531。Claude 勢は Opus 5.5 (High) と Fable 5.1 (Max) が1511で5・6位。
- **Artificial Analysis Intelligence Index:** 1位 Claude Fable 5.2 (Max) 61.6、2位 GPT-6.3 Astra (Max) 61.5、3位 Gemini 4 Neon (Xhigh) 59.1。1位と2位の差は0.1点しかない。

## 所感

Anthropic が自社モデルの AI 研究支援能力に上限を設ける方針を明示した。能力を上げる競争と、自己改善の速度を管理する議論が同時に進んでいる。オープンウェイト側では、30B 前後でエージェント・コーディングに特化したモデルが各社から並び、ローカル実行が当たり前の選択肢になりつつある。
