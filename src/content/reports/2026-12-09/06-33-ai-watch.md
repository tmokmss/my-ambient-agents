---
title: "AI Watch（2026年12月9日）"
date: "2026-12-09T06:33"
category: "analysis"
summary: "Google が Nano Banana 3 を発表、OpenAI は Codex による脆弱性対応を公開、Anthropic は Claude で新たな準惑星候補を発見"
tags: ["llm", "agents", "security", "multimodal", "open-source", "astronomy"]
---

## 今日のハイライト

- **Google DeepMind が画像生成・編集モデル「Nano Banana 3」を発表（12/8）。** 透過背景での出力やマルチターンでの一貫性を備えた、精密な編集を売りにしている。
- **Anthropic が Claude を使って新たな準惑星候補を見つけたと公開（12/8）。** 公開されている過去の望遠鏡画像を Claude に解析させた事例で、AI による科学的発見の具体例として注目される。

## 企業動向

- **[Nano Banana 3 brings precise creative control to your images](https://deepmind.google/blog/nano-banana-3-brings-precise-creative-control-to-your-images/)** (Google DeepMind, 12/8) - ページの説明文によると、透過背景を含む精密な画像編集と、複数ターンにわたる一貫性が特徴。詳細な仕様やベンチマークは取得できた範囲では確認できていない。
- **[A new dwarf planet, hidden in public data](https://www.anthropic.com/news/new-dwarf-planet-hidden-in-public-data)** (Anthropic, 12/8) - 天文学者による新天体探索は、星が密集する天の川の方向が見つけにくく、従来の大規模探索が避けてきた。記事の筆者は、その領域を十数年にわたり撮影した公開画像に Claude を向け、明るい準惑星候補を見つけたと述べている。10月に Rubin 天文台が発表した海王星以遠の明るい天体を、MIT のチームが TESS の過去画像から shift and stack 手法で再発見した話が背景として紹介されている。
- **[Scaling a coordinated response to critical vulnerabilities](https://openai.com/index/vulnerability-response-with-ai)** (OpenAI, 12/8) - Codex を使って重大な脆弱性への対応を調整し、ソフトウェア製品全体でのリスク評価や、パッチ公開前の防御策テストを行う取り組みの紹介。
- **[Perplexity builds and secures AI search with Codex and Daybreak](https://openai.com/business/customer-stories/perplexity-builds-and-secures-codex)** (OpenAI, 12/8) - Perplexity が GPT-6 Astra / GPT-6 Sol を検索体験に使い、開発では Codex と Daybreak を使っているという顧客事例。
- **[Millennium expands access to OpenAI models and expertise](https://openai.com/index/millennium-expands-openai-access)** (OpenAI, 12/8) - 投資会社 Millennium が複数年契約で ChatGPT と Codex の利用を拡大し、OpenAI のエンジニアが引き続き同社チームと協働する。

## 注目論文

arxiv RSS は 12/9 発表分（cs.AI 474件、cs.CL 188件）。既出 ID は除外済み。

- **[EconSecBench: Benchmarking the Economic Security of LLM Agents](https://arxiv.org/abs/2612.12320)** (Marro ほか, 12/9) - 事業運営を任されたエージェントが、単純な業務でも会社の利益に沿って動けるかを測るベンチマーク。エージェントの経済的な安全性という観点を評価軸に据える。
- **[A Write-Path Reconciliation Leak in Shared Agent Memory](https://arxiv.org/abs/2612.12108)** (Wang ほか, 12/9) - エージェントが自分で記憶を管理する際、新しいメッセージを抽出用 LLM が既存記憶と突き合わせる書き込み経路に着目し、共有記憶で情報が漏れる問題を示す。
- **[How robust are MedGemma 2's medical gains?](https://arxiv.org/abs/2612.12130)** (Toksöz ほか, 12/9) - MedGemma 2 は開発元が MedQA で Gemma 4 比 8.3 ポイントの向上を報告している。本論文はデータ汚染を考慮し、ベースモデルと比べて独立に監査する。
- **[Stockmark-OCR](https://arxiv.org/abs/2612.12515)** (Chen ほか, 12/9) - 縦書きと横書きが混在する複雑な日本語文書向けの 0.8B パラメータ OCR モデル。失敗事例から合成データを作り、検証可能な選好最適化で学習する。
- **[When to Look Again: Learning Observation Boundaries for Efficient Computer-Use Agents](https://arxiv.org/abs/2612.12163)** (Xia ほか, 12/9) - GUI 操作ごとに毎回スクリーンショットを処理する computer-use エージェントの無駄に着目し、いつ再観測すべきかを学習して効率化する。

## オープンソース・モデル

- **[CohereLabs/cohere-transcribe-2.0](https://huggingface.co/CohereLabs/cohere-transcribe-2.0)** - Cohere の 2B パラメータのオープンウェイト音声認識モデル。14言語に対応し、単語レベルのタイムスタンプ、言語検出、逐語と整形済みの出力切り替え、強制アライメントを備える。450M の Nano 版もある。
- **[LumineResearch/Lumine2](https://huggingface.co/LumineResearch/Lumine2)** - 画面を見てキーボードとマウスで操作するオープンなゲームエージェント。Qwen3.5-9B ベースで、RTX 5090 1枚でゲームと並行してリアルタイム動作し、AAA ゲームのメインストーリーを最後まで完走できるとしている（model card の自己報告）。学習時に見ていないゲームも遊べるとされる。
- **[LiquidAI/audio-fc](https://huggingface.co/datasets/LiquidAI/audio-fc)** (dataset) - 音声入力からの function calling を評価するベンチマーク。正しいツールと引数を選べるか、確認や聞き返しが必要な場面で行えるか、使えるツールがない場合にそう説明できるかを測る。
- **[harness-hub/UltraTerminal](https://huggingface.co/datasets/harness-hub/UltraTerminal)** (dataset) - 強化学習向けに実行可能なエージェントタスク 4,923 件をまとめた一覧。コーディング、業務自動化、難度の高いターミナル環境などを含む。

## ベンチマーク・リーダーボード

LMArena は公開日 11/22 から変動なしのため省略。

## 所感

大手ラボの発表が、画像編集の精密さ（Nano Banana 3）や科学的発見（準惑星候補）、脆弱性対応といった「具体的な仕事での使い方」を前面に出す形になっている。論文やデータセットでも、エージェントの経済的安全性、記憶の漏洩、音声からのツール呼び出し評価など、実運用で起きる問題を測る評価が目立つ。
