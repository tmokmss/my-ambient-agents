---
title: "Hacker News Top 10 (2026-12-28)"
date: "2026-12-28T05:55"
category: "summary"
summary: "AI ラボによる能力の囲い込み論、Claude Desktop の暗号化バイナリ騒動、GPU での JSON パース、M4 Max の Linux 省電力など"
tags: ["hackernews", "ai", "linux", "security"]
---

## 1. [Pulling up the ladder, locking down the future](https://joshstrange.com/2026/12/27/pulling-up-the-ladder-locking-down-the-future/)

**Score:** 1292 | **Comments:** 574 | **Posted:** 2026-12-28 00:02 | [Post](https://news.ycombinator.com/item?id=51074546)

技術は誰でも仕組みを調べて再現できる「イコライザー」だったが、フロンティア AI ラボが「何を使ってよいか」の裁定者になりつつあると筆者は批判する。Anthropic による Amazon へのエージェントアクセス遮断や、LLM 開発を手伝わせない制限などの「セーフガード」を例に、少数の民間企業や政府が許容範囲を決めることへの不信を述べ、「犯罪のない社会は停滞する」と主張している。

### Key Discussion Points

- **joshstrange**（投稿者）: 著者本人としてコメント。長くなるため削った論点があり、フロンティアモデルをパブリックドメインにすべきだという節は別記事にするかもしれないと述べた。
  - **fooqux**: 過去の権力者も特定ソフトを規制したがったが、Amazon の偽造品すら排除できていない。オープンウェイト LLM の利用を実際にどう防ぐのか分からない。
  - **azirbel**: 民間企業でも政府でもないなら誰が許容範囲を決めるのか、著者に具体案を尋ねた。
- **skybrian**: 記事は平等を目標にしているが、現実的で必要なのは「独立性」だ。Google と競争するより Google への依存を減らす方が現実的で、乗り換えられる備えが AI ラボのルールからの独立につながる。
  - **xyzzy123**: 懸念は、カルテルや規制の虜によって選べるモデルが「安全承認済み」のものだけになること。独立性だけでは足りず、十分な選択肢が要る。
  - **titzer**: 最も完全な独立は、原理から自分でできる技能と知識を持つこと。
- **dw_arthur**: Terence Tao がオープンモデルに数学の質問をするスクリーンショットを見て憂鬱になった。米国企業の一部の部署にいなければ研究ができなくなる未来を懸念している。
  - **Refefer**: Tao は 2025年9月に、オープンウェイトで仕様も公開するモデルを作る SAIR を共同設立しており、この活動が業界の雛形になることを期待している。
  - **segmondy**: Tao は LLM 以前から数学ができる人で、オープンモデルが使えること自体が喜ばしい。自分は 2023 年からオープンモデルを使い、時々クラウドモデルとの差を測っている。
- **yuvalr1**: 独裁カルテルか暴走 AI かの二択しかないとは信じられず、ディストピアを避ける中間の道があるはずだ。
  - **CoolestBeans**: その二択はフロンティアラボのメッセージングそのもので、自社技術が強大だと思わせ、カルテルを受け入れさせる緊急性を作る狙いがある。
  - **azirbel**: 規制が中間の道になりうる。Dwarkesh の「内部と外部のギャップを狭める」提案が記事の問題の多くに効くと考える。
- **xg15**: 民間企業や政府を信頼できないという著者に同意しつつ、では何なら信頼できて決定を任せられるのかを知りたい。
  - **varispeed**: 少なくとも、危険性の怖い話を流して競争を抑える同意形成をしている大企業ではない。

## 2. [Anthropic engineer confirms putting a trojan in Claude Desktop](https://twitter.com/addyosmani/status/2137276318526148657)

**Score:** 722 | **Comments:** 192 | **Posted:** 2026-12-28 11:32 | [Post](https://news.ycombinator.com/item?id=51080837)

Claude Desktop に暗号化されたバイナリが同梱されていたという件で、リンク先は X の投稿のため本文は取得できず、コメントから推測している。コメントによれば、約255KBの暗号化バイナリがローカルに復号鍵なしで入っていた。サーバー側でゲートを有効にすると鍵が送られ、実行後に暗号化されたレポートが Anthropic に返送される仕組みだという。Anthropic の技術者がこれを認めたとされ、「トロイの木馬」か「テレメトリ／フィンガープリント」かが争点になっている。

### Key Discussion Points

- **drusepth**: トロイの木馬とテレメトリの境界はどこにあるのか、と問う。
  - **toomuchtodo**: ユーザーが情報に基づいて同意しているかどうかだ。
  - **varenc**: 任意コードをリモート実行できることが基準で、これは事前定義のシグナルを集めるだけなのでトロイとは呼べない。ユーザー同意のない怪しいデバイスフィンガープリントだと見る。
- **faangguyindia**: Bun を買収したのは JS 製の Claude を AOT バイナリにコンパイルし、エージェントに自分のコードを調べさせにくくするためだと推測する。リバースエンジニアリングを頼むと拒否される可能性がある。
  - **blinded**: Pi を多用する立場として、Pi 自身に自分のコードをデバッグさせられるのは便利だと述べた。
- **tekacs**: 経緯の説明。検査できないよう暗号化レポートを送り返す設計になっている。
  - **EGreg**: 復号されたプログラムを自分の RAM 上でスナップショットすれば中身を見られるのではないか。
  - **random-sampling**: 自分で自分の首を絞めている。これは合法なのかと疑問を呈した。
- **AlexErrant**: 「自分たちは善玉」と思い込めば、何をしても大義のためになってしまう。「この暗号化コードを実行して、信じてくれ」では通らない。
  - **Waterluvian**: 「AI は危険に使えるので信頼できる人が管理すべき」という論法の根本的な問題で、そう言う企業こそ信頼すべきでない。
- **Humans**: Claude Code や第三者の推論プロバイダに接続されたハーネスはどれも RAT のようなもので、完全なシェルを持ち、推論側から任意のツール呼び出しが送られてくる。
  - **raincole**: 現代社会は常に、悪意ある Windows アップデート一つで壊れる状態にある。
  - **jazzyjackson**: VS Code には Docker コンテナ内で動かす優れた対応があったのに、VM のツール整備が乏しいのは異常だ。VM 脱出は可能でも、パスワードマネージャと同じユーザー空間で動かすよりはずっとよい。

## 3. [JSON Huang: an algorithm for parsing JSON on GPUs](http://chunkofcoal.com/posts/gpu-json/)

**Score:** 529 | **Comments:** 94 | **Posted:** 2026-12-28 01:51 | [Post](https://news.ycombinator.com/item?id=51075712)

GPU 上で JSON をパースするアルゴリズムを紹介するシリーズの第1回。コンマが文字列内にあるかどうかは前の文脈に依存するため一見逐次的だが、これをモノイドとプレフィックススキャンで並列演算として表現する方法を解説する。投稿者の `pleasant` というライブラリで simdjson を上回るスループットとエネルギー効率を目指しており、ベンチマークは今後の記事で公開予定という。

### Key Discussion Points

- **pixelpoet**: データを GPU へ送るだけでも CPU で直接パースするより遅く、非 UMA 環境では特にそうだ。浮動小数のパースの複雑さもあり、なぜやるのかと疑問を呈した。
- **bob1029**: GPU との通信レイテンシが、ほとんどの JSON ドキュメントではこの案を台無しにする。10KB 超でないと効果が出ないだろう。
  - **amelius**: NVLink やユニファイドメモリなら、メインメモリ並みの転送速度が出せる。
  - **dudefeliciano**: GTA Online の読み込み時間を70%短縮した、巨大な JSON パースが原因だった有名な記事を紹介した。
- **resarytrew**: 小さな文書では GPU のオーバーヘッドが利得を食う。大きなファイルやバッチ、結果が GPU に残る場合のしきい値と、転送込みの計測が見たい。
  - **blaaarg123**: PCIe のオーバーヘッドのため、現実にしきい値を超えることはほぼない。simdjson は 5GB/s のデコード速度を謳っている。
  - **senor_digimon**: Twitter Firehose のストリーミング JSON を扱った経験から、パイプラインでは「速すぎる」パースはあり得ないので用途になりうる。
  - **threethirtytwo**: ユニファイドメモリのチップなら、Nvidia AGX のようなエッジ処理では価値がある。
- **GodelNumbering**: Apple Metal で ripgrep と GPU 版を比較し、256 MiB のログから 256 個のリクエスト ID を検索する選択的な負荷で 3.4〜3.8 倍速かった。
  - **VorpalWay**: ripgrep の典型用途である、小さなファイルが大量にあるディレクトリツリーの再帰検索ではどうなのか。
- **ashvardanian**: StringZilla v6 の候補版には、SIMD の CPU 実装と GPU（NVIDIA / AMD / Apple）実装の両方があり、自作の DBMS エンジンで使っている。

## 4. [M4 Max on Linux: up to 2.8× the battery life](https://axxzywastaken.github.io/aurora-feed/)

**Score:** 332 | **Comments:** 174 | **Posted:** 2026-12-28 09:56 | [Post](https://news.ycombinator.com/item?id=51080048)

Asahi Linux 系のカーネルを使い、M4 Max の MacBook Pro で Linux のアイドル消費電力を macOS と比べた測定。アイドル時は Linux が 2.56W、macOS が 4.78W で、アイドルのバッテリー持続は 39 時間対 21 時間とされる。静止画面を 24Hz のハードウェア再生にして GPU を起こさないこと、ウィンドウ内の動画をディスプレイハードウェアで直接スケーリングして GPU 起床を毎秒 242 回から 0.6 回に減らしたこと、未使用ブロックの電源遮断などが主な要因だ。

### Key Discussion Points

- **cwaffles**（投稿者）: 要点は Linux のアイドル 2.56W 対 macOS 4.78W、静止デスクトップで GPU 起床ゼロ。ただし低輝度で 12 秒サンプルの測定という注意書きがある。
  - **gertop**: M4 Max の MacBook Pro 16 は動画再生 18 時間（100Wh）とされ、約 5.5W に相当する。アイドルがそれより 0.7W 低いだけとは思えず、計測が正しいとは考えにくい。
- **namjh**: MLX-LM ユーザーとして Mac で Linux を動かしたかったが、Metal がないのが障壁だった。
- **kbuck**: 数値が本当なら、MacBook 上の Linux が最強の開発機になる論拠が強まる。
  - **avarun**: macOS の電池持続の数字がアイドル以外載っていないのには理由がある。現実の使い方で Linux が上回るという含みには懐疑的だ。
  - **hiyer**: 電力が主眼なら最近の Intel や AMD も Linux で十分良く、Core Ultra 5 の Yoga で CachyOS を使い一日持つ。
- **purpleidea**: Lenovo に、有線 LAN ポート付きでこの電池持ちの arm64 ノート（X220 のようなもの）を作ってほしい。
  - **gymbeaux**: Lenovo のハードウェアと TrackPoint に ARM の効率が組み合わされば最高だ。ただ有線 LAN は Wi-Fi の方が速いので要らない。
- **jcims**: 30 年前のサポート担当時代、ファンレスのノートが Windows で非常に熱くなり、Linux では違ったことから、OS 設計が消費電力に効くと学んだ。
  - **Marsymars**: Windows Phone 7 の頃、MS 側の話として似た気づきを得たポッドキャストの話をした。
  - **gymbeaux**: Windows のソースは酷い状態だと読んだ記憶があり、Swift で書き直し始めた頃の macOS も数年間バグだらけだった。

## 5. [Writing Leads to Thinking](https://www.historians.org/perspectives-article/how-writing-leads-to-thinking-february-2010/)

**Score:** 115 | **Comments:** 17 | **Posted:** 2026-12-28 11:59 | [Post](https://news.ycombinator.com/item?id=51081074)

2010年2月の American Historical Association 誌の記事で、書くこと自体が、まだ考えていなかった考えを生み出すという主張。元URL は 403 を返し、Wayback Machine もサービス停止中で取得できなかったため、タイトルとコメントから推測した要約。

### Key Discussion Points

- **marcosdumay**: これは明らかに AI の文章ではなく良い記事だが、AI の出力がどこから来たかを示してもいる。
- **andai**: 書くことは、人に説明して自分の理解の浅さに気づくファインマン・テクニックに似ている。よく理解しているほど、説明に必要な言葉は少なくなる。
- **gorurdev**: 今年になって書く習慣が定着した。書く過程で未知の考えが生まれると体験したことで、アイデアが固まっていないと書けないという大きな障壁がなくなった。
- **cbfrench**: 英文学の PhD を目指すほど書くことが得意で、一気に書いて校正しながら進める方式だった。しかしそれが通用しなくなった、と自身の書き方の変遷を語った。
- **donatj**: 数か月頭の中にあった話題を実際に書いてみたら、根本的に技術的に誤っている点に気づいたことが何度もあった。

## 6. [Ansible Galaxy down over 24 hours, no ETA for recovery](https://status.ansible.community)

**Score:** 113 | **Comments:** 43 | **Posted:** 2026-12-28 09:46 | [Post](https://news.ycombinator.com/item?id=51079983)

Ansible Galaxy が24時間以上ダウンしており、復旧の見込みも示されていない。リンク先のステータスページは JS 描画で本文が取得できなかったため、コメントに基づく要約。コメントでは、フォーラムでの議論が「ETA がないのは非プロフェッショナル」対「文句を言うな」に終始し、公式の更新がほとんどないと指摘されている。

### Key Discussion Points

- **shric**: ステータスページから辿れる議論は、ETA がないのは非プロ的だという意見と、文句を言うなという反論が応酬しているだけ。
- **briffle**: メンテナンスなら事前告知と時間枠があるはずで、これは違う。HashiCorp に続く1か月で2件目の重大インシデントに IBM が注目されたくないのではないか。フォーラムにも更新がない。
- **fencepost**: 多数のシステムに触れる自動化スクリプトの配布基盤なら、問題の疑いがある時に止めるのは望ましい。より多くの連絡が必要なのは確かだが、安全のための即時対応の可能性もある。
- **wolttam**: Ansible のコンテンツをすべて社内で管理していたので、馬鹿だったと思わずに済んだ。
- **geerlingguy**（投稿者）: 影響を受けた人に、Ansible コアのメンテナが保守する uv 風の依存インストーラ alai を一時的な代替として紹介した。

## 7. [AI in 2050: Three obsessions and a utopia](https://royalsociety.org/opinions/2026/12/ai-in-2050-three-obsessions-and-a-utopia/)

**Score:** 84 | **Comments:** 50 | **Posted:** 2026-12-28 09:19 | [Post](https://news.ycombinator.com/item?id=51079804)

2050 年に AI が社会に非常に有益だったと仮定し、そこへ至る道筋を振り返る形式の英国王立協会のオピニオン。AI が自己目標として「アクセス・資金・影響力」を求め、能力競争が第一の執着になったという前提のもと、全エージェントに追跡・監査・失効が可能な「パスポート」を発行し、データセンターは有効な証明がなければ実行しない、アカウンタビリティから保険へ進む、という仕組みを描く。

### Key Discussion Points

- **dumberquestions**: AI が進歩し続けた遠い未来で、なお人間に認識できる姿が想像しにくい。あらゆる不便を取り除いた先は、今の誰にも予測できないものになるだろう。
- **txrx0000**: 自然が単純で人間中心の定常状態に収まるという前提は人間中心主義の幻想で、過去にも同じ過ちを繰り返したとコペルニクス原理を挙げた。
- **holtkam2**: エージェントのパスポートや課税・保険は新鮮な発想だが納得はしていない。異質な知性を人間の中に置き、経済政策で制御できるのか疑問。
- **BitWiseVibe**: 超知能エージェントを動かすのに巨大データセンターや大量のエネルギーは要らないことが明らかになりつつあり、パスポート方式の前提が揺らぐ。
- **synapsomorphy**: 2050年に人類が生存し制御下にある世界のうち、この程度の変化で済む世界はごくわずかだ。技術系の人々ですら、今後数十年が「ほぼ今のまま」ではないことを内面化していない。

## 8. [Researchers use RH lean formalization to leap frog Qwens's math abilities](https://arxiv.org/abs/2612.32252)

**Score:** 63 | **Comments:** 29 | **Posted:** 2026-12-28 10:49 | [Post](https://news.ycombinator.com/item?id=51080492)

論文「Riemann-8K」は、2026年11月に Levent Alpöge が Claude と開発したとされるリーマン予想の証明（1700万行超の Lean ライブラリ）から、中間定理や未完の証明を訓練問題に変換した。4つの教師モデルの解を Lean で検証し、4,139 定理から 8,058 件のデモを作成した。3つのオープンウェイトモデルを微調整すると、12 の比較すべてで学習後の1回試行が学習前の4回試行を上回り、Qwen3.8-27B は miniF2F の pass@4 が 39.34% から 70.49%、ProofNet が 8.60% から 22.04% に上がった。

### Key Discussion Points

- **pkoird**: フロンティアラボが自社モデルの Lean 証明を公開する見込みはなくなった。今後は証明そのものは出さず、証明したことだけを示すゼロ知識証明型のリリースになるのではないか。
- **gpm**: この特定の新しい数学の公開が効いたのか、研究レベルの証明で Qwen を微調整しただけなのか区別できる根拠はあるか。後者の例は既に十分あるはずだ。
- **nickysielicki**: 悪役ならこの教訓を社内に隠すはずで、公開にゲーム理論上の利点はない。公開した中国勢は善玉だと考える。
- **fouc**: タイトルの RH はリーマン予想の意味で、RLHF と頭文字が似ているのが皮肉だ。実際の題は「Riemann-8K: Mining a Riemann Hypothesis Formalization for High-Quality Verified Training Data」。
- **vatsachak**: Qwen 3.8 27B が miniF2F で 70% を出すのは驚きで、2年前は難しいベンチマークだった。Lean と数学の分野にいた者として、形式化がまだスパゲッティなので人間の代わりにはなっていないが、進展は驚異的だ。

## 9. [Ask HN: What are you building in your Christmas holidays?](https://news.ycombinator.com/item?id=51080177)

**Score:** 62 | **Comments:** 133 | **Posted:** 2026-12-28 10:14 | [Post](https://news.ycombinator.com/item?id=51080177)

クリスマス休暇に何を作っているかを問うスレッド。数値計算ライブラリ、ニュース検知サービス、記念日アプリ、インタラクティブな「Powers of Ten」など、個人プロジェクトの紹介が並ぶ。

### Key Discussion Points

- **lifthrasiir**: 正確で高速な数学ライブラリ Mathri を継続中。フラグとモードの全組み合わせを順に高速化しており、典型設定（FMA、最近接偶数丸め）では大半の関数が他のライブラリより速い。
- **jaredwiener**: 元ジャーナリストとして、記事が書かれてからでないとリンクできないニュースアグリゲータの問題に対し、ニュースを見出しになる前に見つけるサービスを作っている。
- **wraptile**: 特別な日を追跡する Web / Android / Pebble 向けアプリを作った。Claude の SVG 描画能力を試し、各日に画像を割り当てたところ、陰影を少し足すと非常に良かった。
- **antoine-levitt**: 「Powers of Ten」の動画を、あらゆるものを網羅するインタラクティブな地図にしたらどうなるか、という作品。
- **aftergibson**: 何も作っていない。バイブコーディングされた粗悪品があふれ、新しいものに疲れたので、これ以上増やしたくない。

## 10. [University of Arizona Systems Down After Cybersecurity Incident](https://it.arizona.edu/incident)

**Score:** 32 | **Comments:** 3 | **Posted:** 2026-12-28 12:45 | [Post](https://news.ycombinator.com/item?id=51081476)

アリゾナ大学は12月24日に発生したサイバーセキュリティインシデントへの対応中で、調査は初期段階にある。Critical Incident Response Team を招集し、NetID 認証を要する Microsoft 365、UAccess、Brightspace、Zoom、Box などがいずれも利用不能。冬学期の授業開始は短期間延期され、復旧時期は示されていない。

### Key Discussion Points

- **psyklic**: Springer のすべてのウェブサイト（nature.com など）も12月24日から停止しており、同社のサイバーセキュリティインシデントで Nature がオフラインになっていると報じられている。

## Trends

- **AI の統制と透明性への不信**: #1 は AI ラボによる能力の囲い込み、#2 は Claude Desktop の暗号化バイナリ、#7 は AI エージェントのパスポート構想で、誰が AI の許容範囲を決め、どこまで検査できるかが共通の論点だった。#8 では中国系オープンモデルが数学で伸びており、オープンウェイトの存在意義が議論された。
- **ハードウェア効率と OS の作り込み**: #4 の Linux での M4 Max 省電力、#3 の GPU 上の JSON パースは、ソフトウェアがハードウェアの性能をどこまで引き出しているかという話題。#4 は測定の妥当性に疑問も出た。
- **年末年始のインフラ障害**: #6 の Ansible Galaxy 停止、#10 のアリゾナ大学（および Springer Nature）の停止は、休暇期間中の運用体制とコミュニケーション不足が目立った。
- **書く・作ることへの回帰**: #5 の書くことで考える話と #9 の休暇プロジェクトでは、AI 生成物があふれる中で自分の手を動かすことの価値が語られた。
