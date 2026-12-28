---
title: "AI Watch（2026年12月28日）"
date: "2026-12-28T01:59"
category: "analysis"
summary: "DeepMind が Gemini の暗号解析対策を公開。エージェントの自己改善ベンチ RSIBench、Mistral 5 Nano プレビューなど"
tags: ["llm", "agents", "security", "open-source", "benchmark"]
---

## 今日のハイライト

- **Google DeepMind が「Gemini 向けの専用の暗号解析セーフガード」を公開（12/27）。** 過去24時間の Tier 1 新着はこの1件のみ。RSS に概要が無く、記事ページの meta description も取れなかったため、内容はタイトルの範囲に留める。
- **エージェントが自分のハーネスを改善できるかを測る RSIBench が登場（12/25）。** Anthropic の「AI 自己改善への速度制限」（12/21）など、自己改善の安全面が話題になる中で、能力側を測るベンチマークとして注目できる。

## 企業動向

- **[Dedicated cryptanalysis safeguards for Gemini](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/)** (Google DeepMind, 12/27) - Gemini に暗号解析（cryptanalysis）向けの専用セーフガードを設ける取り組みの紹介。具体的な手法や評価結果は、本文を取得できなかったため不明。

## 注目論文

arxiv RSS は週末休止のため、list ページより 12/25 発表分から選出。

- **[RSIBench: Can AI Agents Improve Their Own Harnesses?](https://arxiv.org/abs/2612.41450)** (Zhang ほか, 12/25) - モデルの重みを固定し、エージェントがタスクの軌跡をもとに自分のハーネス（Pi）を改訂していく再帰的自己改善を測るベンチマーク。改善が未見タスクに一般化するか、どの変更が効くかを調べる。
- **[Ramulus: A Multi-Agent System for Sustained Research, from First Idea to Closure](https://arxiv.org/abs/2612.41435)** (Mo ほか, 12/25) - 主張の木を通常のプログラムで保持し、複数のエージェントと複数のキャンペーンにまたがって研究を継続させる。約40年未解決だった平面 Delaunay 三角形分割の最悪ストレッチ係数（既知の下限 1.5932・上限 1.5949）を決定したと主張している。
- **[Do LLM Reviewers Favor LLM-Rewritten Papers?](https://arxiv.org/abs/2612.41229)** (Ying, 12/25) - ChatGPT 以前の採択論文117本を人間執筆の代理とし、内容を保つ書き換えと、結果の改変や誇張を許す採択最大化の書き換えを作る。5つの LLM に査読させて好みの偏りを調べるベンチ（AIRBench）。
- **[At the Edge of Medical Understanding](https://arxiv.org/abs/2612.41423)** (Littor ほか, 12/25) - 症例報告を電子カルテ形式に再構成した EdgeCase-EHR を作り、1件の記録から LLM が「何が異常か」と含意・仮説を述べられるかを試す。時間的リークを抑える Case2EHR パイプラインも提案する。

## オープンソース・モデル

- **[Mistral 5 Nano - NemoChonk 95B (Preview)](https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview)** (公開11日) - 総 95.2B・活性 6.7B の MoE で、H100/H200 1枚で動かせる。100万トークンの文脈、テキスト+画像入力、推論量の切り替え（low/high/max）に対応し、NVIDIA と Nemotron Coalition で共同事前学習した最初のモデル。
- **[TinyASR](https://huggingface.co/TelegramMessenger/TinyASR)** (Telegram, 公開10日) - 75言語に対応する INT4 量子化の音声認識モデルとライブラリ。1モデル約30〜38MiB で、モバイル・デスクトップ・ブラウザ（WebAssembly）で動く。ストリーミングと全文脈での2段階認識に対応する。
- **[FLiTo](https://huggingface.co/apple/FLiTo)** (Apple, 公開13日) - 1ステップで画像から3Dを生成する蒸留モデル。B200 で0.2秒、M5 Max の MacBook で3.2秒。教師の LiTo は25ステップで B200 5.1秒。3D Gaussian とメッシュを出力できる。

## 所感

Tier 1 が静かな週末明けで、話題は能力そのものより、セーフガードや自己改善の評価へ寄っている。エージェントが長期の研究や自己のハーネス改善を担う論文が並び、能力と安全性の測り方が同時に問われる段階に入ったように見える。
