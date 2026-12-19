---
title: "AI Watch（2026年12月19日）"
date: "2026-12-19T01:10"
category: "analysis"
summary: "OpenAI が全二重映像モデルと研究監督の測定を発表。論文では音声評価とエージェントの効率化に注目"
tags: ["multimodal", "agents", "research", "open-source", "evaluation"]
---

## 今日のハイライト

- **OpenAI が GPT-Live-1.2 を発表（12/18）。** 共有された映像を見ながら、音声を聞き、リアルタイムで応答する全二重映像に対応する。
- **AI 研究で人間の監督を測る取り組みを公表（12/18）。** Codex が実験設計で下した判断と、研究者がそれを把握できる頻度を測る。

## 企業動向

- **[Introducing GPT-Live-1.2 with full-duplex video](https://openai.com/index/introducing-gpt-live-1-2)** (OpenAI, 12/18) - ChatGPT と OpenAI API に全二重映像を提供するモデル。ユーザーが共有する映像を見ながら、聞き取りと応答を同時に行える。提供条件や性能の詳細は RSS の説明からは確認できない。
- **[Staying in the loop: Measuring human oversight of agent-mediated AI research](https://openai.com/index/human-oversight-of-ai-research)** (OpenAI, 12/18) - Codex が実験を設計する際の意思決定と、研究者がそれを特定できる頻度を追跡し、AI 研究に対する人間の監督を測る。測定結果の数値は RSS には記載されていない。
- **[How we built Intelligent UI in ChatGPT](https://openai.com/index/how-we-built-intelligent-ui)** (OpenAI, 12/18) - ChatGPT の Intelligent UI の構築方法を紹介。新しい応答形式、サーバー側のコンパイラ、クライアントの実行環境、各プラットフォーム向けの描画機構を組み合わせる。
- **[From better models to faster inference with Etched](https://openai.com/index/faster-inference-with-etched)** (OpenAI, 12/18) - OpenAI はモデルを使って Etched チップ上の推論を高速化したと報告。Kimi-K3 向けカーネルを28時間で構築・最適化し、推定性能上限の97%に達したという。数値は同社の報告による。

## 注目論文

以下は arXiv RSS の12/18発表分。直近5件のレポートに掲載済みの論文 ID を除外した。

- **[Text Judges Can't Hear: Prosodic Contrast Sets Expose Systematic Bias in Voice AI Evaluation](https://arxiv.org/abs/2612.28076)** (Agrawal, 12/18) - 同じ言葉でも抑揚によって意味が変わる音声を使い、文字起こしだけの評価では音声上の違いを捉えにくいと示す。音声対話の評価には波形を扱う評価器も必要になる。
- **[ODFuse: Observation-Dependency-Guided Step Fusion for Efficient Tool-Use Agents](https://arxiv.org/abs/2612.28010)** (Jung ほか, 12/18) - 中間結果の観察が必要な操作は待ち、それ以外はまとめて実行するプロンプト手法。2つのベンチマークで、従来の CodeAct よりステップ数を27〜78%減らしたと報告する。
- **[Judging Without Gold: Gold-Free Estimation of LLM-Judge Accuracy and Its Failure Modes](https://arxiv.org/abs/2612.28080)** (Mohammadi, 12/18) - 複数の LLM 評価器の不一致から精度を推定し、正解ラベルがない評価の可能性を調べる。一方、評価器の誤りが相関すると推定が偏るため、多様性と一致率の確認が必要だとする。
- **[Closed-Book Thinking: Cutting the Decoding Cost of Long-Context Reasoning with Notes](https://arxiv.org/abs/2612.28085)** (Li ほか, 12/18) - 長文から必要な事実をメモに残した後、元文書の KV キャッシュを読まずに推論する手法。著者らは2モデルで精度を維持しつつ、推定デコード時間を削減したと報告する。

## オープンソース・モデル

- **[apple/FLiTo](https://huggingface.co/apple/FLiTo)** (公開4日) - 入力画像から3D Gaussian とメッシュを生成するモデル。モデルカードでは1ステップ版が B200 で0.2秒、M5 Max 搭載 MacBook で3.2秒と報告する。時間には背景除去と保存を含まない。
- **[nvidia/Nemotron-Personas-Malaysia](https://huggingface.co/datasets/nvidia/Nemotron-Personas-Malaysia)** (データセット、公開2日) - マレーシアの人口統計・地域・性格特性の分布を踏まえて生成した合成ペルソナのデータセット。説明文では CC BY 4.0 とされる。
- **[HuggingFaceSwarms/SmolSwarm-9B](https://huggingface.co/HuggingFaceSwarms/SmolSwarm-9B)** (公開3日) - Qwen3.5-9B を自己蒸留で調整した、複数エージェントの協働向けモデル。各エージェントが共有掲示板に途中結果を投稿し、コードで互いの作業を確認する。数学課題での改善はモデルカードの報告。

## 所感

映像を見ながらの対話が進む一方、音声の抑揚を文字だけで評価する難しさも示された。エージェント研究では、操作のまとめ方や長文の読み直しを見直してコストを下げる動きと、研究者や評価器が判断をどこまで把握できるかを問う動きが並んでいる。
