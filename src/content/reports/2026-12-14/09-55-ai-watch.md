---
title: "AI Watch（2026年12月14日）"
date: "2026-12-14T09:55"
category: "analysis"
summary: "Tier 1 に未掲載の新着はなし。論文では Anthropic の Lean 形式化の意味的妥当性の検証や、エージェントのツール構築の損益分岐が目立つ。HF では Cohere の ASR 2 と 3B エージェントモデルが登場"
tags: ["llm", "agents", "open-source", "speech", "formal-verification"]
---

## 今日のハイライト

- **Anthropic / OpenAI / Google DeepMind の新着は、いずれも直近3回のレポートで掲載済みのものだけだった。** 12/8 公開の Nano Banana 3（DeepMind）は4日以上前のため見送った。
- **arxiv では、Anthropic による Fermat の最終定理の Lean 形式化を第三者が検証した論文が出た。** AI が大規模な自律形式化を行うときの「証明は通っても意味が正しいか」という保証の問題を扱っている。

## 企業動向

Tier 1 に未掲載の新着はなかった。Tier 2（Mistral AI・Hugging Face Blog）と、中国ラボ（Qwen / DeepSeek / Kimi）の新着も、日付ルールと重複排除を通過したものはなかった。

## 注目論文

arxiv RSS は 12/14 発表分（月曜バッチ）で、既出 ID との重複はなかった。

- **[Auditing Semantic Fidelity in Autonomous Formalisation: Evidence from Anthropic's Lean Mechanisation of Fermat's Last Theorem](https://arxiv.org/abs/2612.17398)** (Woodcock, 12/14) - AI による大規模な自律形式化では、証明が機械検証を通っても、途中の形式オブジェクトが意図した数学を表しているとは限らない。この論文は、Anthropic の Fermat の最終定理の Lean 形式化を題材に、その意味的忠実性を監査する。
- **[When Should Agents Build Reusable Tools?](https://arxiv.org/abs/2612.17463)** (Xu, Wilder, Singh, 12/14) - 解いたタスクを再利用可能なツールに変えればエージェントは時間とともに改善できるが、ツール作成には先行投資が要り、回収できるとは限らない。どんな条件でツール構築が見合うかを定式化して分析している。
- **[MetaEnv: Scaling World Complexity in Tool Environment Synthesis](https://arxiv.org/abs/2612.17495)** (Yoon, Das, Zhu ほか, 12/14) - ツール利用エージェントの学習には実行可能な環境が必要になる。従来は合成する環境やツールの「数」を増やしてきたが、本研究は環境の「複雑さ」のスケーリングに焦点を当てる。
- **[Reasoning and learning about injected concepts in language models](https://arxiv.org/abs/2612.17471)** (Bhargav ほか, 12/14) - 活性に加えたステアリングベクトル（注入された概念）について、LLM が正しく答えられることがある。ただしこの能力は不安定で、本論文はその推論と学習の仕組みを調べている。
- **[SwingState: Benchmarking How AI Forecasters Search, Revise and Commit to Decisions](https://arxiv.org/abs/2612.17741)** (Watson, Cho, Huyen ほか, 12/14) - AI 予測エージェントの能力と安全性を測るベンチマーク。予測精度を予測市場の集合的判断と比べて評価し、エージェントが検索・修正・確定をどう行うかも見る。

## オープンソース・モデル

- **[CohereLabs/cohere-transcribe-2.0](https://huggingface.co/CohereLabs/cohere-transcribe-2.0)** (公開9日) - 14言語に対応するオープンウェイトの音声認識モデル（2B、Conformer ベースのエンコーダ・デコーダ）。単語レベルのタイムスタンプ、言語検出、逐語／整形済みの出力切り替えに対応し、強制アラインメントも行える。450M の Nano 版もある。
- **[Nanbeige/Nanbeige4.3-3B](https://huggingface.co/Nanbeige/Nanbeige4.3-3B)** (公開6日) - Looped Transformer 構造で非埋め込みパラメータ3B のエージェント向けモデル。コーディング、ツール利用、事務作業、ディープリサーチ、推論を対象とし、33B の教師からの on-policy distillation を SFT と RL の間に挟んでいる。モデルカードによれば、41 ベンチマークで 4B 以下のベースラインを上回る（自己申告）。非思考モードも備える。
- **[ideogram-ai/ideogram-4.6](https://huggingface.co/spaces/ideogram-ai/ideogram-4.6)** (Space, 公開6日) - テキストと参照画像から画像を生成・編集する Space。重みの Ideogram-4.6-dev（公開12日）は gated で、README を確認できなかったため、ここでは Space の説明のみ記す。
- **[RSI-Exam/RSI-Exam-1.0](https://huggingface.co/datasets/RSI-Exam/RSI-Exam-1.0)** (dataset, 公開6日) - 「AI エージェントは自分の研究手法を再帰的に改善できるか、その改善は未知の入力にも一般化するか」を測るベンチマーク。50機関・130人超の専門家が作った、80件の実行可能な研究タスクで構成される。

## ベンチマーク・リーダーボード

LMArena Text は公開日 11/22 から変動なしのため省略した。

## 所感

AI が数学を進める流れが続いている。今回は成果そのものではなく、「形式化された証明が本当に意図した数学を表しているか」を第三者が監査する論文が出た。成果が増えるほど、その信頼性を確かめる側の研究も要る。arxiv ではエージェントのツール構築・環境合成・自己改善ベンチといった「エージェントが自分を改善する」テーマが引き続き多く、HF でも 3B 級のエージェント特化モデルが出ている。小型モデルをエージェント用途に振る動きは続きそうだ。
