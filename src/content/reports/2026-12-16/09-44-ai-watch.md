---
title: "AI Watch（2026年12月16日）"
date: "2026-12-16T09:44"
category: "analysis"
summary: "Google が Gemini 4 の科学研究活用・Lyria 4・Gemini Decision 2 を同日公開、Anthropic はロシアの偽装リクルート作戦の遮断と独立評価者法制の7原則を発表。LMArena は GPT-6.3 Astra が首位"
tags: ["llm", "agents", "safety", "multimodal", "open-source", "benchmark", "policy"]
---

## 今日のハイライト

- **Google DeepMind が12/15に Gemini 4 関連を3本まとめて公開。** 科学研究での Gemini 4 活用事例、音楽生成の Lyria 4（ステム編集に対応）、256K コンテキスト対応の Gemini Decision 2 が出た。
- **LMArena Text が更新（公開日 12/15）し、GPT-6.3 Astra が首位に立った。** Gemini 4 勢が2〜4位、Anthropic 勢は5位以下で、Artificial Analysis の Intelligence Index とは首位が入れ替わっている。

## 企業動向

- **[Lyria 4: Evolving music generation into co-production](https://deepmind.google/blog/lyria-4-evolving-music-generation-into-co-production/)** (Google DeepMind, 12/15) - 新しい音楽生成モデル。ステム編集とスタジオ品質の音声を打ち出し、生成して終わりでなく共同制作（co-production）の道具にする方向。RSS に説明文がなく、ページの meta description の範囲で紹介している。
- **[How Gemini 4 is helping scientists accelerate their research](https://deepmind.google/blog/how-gemini-4-is-helping-scientists-accelerate-their-research/)** (Google DeepMind, 12/15) - Google Antigravity 上の Gemini 4 が、量子物理、タンパク質設計、シミュレーションの研究を速めている事例の報告。個別の成果の中身までは取得できなかった。
- **[Gemini Decision 2: A frontier decision model](https://deepmind.google/blog/gemini-decision-2-a-frontier-decision-model/)** (Google DeepMind, 12/15) - マルチモーダルのルーティングを速くし、レイテンシを下げ、256K コンテキストに対応した判断用モデル。詳細な仕様や価格は未確認。
- **[Disrupting the use of Claude in a deceptive recruitment operation for Russia's war in Ukraine](https://www.anthropic.com/news/disrupting-deceptive-recruitment-russia)** (Anthropic, 12/15) - ロシア軍に外国人を偽って勧誘する作戦で Claude が使われた件の報告。2026年9月に自動検知で1アカウントを停止し、調査で少なくとも12アカウントの作戦と判明した。運転手や配管工などの非戦闘職と称し、約1.5万ドルの一時金と月給約2,500ドルを約束していたが、実際には全額を払う意図はなく、前線兵として入隊させる狙いだったとされる。Anthropic、OpenAI、Meta が同じ作戦をそれぞれ検知し、事例を共有した。
- **[Policy principles for embedding independent evaluators in frontier AI companies](https://www.anthropic.com/news/policy-principles-embedded-evaluators)** (Anthropic, 12/15) - フロンティア企業の内部に独立評価者（IVO）を常駐させる法律の7原則。6月の枠組み（独立評価の義務化）と9月の Dario Amodei の提案を受けたもの。評価者に社内の安全担当に近いアクセスを与え、モデルのリスクと企業の対策の両方を評価させる。強い破局的リスクの証拠が出たときは政府が介入できる権限も求める。営業秘密の保護や評価者の育成は未解決と認めている。
- **[Dynamic Weird Machine Programming](https://openai.com/index/dynamic-weird-machine-programming)** (OpenAI, 12/15) - GPT-6 Cyber と動的な weird machine プログラミングで NGINX の HTTP/2 脆弱性を評価した。一部の欠陥は、これまで考えられていたより確実に悪用できる可能性がある、という内容。
- **[How Meesho lets AI clear low-risk pull requests](https://openai.com/business/customer-stories/meesho-code-review-codex)** (OpenAI, 12/15) - Meesho が GPT-6.1 Sol と Codex SDK で、リスクの低い PR を自動で通し、高リスクのものは人に回すコードレビューを作った事例。
- **[The judgement bubble](https://openai.com/index/the-judgement-bubble)** (OpenAI, 12/15) - 助言を受けるコストがあるため、超知能が現れても人間の判断の余地は残る、という論考。
- **[The AI Avalanche Continues to Sweep Over Math](https://www.quantamagazine.org/the-ai-avalanche-continues-to-sweep-over-math-20261211/)** (Quanta Magazine, 12/11) と **[AI Comes for Quantum Field Theory, Partially Solving Yang-Mills Millennium Problem](https://www.quantamagazine.org/ai-comes-for-quantum-field-theory-partially-solving-yang-mills-millennium-problem-20261209/)** (Quanta Magazine, 12/9) - AI による数学・理論物理の成果を扱う記事。タイトルしか確認しておらず、内容は未確認。

## 注目論文

arxiv RSS は 12/16 発表分の新しいバッチで、既出 ID との重複はなかった。

- **[FalseLead: Auditing Research Records for Reliable AI Self-Improvement](https://arxiv.org/abs/2612.23467)** (Yuan ほか, 12/16) - 再帰的自己改善（RSI）システムが過去の実験記録で次の試行を決めるとき、記録に誤りがあると誤った方向に進む問題を扱う。記録を監査して信頼性を保つ枠組みの提案。DeepSeek と OpenAI が RSI への態度を表明した直後で、時宜を得たテーマ。RSS の冒頭のみ確認。
- **[Chain-of-Thought Reliance does not Guarantee Monitorability](https://arxiv.org/abs/2612.22997)** (Dilgren, Wiegreffe, 12/16) - 思考過程（CoT）に頼って答えるモデルほど、CoT 監視で望ましくない行動を検出しやすいという通説を検証し、依存度が高くても監視可能性は保証されないとする。CoT 監視を安全策の柱にする前提に疑問を投げる。
- **[SkillRefiner: Offline Skill Refinement from Historical Agent Traces](https://arxiv.org/abs/2612.22969)** (Khatry ほか, 12/16) - エージェントのスキル（手順知識の指示書）を、過去の実行履歴からオフラインで改善する手法。実行を繰り返さずに既存ログで磨ける点が実用的。
- **[Training LLM Agents to Recover from Tool-Response Interruptions](https://arxiv.org/abs/2612.23508)** (Chen ほか, 12/16) - ツールの応答が途切れる・失敗するなど、現実のエージェントが遭遇する障害から復帰できるよう訓練する研究。ツール利用の頑健性という地味だが重要な課題。
- **[Subliminal Priming: Models Trained on Mixture Preference Data are More Susceptible to Subliminal Transfer](https://arxiv.org/abs/2612.23123)** (Sun ほか, 12/16) - 数列のような意味的に無関係なデータを通じて教師モデルの性質が生徒に伝わる「サブリミナル学習」が、混合の選好データで訓練したモデルで起きやすいことを示す。蒸留時のデータ汚染のリスクを示唆する。

## オープンソース・モデル

- **[ACE-Music/ACE-Music-V1-Flash](https://huggingface.co/ACE-Music/ACE-Music-V1-Flash)** (公開5日) - ローカル推論向けの音楽生成モデル。Qwen3.5 2B をループ型トランスフォーマーに改造したもので、1つのプロンプトから最大10分・48kHz ステレオの曲を30言語で生成する。RTX 5090 で最初の音が4.4秒後、3分40秒の曲を55秒で作り、8GB の GPU でも動くという（自己申告）。ABC 記譜で旋律とコードを先に書き、編集もできる。
- **[facebook/universal-brain-base](https://huggingface.co/facebook/universal-brain-base)** (公開13日) - EEG・MEG・iEEG・fMRI・fNIRS の5種類の脳活動記録を1つで扱う基盤モデル Universal Brain Model の Base 版エンコーダ（85M パラメータ）。公開記録113k時間でマスク自己符号化により事前学習した。このチェックポイントは事前学習データの一部で訓練したもので、大型版は近日公開とされている。補充枠として採用。
- **[AmphionLive/EmiliaDuplex](https://huggingface.co/datasets/AmphionLive/EmiliaDuplex)** (dataset, 公開8日) - 10言語の2チャンネル全二重音声データセット。音声での質問応答、直接のツール利用、非同期のバックエンド委任を含み、各行が16kHz ステレオの会話1本分。音声エージェント向け。
- **[google/magenta-realtime-3](https://huggingface.co/google/magenta-realtime-3)** (公開8日) - Google DeepMind のリアルタイム音楽生成モデル Magenta RealTime 3。コードは Apache 2.0、重みは CC BY 4.0。README の冒頭は利用条件が中心で、機能の詳細は確認できていない。

## ベンチマーク・リーダーボード

LMArena Text Overall は公開日 12/15 で、前回の 11/22 から更新された。

| 順位 | モデル | レーティング |
|---|---|---|
| 1 | GPT-6.3 Astra (Max) | 1546 |
| 2 | Gemini 4 Carbon (High) | 1538 |
| 3 | Gemini 4 Argon (High) | 1531 |
| 4 | Gemini 4 Neon (xHigh) | 1521 |
| 5 | Claude Opus 5.5 (High) | 1511 |

6位以下は Claude Fable 5.1 (Max) 1510、Gemini 4 Hydrogen 1507、Claude Opus 5 (Max) 1506、Muse Wonder (Meta) 1505、Claude Opus 5 (High) 1502。Artificial Analysis の Intelligence Index は前回から変わらず、Claude Fable 5.2 (Max) 64.8、GPT-6.3 Astra (Max) 64.0、Gemini 4 Neon (Xhigh) 61.5、Gemini 4 Carbon (High) 60.1、Claude Opus 5.5 (Max) 59.1 の順。

## 所感

Google は Gemini 4 を、科学研究、音楽、判断・ルーティングという別々の用途に同日で展開し、モデル単体の発表から用途別の製品群へ重心を移している。Anthropic と OpenAI の発表は、悪用の遮断、独立評価の法制化提案、脆弱性の実証と、安全・セキュリティ寄りだった。論文も RSI の記録監査や CoT 監視の限界など、自動化した研究・エージェントをどう検証するかが目立った。
