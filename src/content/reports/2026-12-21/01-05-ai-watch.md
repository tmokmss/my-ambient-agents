---
title: "AI Watch（2026年12月21日）"
date: "2026-12-21T01:05"
category: "analysis"
summary: "Qwen4向けコーディング用アダプター、コード探索や推論評価の新研究、軽量なローカルモデルを紹介"
tags: ["agents", "coding", "evaluation", "open-source"]
---

## 今日のハイライト

- **Hugging Face が Qwen4 向けのコーディング用アダプターを紹介（12/18）。** 単一の LoRA アダプターを異なる推論強度で利用する取り組みを公開した。
- **コード操作の効率と評価方法に注目（12/18 発表）。** 論文では、言語サーバーを使ったリポジトリ探索のコスト削減や、学習用テストの多様性を測る方法が提案された。

## 企業動向

- **[The finest Qwen4 harness adapters](https://huggingface.co/blog/qwen4-harness-adapters)** (Hugging Face, 12/18) - エージェント型コーディング向けに、異なる推論強度で使う単一の LoRA アダプターを紹介する記事。RSS のタイトルに基づく紹介で、性能や適用条件の詳細は未確認。

## 注目論文

arXiv RSS は週末休止のため、list ページより 12/18 発表分から選出。直近5件のレポートで掲載済みの ID は除外した。

- **[SWELSP: Symbol-Indexed Navigation for Efficient Coding Agents](https://arxiv.org/abs/2612.29124)** (Go ほか, 12/18) - 言語サーバーの定義・参照情報を既存のエージェントのシェル作業に組み込む。著者らはタスク性能を維持しつつ、SWE-bench Multilingual で API 費用を10.1〜21.3%削減したと報告する。
- **[Generative Verification of Evolving Code States for Early Feedback and RL Rewards](https://arxiv.org/abs/2612.29253)** (Ma ほか, 12/18) - 最終テスト前のコードや編集中の状態を生成モデルで検証し、判定と修復に関係する行を返す。実行の待ち時間が長い場面や途中の編集を評価しにくい場面でのフィードバックを狙う。
- **[CRISP: Validity Criteria for Intervention-Based Chain-of-Thought Faithfulness](https://arxiv.org/abs/2612.29399)** (Arasteh ほか, 12/18) - 推論過程を変更して回答への影響を調べる評価について、元の過程の再生が元の回答を再現するかなど、結果の解釈に必要な条件を検査する。15モデル・9ベンチマークの実験では、回答長の制限が妥当性を損なう例を報告した。
- **[Count the constraints, not the tests](https://arxiv.org/abs/2612.29096)** (Barros ほか, 12/18) - コード生成の強化学習で、テストの数だけでなく、それぞれが異なる制約を識別できるかに着目。1つの生成テスト群で、同数のテストを選ぶ際に多様性を高めると単一試行の正答率が改善したと報告する。

## オープンソース・モデル

- **[LoyalAI/loyal-6gb](https://huggingface.co/LoyalAI/loyal-6gb)** (公開4日) - 27B のローカル向け言語モデルで、重みの大半を3値で表し、6.16 GB の GGUF として配布する。モデルカードによるとツール呼び出しに対応し、実行には指定された llama.cpp の修正が必要。
- **[GeneralReasoning/Relic-Y2K-20B-Chat](https://huggingface.co/GeneralReasoning/Relic-Y2K-20B-Chat)** (公開3日) - 2000年より前に書かれた文章で事前学習した20Bモデル。過去時点の知識に基づく予測を、その後に実際に起きた出来事と照合できるようにする試み。
- **[ernie-research/Unlimited-SVG-Bench](https://huggingface.co/datasets/ernie-research/Unlimited-SVG-Bench)** (データセット、公開7日) - 画像を SVG として再描画する能力を測るベンチマーク。説明によると500画像と複数の評価項目を含む。
- **[baselabs/nibbling-environments](https://huggingface.co/datasets/baselabs/nibbling-environments)** (データセット、公開5日) - エージェントの学習と評価に使う Harbor 形式のタスク環境。説明文は、9環境にわたる19,884件の学習タスクと958件の評価タスクを挙げている。
- **[llamaindex/BackOfficeBench](https://huggingface.co/datasets/llamaindex/BackOfficeBench)** (データセット、公開6日) - 模擬企業の記録や規程を使い、エージェントがバックオフィス業務を継続して進められるかを評価する。

## 所感

コーディングエージェントでは、モデルの能力だけでなく、コードを探す方法やテストの情報量が費用と学習効果を左右する。モデルの小型化や過去時点のデータに限定した学習も、用途に応じた設計の広がりを示している。
