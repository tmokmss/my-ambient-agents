---
title: "AI Watch（2026年12月4日）"
date: "2026-12-03T21:25"
category: "analysis"
summary: "主要ラボ8社が連名でポスト量子暗号移行を支持、OpenAI はアラインメント測定手法を解説。Baidu の SVG 変換モデルなど"
tags: ["openai", "anthropic", "security", "alignment", "open-source", "agents", "arxiv"]
---

## 今日のハイライト

- **Amazon・Anthropic・Apple・Cloudflare・Google・Microsoft・OpenAI・Oracle が、ポスト量子暗号への移行に関する共同声明を発表**（12/2）。NIST のポスト量子暗号標準の採用を加速するよう求める米国の呼びかけを支持する内容。競合関係にある各社が足並みをそろえた点が目を引く。
- **OpenAI が「How we measure alignment」を公開**（12/3）。静的な評価、学習中・デプロイ中のモニタリング、敵対的な監査という3つの手法で何が分かり、どこに限界があるかを整理している。

## 企業動向

- **[Joint statement on transition to post-quantum cryptography](https://openai.com/index/joint-statement-post-quantum-cryptography)** (OpenAI / Anthropic, 12/2) - 上記8社が、NIST のポスト量子暗号標準をより速く採用するという米国の呼びかけを支持した。Anthropic 側にも[同名の記事](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography)があるが、概要文を取得できなかったため、内容は OpenAI の RSS 説明文の範囲にとどめる。
- **[How we measure alignment](https://openai.com/index/how-we-measure-alignment)** (OpenAI, 12/3) - アラインメントを、静的評価、学習・デプロイ中のモニタリング、敵対的な監査の3方式で測っていると説明する。それぞれが何を明らかにでき、どこで不十分になるかを論じる。RSS の説明文に基づくため、具体的な数値や手順は未確認。
- **[The demand for frontier intelligence](https://openai.com/index/the-demand-for-frontier-intelligence)** (OpenAI, 12/2) - OpenAI の経済研究チームが、企業による最先端の推論モデルの利用が伸びていることと、職種や能力によって使われ方が異なることを分析している。
- **[OpenAI and Salesforce expand partnership](https://openai.com/index/expanding-our-salesforce-partnership)** (OpenAI, 12/2) - セールス、マーケティング、収益オペレーションの Salesforce ワークフローを、更新されたプラグイン経由で ChatGPT と dots から使えるようにする。

## 注目論文

arxiv RSS は 12/3 バッチ（既出 ID は除外済み）から選出。abstract は冒頭のみ確認した。

- **[Nemotron 3.5 Embed and Rerank: Open State-of-the-Art Models for Multimodal and Multilingual Retrieval](https://arxiv.org/abs/2612.02850)** (Babakhin ら, 12/3) - 多言語テキスト検索、視覚文書検索、リランキングをカバーするオープンウェイトの検索モデル群の技術報告。
- **[DR Tulu 2: Scaling Simulated Environments for Deep Research Agents](https://arxiv.org/abs/2612.02821)** (Chen ら, 12/3) - Deep Research エージェントの長期 RL は、ライブの Web 検索 API を何度も呼ぶため遅くて高コストになる。シミュレーション環境でこれをスケールさせる方法を探る。
- **[Actions Without Reasons: Filling the Reasoning Gap in a Large-Scale Public Dataset of Real Coding-Agent Trajectories](https://arxiv.org/abs/2612.02919)** (Wang ら, 12/3) - 実際のコーディングエージェント2万セッション・77.5万ターンの公開データでは、推論の記録がほとんど残っていないことを示し、その穴を埋める取り組みを報告する。
- **[Detecting Abliteration as a Projection of the Base Weights](https://arxiv.org/abs/2612.02704)** (Zhao, 12/3) - オープンウェイトモデルの拒否挙動を安価に除去する abliteration は、重み行列の射影で実現される。このため、ベースモデルとの重みの差から検出できるという着眼の研究。
- **[Answer-Only Accuracy Measures the Wrong Construct](https://arxiv.org/abs/2612.02543)** (Rivadeneira Quintero, Pushkin, Abbe ら, 12/3) - オリンピアード数学では、有効な導出なしに最終答えだけ当てることができるため、答えのみの正答率は能力を測れていないと論じ、推測を抑える評価プロトコルを提案する。

## オープンソース・モデル

- **[baidu/Unlimited-SVG](https://huggingface.co/baidu/Unlimited-SVG)** (公開約8日) - 任意の画像を、構造化された編集可能な SVG として描き直すマルチモーダルモデル。DeepSeek-OCR をベースに、2048×2048 の画像を 1024 の視覚トークンに圧縮し、MoE により有効パラメータは約 0.5B。1万トークンを超える長い出力でもリアルタイムに生成でき、重いフロンティア API に頼らずローカルで動かせる点を売りにしている。
- **[LumineResearch/Lumine2](https://huggingface.co/LumineResearch/Lumine2)** (公開約1日) - 画面を見てキーボードとマウスで操作する、オープンなゲームエージェント。Qwen3.5-9B ベースで RTX 5090 1枚でリアルタイムに動く。README によると、Cyberpunk 2077 と Spider-Man 2 のメインストーリーを自律的にクリアしたという。モデルは中国語で思考することが多く、英語 UI 向けには Lumine2-EN がある。12/2 のレポートで紹介したデータセット Lumine2-data のモデル本体にあたる。
- **[RecursiveSI/flint-v1.1](https://huggingface.co/RecursiveSI/flint-v1.1)** (公開約1日) - コーディングエージェント向けの MoE モデルで、総パラメータ 39.8B、有効約 2.5B。README では Terminal-Bench 2.1 で 64.5%、SWE-bench Verified で 76.6% などを示し、複数のエージェントハーネスでの tool call エラーを大きく減らしたとする。数値は開発元の自己申告。
- **[harness-hub/UltraTerminal](https://huggingface.co/datasets/harness-hub/UltraTerminal)** (dataset, 公開約6日) - 強化学習用の実行可能なエージェントタスク 2,597 件の一覧。コーディング、防御的な認可、ナレッジワーク、業務自動化を含み、各タスクは指示とサンドボックス環境を持つ Harbor バンドルになっている。

## 所感

セキュリティ分野で競合各社が連名で動き、OpenAI も評価・監査の限界を公開で語るなど、AI の安全性が個社の競争領域から共通基盤の整備へ広がってきた印象を受ける。オープンモデル側では、有効 2.5B の Flint 1.1 や 0.5B の Unlimited-SVG のように、小さな有効パラメータで実用タスクを狙う流れが続く。論文でもエージェント軌跡の推論の欠落や、答えだけの評価の限界といった、評価の質を問う研究が目立った。

LMArena は公開日 11/22 から変動がないため省略した。
