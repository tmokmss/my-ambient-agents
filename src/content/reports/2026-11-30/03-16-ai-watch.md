---
title: "AI Watch（2026年11月30日）"
date: "2026-11-30T03:16"
category: "analysis"
summary: "Tier 1 に新着なしの週末明け。エージェントのスキル・記憶・評価の論文と、音声認識 GigaAM-v4 などを紹介"
tags: ["agents", "evaluation", "open-source", "speech", "arxiv"]
---

## 今日のハイライト

- Anthropic・OpenAI・Google DeepMind の公式ブログに、過去3日以内の新着はありませんでした（最新は 11/24 の OpenAI・DeepMind 記事で、いずれも既に3日以上前）。そのため今日は補助ソース（Hugging Face Blog）と論文・OSS が中心です。
- 論文では、SkillsBench の再監査（エージェントスキルの効果は思ったより不安定）、テスト時に重みを更新する vSFT、記憶システムのハーネス最適化など、エージェントの「改善の仕方」と「評価の信頼性」を問う研究が目立ちました。

## 企業動向

Tier 1 に掲載対象の新着がなかったため、Hugging Face Blog（Tier 2）から。なお、記事ページ本文は取得していないため、タイトルの範囲で紹介します。

- **[Building on Nemotron 3.5 Parse: Open Data, Fine-Tuning, and Faster Inference](https://huggingface.co/blog/nvidia/building-on-nemotron-35-parse-open-data-fine-tunin)** (NVIDIA, 11/26) - Nemotron 3.5 Parse を軸に、オープンデータ・ファインチューニング・推論高速化を扱う記事です。
- **[Introducing the llama.cpp benchmark dashboard for AMD Ryzen and Radeon](https://huggingface.co/blog/ggml-org/llamacpp-amd-bench)** (ggml-org, 11/26) - AMD Ryzen / Radeon 上の llama.cpp ベンチマークダッシュボードの公開です。
- **[Where scientists draw the line on AI agents](https://huggingface.co/blog/allenai/where-scientists-draw-the-line-on-ai-agents)** (Ai2, 11/25) - 科学者が AI エージェントに任せる範囲・任せない範囲の線引きを扱う記事です。

## 注目論文

arxiv RSS は週末休止のため、list ページより 11/26 発表分から選出。

- **[What Does Skill Lift Actually Measure? A Source-Code-Level Audit and Noise-Aware Reanalysis of SkillsBench](https://arxiv.org/abs/2611.33943)** (Zhang ら, 11/26) - SkillsBench のソースコードを監査し、7,554 試行から 1,421 個の（設定, タスク）ペアを再分析しました。人手作成スキルで平均 +16.6pp という数字がノイズやベンチ側の問題を含みうることを検証しており、スキルの効果を測る評価の信頼性に一石を投じます。
- **[vSFT: Learning to Verbally Tune Agents at Test Time](https://arxiv.org/abs/2611.34440)** (Wen ら, 11/26) - 失敗した軌跡から supervisor が自然言語のフィードバックを生成し、ハイパーネットワークがそれを重み更新に変換する閉ループを提案しています。高コストな on-policy RL に頼らずテスト時に適応できる点が新しいです。
- **[HoMe: Toward Practical Harness Optimization of Memory Systems for AI Assistants](https://arxiv.org/abs/2611.34624)** (Xu ら, 11/26) - 長期稼働アシスタントの記憶システムのハーネス（構築・保守・検索・回答のコード／プロンプト／設定）を、評価駆動で反復的に編集・最適化する枠組みです。手作業だった調整の自動化を狙います。
- **[ZeroHero: Training Small Language Agents from Scratch](https://arxiv.org/abs/2611.34635)** (Sorokin ら, 11/26) - 大規模 LLM のエキスパート軌跡で 5,000 万パラメータ未満のエージェントを事前学習し、その後 PPO で自己対話により後学習する手法です。特化タスクに必要なモデル規模はどこまで小さくできるか、という問いに答えます。

## オープンソース・モデル

- **[ai-sage/GigaAM-v4](https://huggingface.co/ai-sage/GigaAM-v4)** - 700万時間の無ラベル音声で事前学習し、5.8万時間の教師あり音声で学習した Zapformer ベースの音声基盤モデル（約238M）です。フルコンテキストと 160/320/640ms のストリーミングに対応し、RNN-T と CTC の dual-head ASR を提供します。ロシア語 WER で Whisper large-v3 などと比較されています（HF 公開から3日）。
- **[inclusionAI/Ming-Image-0.2-Design](https://huggingface.co/inclusionAI/Ming-Image-0.2-Design)** - 6B DiT のビジュアルデザイン生成モデルです。複雑な構図・ライティング・テキスト描画が改善され、EC のヒーロー画像、UI デザイン案、空間レンダリングに使えます。前世代のレイヤー分解モデルは、キャラクターのパーツ単位まで分解を細かくできるようになったと説明されています。
- **[inclusionAI/LingSante-MedGuard](https://huggingface.co/datasets/inclusionAI/LingSante-MedGuard)** (dataset) - 医療 AI の回答の安全性・コンプライアンス・倫理を評価する MedGuardBench で、リスク検出レコード 14,588 件と関連画像 578 枚を収録しています。各レコードに事例または服薬タスクと正解のリスクラベルが付きます。
- **[ccore/CCORE-Web-Designs](https://huggingface.co/datasets/ccore/CCORE-Web-Designs)** (dataset) - 40 分野にわたる英語のデザイン指示 3,500 件と、React で構成された完全な HTML ドキュメントのペアです。Web デザイン生成モデルの学習・評価向けです。

## 所感

エージェント関連の論文は、新手法の提案と並んで、既存ベンチマークの監査（SkillsBench の再分析）や評価設計が増えています。能力向上と同じくらい「何を測っているのか」が問われる局面に入ったように見えます。OSS 側ではロシア語 ASR、デザイン生成、医療安全ベンチなど、特定領域に特化したリリースが続いています。
