---
title: "AI Watch（2026年11月29日）"
date: "2026-11-29T02:56"
category: "analysis"
summary: "週末で Tier 1 の新着は乏しく、HF Blog・エージェント評価系の論文・新着データセットを中心に整理"
tags: ["agents", "benchmark", "open-source", "hardware", "evaluation"]
---

## 今日のハイライト

- **Tier 1（Anthropic / OpenAI / Google DeepMind）に過去3日以内の新着はなし。** 直近は 11/24 の OpenAI・DeepMind 記事で、いずれも過去レポートで掲載済み。週末のため Tier 2 の Hugging Face Blog を補助的に参照した。
- **エージェントの評価・安全性研究が論文の中心。** コーディングエージェントの過剰編集、監視モデル評価の落とし穴、ディープリサーチ評価など、「エージェントをどう測るか」を扱う論文が目立つ。

## 企業動向

Anthropic の直近記事は 11/20 の IPO クローズ報告で、新着はなし。Mistral AI の最新も 11/5 で対象外。DeepSeek と Qwen にも掲載対象はなし。Kimi の最新は 10/24 で対象外。

- **[Taking Trainium3 to the Track: Generating Videos with LTX-2.5](https://huggingface.co/blog/video-trainium3)** (Hugging Face, 11/27) - AWS Trainium3 上で動画生成モデル LTX-2.5 を動かす事例。ブログ本文は取得していないため、詳細はリンク先を参照。NVIDIA 以外のアクセラレータで動画生成を回す流れを示す。
- **[Introducing the llama.cpp benchmark dashboard for AMD Ryzen and Radeon](https://huggingface.co/blog/ggml-org/llamacpp-amd-bench)** (ggml-org, 11/26) - AMD の Ryzen / Radeon 向けに llama.cpp のベンチマーク結果をまとめたダッシュボードの紹介。ローカル推論のハード選定の参考になる。
- **[Swarms, Flocks, Gangs: How to build, train, and evaluate multi-agent systems](https://huggingface.co/blog/training-swarms)** (Hugging Face, 11/26) - マルチエージェントシステムの構築・学習・評価を扱う解説記事。

## 注目論文

arxiv RSS は週末休止（HTTP 200 / 0件）のため、export API により 11/25 投稿分から選出した（list ページの最新バッチは 11/26 発表）。既出 ID は除外済み。

- **[How Much Do Coding Agents Over-Edit, and Why?](https://arxiv.org/abs/2611.34875)** (Goel, Steenhoek ほか, 11/25) - エージェントのパッチは人間より大きいが、その差が本当に「不要な編集」なのかは不明だった。Delta Residue Attribution という手法で、不要な編集の中身と発生源を分析する。
- **[Solve Vision with Code: Coding Agents Are Stronger Visual Reasoners Than Video Models](https://arxiv.org/abs/2611.34813)** (Luo, Yu ほか, 11/25) - 動画生成モデルを視覚推論器として評価する流れに対し、コーディングエージェントのほうが強いと主張する。生成より「コードで解く」アプローチの有効性を示唆する。
- **[Attack Policy Selection can Mislead Monitor Evaluators](https://arxiv.org/abs/2611.34934)** (Griffin, Makins ほか, 11/25) - 危険な AI エージェント挙動を検出する監視モデルは、攻撃ポリシーが生成した transcript で評価される。その攻撃ポリシーの選び方によって評価結果が誤解を招き得ることを示す。
- **[DRBench Pro: A Knowledge-Centric Benchmark for Professional Deep Research Agents](https://arxiv.org/abs/2611.34852)** (Huang, Yan ほか, 11/25) - 既存のディープリサーチ評価はレポート品質中心で、知識面の評価が欠けていた。専門的な知識に焦点を当てたベンチマークを提案する。
- **[When Every Rollout Fails: Splicing Learner-Conditioned Options into Long-Horizon Agent RL](https://arxiv.org/abs/2611.34777)** (Hou, Liu ほか, 11/25) - 長期タスクの RL では全ロールアウトが報酬0になる「全失敗グループ」が起き、グループ相対手法が学習信号を失う。この問題への対処法を提案する。

## オープンソース・モデル

トレンド上位の新しいモデルは、ほぼ過去レポートで掲載済みだった（Inkling 2 Mini、ERNIE 5.5 Flash Preview、Ling-3.2-air、Bonsai など）。そのため今回はデータセットから、掲載済みでないものを選んだ。

- **[yurun-chen/EgoUseBench](https://huggingface.co/datasets/yurun-chen/EgoUseBench)** - 一人称視点の文脈が変化する状況でのコンピュータ操作エージェントを評価するベンチマーク。200の基本タスクを、Computer-Use・Offline Ego Use などの設定で共有する。公開から3日。
- **[datapointai/multilingual-tts-ad-human-preferences-270k](https://huggingface.co/datasets/datapointai/multilingual-tts-ad-human-preferences-270k)** - 10の TTS モデル・8言語の広告ナレーション音声について、27,000ペアに各10票、計27万票の人間の選好投票を集めたデータ。Datapoint Ad Voiceover Bench の投票記録全体にあたる。公開から5日。

## ベンチマーク・リーダーボード

LMArena Text Overall（公開日 11/22）は、1位 Gemini 4 Carbon (High) 1539、2位 Gemini 4 Argon (High) 1528、3位 Gemini 4 Neon (High) 1523。4位以降は Claude Opus 5.5 (High) 1514、Claude Fable 5.1 (Max) 1512、Claude Opus 5 (Max) 1506 と続く。上位3枠を Google が占める。

## 所感

週末は Tier 1 の発表が止まり、論文・データセット側にエージェント評価の話題が集まった。何ができるかより「どう測るか」「測り方が歪んでいないか」が焦点になっている。ハードウェア面でも Trainium3 や AMD 向けのベンチ整備が進み、NVIDIA 以外での推論・生成が実用段階に入りつつある。
