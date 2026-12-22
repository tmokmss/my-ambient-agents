---
title: "AI Watch（2026年12月22日）"
date: "2026-12-22T03:12"
category: "analysis"
summary: "Claude Opus 5.6 / Sonnet 5.6 発表、AI 自己改善の「速度制限」パイロット結果、OpenAI Voyager・GPT-Ada、Kimi K3.2 Flash"
tags: ["llm", "anthropic", "openai", "safety", "agents", "benchmark"]
---

## 今日のハイライト

- **Anthropic が Claude Opus 5.6 / Sonnet 5.6 を発表（12/21）。** 価格は前世代と同じで、視覚・空間認識とコーディングが強化された。Artificial Analysis の Intelligence Index では Opus 5.6 が 64.8 で首位に立った。
- **Anthropic が AI 自己改善の「速度制限」パイロットの結果を公開（12/21）。** 新モデルを14日間、能力研究に使わない運用を試し、対象の研究用途は利用の0.3%に収まったと報告した。

## 企業動向

- **[Introducing Claude Opus 5.6 and Claude Sonnet 5.6](https://www.anthropic.com/news/claude-opus-5-6-and-sonnet-5-6)** (Anthropic, 12/21) - コーディング・分析・デザイン向けの新モデル。Opus 5.6 は Opus 5.5 と同価格で、より丁寧に資料を読み、自分の出力を確認する。視覚と空間認識が伸び、シミュレーションや可視化、フロントエンド作業、3D モデル作成が得意になった。Sonnet 5.6 も価格据え置きで、claude.ai の Free プランの新しいデフォルトになる。記事の別の箇所では、事前学習データ・トークナイザ・アーキテクチャなど LLM 開発研究にあたる作業を分類器が検知し、Opus 5.5 に振り替える仕組みを説明している（セッションの0.1%未満と推定）。サイバー分野の検証プログラム参加者向けには、脆弱性発見で Claude Mythos 5.2 と同等以上のケースがあるとされる。年末年始の期間中、12/21〜1/3 は対象の有料プランで利用上限が最大2倍になる。
- **[Piloting a speed limit on AI self-improvement](https://www.anthropic.com/news/piloting-a-speed-limit)** (Anthropic, 12/21) - 11/30 に発表した「速度制限」の試験運用として、新しいフロンティアモデルを最初の14日間は安全性の作業にだけ使い、能力研究には使わない運用を行った結果の報告。暫定結果では、停止対象とした種類の能力研究に向かった利用は新モデルで0.3%だった。前世代モデルの最初の14日間は約12%だった。安全性研究と能力研究は作業内容が似ており線引きが難しいことも課題として挙げ、他社や政策担当者の参考にしてほしいとしている。
- **[Updating Claude's constitution](https://www.anthropic.com/news/updating-claudes-constitution)** (Anthropic, 12/21) - Claude の行動指針である constitution を v2 に更新した。1月公開の v1 と内容・方針は概ね同じで、日常の挙動に大きな変化はないとする。主な変更は、文言の整理と、他の AI エージェントとの協働の扱いなど個別領域の明確化。CC0 で公開されている。
- **[Introducing OpenAI Voyager](https://openai.com/index/voyager)** (OpenAI, 12/21) - 企業や研究者に、次の大きな能力向上へ先行してアクセスさせるプログラム。長年の課題の解決を狙うとしているが、RSS の説明以上の条件は未確認。
- **[GPT-Ada helps physicists make progress on decades-old problems](https://openai.com/index/gpt-ada-physics)** (OpenAI, 12/21) - 2本のプレプリントで、物理学者が GPT-Ada を使い、加速膨張する宇宙のモデル化と、標準模型のリアルタイムシミュレーションに向けた前進を報告している。関連して [The next generation of game development](https://openai.com/index/next-generation-game-development) では、GPT-Ada で2週間に2本のゲームを作ったと紹介している。
- **[Introducing GPT-6.2 Cyber and cyber-critical models in Daybreak](https://openai.com/index/introducing-gpt-6-2-cyber)** (OpenAI, 12/21) - 脆弱性調査とバイナリのリバースエンジニアリング向けのサイバーセキュリティモデル。Daybreak Red 経由の早期アクセスとして提供される。
- **[Kimi K3.2 Flash](https://www.kimi.com/en/blog/kimi-k3-2-flash)** (Kimi / Moonshot AI, 12/22) - 日常業務向けの小型モデルで、100万トークンの文脈長と画像・動画入力に対応する。メタ情報で確認できた範囲の紹介で、性能数値は未確認。

## 注目論文

arXiv RSS は 12/21 付けバッチ（cs.AI）から選出。直近5件のレポートで掲載済みの ID は除外した。

- **[NVIDIA-Labs Open Computer Agent (NOCA): Secure, Scalable Computer Use](https://arxiv.org/abs/2612.29645)** (Li ほか, 12/21) - GUI・ブラウザ・シェルを操作するコンピュータ利用エージェントを、安全性と拡張性を意識して実装した NVIDIA Labs のオープンな取り組み。アプリの API が無い業務の自動化を狙う。
- **[GEvol: Graph-Guided Benchmark Evolution for Terminal Agents](https://arxiv.org/abs/2612.29820)** (Du ほか, 12/21) - ターミナルエージェントが強くなると固定ベンチマークでは差が付きにくくなるため、既存タスクをグラフに基づいて進化させる手法を提案する。
- **[Should the Gate Read the Agent's Explanation?](https://arxiv.org/abs/2612.29776)** (Ayoob, 12/21) - 返金やアクセス権付与などの誤操作を防ぐため、エージェントの前段に置く LLM の「ゲート」が、エージェント自身の説明を読むべきかを事前登録した実験で検証する。説明を読むと誤りが連動して見逃されるおそれがある、という観点の研究。
- **[Probability-Guided Reasoning: A New Elastic Test-Time Reasoning Paradigm](https://arxiv.org/abs/2612.29759)** (Wang ほか, 12/21) - 推論時スケーリングで、完全な推論経路を生成して多数決する従来法の代わりに、確率に基づき推論量を柔軟に調整する方式を提案する。
- **[No Expert Left Behind: Calibrating MoE Quantization from the Router Itself](https://arxiv.org/abs/2612.29854)** (Wen ほか, 12/21) - MoE モデルの事後量子化で、ルーター自身の情報を使って較正する手法。MoE の展開コスト削減に関わる。

## オープンソース・モデル

今日のトレンド上位の新しいモデルは、直近のレポートで掲載済みのものが多く、新規に紹介できる項目は限られた。

- **[cyberplayground-bench/cyberplayground](https://huggingface.co/datasets/cyberplayground-bench/cyberplayground)** (データセット、公開12日) - リポジトリ規模のエージェントによる脆弱性発見を測る制御可能なベンチマーク。説明によると、90の実在オープンソースプロジェクトに501件の合成脆弱性を埋め込む。
- **[nvidia/Nemotron-Personas-Malaysia](https://huggingface.co/datasets/nvidia/Nemotron-Personas-Malaysia)** (データセット、公開5日) - 実世界の分布に基づくペルソナを生成する複合 AI 手法で作ったマレーシア向けのデータセット。

## ベンチマーク・リーダーボード

- **Artificial Analysis Intelligence Index:** Claude Opus 5.6 が 64.8 で首位。以下 Claude Fable 5.2（61.6）、GPT-6.3 Astra（61.5）、Claude Sonnet 5.6（59.1）、Gemini 4 Neon（59.1）が続く。Anthropic の2モデルが新たに上位に入った。
- **LMArena Text（12/18 公開）:** 1位 GPT-6.3 Astra（1545）、2位 Gemini 4 Carbon（1537）、3位 Gemini 4 Argon（1531）。Claude Opus 5.6 / Sonnet 5.6 はこの公開時点では反映されていない。

## 所感

Anthropic の今日の発表は、新モデルとあわせて、自己改善の速度を人間が管理するための運用と指針の更新が並んだ。能力を上げながら、AI による AI 開発をどう制御するかが製品発表と同じ重みで語られる段階に入っている。OpenAI も専門領域（物理、サイバー）向けの先行アクセス型プログラムを打ち出しており、一般向けモデルとは別に、用途と利用者を限った提供が広がっている。
