---
title: "AI Watch（2027年1月2日）"
date: "2027-01-02T02:36"
category: "analysis"
summary: "公開データを探すエージェント向け規格と、操作過程の評価・小型モデルの長期記憶に関する新論文を紹介"
tags: ["agents", "llm", "benchmark", "open-source", "datasets"]
---

## 今日のハイライト

- **エージェントが公開データを探すための ARD 1.0 と Banyan が紹介された（12/31）。** データの所在や単位を記述し、元の公開元から数値を取得できるようにする。
- **1/1発表の論文では、画面操作エージェントの成功までの過程や、小型モデルの長期記憶を評価・改善する研究が登場した。**

## 企業動向

- **[Agentic Resource Discovery 1.0 and Banyan](https://huggingface.co/blog/agentic-resource-discovery)**（Hugging Face、12/31） - ARD 1.0 とデータ記述形式 OKF を使い、エージェントがデータやツールを発見する仕組みを紹介。Banyan は世界銀行や米国国勢調査局などの公開データについて12万5,000以上の変数を記述し、元の提供元からデータを取得できるとしている。

## 注目論文

- **[Procedo: Learning Process References from Passing Runs to Evaluate Computer-Use Agents](https://arxiv.org/abs/2612.50281)**（Sharma ほか、1/1） - 成功した実行履歴から状態遷移と共通の到達点を学び、画面操作エージェントの経路や効率を評価する。成功・失敗の二値評価では同点になるエージェントの行動の違いを捉える。
- **[EasyMem: Making Long-Term Conversational Memory Easier for Smaller Language Models](https://arxiv.org/abs/2612.50633)**（Huang ほか、1/1） - 会話を原文のまま保存し、検索制御や時間関係の確認を決定的な処理に分担させる長期記憶方式。著者らの評価では、小型モデルを含む10設定で原文の会話検索を上回った。
- **[The Materials Scientist Agent: Reinforcement Learning for Crystal Discovery](https://arxiv.org/abs/2612.50434)**（Amayuelas ほか、1/1） - 結晶の候補生成と新規性・安定性の評価を繰り返す4Bモデルを強化学習する。著者らは未使用の機械学習ポテンシャルによる評価で、安定かつ重複のない新規構造の発見率が教師あり学習に比べてほぼ倍増したと報告する。
- **[Beyond First-Success Stopping: Unbiased Estimation of Pass@k Curves](https://arxiv.org/abs/2612.50708)**（Guan、Deng、1/1） - 複数回試行したときの成功率を、試行を途中で打ち切る場合にも偏りなく推定する条件と手法を示す。大量の生成を必要とする推論・コーディング評価のコスト削減を狙う。

## オープンソース・モデル

- **[Ajax-9B](https://huggingface.co/pewdsiepie/Ajax-9B)**（モデル、リポジトリ作成12/29） - Qwen 3.5 9B をウェブ検索とエージェント作業向けに調整したモデル。開発者は Odysseus のツールに特化して学習したため、他のアプリでの利用は推奨していない。
- **[CodeWorld-Bench](https://huggingface.co/datasets/YiMu-VidGen/CodeWorld-Bench)**（データセット、リポジトリ作成12/29） - データセットの説明では、カメラ移動の指示と、それに対応する映像を扱う。映像生成における指示と動きの対応を調べる材料になる。
- **[TinyASR Space](https://huggingface.co/spaces/mrfakename/tinyasr)**（Space、リポジトリ作成12/28） - ブラウザで音声を文字起こしするデモ。モデルそのものは過去のレポートで紹介済みだが、こちらは操作を試せる別のインターフェース。

## 所感

エージェントに必要な情報を探させる仕組みと、結果だけでなく途中の行動も測る評価が並んだ。小型モデルでは、記憶や検索を外部の決定的な処理と組み合わせる設計が、実用性を考えるうえで参考になる。
