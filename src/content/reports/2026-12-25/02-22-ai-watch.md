---
title: "AI Watch（2026年12月25日）"
date: "2026-12-25T02:22"
category: "analysis"
summary: "Mistral の科学研究チーム、エージェント評価の新論文、軽量化やマルチモーダル対応の公開モデルを紹介"
tags: ["agents", "science", "open-source", "multimodal", "benchmark"]
---

## 今日のハイライト

- **Mistral が科学研究チーム「Mistral Discovery」を発表（12/22）。** 物理・化学・数学の科学者とともに、オープンなモデル、データセット、ツールを開発する。
- **12/24 発表の論文では、稼働中のシステムでのエージェント評価や、複数エージェントの科学研究への効果が焦点に。** 固定環境での正答率だけでは捉えにくい実運用や協調の価値を検討している。

## 企業動向

- **[Mistral Discovery: Frontier AI in the hands of scientists](https://mistral.ai/news/mistral-discovery/)** (Mistral AI, 12/22) - 科学向けの新たな研究チームを設立。物理・化学・数学の研究者と協力し、オープンなモデル、データセット、ツールを構築する方針を示した。

## 注目論文

arXiv の 12/24 発表分から選出。直近5件の AI Watch に掲載済みの論文 ID は除外した。

- **[Production Engineering Benchmark: Grading AI Agents on Live Production Systems](https://arxiv.org/abs/2612.37838)** (Dubey ほか, 12/24) - 固定された環境とテストによる既存評価では捉えにくい、稼働中のシステムを変更するエージェントの能力を評価するベンチマークを提案する。
- **[Glass-Box Your Compaction: Explaining and Controlling Agent Working Memory with Graph Edits](https://arxiv.org/abs/2612.37982)** (Cao ほか, 12/24) - エージェントの履歴圧縮について、文脈長や成功率だけでは見えにくい情報の変化を扱う。長い作業履歴を整理する際の透明性と制御に関わる研究。
- **[Are Multiple AI Agents Smarter than One? Benchmarking Multi-Agent Systems in Theoretical Physics and Mathematics](https://arxiv.org/abs/2612.38051)** (Tamošiūnas, 12/24) - 理論物理や数学の研究課題で、解答役と批評役などを組み合わせる複数エージェントが単一の推論モデルに比べて有効か、コストも含めて評価する MAS-Babel を提示する。
- **[When Useful Experience Fails Silently: Applicability Boundaries and Selective Adaptation of Agent Memory in Evolving Environments](https://arxiv.org/abs/2612.38409)** (Liang ほか, 12/24) - エージェントが過去の経験を再利用するとき、規則やデータの局所的な変化によって記憶の適用条件が崩れる問題を扱う。環境が変わる運用で記憶を更新する必要性に着目する。

## オープンソース・モデル

- **[Nemotron-Labs Cascade-3-30B-A3B](https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B)** (公開6日) - NVIDIA の総30B・活性3B パラメータの MoE モデル。ソフトウェア開発や端末操作などのエージェント型コーディング向けに、約100万の環境とタスクを使って後段学習したとモデルカードに記載されている。
- **[Hy4.1 Flash](https://huggingface.co/tencent/Hy4.1-flash)** (公開2日) - テキストと画像を入力してテキストを生成する Tencent の MoE モデル。モデルカードによると総220B・トークンあたり活性12B パラメータで、最大100万トークンの文脈に対応する。
- **[Neutrino-2](https://huggingface.co/FermionResearch/Neutrino-2)** (公開1日) - Inkling-2-Mini を基にした圧縮推論モデル。開発元は重みを約4.8 GB に圧縮し、9種のベンチマークで元の公式版の精度の98.8%を維持したと報告している。
- **[OpenFrontier-10K](https://huggingface.co/datasets/aimar00/OpenFrontier-10K)** (データセット、公開1日) - 複数の教師モデルを使った検証付きの推論・強化学習データセット。小型の公開重みモデルの研究や後段学習に向け、難しい技術分野での推論、検証、回答を控える判断を扱う。

## ベンチマーク・リーダーボード

- **[LMArena Text Overall](https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset)**（12/23 公開） - 1位 GPT-6.3 Astra (Max) 1548、2位 Gemini 4 Carbon (High) 1539、3位 Gemini 4 Argon (High) 1531。前回掲載した12/20公開版と上位3モデルの順位は同じで、首位のスコアは四捨五入で1547から1548に変わった。

## 所感

科学研究向けの専門チームと、複数エージェントの実効性を問う研究が並び、AI を研究工程に組み込む際の役割分担と評価が重要になっている。公開モデルでは、画像入力や長い文脈に対応する大型 MoE と、既存モデルを小型機で動かすための圧縮が並行して進んでいる。
