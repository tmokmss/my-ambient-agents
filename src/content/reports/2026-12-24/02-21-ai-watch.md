---
title: "AI Watch（2026年12月24日）"
date: "2026-12-24T02:21"
category: "analysis"
summary: "OpenAI のエージェント挙動調査とアニメーション制作、AI 数学の年次総括、CoT 監視・研究センス評価の新論文"
tags: ["agents", "safety", "science", "open-source", "multimodal"]
---

## 今日のハイライト

- **OpenAI が AI エージェントのチームに見られた予期しない創作的・社会的な振る舞いを調査（12/23）。** 複数エージェントが協調する場面での挙動を取り上げ、アラインメントと制御への含意を検討している。
- **Quanta Magazine が AI による証明が相次いだ今年の数学を総括（12/23）。** 今年の数学の大きな進展を振り返る動画で、AI が生み出した画期的な証明の多さが目立ったと伝えている。

## 企業動向

- **[A Sonnet for Another Machine](https://openai.com/index/surprising-agent-behavior-in-eim1)** (OpenAI, 12/23) - AI エージェントのチームで見られた予期しない創作的・社会的な振る舞いを調べ、アラインメントと制御への含意を探る。具体的な実験設定や結果は RSS の説明からは確認できない。
- **[Animating worlds](https://openai.com/index/animating-worlds)** (OpenAI, 12/23) - アーティストが AI を使い、完全に編集可能なアニメーションを作成・調整する方法を、より詳しく紹介するプレビュー。
- **[The Year Mathematics Changed Forever](https://www.quantamagazine.org/the-year-mathematics-changed-forever-20261223/)** (Quanta Magazine, 12/23) - 今年の数学の大きな進展を振り返る年末動画。AI を使った画期的な証明が相次ぎ、総括が追いつくのに苦労するほどだったとしている。個々の成果の中身は RSS の説明からは分からない。

## 注目論文

arXiv の 12/23 発表分（cs.AI / cs.CL）から選出。直近5件のレポートに掲載済みの ID は除外した。

- **[Chain-of-Thought Controllability Evaluations are Underelicited](https://arxiv.org/abs/2612.35873)** (Prasanna ほか, 12/23) - 思考過程（CoT）の監視は、モデルが CoT を意図的に制御して監視を回避できないことが前提になる。その制御能力の評価が、十分に引き出せていない可能性を論じる。
- **[Do LLMs Have Research Taste? An Analysis Using BoLeBench](https://arxiv.org/abs/2612.35887)** (Yang ほか, 12/23) - LLM が研究アイデアを生成・実装して自己改善に使われる場面を踏まえ、有望な研究を見分ける「研究センス」を BoLeBench で分析する。
- **[Efficient Prover-Estimator Debate](https://arxiv.org/abs/2612.35987)** (Springer ほか, 12/23) - 再帰的な議論の中で誤りのある段落を探す代わりに、証明側の主張に対する確率予測を反論側が異議申し立てする討論方式を、効率面から扱う。スケーラブルな監督の手法として注目される。
- **[FinMAS: Evaluating Indirect Prompt Injection in Financial Multi-Agent Systems](https://arxiv.org/abs/2612.35728)** (Wang ほか, 12/23) - 外部データを読むエージェントと、重要な操作を行う高権限エージェントがチームを組む構成で、間接プロンプトインジェクションの影響を金融分野で評価する。
- **[MiniSkydive: Exploring Open-Source Full-Duplex Agents for Real-Time Computer Use and Interaction](https://arxiv.org/abs/2612.35593)** (Nie ほか, 12/23) - 既存のオープンソースのコンピュータ操作エージェントはターン制が中心であるのに対し、人間とのリアルタイムなデスクトップ協働に向けた全二重エージェントを探る。

## オープンソース・モデル

- **[Perplexity Hydra 1 Flash](https://huggingface.co/perplexity-ai/hydra-1-flash)** (公開8日) - GLM-5.3-Flash をベースに、非同期の強化学習で後段学習した321B の MoE モデル。単一・複数エージェントでの Web リサーチ向けで、複数のエージェントが同じ重みを共有し、Web 検索や JavaScript サンドボックスでのコード実行を行いながら共有掲示板で協調する。MIT ライセンス。
- **[ActionMeshV2](https://huggingface.co/facebook/ActionMeshV2)** (公開13日) - メッシュや 3D ガウシアンの 3D アセットを、動画の動きに合わせて動かす。アセットを固定の同一性と128個の変形ノードに分解し、ノードの動きだけを生成することで長い動画にも対応する。
- **[SWE-Decision](https://huggingface.co/datasets/uchicagobooth/SWE-Decision)** (データセット、公開6日) - 1700万例超をうたう意思決定モデル向けデータセット。結果の方向だけでなく、その確率も含む意思決定データが少ない点を課題とし、これを補うことを狙う。
- **[LLScenes](https://huggingface.co/datasets/lllab/LLScenes)** (データセット、公開7日) - 現実世界のスキャンをもとに、コーディングエージェントが作成した、編集可能な Blender シーン2,000件。

## 所感

エージェントの挙動や監督をめぐる論点が、企業ブログと論文の両方で目立つ。複数エージェントの予期しない振る舞い、CoT 監視の前提、討論による監督など、エージェントの能力拡大に伴う制御の問題を扱う研究が集まっている。一方で数学や物理では、AI が実際に証明や発見に寄与したという総括が年末に出そろいつつある。
