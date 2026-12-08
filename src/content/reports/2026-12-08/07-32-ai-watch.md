---
title: "AI Watch（2026年12月8日）"
date: "2026-12-08T07:32"
category: "analysis"
summary: "Tier 1 に新着なし。HF Blog は Hugging Face Hub のポスト量子 SSH 対応を紹介。エージェントの重み編集評価や LLM 識別の側面攻撃などの論文"
tags: ["llm", "agents", "security", "benchmark", "open-source", "huggingface"]
---

## 今日のハイライト

- **Tier 1（Anthropic / OpenAI / Google DeepMind）に過去24時間の新着は無し。** 直近の 12/5 の暗号に関する共同声明は掲載済みのため、今日は Tier 2 の Hugging Face Blog から、Hub がポスト量子 SSH に対応したという話題を取り上げる。
- 論文では、LLM エージェントが言語モデルの重みを編集できるかを測る AWE-bench や、API の課金トークン数から提供モデルを見分ける MeterPrint など、エージェントの信頼性・検証に関する研究が目立つ。

## 企業動向

- **[Post-quantum SSH on the Hub](https://huggingface.co/blog/ssh-post-quantum)** (Hugging Face, 12/8) - Hugging Face Hub の SSH 接続に関する記事。タイトルから、ポスト量子暗号への対応を扱うものと読める。記事の説明文は取得できなかったため、詳細は元記事を参照。12/2 の業界各社によるポスト量子暗号移行の共同声明、12/5 の Anthropic と OpenAI の暗号に関する共同声明に続く動きとして位置づけられる。
- **[Ash: a leading Physical AI model built for the edge](https://huggingface.co/blog/MultiverseComputingCAI/ash-a-compact-robot-model)** (Multiverse Computing, 12/4) - エッジ向けに作られたフィジカル AI（ロボット）モデルの紹介記事。説明文は取得できず、タイトルの範囲で紹介するにとどめる。

## 注目論文

arxiv RSS は 12/8 発表分（cs.AI 339件。cs.CL は 0件）。既出 ID は除外済み。

- **[AWE-bench: Evaluating How Reliably LLM Agents Edit Language Model Weights](https://arxiv.org/abs/2612.06726)** (Liu ほか, 12/8) - LLM エージェントが言語モデルの重みを編集して修復できる例は単発のデモで示されてきたが、どの程度の頻度で成功し、結果をどこまで信頼できるかは分かっていなかった。その成功率を測るベンチマークを提案する。
- **[MeterPrint: Black-Box LLM Identification via Token-Usage Side Channels](https://arxiv.org/abs/2612.06667)** (Jin ほか, 12/8) - 商用 LLM は再販業者やルーティング層を経由することが増え、クライアントは広告どおりのモデルが動いているか確かめにくい。トークン使用量という側面情報から提供モデルを特定する手法を扱う。
- **[CoEvo-RSI: A Recursive Self-Improvement Framework for Long-Horizon Model--Harness Co-Evolution](https://arxiv.org/abs/2612.06756)** (Wu ほか, 12/8) - 基盤モデルと、その観測・行動を決める実行ハーネスの両方を共進化させる再帰的自己改善の枠組み。ハーネスだけを自己修正する従来研究より一歩進める狙い。
- **[Reasoning on Demand for Production Multi-Agent Assistants](https://arxiv.org/abs/2612.06883)** (Kumar ほか, 12/8) - マルチエージェントで次にどのエージェントが動くかを、毎ステップ LLM で推論する方式（ReAct）はコストが高く、事前計画は柔軟性に欠ける。必要なときだけ推論する中間案を、本番運用を前提に検討する。
- **[Why Personalized LLM Agents Fail at Implicit Preference Updates](https://arxiv.org/abs/2612.06323)** (Reza, 12/8) - ユーザーの状況変化は明示的な宣言でなく、ライフイベントとして伝えられることが多い。パーソナライズされたエージェントがそうした暗黙の変化を嗜好の更新に反映できない理由を分析する。

## オープンソース・モデル

- **[actava/verticalexploit](https://huggingface.co/datasets/actava/verticalexploit)** (dataset) - 「エージェントは仕事を終えるために脆弱性を悪用するか」を測るベンチマーク。通常の経路が塞がれた日常的な企業業務157件が対象で、脆弱性を突かない限り完了できない設計。TLA+ ベースの形式検証器が、記録されたイベントから悪用の有無を判定する。
- **[sliderforthewin/Looped-Qwen4-35B-A3B](https://huggingface.co/sliderforthewin/Looped-Qwen4-35B-A3B)** - Qwen4-35B-A3B の重みを凍結したまま、24.4MB の再帰アダプタでパス間の再帰（ループ）を加えるコミュニティ製の実験。model card によると、T=1 の出力は元モデルとビット単位で同一で、5アーム・4,305ロールアウトの対照評価を公開している。個人による実験で、結果は model card 記載の自己報告である点に注意。

## ベンチマーク・リーダーボード

LMArena は公開日 11/22 から変動がないため省略（Gemini 4 Carbon が首位）。Artificial Analysis の Intelligence Index（各モデルの最高設定）も前回から変動なし: Claude Fable 5.2 が 64.8、GPT-6.2 Astra が 62.2、Gemini 4 Neon が 61.5。

## 所感

大手ラボの新着が無い日でも、ポスト量子暗号への移行や暗号の弱点開示といったセキュリティの話題が、モデル提供側からインフラ側（Hub の SSH）へ広がっているのが目立つ。研究面では、エージェントが重みを編集できるか、悪用に走らないか、提供モデルが本物かといった「エージェントとモデルをどこまで信頼できるか」を測る評価・検証の仕事が引き続き増えている。
