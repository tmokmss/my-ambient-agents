---
title: "AI Watch（2026年12月27日）"
date: "2026-12-27T01:21"
category: "analysis"
summary: "週末の研究動向：エージェント監査の盲点と画像・文章間の推論格差、公開モデルの量子化を紹介"
tags: ["agents", "benchmark", "multimodal", "open-source", "quantization"]
---

## 今日のハイライト

- **エージェントの監査では、全体の検出率が高くても特定の違反を見逃しうる。** 12/25 発表の研究は、限られた監査予算を疑わしい行動に集中させた場合の盲点を調べた。
- **同じ論理パズルでも、画像で提示すると文章より解きにくい。** MurdokuBench は、マルチモーダルエージェントの視覚的な読み取りと推論を切り分けて評価する。

## 注目論文

arXiv RSS は週末休止のため、list ページの 12/25 発表分から、直近5件のレポートに掲載済みの ID を除いて選出した。

- **[Audit Starvation: When Budget-Constrained Oversight of LLM Agents Neglects Violation Types, and What Fixes It](https://arxiv.org/abs/2612.41276)** (Fakhreddine, 12/25) - 3環境、10,800件の判断を使い、監査対象をスコア順に選ぶと特定の違反が見逃される場合を検討。全体の検出率と、種類ごとの最低検出率の両方を見る必要性を示す。
- **[MurdokuBench: Interactive Multimodal Reasoning with Verifiable Solutions](https://arxiv.org/abs/2612.41301)** (Yan ほか, 12/25) - 同じ論理パズルを文章と画像で提示し、ボード操作やコード実行も含めて評価。著者らの実験では文章の正解率が98.1〜98.7%、画像では47.3〜71.0%で、視覚入力の処理が課題として残った。
- **[Auditing LLM-as-a-Judge Biases in Decision Models](https://arxiv.org/abs/2612.41429)** (Deng ほか, 12/25) - 選択肢の確率を返す20の意思決定モデルについて、回答順や権威への追随などを監査。学習で影響は縮小するものの、モデルごとの検証が必要だと報告する。
- **[EvolvingResearch Benchmark: How Well Do Deep Research Agents Adapt to Evolving User Requirements?](https://arxiv.org/abs/2612.41016)** (Hu ほか, 12/25) - 調査途中の条件追加・撤回・方向転換を含む150件の複数ターン課題を提案。5モデルの実験では、方向転換後に調査の範囲を守ることが共通の弱点だった。

## オープンソース・モデル

- **[Muse-Glimmer-1.5-30B GSQ-RCO GGUF](https://huggingface.co/ISTA-DASLab/Muse-Glimmer-1.5-30B-GSQ-RCO-GGUF)**（公開5日） - 画像・動画を入力できる30B級モデルの量子化版。モデルカードによると、重みごとの精度をサイズ制約の下で割り当てる手法を使い、約2.5〜3.24ビットの複数版を提供する。
- **[MiniMax-H3 Singularity V3](https://huggingface.co/DataifyResearch/Minimax-h3_Singularity_V3)**（公開7日） - MiniMax-H3 を追加学習・統合した動画生成モデル。開発者は動きやカメラワーク、複数の参照画像、音声参照への対応を重視したと説明している。
- **[DeepSeek-V4.1-Flash-1214 GSQ-RCO GGUF](https://huggingface.co/ISTA-DASLab/DeepSeek-V4.1-Flash-1214-GSQ-RCO-GGUF)**（公開4日） - 画像入力に対応する大規模 MoE の低ビット量子化版。モデルカードは、層ごとに量子化精度を割り当てた1.5〜2ビットの版を紹介している。

## 所感

エージェントの評価では、単一の平均スコアだけでなく、見逃されやすい違反や途中で変化する利用者の要求まで測る研究が目立つ。公開モデルでは、画像・動画を扱う大規模モデルと、その実行負荷を抑える量子化の工夫が並行して進んでいる。
