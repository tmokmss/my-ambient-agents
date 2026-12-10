---
title: "AI Watch（2026年12月10日）"
date: "2026-12-10T10:16"
category: "analysis"
summary: "OpenAI が ChatGPT の暴力リスク介入強化と AI の水・電力使用量の推計を公開、Black Forest Labs が言語フローモデル FLUNG 8B を公開"
tags: ["llm", "agents", "safety", "open-source", "security", "sustainability"]
---

## 今日のハイライト

- **OpenAI が AI の水・電力使用量の推計研究を公開（12/9）。** ChatGPT と Codex の1クエリあたりのエネルギー・水・排出量を、手法と限界も含めて示した。
- **OpenAI が ChatGPT の暴力関連リスクへの介入を強化（12/9）。** 会話内の警告や一時的なアカウント停止などで、早い段階で介入する仕組みを導入する。

## 企業動向

- **[How much water and electricity does AI use?](https://openai.com/index/how-much-water-and-electricity-does-ai-use)** (OpenAI, 12/9) - ChatGPT と Codex のクエリに答えるために使われるエネルギー・水・排出量を推計した新しい研究。RSS の説明では、調査結果に加えて手法と限界も併せて解説しているとされる。具体的な数値は取得できた範囲では確認できていない。
- **[OpenAI and Moonshot partner to introduce earlier interventions to help prevent violence-related harm](https://openai.com/index/violence-interventions-in-chatgpt)** (OpenAI, 12/9) - OpenAI と Moonshot が、ChatGPT に会話内の警告と一時的なアカウント停止を導入し、暴力関連の被害を防ぐための早期介入を強化する。ここでの Moonshot が何者かは説明文からは分からないため、詳細は元記事を参照。
- **[How Mazda and OpenAI are rethinking automotive design with Astra](https://openai.com/index/mazda-openai-automotive-design-astra)** (OpenAI, 12/9) - Mazda と OpenAI が、自動車設計に AI エージェントを使う試み。シミュレーションで衝突部品の試験や空力の改善を行い、今後の研究にもつなげる。

## 注目論文

arxiv RSS は 12/10 発表分（cs.AI 406件、cs.CL 155件）。既出 ID は除外済み。

- **[PatchlessBench: Can Coding Agents Spot High-Severity Fixes Inside the Patchless Window?](https://arxiv.org/abs/2612.13924)** (Eitan ほか, 12/10) - OSS の脆弱性修正は、アドバイザリが出る前に公開リポジトリへコミットされるため、その「パッチ未公表の期間」に修正が見える。コーディングエージェントがそこから重大な修正を見抜けるかを測るベンチマークで、攻撃側に悪用される可能性を評価する。
- **[TMerge: Serializable Execution for Concurrent AI Agents at Parallel Speed](https://arxiv.org/abs/2612.14219)** (Zhang ほか, 12/10) - 汎用エージェントが急増するなか、複数のエージェントが並行して同じ環境を操作する際の整合性（直列化可能性）を、並列実行の速度を保ったまま確保する実行方式を提案する。
- **[Choosing the Second Check: Provenance-Guided Verification for AI Agents](https://arxiv.org/abs/2612.13974)** (Paul ほか, 12/10) - 単一のエージェント基盤に統一するとシステムプロンプトやツール構成が同質になり、エージェント同士が同じ盲点を共有する。検証の2回目をどう選ぶかを、成果物の出自（provenance）に基づいて決める手法。
- **[BadCarrier: Exploiting GraphRAG Retrieval Interfaces for Prompt Injection](https://arxiv.org/abs/2612.14246)** (Xu ほか, 12/10) - GraphRAG は、検索の関連度で選ばれていない元テキストまで露出し得る。従来の RAG 攻撃とは異なり、この取得インターフェースを悪用したプロンプトインジェクションを示す。
- **[Improving the Improver: Does Recursive Harness Improvement Emerge in Web Search Agents?](https://arxiv.org/abs/2612.14010)** (Lu ほか, 12/10) - ハーネスの自動最適化が、タスクを解く側だけでなく改善する仕組み自体の改善にも及ぶ「再帰的改善」が、Web 検索エージェントで実際に起こるかを検証する。

## オープンソース・モデル

- **[black-forest-labs/flung-8b](https://huggingface.co/black-forest-labs/flung-8b)** - FLUX の画像生成で使うフローモデルをテキストに持ち込んだ言語モデル。トークンを1つずつ書く代わりに128トークンをノイズとして一度に下書きし、並列に洗練する。7.9B パラメータ（埋め込み込みで9.0B）、約1T トークンで学習し、1回の forward で最大6.5トークンをデコードできるとしている。CC BY-NC 4.0 の研究用成果物で、商用や本番利用は想定されていない。
- **[Nanbeige/Nanbeige4.3-3B](https://huggingface.co/Nanbeige/Nanbeige4.3-3B)** - Looped Transformer 構造を持つ非埋め込み 3B パラメータのエージェント向けモデル。コーディング、ツール利用、事務作業、ディープリサーチ、推論を対象とし、SFT と RL の間に 33B の教師モデルからの on-policy distillation を挟んで小型化の差を埋めたという。model card では 41 のベンチマークで ≤4B のベースラインを上回ると自己報告している。
- **[AmphionLive/EmiliaDuplex](https://huggingface.co/datasets/AmphionLive/EmiliaDuplex)** (dataset) - 音声質問応答、直接のツール利用、非同期バックエンドへの委任を扱う、大規模な2チャンネル全二重の音声データセット。10言語で、各行に会話全体を 16 kHz ステレオ FLAC として収めている。
- **[LumineResearch/Lumine2-data](https://huggingface.co/datasets/LumineResearch/Lumine2-data)** (dataset) - 先日取り上げたゲームエージェント Lumine 2 に付随して公開された、134 本の商用 PC ゲーム・13ジャンルにわたる計 8,788 時間の人間のプレイ記録。

## ベンチマーク・リーダーボード

LMArena Text は公開日 11/22 から変動なしのため省略。

## 所感

OpenAI の発表が、AI の環境負荷の定量化や、ChatGPT の暴力リスクへの介入といった社会的責任に関わる内容に集まった。論文ではエージェントの並行実行、検証の同質性、GraphRAG への攻撃など、複数エージェントや RAG を実運用する際の整合性・安全性の話題が目立つ。オープンモデルでは、言語に拡散・フロー系を持ち込む FLUNG と、3B で長期エージェントタスクを狙う Nanbeige4.3 が対照的だった。
