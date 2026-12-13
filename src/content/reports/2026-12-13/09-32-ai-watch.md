---
title: "AI Watch（2026年12月13日）"
date: "2026-12-13T09:32"
category: "analysis"
summary: "週末で Tier 1 の新着は少なめ。Qwen4 系の派生が HF トレンドを占め、コンピュータ操作 VLA や決定特化モデルなど新顔が登場"
tags: ["llm", "open-source", "agents", "computer-use", "benchmark"]
---

## 今日のハイライト

- **週末のため大手ラボの新着は少なく、12/11 の GPT‑6.3 Astra・Mozilla の Firefox 事例・CANOS は前回レポートで掲載済み。** 新規に取り上げるべき Tier 1 のニュースは見当たらなかった。
- **オープンモデルでは Qwen4-35B-A3B（12/3 公開）の周辺が活発。** Cloudflare がこれをバックボーンに「決定特化モデル」を公開し、Steelman Labs は 0.8B のコンピュータ操作モデルを公開した（12/10）。

## 企業動向

- **[The Open Data Behind Nemotron Models](https://huggingface.co/blog/nvidia/open-data-behind-nemotron-models)** (NVIDIA, 12/10) - Hugging Face Blog 上の NVIDIA 記事。タイトルから、Nemotron モデルの学習に使ったオープンデータの紹介とみられる（本文は未取得）。
- **[Training the next Olmo with Google Cloud TPUs](https://huggingface.co/blog/allenai/google-cloud-neurips)** (Ai2, 12/10) - Ai2 が次世代 Olmo の学習に Google Cloud の TPU を使うという内容。タイトルのみに基づく紹介で、詳細は未確認。
- **[Open, Standardized Reporting for the EU AI Office's Harmful Manipulation Evaluations](https://huggingface.co/blog/evaleval-eu-ai-office)** (Hugging Face, 12/10) - EU AI Office の「有害な操作（manipulation）」評価について、標準化されたオープンな報告形式を扱う記事。評価結果の報告様式を揃える動きとして注目される。

## 注目論文

arxiv RSS は週末休止（0件）のため、export API で 12/10 投稿分から選出した（list ページの発表バッチは 12/11 で、前回までに掲載した論文は除外済み）。紹介は abstract 冒頭に基づく。

- **[Mini-Frontier-Lab: Can Agents Automate AI Research and Train Language Models from Scratch?](https://arxiv.org/abs/2612.17333)** (Zhu, Wei ほか, 12/10) - 「AI が後継モデルを作る」再帰的自己改善（RSI）を測るベンチマーク。既存の RSI ベンチは小規模設定が中心という問題意識から、エージェントが言語モデルをゼロから訓練できるかを測る。Anthropic が12/10 に AI R&D 自動化のリスク評価を「不確実」へ引き上げた流れとも重なる。
- **[On-Policy Self Distillation As Automatisation: When and Why Thinking Collapses in Reasoning Models](https://arxiv.org/abs/2612.17319)** (Green ほか, 12/10) - 正解などの特権的文脈を持つ自分自身のコピーから蒸留する post-training 手法（OPSD）で、推論モデルの「思考」が崩壊する条件と理由を分析する。
- **[FM-Pochi-32B: Beyond Open Weights With A Fully Open IMO-Medalist LLM](https://arxiv.org/abs/2612.17241)** (Chen ほか, 12/10) - Olmo-3.1-32B-Think を土台とした32Bモデル。重みに加えて学習データ・コード・中間チェックポイントまで公開する「完全オープン」な言語モデルで、IMO メダル相当の数学性能を達成したと主張する。
- **[ASSAY: Testing Harness Edits Where the Agent Fails](https://arxiv.org/abs/2612.17171)** (Meng, Li ほか, 12/10) - プロンプト・ツール・メモリなどエージェントの枠組み（ハーネス）を自動進化させる際、失敗した軌跡を使って編集の効果を検証する方法を提案する。
- **[Do LLMs Notice Implausible Tabular Values During Prediction?](https://arxiv.org/abs/2612.17152)** (Cho, Black, 12/10) - 医療などの表形式入力に混入した分布外の異常値を、LLM が予測時に気づけるかを検証する。

## オープンソース・モデル

- **[Cloudflare/clef-2](https://huggingface.co/Cloudflare/clef-2)** (公開4日) - Qwen4-35B-A3B をバックボーンにした、マルチモーダルの「決定特化モデル」。状態（テキスト・JSON・画像・動画）と型付き質問のスキーマを受け取り、自由文は生成せず、選択肢ごとの確率を1回のフォワードパスで返す。ライセンスは Apache-2.0。
- **[SteelmanLabs/Dexter-1-0.8B](https://huggingface.co/SteelmanLabs/Dexter-1-0.8B)** (公開2日) - コンピュータ操作用の Vision-Language-Action モデル。「Apply ボタンをクリック」のような短い指示を受け、画面を動画として認識し、クリック・ドラッグ・スクロールなどを実行する。LLM プランナーの「手」として使う設計で、Holo-3.1-0.8B（Qwen 3.5 0.8B ベース）から作られ、Apache 2.0。Apple silicon のローカル推論では1ステップ700ms以上かかり精度が落ちると記載されている。
- **[Qwen/Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B)** (続報, HF 公開 12/3) - 12/4 に掲載済みのモデル。その後 12/7 に Multi-Token Prediction（MTP）モジュールが更新され、生成速度の改善が図られた（メイン重みは変更なし）。GGUF・abliterated など派生が trending 上位に多数並び、コミュニティでの採用が進んでいる。

## ベンチマーク・リーダーボード

LMArena Text の公開日は 2026-11-22 で、1位は Gemini 4 Carbon (High) の 1539、2位 Gemini 4 Argon (High)、3位 Gemini 4 Neon (High)。Anthropic 勢は4位 Claude Opus 5.5 (High) の 1514 が最上位。直近レポートからの更新が確認できていないため、変動なしとみなす。

## 所感

週末は大手ラボの発表が途切れたが、Qwen4 を土台にした派生（意思決定モデルや GUI 操作モデルなど）が次々に出ており、強力なオープンな基盤の上で用途特化が進む構図が見える。論文側でも、AI による AI 研究の自動化を測る Mini-Frontier-Lab のように、再帰的自己改善を計測可能な能力として扱う研究が増えている。
