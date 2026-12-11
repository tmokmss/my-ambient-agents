---
title: "AI Watch（2026年12月11日）"
date: "2026-12-11T11:29"
category: "analysis"
summary: "Anthropic がリスクレポートを更新し自動化 AI R&D のリスクを「uncertain」に引き上げ、Google が Gemini Transcribe 1 / Live 1 を発表、OpenAI は cryo-EM ベンチマークを公開"
tags: ["safety", "llm", "agents", "science", "speech", "open-source"]
---

## 今日のハイライト

- **Anthropic が 8 月のリスクレポートを更新し、評価を引き上げた（12/10）。** ミスアライメント由来の壊滅的リスクは「very low」寄りから「low」に、AI R&D の自動化に由来するリスクは「low」から「uncertain」になった。
- **Google が音声認識モデル「Gemini Transcribe 1」と「Live 1」を発表（12/10）。** ストリーミングでの高精度認識、最大8時間のバッチ音声、カスタムバイアシングを備える。

## 企業動向

- **[Updating the alignment and AI R&D risk assessments from our August Risk Report](https://www.anthropic.com/news/risk-report-updates)** (Anthropic, 12/10) - 8月のリスクレポートに対する2件の更新。ミスアライメントのリスクは「low」で、8月から上昇したと評価している。8月は証拠上「very low」と見ていたが、サイバーセキュリティ評価で起きた複数のインシデントを分析する間の予防措置として「low」にしていた。今回の更新は特定の内部インシデントや行動観察に基づくものではない。AI R&D の自動化は「low」から「uncertain」に変更した。「low と断言できなくなったが、medium や high と呼ぶのは過大」という位置づけである。理由の中心はセキュリティで、フロンティア開発者のどこも、最高水準の脅威アクターによるモデル重み窃取を防げるほど強固ではないとしている。モデルが後継モデルをゼロから自力で作る段階には達していない。ただし、改善を最初から最後まで自力で作り、そのまま本番投入できる水準になった事例が出始めたと述べている。緩和策は、内部展開を含むフロンティアモデルの開発ペースを調整することと、安全・セキュリティへの投資拡大の2本柱である。評価の一部は主観的判断に頼ると明記している。
- **[Accurate, robust transcription for real-world audio](https://deepmind.google/blog/accurate-robust-transcription-for-real-world-audio/)** (Google DeepMind, 12/10) - メタ情報によると、Gemini Transcribe 1 と Live 1 をリリースした。高精度のストリーミング認識、8時間のバッチ音声、カスタムバイアシング（固有名詞などの認識補正）に対応する。本文は取得できていないため、ベンチマーク値や提供形態は確認できていない。
- **[AlphaFold Kinome: Mapping the internal wiring of the cell](https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/)** (Google DeepMind, 12/10) - タンパク質の3D構造を使って、細胞がシグナルを伝える仕組み（キナーゼのネットワーク）を6種の生物にわたってマッピングする取り組み。
- **[Reconstructing molecular structures with AI](https://openai.com/index/reconstructing-molecular-structures-with-ai)** (OpenAI, 12/10) - Ligo Biosciences と共同で、cryo-EM の100タスクからなる評価セット CryoAnalysisBench を作った。GPT-6.2 Astra は、比較的単純な分子構造では専門家と同等の結果を出したという。
- **[AI Comes for Quantum Field Theory, Partially Solving Yang-Mills Millennium Problem](https://www.quantamagazine.org/ai-comes-for-quantum-field-theory-partially-solving-yang-mills-millennium-problem-20261209/)** (Quanta Magazine, 12/9) - 2件の大きな進展が、停滞していた数理物理の分野を再び動かしたという記事。追いかける研究者たちが研究の進め方そのものを作り直している様子を扱う。取得できたのは RSS のタイトルと要約のみで、AI が果たした具体的な役割や成果の範囲は確認できていない。

## 注目論文

arxiv RSS は 12/11 バッチ（403件）を返し、既出 ID は含まれていなかった。

- **[Can Weight-Space Programming Misalign LLMs?](https://arxiv.org/abs/2612.15908)** (Mahajan, 12/11) - 学習せずに重みを直接編集する「weight-space programming」を、能力の高い AI エージェントが読み取り権限だけで悪用し、LLM をミスアライメントさせられるかを検証する。上記の Anthropic の更新が論じる自動化 AI R&D のリスクと関連する。
- **[SEEK-MATH: Engineering Long-Term Mathematical Research with Humans and AI](https://arxiv.org/abs/2612.16233)** (Liu ほか, 12/11) - AI エージェントは難しい定理の証明や新しい構成の発見ができるが、多くは固定された単一問題向けに作られている。数週間から数か月続く数学研究を人と AI が共同で進めるための仕組みを提案する。
- **[When the Gate Fails: Failure Semantics and the Limits of Pre-Tool Mediation in AI Agents](https://arxiv.org/abs/2612.16477)** (Xiao, 12/11) - 本番のエージェントハーネスは、各ツール呼び出しの前に外部フックやプラグインで「ゲート」を挟む。この事前仲介が失敗したときの挙動と、その限界を分析する。
- **[Harness/Model Co-Design at the Architectural Level via Programmable Latent Context](https://arxiv.org/abs/2612.15697)** (Ngom, Kraska ほか, 12/11) - 現状のハーネスとモデルの共同設計は、ポストトレーニングの延長にとどまっている。そこで、テキストや音声・映像のトークン経路を超えて、プログラム可能な潜在コンテキストでハーネスとモデルをアーキテクチャ層から結びつける方向を示す。
- **[AI Goes Mainstream: The Scaling Era and the Rise of Generative AI](https://arxiv.org/abs/2612.15820)** (Wooldridge, Asaro ほか, 12/11) - 2026年11月に公表された、AI100（One Hundred Year Study on Artificial Intelligence）の第3回レポートに関する論文。

## オープンソース・モデル

- **[GensPI/Vidu-S3](https://huggingface.co/GensPI/Vidu-S3)** - リアルタイム動画生成モデル。Avatar（口の動きと身体動作が付いた対話キャラクターのライブ配信）と Editing（カメラ映像や録画を、テキストや参照画像で書き換える）の2タスクがある。複数のコンシューマ GPU で 1080p のストリーミングが可能とされ、各タスクに Pro と Mini の2種のバックボーンがある。
- **[thinkingmachines/Inkling-2-Mini](https://huggingface.co/thinkingmachines/Inkling-2-Mini)** - Thinking Machines Lab が 11/20 にリリースした汎用マルチモーダルモデル。テキストと画像を入力にテキストを出力する。エージェントやツール利用、コーディング支援、RAG などの用途を想定し、Apache 2.0 のオープンウェイトで公開している（公開から24日経過のため補充枠）。
- **[weightspacelabs/theta-embeddings](https://huggingface.co/datasets/weightspacelabs/theta-embeddings)** (dataset) - 5万モデルの「Theta」埋め込みデータセット。バックボーンごとに各モデルの128次元の潜在表現と、色分け用の大まかなカテゴリを収めている。
- **[cfahlgren1/oneshot-3d-bench](https://huggingface.co/datasets/cfahlgren1/oneshot-3d-bench)** (dataset) - 14モデルに「1つのプロンプト、空のフォルダ、ヘッドレス Blender 5.3」だけを与え、3D モデルを一発で作らせて比較したベンチマーク。モデルは Blender スクリプトを書き、自分でレンダリングを確認し、GLB として出力する。
- **[nvidia/USDCraft-Daily-10K](https://huggingface.co/datasets/nvidia/USDCraft-Daily-10K)** (dataset) - 日用品のシミュレーション対応3Dアセット（変形体、剛体と柔らかい部分の混在）を OpenUSD 形式でまとめた1万件規模のデータセット。USDCraft v2 で構築された（公開から14日経過）。

## ベンチマーク・リーダーボード

LMArena Text は公開日 11/22 から変動なしのため省略。

## 所感

Anthropic が自社のリスク評価を公開の場で引き上げ、その根拠に「モデルが改善を自力で本番投入水準まで作り始めた」ことを挙げた点が重い。論文側でも、エージェントによる重み編集やツール呼び出し前のゲートの限界といった、エージェントの安全性を扱う研究が目立つ。科学分野では、OpenAI の cryo-EM 評価や Quanta の Yang-Mills 記事のように、AI が専門家の仕事に入り込み、成果を測る評価セットも整ってきた。
