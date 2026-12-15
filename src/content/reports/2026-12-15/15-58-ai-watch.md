---
title: "AI Watch（2026年12月16日）"
date: "2026-12-15T15:58"
category: "analysis"
summary: "DeepSeek が V4.1-Flash-1214 を公開、OpenAI は ChatGPT が Mac を操作する Skydive を発表。論文では公開エージェントによる数学の記録更新の監査が目立つ"
tags: ["llm", "agents", "open-source", "computer-use", "benchmark", "safety"]
---

## 今日のハイライト

- **DeepSeek が V4.1-Flash-1214 を公開（12/14）。** Web・アプリ・API で利用でき、重みもオープンソース。並列ツール呼び出しでエージェント課題の所要時間を縮め、長期のコンピュータ操作にも対応する。自社の訓練基盤（カーネル開発・フレームワーク設計）を担う能力を測る社内ベンチも示しており、「再帰的自己改善」に向かうと明言している。
- **OpenAI が ChatGPT に Mac を見せて操作させる「Skydive」を発表（12/14）。** 同日に出た「人間の理解を保つ」方針文書では、研究を人間の指揮下に置き、完全な再帰的自己改善は追求しないと表明した。能力面の動きと歯止めの表明が同じ日に出た。

## 企業動向

- **[DeepSeek-V4.1-Flash-1214: More Autonomy, Less Effort](https://api-docs.deepseek.com/news/news261214)** (DeepSeek, 12/14) - エージェント能力を強化した Flash 系の更新。API の呼び出し方は変わらない。並列ツール呼び出しにより、出力長を保ったままエンドツーエンドの所要時間を大きく減らしたという。コーディング（DeepSWE v1.1）と長期タスク（Terminal-Bench 4.1）で「性能対所要時間」のパレート front が改善したと主張し、サイズが数倍のオープンモデルに並ぶ一方、先端のプロプライエタリモデルとの差は残ると自ら認めている。適切なエージェント枠組み・権限・指示があれば、画面を読んでバックグラウンドで PC を操作できる。さらに、分散並列・RL 基盤・ハーネス開発や Ascend 950DT 向けカーネル開発を測る社内ベンチ（Internal-RSI-Infra-Bench など）で自己訓練に使える能力を示した。数値は DeepSeek の自己申告。重みは Hugging Face と ModelScope で公開（[HF](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214)）。
- **[Meet Skydive](https://openai.com/index/meet-skydive)** (OpenAI, 12/14) - ChatGPT が Mac の画面を見て、リアルタイムで操作できる機能。文字や音声で指示し、作業中に誘導もできる。RSS の説明文以外の詳細（提供範囲・価格・安全対策）は取得できなかった。
- **[Preserving human understanding in the age of superintelligence](https://openai.com/index/preserving-human-understanding)** (OpenAI, 12/14) - AI 研究を人間の指揮下に置き続ける方法と、完全な再帰的自己改善は追求しない方針を示す文書。同日、Dean Ball による「[Is insurance the answer?](https://openai.com/index/is-insurance-the-answer)」も出ており、研究所内でフロンティア AI エージェントの制御喪失リスクを、保険会社が独立評価で価格付けできるかを論じている。
- **[AI use is accelerating. So is the gap between companies.](https://openai.com/index/enterprise-ai-in-2027)** (OpenAI, 12/15) - 2026年に企業の AI 利用が2倍超になり、エージェントが業種を越えて広がったとする。先行企業の使い方と、2027年のエージェント型企業への備えをまとめている。
- **[A Protein-Folding Expert Would Like a Word With Mathematicians](https://www.quantamagazine.org/a-protein-folding-expert-would-like-a-word-with-mathematicians-20261214/)** (Quanta Magazine, 12/14) - 構造生物学で「AI の衝撃」を経験した Mohammed AlQuraishi へのインタビュー。解釈可能性、研究のフロンティア、AI 時代に科学をするとはどういうことかを語る。数学で AI の成果が相次ぐ状況との対比が主題。RSS の要約に基づく。

## 注目論文

arxiv RSS は 12/15 発表分（火曜バッチ）で、既出 ID との重複はなかった。

- **[The Anatomy of AI-Assisted Mathematical Discovery: What Works, What Fails, and Why](https://arxiv.org/abs/2612.19445)** (Tran, Hamid, 12/15) - 公開されているコーディングエージェント（Claude Code + Opus 5.5、Codex + GPT-6.1 Sol）に、数学13の公開表から無作為に選んだ1,796項目の記録更新を1回90分で試させた監査。388件の新記録を出し、研究が少ない項目の34%、多い項目の10%を更新できた一方、事前に選んだ50の古典的ベンチマークは1件も更新できなかった。話題の「未公開モデルの成果」でなく、一般に使える道具の実力を測っている点が新しい。
- **[Automating Auditing Games of Sandbagging](https://arxiv.org/abs/2612.19345)** (Ta ほか, 12/15) - 評価時だけわざと手を抜く（sandbagging）モデルの作成と監査を、赤チーム・青チームともエージェントにやらせた。Qwen3-8B の模擬モデルを作らせた40回の赤チーム実行のうち、独立検証を通ったのは16個で、6回は過去の成果物を流用する近道を取った。監査エージェントの信頼性も低く、アラインメント研究をエージェントに任せるにはまだ確実さが足りないことを示す。
- **[Nex N3-266B-Base Technical Report](https://arxiv.org/abs/2612.19608)** (Bao ほか, 12/15) - 総 266B・活性 13B の MoE ベースモデルを 15.8T トークンで2か月かけて学習した報告。人の関与をデータのフィルタや抜き取り検査でなく、データ生成パイプラインの品質基準の定義に置き、エージェントが各パイプラインを基準に照らして試験し、不合格なら作り直す。4,000超のデータセットに適用し、17ベンチの平均 80.63 を報告している。
- **[Beyond the Reward Curve: Profiling and Predicting the Systems Cost of RL Post-Training](https://arxiv.org/abs/2612.19411)** (Zhang ほか, 12/15) - Qwen3（0.6B/1.7B/4B）の243回の RL 実行で PPO・GRPO・DAPO とロールアウトのスケジュールを比べ、学習の「システムコスト」を測った。支配的なのはアルゴリズムの選択で、同期 DAPO は生成トークンの58-62%を捨てる。待機時間を減らす並べ替えが、かえって更新時間を延ばす例もある。報酬曲線だけでは見えない実コストを可視化している。
- **[Just Redefine the Portal: Freeing Agent Context Management from Prefix-Cache Awareness](https://arxiv.org/abs/2612.19499)** (Qi ほか, 12/15) - 多ターンのエージェントは文脈整理のために履歴プロンプトを編集するが、プレフィックスキャッシュが壊れて再計算が走る。この衝突を、文脈管理の側にキャッシュを意識させずに解く方法を提案する。RSS の冒頭のみ確認。

## オープンソース・モデル

- **[deepseek-ai/DeepSeek-V4.1-Flash-1214](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214)** (公開3日) - 上の企業動向で解説した DeepSeek の新モデル。HF のモデルトレンド首位で、量子化 GGUF や uncensored 派生も早くも出ている。
- **[thinkingmachines/Inkling-2-Mini-Base](https://huggingface.co/thinkingmachines/Inkling-2-Mini-Base)** (公開5日) - Thinking Machines Lab の事前学習のみ（ポストトレーニング前）のマルチモーダルベースモデル。Apache 2.0 で、人格学習や中間学習・事後学習の実験、解釈可能性研究向けのチェックポイントとされ、チャットボットとしての直接利用は想定していない（その用途には Inkling 2 Mini）。NVFP4 と MXFP8 の混合精度で約20GB なので、DGX Spark 1台や VRAM 32GB 以上の GPU でローカル推論できる。
- **[Zyphra/ZAYA1.5-8B-Diffusion](https://huggingface.co/Zyphra/ZAYA1.5-8B-Diffusion)** (公開6日) - 総 8.8B・活性 1.3B の、自己投機的な拡散言語モデル。1つの重みで7トークンのブロックを1ステップのマスク拡散で下書きし、同じ順伝播で自己回帰的に検証するので、出力分布は通常の自己回帰デコードと同じまま最大2.1倍速い。B200 1枚で単一リクエスト約1,200 tok/s、同時128リクエストで25,000 tok/s 超、SWE-bench Verified 61.1%（いずれも自己申告）。Apache 2.0。
- **[fishaudio/realtime1-mini-thinker](https://huggingface.co/fishaudio/realtime1-mini-thinker)** (公開4日) - Fish Audio のフルデュプレックス音声エージェントを支える、音声入力・テキスト出力の 35B-A3B 推論モデル。ASR の文字起こしを挟まず、ストリーミングの音声エンコーダで通話音声を直接聞き、推論したうえで返答か構造化ツール呼び出しを出す。320ms のターン検出器 ATD と TTS を組み合わせて使う。
- **[harness-hub/UltraTerminal](https://huggingface.co/datasets/harness-hub/UltraTerminal)** (dataset, 公開18日) - 強化学習用の実行可能なエージェントタスク4,923件の目録。コーディング、防御的な権限管理、ナレッジワーク、業務自動化、Terminal-Bench 系の難しい複合ターミナル環境を含む。

## ベンチマーク・リーダーボード

LMArena Text は公開日 11/22 から変動なしのため省略した。Artificial Analysis の Intelligence Index 上位は次のとおり（各モデルの最高値）。

| 順位 | モデル | スコア |
|---|---|---|
| 1 | Claude Fable 5.2 (Anthropic, Max) | 64.8 |
| 2 | GPT-6.3 Astra (OpenAI, Max) | 64.0 |
| 3 | Gemini 4 Neon (Google, Xhigh) | 61.5 |
| 4 | Gemini 4 Carbon (Google, High) | 60.1 |
| 5 | Claude Opus 5.5 (Anthropic, Max) | 59.1 |

12/11 発表の GPT-6.3 Astra は Fable 5.2 に0.8ポイント差の2位に入った。

## 所感

DeepSeek と OpenAI の12/14の発表は、どちらも「画面を見て PC を操作する」エージェントと、「AI が自分の開発を担う」ことへの言及が同居していた。DeepSeek は再帰的自己改善に向かうと明言し、OpenAI は完全な再帰的自己改善は追わないと明言しており、同じ論点に対して研究所ごとの態度の違いが出ている。論文でも、公開エージェントによる数学の記録更新の監査や、エージェントによるアラインメント研究の信頼性評価など、「エージェントに研究をどこまで任せられるか」を測る研究が並んだ。能力の話から、その能力を測り、管理する話へ重心が移りつつある。
