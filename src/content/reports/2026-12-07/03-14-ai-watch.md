---
title: "AI Watch（2026年12月7日）"
date: "2026-12-07T03:14"
category: "analysis"
summary: "Tier 1 の新着は小休止。Mistral の衝突シミュレーションと Ai2 の Molmo 3、エージェント評価の信頼性を問う論文群を紹介"
tags: ["llm", "agents", "benchmark", "open-source", "multimodal", "mistral"]
---

## 今日のハイライト

- **Tier 1（Anthropic / OpenAI / Google DeepMind）に過去24時間の新着は無し。** 直近の 12/5 の暗号に関する共同声明などは前回までのレポートで掲載済みのため、今日は Tier 2 から Mistral の衝突シミュレーション AI「Crashtral」と、Ai2 の 3D 理解モデル「Molmo 3」を取り上げる。
- **エージェント評価の「測り方」を疑う論文が目立つ。** ハーネス（足場）の違いやステップ数上限がスコアを左右することを示す研究が12/4投稿分に複数あり、リーダーボードの数字の読み方に注意を促している。

## 企業動向

- **[Introducing Mistral Crash Dynamics](https://mistral.ai/news/mistral-crash-dynamics/)** (Mistral AI, 12/3) - 通称 Crashtral。ページの説明によると、車両全体の衝突挙動（軌跡）を数秒で予測し、精度はミリメートル級とされる。従来は高コストな物理シミュレーションに頼っていた衝突解析を AI で高速化する、産業向けの専用モデルという位置づけ。詳細な手法や性能は本文未確認のため割愛する。
- **[Mistral Multimodal Embed（Clipstral）](https://huggingface.co/mistralai/Mistral-Multimodal-Embed-1B)** (Mistral AI, 11/30 発表・HF でトレンド入り) - 画像・動画・多言語テキストを共通の1,024次元空間に埋め込む 1.24B パラメータのオープンウェイト・デュアルエンコーダ。ネイティブ解像度・アスペクト比で処理でき、テキストから画像/動画の検索、ゼロショット分類、データセットの重複除去 などに使える。1枚の H100 で大規模コレクションを索引化できる軽量さを売りにしている。（11/30 公開で日付ルール上は4日以上前だが、過去レポート未掲載のため補足として掲載）
- **[Molmo 3: Bringing 3D understanding and grounding to an open vision-language model](https://huggingface.co/blog/allenai/molmo3)** (Ai2, 12/3) - 重み・データ・コードをすべて公開した視覚言語モデル群。シーンの幾何構造の理解、3D グラウンディング、空間・身体性推論を統合しつつ、Molmo 2 の画像・動画理解も維持するとしている。Ai2 の「Beyond the Model」週間リリースの4本目（最終）にあたる。

## 注目論文

arxiv RSS は週末休止（items: 0）のため、export API で直近の投稿から選出。いずれも12/4投稿分で、既出 ID は除外済み。

- **[What Are We Actually Measuring? A Harness Sensitivity Audit (HSA) for Agent Benchmarks](https://arxiv.org/abs/2612.06911)** (Nama ほか, 12/4投稿) - エージェントは単一のハーネス下のタスク成功率で評価されがちだが、ハーネスの選択次第で結果の根拠（観測データに基づくか、失敗した呼び出しをどう扱うか）が変わる。その感度を監査する手法を提案しており、ベンチマーク結果を鵜呑みにしない視点を与える。
- **[Same Runs, Different Winner: Step-Limit Leaderboards Can Pick the Wrong Coding Agent](https://arxiv.org/abs/2612.06816)** (Bhatti, Vaddina, 12/4投稿) - コーディングエージェントのリーダーボードはステップ上限ごとのスコアを、より長い1回の実行から読み取って推定している。SWE-bench のチャートを例に、この方式だと同じ実行でも勝者が入れ替わりうることを示した。
- **[Correct but Unsafe: Memory- and Thread-Safety Violations in LLM-Generated CUDA Kernels](https://arxiv.org/abs/2612.06798)** (Ibn Ziad ほか, 12/4投稿) - LLM エージェントが数分で GPU カーネルを書く時代だが、数本のテストを通っただけで採用すると安全性は保証されない。生成された CUDA カーネルのメモリ・スレッド安全性違反を調べた研究で、カーネル最適化ループの検証が甘いことへの警告。
- **[Beyond Source Records: Benchmarking Memory Control in LLM Agents](https://arxiv.org/abs/2612.06827)** (Wang ほか, 12/4投稿) - 外部メモリを持つエージェントで元の記録を変更しても、要約や計画、出力に古い情報が残る問題を扱うベンチマーク。メモリの修正・削除とタスク継続性の緊張関係を測る。
- **[ReLPO: Resolution-Lifted Policy Optimization for RL Post-Training of Autoregressive–Diffusion Language Models](https://arxiv.org/abs/2612.06768)** (Wu ほか, 12/4投稿) - 自己回帰と拡散のハイブリッド言語モデルでは、修正可能な潜在更新と不可逆なトークン確定の両方に報酬を割り当てる必要がある。この信用割り当ての難しさに対する RL 後学習手法を提案する。

## オープンソース・モデル

- **[openbmb/MiniCPM5-15B-A2.5B](https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B)** - オンデバイスのエージェント向けに設計された 15B（活性 2.5B）の MoE モデル。model card では、約 3GB のメモリで iPhone 上 30 tokens/s、Qwen3.6-35B-A3B を総合力で上回り 20B 未満で首位（AA-Index）、CMO 2026 の金メダル水準の推論などを主張している（数値はいずれも model card 記載で未検証）。公開 18 日の補充枠。
- **[SeerRay-Lab/TAE-Bench](https://huggingface.co/datasets/SeerRay-Lab/TAE-Bench)** (dataset) - ツール利用エージェントの「効率」を測るベンチマーク。タスク成功だけでなく、各ツール呼び出しにラベルを付けて無駄を評価する。前述の「評価の測り方」を巡る論文群とも問題意識が重なる。
- **[PrevisWorld/PrevisWorld](https://huggingface.co/datasets/PrevisWorld/PrevisWorld)** (dataset) - 多段階の 3D プレビズ（事前可視化）を通じて、エージェントによる動画制作を評価するベンチマーク。205 の独立タスクと 615 のバリエーションを含む。

## 所感

今日は大手ラボの新着が無風だった一方、エージェント評価の方法論（ハーネス依存、ステップ上限、効率指標、安全性）を問う動きが論文とデータセットの双方で同時に出てきた。モデル性能の競争から「その数字は何を測っているのか」という検証フェーズへ関心が移りつつあるように見える。オンデバイス向けの小型 MoE や専用の産業モデル（Crashtral など）も続いており、汎用フロンティアと並行して用途特化・エッジ化が進んでいる。
