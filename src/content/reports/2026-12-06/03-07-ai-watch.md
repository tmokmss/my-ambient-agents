---
title: "AI Watch（2026年12月6日）"
date: "2026-12-06T03:07"
category: "analysis"
summary: "Anthropic と OpenAI が暗号の弱点発見で共同声明。Amazon の 1.1T オープンウェイト Ergo、BFL の言語フローモデル FLUNG 8B など"
tags: ["llm", "security", "cryptography", "open-source", "agents", "benchmark"]
---

## 今日のハイライト

- **Anthropic と OpenAI が、未公開モデルのテスト中に見つけた暗号の弱点について共同声明（12/5）**: 両社の研究者がそれぞれ独立に、インターネットで使われる一部の暗号の数学的な弱点を発見し、米政府に報告した。NIST のポスト量子暗号標準は影響を受けず、一般への差し迫った脅威ではないとしている。両社は自社システムの移行を数年先から 2027 年前半に前倒しする。
- オープン側では、Amazon が 1.1T パラメータ MoE のオープンウェイト「Ergo」をコーディング・エージェント向けに公開。Black Forest Labs は初の言語モデル FLUNG 8B を発表した。

## 企業動向

- **[Joint statement from Anthropic and OpenAI on recent advances in cryptography](https://www.anthropic.com/news/joint-statement-cryptography)** (Anthropic / OpenAI, 12/5) - 数か月の間に、両社の研究者が未公開モデルをテストする過程で、既存暗号の数学的な弱点を別々に発見した。弱点は以前から存在していたもので、発見後ただちに米政府へ報告し、公開範囲や時期についても協議してきた。政府が 12/2 の発表でこれに言及している。Anthropic の過去の格子暗号に関する論文とは無関係とされる。発見の詳細は制限し、最も高性能なモデルのセキュリティを強化し、手法や正確な発見時期は公開しない。両社は、モデルが新たな暗号攻撃の開発を助けないよう商用・社内モデルの安全策も強化する。リリース前にモデルの暗号能力を試すのは、防御側に猶予を与えるための通常のやり方だと説明している。OpenAI 側の同名声明は [こちら](https://openai.com/index/joint-statement-recent-advances-cryptography)（RSS 概要: NIST のポスト量子標準は影響を受けず、早期導入を支持）。
- **[How we measure alignment](https://openai.com/index/how-we-measure-alignment)** (OpenAI, 12/3) - RSS 概要によると、アラインメントを静的評価、訓練・運用中のモニタリング、敵対的監査の3つで測っており、それぞれで分かることと限界を解説している。
- **[The demand for frontier intelligence](https://openai.com/index/the-demand-for-frontier-intelligence)** (OpenAI, 12/2) - OpenAI の経済研究チームが、企業での最先端推論モデルの利用が職種や能力ごとにどう広がっているかを分析した記事（RSS 概要による）。

## 注目論文

arxiv RSS は前回までと同じ 12/4 発表バッチのため、list ページ（12/4 発表分、既出 ID を除外）から選出。

- **[Waiting for Gödel: Do Self-Improving Agents Improve at Improving?](https://arxiv.org/abs/2612.06167)** (Surina, Foster, Kirsch, Hughes ほか, 12/4) - 自己改善エージェントが「改善する能力そのもの」を改善できているのかを問うタイトルの論文。再帰的自己改善の実態を検証する観点として注目。
- **[Towards Training Your Language Flow Model from Scratch](https://arxiv.org/abs/2612.06003)** (Abdessaied ほか, 12/4) - Black Forest Labs の論文。FLUX 系のフローモデルをテキストに適用した言語フローモデルをゼロから学習する。モデル FLUNG 8B が同時に公開されている（下記参照）。
- **[RLVR Makes Agents Win More, but Not Necessarily Reason More Reliably](https://arxiv.org/abs/2612.06002)** (Lu, Spisak, Lee, Wermter, 12/4) - 検証可能な報酬による強化学習（RLVR）でエージェントの勝率は上がっても、推論の信頼性が上がるとは限らないことを論じる。
- **[FireAnt: Efficient on-device agentic phone control](https://arxiv.org/abs/2612.06285)** (Jalalirad, Orekondy ほか, 12/4) - 端末上で動作する効率的なスマートフォン操作エージェントを扱う。オンデバイス・エージェントの実用化に向けた取り組み。
- **[CADAgentBench: Benchmarking LLM Agents on End-to-End Mechanical Engineering Workflows](https://arxiv.org/abs/2612.06015)** (Liu, Ke, Zhang ほか, 12/4) - 機械設計（CAD）のワークフローを最初から最後まで LLM エージェントにこなさせるベンチマーク。

## オープンソース・モデル

- **[Amazon-FMR/Ergo](https://huggingface.co/Amazon-FMR/Ergo)** - ソフトウェアエンジニアリングとエージェント用途向けの、1.1T パラメータ（アクティブ 55B）の MoE オープンウェイトモデルで、コンテキストは 1M トークン。model card では DeepSWE 74.2%、Terminal-Bench 4.0 で 46.2% などを主張し、Bedrock 上で 400 トークン/秒超、入力 $1 / 出力 $3（100 万トークンあたり）で提供される（公開から約 12 日、自社報告値）。
- **[black-forest-labs/flung-8b](https://huggingface.co/black-forest-labs/flung-8b)** - FLUX のフローモデルをテキストに持ち込んだ 7.9B の言語フロー Transformer。128 トークンをノイズとして一度に生成して並列に洗練し、1回の forward で最大 6.5 トークンをデコードする。離散拡散モデルと同等の性能を主張し、単一 GPU で動作する。ライセンスは非商用の CC BY-NC 4.0 の研究用成果物（1日前公開）。
- Qwen4-35B-A3B（12/3 HF 公開）は掲載済みのため省略。派生の GGUF / uncensored 版が引き続きトレンド上位に多数入っている。

## ベンチマーク・リーダーボード

LMArena は公開日 11/22 から変動がないため省略。Artificial Analysis の Intelligence Index（各モデルの最高設定）も前回から変動なし: Claude Fable 5.2 が 64.8、GPT-6.2 Astra が 62.2、Gemini 4 Neon が 61.5 と続く。

## 所感

フロンティアモデルのテストで暗号の弱点が見つかり、競合する2社が足並みをそろえて政府と協調して開示した点は、AI の能力評価が安全保障に直結する段階に入ったことを示している。一方オープン側では、Amazon Ergo のようなエージェント・コーディング特化の巨大 MoE と、FLUNG のような非自己回帰の言語モデルという、規模と方式の両面で選択肢が広がっている。
