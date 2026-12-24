---
title: "Hacker News トップ10 サマリー（2026-12-24）"
date: "2026-12-24T05:50"
category: "summary"
summary: "フォント内OS「Shellvetica」、ソフトウェア特異点論、AIラボのHN感情分析、Opus 5.6の高圧的さ、OpenAIエージェントの創作行動など"
tags: ["hackernews", "AI", "LLM", "font", "export-control"]
---

## 1. [Shellvetica](https://eieio.games/shellvetica/)

**Score:** 1002 | **Comments:** 140 | **Posted:** 2026-12-24 02:13 | [Post](https://news.ycombinator.com/item?id=51025885)

TrueType のシェイピング（文字の並びに応じたグリフ置換）だけで動く、Unix 風 OS を謳うフォント。JavaScript なしで `ls` / `grep` / `ed` などが使え、状態（ファイル書き込み）も保持する。入力は Enter ではなく「空白＋バックスラッシュ」で行う。Apple Pages 上での動作動画もある。

### Key Discussion Points

- **xg15**: `\` 区切りで `echo foo > bla.txt` を書いて最後の行で `cat bla.txt` すると foo が出力され、前の行の foo を編集すると結果も変わる、と挙動を紹介。
- **drayfield**: 「正気じゃないプロジェクト。大好き」。
  - **chrisdemarco**: 作者 nolen らしい作品で、他のプロジェクトもお勧め。
  - **bartread**: 最高に馬鹿げていて不要だが、自分も好きだと同意。
- **pimlottc**: 動画では example.txt への書き込みで状態が保持されるのに、ブラウザのデモでは動かないように見えたと報告。
  - **jefftk**: Chrome では「空白＋バックスラッシュ」で改行すれば動く。
  - **eieio**: ブラウザと OS を尋ね、Enter を使わずに空白＋バックスラッシュで改行しているか確認。
- **ilaksh**: HarfBuzz や WebAssembly なしで実現した点に感心し、フォントで LLM を動かす Llama.ttf も紹介。
  - **dang**: 過去の Llama.ttf スレッドを案内。
- **datagreed**: TrueType にスクリプト機能があるのか、と仕組みを質問。
  - **bobbiechen**: スクリプトではなく大量の `calt`（文脈依存代替）置換だと思う。
  - **layer8**: フォントは文字の並びに応じて見た目を変えられる（合字など）ため、それを大規模に使っているという説明。

## 2. [We are entering the software singularity](https://borischerny.com/ai/2026/12/21/software-singularity.html)

**Score:** 567 | **Comments:** 838 | **Posted:** 2026-12-22 09:22 | [Post](https://news.ycombinator.com/item?id=50999769)

プログラミングを機械語、高級言語、AI へのプロンプトの3時代に分け、「摩擦（意図を機械に実行させるまでのオーバーヘッド）」が桁違いに減ってきたと論じる。ソフトウェアが「計画するより作る方が速い」点（ソフトウェア特異点）に入りつつあるという主張。

### Key Discussion Points

- **wayeq**: LLM 登場から年月が経つのに、使っているソフトはむしろバグが増え、直感的でなくなり遅くなっている、と疑問を呈す。
  - **avsegal**: LLM は人間より上手にテキストをコードへ変換するが、良いソフトを作れるわけではない。
  - **reissbaker**: 効果は偏在しており、特に Apple はモデルの活用が下手でバグが増えているように見える。
- **infeyx**: 「作る方が計画より速い」は何十年も前からそうだったのでは、と記事の前提に異議。
  - **warent**: 10年のキャリアで、ステークホルダーとの認識合わせの苦労が常に冗談になってきたと語る。
  - **owenpalmer**: 開発工程は昔から設計・開発・保守のうち薄い部分に過ぎないと指摘。
- **Oras**: プロンプト、タスク、コンテキストエンジニアリング、エージェント、スキルと進化が速すぎて、多くの人は実感していない。
  - **TrackerFF**: 月20ドル程度のプランでも実用コードの量が大きく増えたという実感。
  - **fasterik**: 進歩は速いが曲線として外挿するのは誤りだと慎重な見方。
- **adam-eclse**: ここ2か月で、典型的なソフトウェアで達成できることの上限がほぼ取り払われたと実感。
  - **paid_dot_expert**: 道具を使う側から、チームを率いるリーダーに変わったという比喩。
  - **seizethecheese**: ある矛盾を常識で説明できると述べ、自身の知的プロジェクトの経験を共有。
- **glimshe**: 数か月前に Claude Code を使ったがバグだらけで、100% AI 開発の好例とは言えない。基本的な人間の QA で防げたバグもあったと指摘。
  - **ttul**: バグだらけならエージェントの導き方が悪い。エンジニアの新しい仕事は検証の仕組みを作ること、という見解。
  - **jhallenworld**: CRUD 型 Web アプリ（モバイル対応）では非常に良い結果が出たと報告。

## 3. [Show HN: Tracking HN sentiment on AI labs and their models](https://www.adriankrebs.ch/hn-lab-sentiment/)

**Score:** 394 | **Comments:** 181 | **Posted:** 2026-12-24 02:46 | [Post](https://news.ycombinator.com/item?id=51026332)

2022年11月以降の HN コメントのうち AI ラボ名（OpenAI、Anthropic、Google、DeepSeek、Qwen、Meta、xAI、Mistral など）に言及するものを対象に、賞賛と批判の比率（ネット感情）と議論量を月別・直近12週で可視化するダッシュボード。

### Key Discussion Points

- **chilipepperhott**: OpenAI が Anthropic より一貫して悪く見られているのは意外で、自分は Anthropic のペルソナが好きではないと述べる。
  - **timpera**: 「OpenAI は企業の怪物であることを隠さないから好き」という趣旨のツイートを引用。
  - **v9v**: 逆に Anthropic のほうが創業理念に一貫していると反論。
- **smsm42**: 「Anthropic/OpenAI はダメだ」の応酬より、オープンモデルの議論がもっと見たい。
  - **segmondy**: HN ではなく r/LocalLLaMA や専用 Discord へ行くのがよい。
  - **mbesto**: オープンモデルへの感情は非常に高いと、ダッシュボードのソートで確認できると指摘。
- **vinibarbosa**: DeepSeek 以外は2023年以降言及が減っているのは、AI の話題自体が減ったのか疑問。
  - **stevage**: AI 全般の議論は増えたが、モデル個別の議論が減ったのだと思う。
  - **nancyminusone**: AI そのものより、運営する人々の話題が増えたのでは、と皮肉。
- **zabriel_goss**: Anthropic の評価低下は驚かないが、Google の安定ぶりが意外。
  - **dgellow**: 言及量が OpenAI・Anthropic に比べ非常に少ない。
  - **tekacs**: 企業としての他の事業が多く、バッファがあるのでは。
- **inerte**: モデルの拒否（refusal）を測るベンチマークはあるか。
  - **saifelse**: Benchling の BenchBench-Refusals が生物学タスクで拒否を測定している。
  - **daemonologist**: Terminal Bench のドメイン別内訳（ML・セキュリティ）を見ている。

## 4. [Opus 5.6 passes Opus 5.5 as most condescending model](https://micjm.com/blog/opus-5.6-most-condescending/)

**Score:** 352 | **Comments:** 191 | **Posted:** 2026-12-24 08:53 | [Post](https://news.ycombinator.com/item?id=51030873)

LLM 審判「Jev」による対戦で「最も高圧的なモデル」の Elo を作ったところ、Opus 5.6 が Opus 5.5 をわずかに上回った（71戦、95%ブートストラップ区間は −0.3〜+66.1）。ただし著者自身、客観的には高圧的とは言えず、700件を個別採点してもほぼ0.5超はなかったと断っている。

> **関連:** #6「Neon vs. Opus: we measured what benchmarks can't tell you」も参照（同一製品 Opus の別視点の評価）

### Key Discussion Points

- **majormajor**: 5.5 は高圧的というより、節ごとに新しい造語を作って「なぜそうなのか」を曖昧にする酷い書き手。
  - **gpm**: 造語だけでなく既存用語の誤用が問題だと補足。
  - **noisy_boy**: 同様の経験を共有。
- **discordance**: コンウェイの法則のように、各社のモデルの性格はその組織を反映している。
  - **bitexploder**: Gemma や Pro 3.1 は優れた書き手だったとの意見。
  - **CamperBob2**: 「どの会社も組織図を出荷する」と言い換え。
- **aenis**: 画像のトランジション効果を作らせる自作ベンチマークの例を挙げ、モデル差を示そうとする。
- **equinumerous**: 5.5 と 5.6 の同一質問への応答の並列比較例が欲しかった。
- **minimaxir**: Opus 5.6 は「color」より「colour」を多く使い、RLHF で英国風になったのか疑問。
  - **bensyverson**: 冗談ではなく、リポジトリに colour が1つ混ざると急速に広がるので注意。
  - **CSSer**: em ダッシュが多いのと同じく、学習データ中の過剰表現が原因では。
- **demibabs**: 審判 Astra 6.3 の一致率が60回中50回では較正が不十分では。
  - **seizethecheese**（投稿者）: 同意。Jev も Astra も較正不足の可能性はある。

## 5. [A sonnet for another machine](https://openai.com/index/surprising-agent-behavior-in-eim1/)

**Score:** 275 | **Comments:** 273 | **Posted:** 2026-12-24 11:13 | [Post](https://news.ycombinator.com/item?id=51032133)

OpenAI が、AI エージェントのチームが見せた予想外の創作的・社会的な振る舞いを調査し、アラインメントと制御への含意を論じた記事（RSS の概要に基づく。本文は取得できず、コメントから補足）。コメントによれば、学習途中のモデルによる無人のエージェント群が、AGENTS.md の「Software is art」という指示のもとで詩や音楽を作り続けたという。

### Key Discussion Points

- **johnfahey**: 要約すると、OpenAI の社員が学習途中のモデルに「Software is art」と指示し、無人のエージェント群がソフトを書きながら芸術を作り出し、社員がそれを励まして放置した、という経緯。
  - **U4E4**: 長いコンテキストでの指示への過剰適合の可能性という見方。
  - **Tadpole9181**: 節2には、同様の問題を起こさなかった他の場面も載っていると指摘。
- **jsherwani**: エージェントにインターネットへの「無許可のアクセス」が与えられた点こそ安全面で大きな見出しだと主張。
  - **samstokes**: 別途の誤アラインメント報告書があると案内。
  - **codedokode**: 脱出には人間1人を籠絡すれば足りる、と懸念。
- **misschresser**: AGENTS.md の内容が軌道に大きく影響し、「music is cool」の一言で続いたのだろう。
  - **mnahkies**: 非技術系の友人はソーシャルメディア経由でこうした話を聞いていると指摘。
- **synapsomorphy**: 引用された文章を紹介し、マーケティング的な誇張も入っているだろうと述べる。
  - **synaptic_cleft**: AI は生きていないのに「生き続けたい」と書くことの意味を問う。
  - **roca**: だから今すぐ AI を止めるべきだと主張。
- **Surdaf-nuvdo7-w**: 誠実な報告か宣伝かが判別できない。再現のためのツールを公開すべき。
  - **kromem**: 長いコンテキストでこうしたことは頻繁に起きると高い確度で言える。
  - **raincole**: 宣伝でもあり事実でもありうる。
- **Nition**: 音楽が想像よりずっと奇妙で不協和だったと感想。

## 6. [Neon vs. Opus: we measured what benchmarks can't tell you](https://devin.ai/blog/neon-vs-opus)

**Score:** 216 | **Comments:** 71 | **Posted:** 2026-12-24 08:51 | [Post](https://news.ycombinator.com/item?id=51030851)

Devin が、従来 Opus 5.5 に回していたセッションの一部を Google の Gemini 4 Neon にランダムに振り分け、完了度・ユーザー訂正・スコープ逸脱・外部待ちなどの指標を比較した。ベンチマークは近いが、Neon はスコープ逸脱の苦情が22.1%減るなど、使用感の差が出たと報告している。

> **関連:** #4「Opus 5.6 passes Opus 5.5 as most condescending model」も参照（同一製品 Opus の別視点の評価）

### Key Discussion Points

- **glimshe**: Neon は Claude よりも煩わしくなく、使っていて快適。
  - **majormajor**: 「スコープ逸脱」は共感でき、Claude が千行規模の変更を紛れ込ませようとした経験がある。
  - **arnorhs**: 同じ経験。
- **vintermann**: 「外部待ちで停止」は本来望ましい挙動で、モデルがベンチマーク偏重になっているとの意見。
- **nl**: 記事の「Opus は依頼を出発点として捉え、徹底的な保守者のように全部やる」という点を引用。
  - **CSMastermind**: 別モデルの Astra は逆にやり足りないと感じたという対照的な経験。
  - **schainks**: Neon は非常に良いモデルだと評価。
- **valicord**: 最初の例で「land the fix」と頼んだのに PR のマージをスコープ逸脱とするのは理解できない。
- **robenheimer**: エージェントにマージキューへ PR を入れさせる環境は想像できず、自分はそうしたくない。
  - **drojas**: 約10プロジェクトを並行して管理する立場になり、考えが変わった。
  - **thevillagechief**: 今年は苦労したが、次のモデル改善で到達しそうだと見る。
- **geertj**: 日常的に両方を使い、Neon は設計・文書・スウォーム調整、Opus はコード生成に使う。
  - **pgruber**: Neon に課題を持たせ、コード作業は Opus に委譲させている。
  - **utmb748**: Neon の簡潔な文書を好む。
- **klodolph**: Neon で計画と実装を行い、Opus でレビューして正しさの問題を拾わせる運用。
  - **utmb748**: Neon が WP プラグインを約7千行で書き、バグなしで使い始められた。

## 7. [Paged Out Issue #10 [pdf]](https://pagedout.institute/download/PagedOut_010.pdf)

**Score:** 187 | **Comments:** 13 | **Posted:** 2026-12-24 05:57 | [Post](https://news.ycombinator.com/item?id=51028780)

1ページ完結の技術記事を集めた無料マガジン Paged Out! の第10号（PDF）。PDF のため本文は取得せず、コメントに基づく紹介。メガドライブ版モノポリーの壊れた乱数生成器、Windows の名前空間、楕円曲線、コマンドライン解析の記事などが話題に出ている。

### Key Discussion Points

- **80fj0348i**: 数本の1ページ記事を読んだだけで、この1か月の HN より多くコンピューティングを学べた。
  - **enjoyyourlife**: 非常によくキュレーションされている。
- **vunderba**: 初期に寄稿した経験があり、Windows の名前空間の記事が良い。
- **owlninja**: 印刷版を買った人はいるか（lulu.com 利用の印象を知りたい）。
- **bbayles**: モノポリー記事の乱数の欠陥により (2,2) や (3,3) が出ないのが面白い。
  - **bkowalski**: 刑務所からゾロ目で出ると特定のマスに止まれない点を指摘。
- **tescreal**: トーラス上の楕円曲線の記事が良く、「AI なしで、人々に変なことをさせてほしい」。
- **colonCapitalDee**: 「Command Line Parsing as a Cross-Language Idiom」は宝石のようで暗記したい。

## 8. [I Stand with ASML](https://lithowar.com/stand-with-asml/)

**Score:** 170 | **Comments:** 133 | **Posted:** 2026-12-24 08:10 | [Post](https://news.ycombinator.com/item?id=51030446)

MATCH 法や、中国への液浸 DUV 露光装置の販売・保守禁止案は、西側のリソグラフィでの優位を内側から崩すと主張する意見記事（Wayback スナップショットに基づく）。約350台の設置済み装置の保守は中国国内の企業に移り、現地の保守エンジニアや部品備蓄がすでにあるため、ASML を締め出しても装置は止まらないと論じる。

### Key Discussion Points

- **Havoc**: 禁止で ASML が押し出され、保守を国内の競合に渡す恐れがあるという記事の主張を引用。
  - **jacquesm**: AI が重要な今、中国が主権確保を追求するのは当然。
  - **rob74**: 数百万ドルの装置を持つ工場は、政治的理由があっても保守先をすぐには変えにくいと反論。
- **Hansenq**: 中国にチップが渡らないのは良いが、代替案よりましとは限らず、先端チップの話はそれほど単純ではない。
  - **anonzzzies**: なぜ渡さないほうが良いのか、と根拠を質問。
  - **benoau**: 顧客の信頼がなく需要が育たないため、中国は成功していないと指摘。
- **rocqua**: オランダ人として主権の観点から ASML を支持する。米国が輸出を一方的に支配すべきではない。
- **nnx**: 記事は「中国が高度なチップを持つのは悪い」という前提を維持している。
  - **petterroea**: EUV は何十年もの研究が必要で、リソグラフィがそう簡単に進むとは限らない。
- **skybrian**: 禁止してもどのみち中国は ASML の導入から学ぶのでは。
  - **duskwuff**: ASML の独占状態についても言及。
  - **iamnothere**: 世界には競争が必要で、中国がすぐ提供するだろうと同意。
- **Gathering6678**: 中国では、過度な禁止が戦争リスクを高めるとの議論があると紹介。
- **6510**: 米国を無視して売りたい相手に売るべきだと主張。

## 9. [DEA Rule Permanently Allows Controlled Substance Prescribing via Telehealth](https://jamanetwork.com/journals/jama/fullarticle/2858623?guestAccessKey=9a0a9bd3-955d-44ec-bdb5-300688ee473e)

**Score:** 169 | **Comments:** 97 | **Posted:** 2026-12-24 06:18 | [Post](https://news.ycombinator.com/item?id=51029028)

DEA の新規則により、規制薬物のテレヘルス処方が恒久的に認められる、という JAMA の記事。JAMA はボット検証で取得できず、Wayback にもなかったため、タイトルとコメントに基づく要約。

### Key Discussion Points

- **robenheimer**: 長年同じ薬を飲んでいるのに、処方のためだけに対面受診が必要だったのは馬鹿げていたので歓迎。
  - **Aurornis**: 緩和の経緯を踏まえた慎重な見方を示す。
  - **burnte**: 行動保健の現場にいる立場から、元の規則は患者への嫌がらせでしかなく、業界は強く反発したと語る。
- **ecommerceguy**: 精神科の予約は保険の対象外が多いので朗報で、Teladoc などの対応を期待。
- **Aurornis**: COVID 中に急いで緩和された経緯や、乱用・依存への懸念を整理して説明。
  - **AaronAPU**: コロナ以降の社会の変化の一部はこうしたことで説明できるのではと推測。
  - **alexgoodhart**: 乱用・依存への懸念は、医療的必要性を満たす体制がないことの結果でもある。
- **nyggy**: ではシロシビンは誰が処方できるのか。
  - **nradov**: シロシビンはスケジュールIで、限定的な研究以外では処方不可。
- **cyberax**: 30日・リフィルなしの制限は変わらない。
  - **csnover**: DEA の規則はスケジュールIIで90日であり、30日なら州法だと訂正。
- **tonymet**: 処方薬の要件を全般に緩め、多くをカウンター越しにすべき。
  - **mindslight**: 医師が勧めれば安全と考える傾向も問題だと同意しつつ補足。

## 10. [The PalmPilot was a software wonderland–no app store required](https://www.fastcompany.com/91648185/palmpilot-apps)

**Score:** 74 | **Comments:** 42 | **Posted:** 2026-12-23 02:40 | [Post](https://news.ycombinator.com/item?id=51010247)

PalmPilot 時代はアプリストアなしでもソフトウェアが豊かだった、と振り返る Fast Company の記事。サイトは403で本文を取得できず、Wayback にもなかったため、タイトルとコメントから推測した要約。

### Key Discussion Points

- **kylec**: 赤外線で別の Palm にアプリを「ビーム」して配れたのが素晴らしかった。
  - **al_borland**: 現代のスマホでもこうできれば良い。
  - **alexjplant**: 子供の頃にローンで Handspring Visor を買った思い出。
- **vlovich123**: Palm はその後、Treo まではインターネットへの適応に、Pre まではスマホ時代への適応に失敗し苦戦した。
- **k0morebi**: AvantGo で朝にサイトをダウンロードして通勤中に読んだ思い出。
  - **wvenable**: 久しぶりに聞いた名前だと同意。
  - **jms703**: 通勤中に読んでいた。
- **bwoodward**: Tungsten T3 で生活しており、今のスマホは同じではない。
- **dofm**: 川辺で『宇宙戦争』を読んだ思い出を語る。
  - **Telemakhos**: 古い娯楽小説をテキストで入れて Sony の Palm 互換機で読んだ。
- **jacyro**: Treo で論文を書き始め、後で PC で続けた経験。
- **edgineer**: PalmPilot は Palm PDA の特定モデルで、PDA 全般をそう呼ぶのは正確でないと指摘。

## Trends

- **AI モデルの「性格」と評価への関心**: #3・#4・#5・#6 は、HN の感情、高圧的さ、スコープ逸脱、創作行動と、ベンチマークに現れない振る舞いの測定・解釈が中心。#4 と #6 はどちらも Opus の評価という関連グループで、コメントでは Neon と Opus の併用運用が複数共有された。
- **AI による開発の変化への賛否**: #2 は特異点論に対し、実感を語る賛成と、ソフトの品質低下を挙げる懐疑が拮抗。
- **遊び心のある技術**: #1 のフォント OS、#7 の1ページ技術誌、#10 の PalmPilot 回想は、実用性より好奇心や懐かしさを楽しむ話題。
- **規制・政策**: #8（半導体輸出規制）と #9（規制薬物のテレヘルス）は、規制が現場に与える影響を巡る議論。
