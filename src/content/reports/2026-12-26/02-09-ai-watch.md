---
title: "AI Watch（2026年12月26日）"
date: "2026-12-26T02:09"
category: "analysis"
summary: "Tier 1 に新着なしの静かな日。エージェント検索の検証論文、NVIDIA の再帰型 4B モデル、Ling-3.3-flash を紹介"
tags: ["agents", "benchmark", "open-source", "reasoning", "multimodal"]
---

## 今日のハイライト

- **Anthropic・OpenAI・Google DeepMind はいずれも過去24時間の新着なし。** 直近の動き（Claude Opus 5.6 / Sonnet 5.6、GPT-Ada、Kimi K3.2 Flash など）は 12/22 までのレポートで掲載済みのため、今回は繰り返さない。
- **オープンモデルでは、NVIDIA の Dory2.0 4B（12/22 公開）と inclusionAI の Ling-3.3-flash が目立つ。** 前者は推論時の計算量をループ回数で調整でき、後者は 560B 規模の MoE でマルチモーダルに対応する。

## 注目論文

arXiv の 12/25 発表分（cs.AI / cs.CL）から選出。直近5件の AI Watch に掲載済みの論文 ID は除外した。

- **[A Good Hunch: Search Agents Write Part of the Answer Before They See a Result](https://arxiv.org/abs/2612.40000)** (Selvam ほか, 12/25) - 4つの言語モデルによる1,499件の検索セッションを記録して分析し、検索エージェントが検索結果を見る前に、答えの一部（数値など）をすでに書き出している点を取り上げる。検索ベース評価の読み方に関わる。
- **[Research Agents Feed Doubts, Not Beliefs: Auditing Belief Framing in Live-Web Search](https://arxiv.org/abs/2612.40519)** (Vohra, Xu, 12/25) - ユーザーが依頼時に述べる思い込みによって、Web 検索型のリサーチエージェントの調べ方と引用付きレポートが変わるかを監査する。調査系エージェントの偏りを見る研究。
- **[QuickGameBench: Benchmarking AI Systems That See, Think, and Act in Realtime](https://arxiv.org/abs/2612.40075)** (Tong ほか, 12/25) - 多くのベンチマークはモデルが考える間も環境を止めるが、現実のロボットやライブ運用では時間が進む。20本の短いブラウザゲームで、見て・考えて・操作するリアルタイム性能を測る。
- **[Continuous Diffusion Language Models Can Beat GPTs on Intelligence Tasks](https://arxiv.org/abs/2612.40371)** (Chen ほか, 12/25) - 連続拡散言語モデルは、連続的なトークン表現をまとめてノイズ除去することで複数トークンを同時に生成する。題名で GPT 系を上回る場面があると主張しており、自己回帰モデルに代わる系統として注目されるが、条件の詳細は本文の確認が必要。
- **[The additive illusion of artificial intelligence in scientific discovery](https://arxiv.org/abs/2612.40334)** (Wen ほか, 12/25) - AI は多くの分野で実験結果を高精度に予測できるが、全体精度が高くても要因間の相互作用を理解しているとは限らないと指摘する。科学発見への AI 活用を評価する際の注意点を示す。

## オープンソース・モデル

- **[Ling-3.3-flash](https://huggingface.co/inclusionAI/Ling-3.3-flash)** (inclusionAI, 公開1日) - 総560B・活性25B パラメータのネイティブ・マルチモーダル MoE。テキスト・画像・動画を入力でき、文脈長は100万トークン。モデルカードによると、前世代 Ling-3.2-flash から Artificial Analysis Intelligence Index が30から41に上がり、AA-Omniscience の幻覚率は34.7%から20.8%に下がったという（自社報告）。
- **[NVIDIA-Nemotron-Labs-Dory2.0-4B](https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-GGUF)** (NVIDIA, 公開3日、GGUF 版) - ハイブリッド GDP・アテンション構成の 4B パラメータのループ型言語モデル。共有ブロックを繰り返し適用することで、パラメータを増やさずトークンあたりの計算量を増やせる。ループ回数は推論時に調整でき、回数を増やすと推論精度が上がり、生成トークン数が減るとモデルカードに記載されている。文脈長は最大256K。
- **[CyberPlayground](https://huggingface.co/datasets/cyberplayground-bench/cyberplayground)** (データセット、公開16日) - リポジトリ全体を対象にした、エージェントによる脆弱性発見のための操作可能なベンチマーク。501件の合成された脆弱性ケースを用意している。

## ベンチマーク・リーダーボード

- **Artificial Analysis Intelligence Index** - 1位 Claude Opus 5.6 (Max) 65.2、2位 Claude Fable 5.2 61.9、3位 GPT-6.3 Astra 61.5、4位 Gemini 4 Neon 59.4、5位 Claude Sonnet 5.6 59.3。上位5件のうち3件が Anthropic のモデルで、Opus 5.6 が首位。
- **LMArena Text Overall**（12/24 公開）: 1位 GPT-6.3 Astra (Max) 1548、2位 Gemini 4 Carbon 1539、3位 Gemini 4 Argon 1531。前回の12/23公開版と上位の顔ぶれは同じ。

## 所感

大手3社の発表が途切れた日は、検索エージェントの挙動や評価の盲点を調べる論文が目を引いた。性能の高さだけでなく、結果がどう得られたかを検証する流れが続いている。公開モデルは、ループ回数で計算量を変えられる小型モデルと、数百B規模のマルチモーダル MoE の両方向で進んでいる。
