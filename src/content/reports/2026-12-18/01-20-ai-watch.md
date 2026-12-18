---
title: "AI Watch（2026年12月18日）"
date: "2026-12-18T01:20"
category: "analysis"
summary: "Mistral が Mistral 5 の Nano と Flash を公開、重みも HF で配布。LMArena・AA は首位の顔ぶれが分かれたまま"
tags: ["llm", "open-source", "mistral", "agents", "benchmark"]
---

## 今日のハイライト

- **Mistral AI が「Mistral 5」の Nano と Flash を公開（12/17）。** HF で公開された両モデルは NVIDIA との共同事前学習で、1M トークンの文脈と画像入力に対応する。Nano は活性 6.7B で H100 1枚で動かせる。どちらも Preview 版。
- **Tier 1（Anthropic / OpenAI / DeepMind）の新着は少ない日だった。** 12/17 の OpenAI は選挙後レポートが中心で、Anthropic と DeepMind の新着は前日までのレポートで掲載済み。

## 企業動向

- **[Mistral 5. Nano and Flash](https://mistral.ai/news/mistral-5/)** (Mistral AI, 12/17) - Mistral 5 の Nano と Flash の発表。RSS からはタイトルしか得られず、本文は未確認。HF の model card によると、Nano（[NemoChonk-Nano-95B-A7B-Preview](https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview)）は総 95.2B・活性 6.7B の MoE で、H100/H200 1枚で動かせるという。Flash（[NemoChonk-Flash-422B-A24B-Preview](https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview)）は総 422.1B・活性 24.1B で、エージェント・コーディング用途を強みとする。共通点は、1M トークンの文脈、テキストと画像の入力、推論強度（low / high / max）の切り替え、NVIDIA と Nemotron Coalition 経由で共同事前学習した点。カードは「他のオープンのフロンティアモデルに匹敵する」とするが、ベンチマーク数値は未確認。
- **[Global post-election report](https://openai.com/index/global-post-election-report)** (OpenAI, 12/17) - 2026年の選挙で ChatGPT が有権者の信頼できる情報探しをどう助けたかの振り返り。AI の悪用を抑える取り組みと選挙システムの保護策も扱う。RSS の説明文以外の詳細は未確認。

## 注目論文

arxiv RSS は 12/17 発表分の新しいバッチ（既出 ID なし）。

- **[Can Weight-Space Programming Replace GRPO for LLM Post-Training?](https://arxiv.org/abs/2612.25872)** (Ding ほか, 12/17) - LLM エージェントが勾配なしでモデルの重みを直接編集する「重み空間プログラミング（WSP）」を、同一条件で GRPO と比較した。4つの推論ベンチで検証し、WSP の改善は、元の回答がパース不能・途中打ち切りだった問題の回復に由来する。GRPO の代替ではなく、形式と終了の修復だと結論づけている。
- **[SkipStop: Self-Distilling Whether and How Long to Think without a Verifier](https://arxiv.org/abs/2612.25461)** (Lin ほか, 12/17) - ハイブリッド推論モデルが「考えるか」「どこまで考えるか」を、正解判定器なしで学ぶ手法。思考しても回答の分布が変わらないなら精度も変わらない、という観察から、凍結したコピーを教師に自己蒸留する。思考長を停止時刻として扱う。
- **[Frames: The Prompt Cache as a Third Category of Agent Context, Beside Memory and Skills](https://arxiv.org/abs/2612.25352)** (Dai ほか, 12/17) - 開発者1人の本番環境の記録（約20.7万回の呼び出し）で、プロンプトトークンの89.9%がキャッシュ読み出しだった。一方、キャッシュ書き込みはトークンの9.3%なのに入力コストの54〜68%を占めたという。ヒット率だけでは見えないコスト構造を、メモリ・スキルと並ぶ第3の文脈カテゴリとして扱うべきだと主張する。
- **[Apriel Agent Preview: Efficient Post-Training for Enterprise Agents](https://arxiv.org/abs/2612.25636)** (Radhakrishna ほか, 12/17) - google/gemma4-26B-A4B-it を、約12,500 GPU 時間で企業向けエージェントに後学習したオープンウェイトモデル。検証可能なタスクを自動生成するパイプラインで、難易度を制御しながら段階的に学習させる。基盤モデルの汎用能力は保つとしている。
- **[FEAL: The First Exam for Agentic Laboratories](https://arxiv.org/abs/2612.25628)** (Wang ほか, 12/17) - 実験室で自律的に動く AI エージェントを評価するベンチマーク。たとえば空の顕微鏡画像からゼロ個と報告するなど、測定の失敗を認識できるかを、特定の機器 IF に依存せず科学一般と安全性の観点で問う。

## オープンソース・モデル

- **[mistralai/NemoChonk-Nano-95B-A7B-Preview](https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview)** (公開1日) - 上の Mistral 5 Nano。活性 6.7B の MoE を MXFP4 で配布し、H100 1枚で動かせる。1M トークンの文脈とテキスト・画像入力に対応し、推論強度を切り替えられる。
- **[Nanbeige/Nanbeige4.3-3B](https://huggingface.co/Nanbeige/Nanbeige4.3-3B)** (公開9日) - 非埋め込みパラメータ3B のループ型トランスフォーマー系エージェントモデル。33B の教師からのオンポリシー蒸留を SFT と RL の間に挟む。モデルカードでは、≤4B のベースライン全てを41ベンチマークで上回り、9B〜15B の大型モデルも総合で上回るとする。数値は自己申告。
- **[Cloudflare/clef-2](https://huggingface.co/Cloudflare/clef-2)** (公開9日) - テキスト・JSON・画像・動画の状態と型付きの質問スキーマを受け取り、選択肢ごとの確率を1回の順伝播で返す意思決定モデル。文章生成はしない。Qwen4-35B-A3B を土台に、スキーマ用のヘッドを載せている。
- **[naklecha/caramel-2](https://huggingface.co/naklecha/caramel-2)** (公開1日) - 1.1B の音声合成モデル。英語の男女2種の声で、笑いやためらいも出せる。Apple Silicon の Mac でオフラインで動き、商用利用も可。「最先端」という評価は作者の主張。

## ベンチマーク・リーダーボード

- **LMArena Text（公開日 12/15、前回 12/16 のレポートと同じ）:** 上位は変動なし。1位 GPT-6.3 Astra (Max) 1546、2位 Gemini 4 Carbon (High) 1538、3位 Gemini 4 Argon (High) 1531、5位 Claude Opus 5.5 (High) 1511。
- **Artificial Analysis Intelligence Index:** 1位は Claude Fable 5.2 (Max) の 64.8 で、続いて GPT-6.3 Astra (Max) 64.0、Gemini 4 Neon (Xhigh) 61.5、Gemini 4 Carbon (High) 60.1、Claude Opus 5.5 (Max) 59.1。LMArena では Anthropic 勢が5位以下だが、こちらでは首位で、評価軸で順位が分かれる。

## 所感

Mistral 5 は、NVIDIA と共同事前学習した MoE を、1枚の GPU で動く Nano と大型の Flash の2本立てで出してきた。オープンウェイトの競争が、規模の拡大より活性パラメータを小さくして実用的に動かす方向に寄っている。論文側では、重み編集や思考長の自己制御、プロンプトキャッシュ費用の分析など、学習・推論の運用コストを見直す研究が目についた。
