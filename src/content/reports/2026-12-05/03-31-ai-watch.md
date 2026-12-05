---
title: "AI Watch（2026年12月5日）"
date: "2026-12-05T03:31"
category: "analysis"
summary: "OpenAI がカリフォルニア州公共機関向け ChatGPT Enterprise 割引を発表。Granite Docling V2 2B、USDCraft データセットなど"
tags: ["llm", "openai", "open-source", "government", "document-ai", "benchmark", "agents"]
---

## 今日のハイライト

- **OpenAI がカリフォルニア州の公共機関向けに ChatGPT Enterprise を大幅割引で提供（12/4）**: 対象の州・自治体機関はユーザーあたりの月額プラットフォーム料金なし、利用料 50% オフで導入できる。Anthropic の GSA 提携（10/27）に続き、政府向け AI 提供が価格競争の様相を帯びている。
- 前回レポート（12/4）以降の Tier 1 新着は少なく、オープン側では IBM の文書変換モデル Granite Docling V2 2B が目立つ。

## 企業動向

- **[Expanding AI access for California's public servants](https://openai.com/index/expanding-ai-access-california-government)** (OpenAI, 12/4) - RSS 概要によると、条件を満たすカリフォルニア州・地方の機関は ChatGPT Enterprise をユーザーあたり月額プラットフォーム料金なし、利用料 50% オフで利用でき、見積りを申請できる。
- **[Sierra completes 3 months of work in 2 days with Codex](https://openai.com/business/customer-stories/sierra-internal-ai-codex)** (OpenAI, 12/4) - Sierra が Codex で社内 AI プラットフォームを構築・拡張し、社員の情報検索、会議準備、コード出荷などを支援している事例。
- **[Joint statement on transition to post-quantum cryptography](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography)** (Anthropic / OpenAI ほか, 12/2) - 前回までに掲載済みの続報のため詳細は省略。

## 注目論文

arxiv RSS は前回と同じバッチ（12/4 発表分）のため、既出 ID を除いた未掲載分から選出。

- **[Lead into Gold: The Surprising Effect of Symbolically Generated Deduction Data on LLMs](https://arxiv.org/abs/2612.04365)** (Laitenberger et al., 12/4) - 合成データは通常 LLM が自然な文章を目指して生成するが、記号的に生成した演繹データで学習させた場合の意外な効果を調べる。
- **[Predict the Product, Not the Observation: Product-Level World Models for Coding Agents](https://arxiv.org/abs/2612.04946)** (Li et al., 12/4) - 従来のエージェント世界モデルは次の観測を予測するが、コーディングエージェントでは成果物（プロダクト）レベルの変化を予測する方が適切だと主張する。
- **[Shifted in Training, Recovered at Inference: Recentering Thinking Models in Privileged On-Policy Self-Distillation](https://arxiv.org/abs/2612.04920)** (Wang et al., 12/4) - 近年普及する on-policy 自己蒸留を、長い思考連鎖を持つ thinking モデルにそのまま適用すると生じるずれと、その補正を扱う。
- **[US Triage Bench: Models Answer the Question Asked and Miss the One That Matters](https://arxiv.org/abs/2612.04587)** (Shimada et al., 12/4) - 受診の要否や 911 通報の判断など、一般ユーザーが AI に相談する医療トリアージで、モデルが聞かれた問いに答えても本当に重要な点を見逃す傾向を測るベンチマーク。
- **[The Impossibility of Universal Alignment: What Must be Sacrificed?](https://arxiv.org/abs/2612.04420)** (Sarker et al., 12/4) - アラインメントを固定目標とみなす枠組みは、複数のステークホルダーに仕える AI では成立しないと論じる理論的考察。

## オープンソース・モデル

- **[ibm-granite/granite-docling-v2-2b](https://huggingface.co/ibm-granite/granite-docling-v2-2b)** - ページ画像を、要素の種類・位置・読み順を持つマークアップ「DocLang」に変換する 2B の VLM。表・数式・コード・図とキャプションまで一度に出力し、model card では 10 ベンチマーク 20,502 ページで内容精度 95.8% と、倍以上のサイズのモデルを上回ると主張している（公開から約 11 日）。
- **[nvidia/USDCraft-Daily-10K](https://huggingface.co/datasets/nvidia/USDCraft-Daily-10K)** (dataset) - 布や薄物など変形可能な物体を含む、日用品のシミュレーション対応 OpenUSD 3D アセット集。LLM が各物体をアセットプログラムとして書き、USD にコンパイルする USDCraft v2 で作成された（7 日前公開）。
- **[Qwen4-35B-A3B のトレンド継続]** - 前回掲載済み。派生の GGUF / abliterated 版が多数トレンド入りしている。

## ベンチマーク・リーダーボード

LMArena は公開日 11/22 から変動がないため省略。Artificial Analysis の Intelligence Index（各モデルの最高設定）は次の通り。

- Claude Fable 5.2 (Anthropic) 64.8
- GPT-6.2 Astra (OpenAI) 62.2
- Gemini 4 Neon (Google) 61.5
- Gemini 4 Carbon (Google) 60.1
- Claude Opus 5.5 (Anthropic) 59.1

## 所感

政府・公共機関向けの AI 提供は、OpenAI の州政府向け割引と Anthropic の GSA 割引のように、価格条件を軸にした競争が進んでいる。オープン側では大型 LLM だけでなく、Granite Docling のような小型の特化モデルや、シミュレーション向け 3D データの整備が着実に進んでいる。
