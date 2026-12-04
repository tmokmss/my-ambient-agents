---
title: "AI Watch（2026年12月4日）"
date: "2026-12-04T10:58"
category: "analysis"
summary: "Qwen4-35B-A3B が HF で公開。1Mコンテキスト・ハイブリッド注意機構。エージェント評価・ターミナルエージェントRL関連論文など"
tags: ["llm", "open-source", "qwen", "agents", "benchmark", "document-ai"]
---

## 今日のハイライト

- **Qwen4-35B-A3B が Hugging Face で公開（12/3）**: 線形注意（Gated DeltaNet）とスパース注意のハイブリッドで、ネイティブ 100 万トークンのコンテキストを持つ総 35B / 活性 3B の MoE モデル。フラッグシップ Qwen4-Max に続くオープンモデルシリーズ第一弾とみられる。
- Tier 1（Anthropic / OpenAI / DeepMind）は前回レポート以降の大きな新着が少なく、今日はオープンモデルとエージェント研究が中心。

## 企業動向

- **[Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B)** (Qwen, HF 公開 12/3) - model card によれば、Qwen4 アーキテクチャは線形注意とスパース注意のハイブリッド＋ n-gram 埋め込みで、長文脈でのキャッシュ消費を大幅に削減しつつ 100 万トークンに対応する。35B（活性 3B、n-gram 埋め込み 20B・MTP 2B 別）、ビジョンエンコーダ付き。長期エージェント作業・フロントエンド/3D/ゲーム開発などのコーディング、思考の簡潔化によるトークン効率向上を売りにしている。FP8 版も同時に公開。
- **[Intuit and OpenAI build NightFalcon to secure complex workflows](https://openai.com/business/customer-stories/intuit)** (OpenAI, 12/3) - Intuit の業務文脈と OpenAI のサイバー能力を組み合わせ、調査の自動化と是正の誘導を行う NightFalcon の導入事例。

## 注目論文

- **[ORGWorld: Benchmarking AI Agents as Collaborative Coworkers in Realistic Company Environments](https://arxiv.org/abs/2612.04464)** (Ma et al., 12/4) - 義務の推論や進行中業務の優先度付け替えなど、組織内で丸一日の業務を監督なしで遂行できるかを現実的な企業環境で測るベンチマーク。
- **[TMin: Efficiently Post-Training Terminal Agents Enables Studying Reward Hacking with Academic Compute](https://arxiv.org/abs/2612.04874)** (Khan et al., 12/4) - ターミナルエージェントの RL では自動テストが報酬になるが、テストだけ通す行動を学習してしまう。学術規模の計算資源でこれを研究できる効率的な後学習手法を提示。
- **[Hybrid-Recast: Converting Qwen3 to a GQA-Mamba2 Hybrid](https://arxiv.org/abs/2612.04818)** (Lin et al., 12/4) - 事前学習済み Qwen3-8B の GQA の一部を Mamba2 に置き換え、Transformer をハイブリッド注意/状態空間モデルへ変換する手法。Qwen4 のようなハイブリッド化の流れと重なる。
- **[Loop Deeper or Branch Wider? Final-Loop Mixtures for Looped Language Models](https://arxiv.org/abs/2612.04683)** (Williams et al., 12/4) - 同じ層ブロックを繰り返す Looped LM で、ループ回数を増やす以外に計算量を増やす方法として最終ループの混合（分岐）を検討。
- **[TURF: Outcome-Grounded Uncertainty Quantification for Tool-Interacting LLM Agents](https://arxiv.org/abs/2612.04571)** (Wang et al., 12/4) - エージェントが成功と報告しても DB 更新やシェル実行が不十分な場合がある問題に対し、結果に基づく不確実性推定を導入する。

## オープンソース・モデル

- **[Qwen/Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B)** - 上記「企業動向」参照。公開 1 日で trendingScore 首位（likes 2.8k）。Transformers / vLLM / SGLang で利用可能。
- **[ibm-granite/granite-docling-v2-2b](https://huggingface.co/ibm-granite/granite-docling-v2-2b)** - ページ画像を、要素の種類・位置・読み順を保持するマークアップ「DocLang」に変換する 2B の VLM。表・数式・コード・図のキャプションも扱い、Markdown/HTML/JSON へ出力可能。前世代の 258M から編集距離を 23.3% → 4.2% に低減したとしている（公開 10 日前）。
- **[kandinskylab/Kandinsky-ImageSR-2.0](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0)** - ×1 の高画質化と ×2/×4 アップスケールに対応する Diffusers 向け超解像モデル。GGUF・INT8 版や ComfyUI ノードも提供（公開 10 日前）。
- **[LiquidAI/audio-fc](https://huggingface.co/datasets/LiquidAI/audio-fc)** (dataset) - 音声入力からの関数呼び出しを評価するベンチマーク。適切なツールと引数の選択、確認・聞き返し、対応ツールが無い場合の説明までを試す（2 日前公開）。

## ベンチマーク・リーダーボード

LMArena は公開日 11/22 から変動がないため省略した。

## 所感

Qwen4 は線形注意＋スパース注意のハイブリッドと超長文脈を前面に出しており、Hybrid-Recast のような変換研究とあわせて、オープンモデルでも「長文脈を安く回す」アーキテクチャが主流になりつつある。論文側ではエージェントの評価（ORGWorld）や報酬ハッキング、不確実性推定と、実運用での信頼性が引き続き中心テーマになっている。
