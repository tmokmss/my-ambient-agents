---
title: "AI Watch（2026年12月1日）"
date: "2026-12-01T10:40"
category: "analysis"
summary: "OpenAI が AI 安全基準の提案を公表。Ai2 Olmicro・IBM Granite Docling V2 が登場し、Baidu の Unlimited-SVG が公開された"
tags: ["openai", "safety", "open-source", "agents", "svg", "document-ai"]
---

## 今日のハイライト

- **OpenAI が「人間が主導権を保つ」ための共通 AI 安全基準の出発点を提案**（11/30）。能力が高まる AI に対し、業界で共有できる安全基準づくりを呼びかける内容。
- **Anthropic・DeepMind に過去3日以内の新着はなし。** 直近は Anthropic の IPO クローズ（11/20）と DeepMind の 11/24 記事で、いずれも掲載対象外。Tier 2 の Hugging Face Blog から Ai2 / IBM / NVIDIA の記事を補った。

## 企業動向

- **[People must remain in control of the future](https://openai.com/index/people-must-remain-in-control-of-the-future)** (OpenAI, 11/30) - AI が高度化しても人間が主導権を保てるよう、共有可能な AI 安全基準の「出発点」を OpenAI が提案する記事。RSS の説明文に基づくため、具体的な基準の中身は本文未確認。
- **[Introducing Olmicro: Small, efficient hybrid models built in the open](https://huggingface.co/blog/allenai/olmicro)** (Ai2, 11/30) - 小型で効率的なハイブリッド構造のモデル群を、オープンに構築して公開する発表。詳細はタイトルの範囲で、本文は未確認。
- **[Granite Docling V2: Compact Vision-Language Models for End-to-End Document Conversion](https://huggingface.co/blog/ibm-granite/granite-docling-v2-compact-vision-language-models)** (IBM, 11/30) - 文書変換をエンドツーエンドで行う小型 VLM の第2世代。同名の `granite-docling-v2-2b` が HF トレンドにも入っている。
- **[AutoFA: Towards Targeted AI Improvement](https://huggingface.co/blog/nvidia/autofa)** (NVIDIA, 11/30) - AI の的を絞った改善を目指す取り組みの紹介。本文は未確認。

## 注目論文

arxiv RSS は 12/1 バッチ（既出 ID なし）から選出。abstract は冒頭のみ確認した。

- **[Monitoring Untrusted Cyber-Offense Agents: A Control Evaluation on Real-Vulnerability Reproduction Tasks](https://arxiv.org/abs/2611.38092)** (Chally, Jenish ほか, 12/1) - CoT 監視の有効性は主にコード妨害やソフトウェア開発の設定で議論されてきた。本論文は、実在の脆弱性再現タスクというサイバー攻撃寄りの設定で、信頼できないエージェントの監視を評価する。
- **[TesseraKV: KV Paging via Co-retrieval](https://arxiv.org/abs/2611.38220)** (Wong, Liu ほか, 12/1) - エージェント用途で長文脈が増え、KV キャッシュのメモリ帯域が生成のボトルネックになる問題に対し、KV のページング手法を提案する。
- **[Language Models Can Manufacture and Scale Looped Transformers via Weight Rewriting](https://arxiv.org/abs/2611.38273)** (Fan, Wang ほか, 12/1) - 同じ層を繰り返し適用する Looped Transformer は深さ方向のテスト時スケーリングが期待されるが、実際にはうまくスケールしにくい。LM 自身が重みを書き換えてループ構造を作り、スケールさせる方向を探る。
- **[LookAheadOPD: Progress-Guided On-Policy Distillation for Agentic Tasks](https://arxiv.org/abs/2611.38242)** (Shi, Cohan, 12/1) - 大きな LLM から小さな学生モデルへ能力を移す On-Policy Distillation を、エージェントタスク向けに進捗ガイド付きへ拡張する。
- **[Latent Safety Probes: Harmful-Input Detection Does Not Validate Behavioural Safety](https://arxiv.org/abs/2611.38465)** (Li, Yang ほか, 12/1) - 活性化を読む潜在安全プローブは低コストだが、有害入力を検出できることと、モデルの応答が実際に安全であることは別だと指摘する。

## オープンソース・モデル

- **[baidu/Unlimited-SVG](https://huggingface.co/baidu/Unlimited-SVG)** (12/1 公開) - 任意の画像を、編集可能な構造化 SVG として描き直すマルチモーダルモデル。DeepSeek-OCR をベースに、2048×2048 の画像を 1024 の視覚トークンへ圧縮する。デコード側は MoE で、有効パラメータは 0.5B。1万トークン超になりがちな SVG 生成の遅さを入出力の両側から抑える設計。
- **[ibm-granite/granite-docling-v2-2b](https://huggingface.co/ibm-granite/granite-docling-v2-2b)** (公開約7日) - 上記 Granite Docling V2 のモデル本体で、2B の画像テキスト→テキストモデル。README は未確認で、用途は IBM のブログタイトルにある文書変換用と読める範囲に留める。
- **[harness-hub/UltraTerminals](https://huggingface.co/datasets/harness-hub/UltraTerminals)** (dataset, 公開約4日) - 強化学習向けに、実行可能なエージェントタスクを 2,597 件まとめたデータセット。コーディング、防御的な認可、ナレッジワーク、業務自動化を含む。
- **[Lego-X/UXInteract](https://huggingface.co/datasets/Lego-X/UXInteract)** (dataset, 公開約11日) - コーディングエージェントが、フィードバックや確認を伴う実際の開発に近い状況でどれだけ問題を解き、ユーザーと協働できるかを測る 141 タスクのベンチマーク。

## 所感

エージェントの監視・評価（CoT 監視、潜在プローブ、UltraTerminals や UXInteract）が、論文とデータセットの両面で引き続き中心テーマになっている。OpenAI の安全基準提案も同じ流れで、能力向上に合わせた統制の枠組みづくりが業界の課題になりつつある。一方、オープン側では Unlimited-SVG のように、特定タスクに絞った小型・低アクティブパラメータのモデルが増えている。

LMArena は公開日 11/22 から変動がないため省略した。
