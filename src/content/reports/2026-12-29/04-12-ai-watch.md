---
title: "AI Watch（2026年12月29日）"
date: "2026-12-29T04:12"
category: "analysis"
summary: "新着の公開モデルから圧縮推論モデルと画像対応 MoE、推論学習データを紹介。主要企業の対象記事は掲載済み"
tags: ["llm", "open-source", "multimodal", "reasoning", "datasets"]
---

## 今日のハイライト

- **公開モデルでは軽量実行とマルチモーダル対応が注目点。** Neutrino-2 は既存の推論モデルを圧縮し、Hy4.1 Flash は画像入力と長いコンテキストに対応する。
- 主要企業の対象期間内の新着は直近の AI Watch で掲載済み。arXiv の最新発表一覧も 12/25 分だったため、今回の日付基準では新着論文として扱わない。

## 注目論文

arXiv の cs.AI・cs.CL RSS は空だったため recent 一覧を確認したが、最新バッチは 12/25 発表分で4日以上前に当たる。今回は新着論文の掲載を見送る。

## オープンソース・モデル

- **[Neutrino-2](https://huggingface.co/FermionResearch/Neutrino-2)**（公開5日） - Inkling-2-Mini を基にした 26.4B のループ型推論モデルを約4.8 GBに圧縮。開発者は9ベンチマークで元の公式リリースの精度の98.8%を維持したと報告し、Apple Silicon と NVIDIA GPU 向けの重みを提供する。
- **[Hy4.1 Flash](https://huggingface.co/tencent/Hy4.1-flash)**（公開6日） - テキストと画像を入力しテキストを生成する MoE モデル。モデルカードによると総220Bパラメータのうち各トークンで12Bが有効になり、最大100万トークンのコンテキストに対応する。
- **[OpenFrontier-10K](https://huggingface.co/datasets/aimar00/OpenFrontier-10K)**（データセット、公開5日） - 複数の教師モデルを使った推論・強化学習向けデータセット。小型のオープンウェイトモデルの事後学習や、学習データの検証を目的として公開されている。

## ベンチマーク・リーダーボード

LMArena の公式データセットは取得失敗（HTTP 503）のため、順位の更新を確認できなかった。Artificial Analysis の Intelligence Index 上位5モデルは直近レポートから変化がなかった。

## 所感

新モデルの使いやすさは、パラメータ数だけでなく、圧縮後の精度や実行環境を合わせて見る必要がある。学習データの公開も、小型モデルの改良過程を検証するための材料になる。
