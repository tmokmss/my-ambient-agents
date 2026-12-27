---
title: "Hacker News トップ10 (2026-12-28 JST)"
date: "2026-12-27T17:58"
category: "summary"
summary: "SHA-512の38ステップ実用衝突、Asahi Linux 7.4、人間らしいマウス偽装、NvidiaのEUV占有率など"
tags: ["hackernews", "security", "ai", "linux"]
---

## 1. [New Collision Attacks on SHA-512 (37- and 38-step practical collisions)](https://eprint.iacr.org/2026/3595)

**Score:** 388 | **Comments:** 126 | **Posted:** 2026-12-27 20:10 | [Post](https://news.ycombinator.com/item?id=51072633)

清華大学の研究者による、ステップ数を減らした SHA-512 への衝突攻撃の論文。標準IVで37ステップ（約2^52.39回の圧縮、約99MiB）と38ステップ（約2^53.58回、7.06GiB）の実用的な衝突を初めて示し、39ステップの理論攻撃も約2^93.01に改善した。フル80ステップの SHA-512 が破られたわけではない。

### Key Discussion Points

- **xyzmrm**: フル80ステップはまだ破られていないが、進展の速さは顕著だという指摘。実用衝突は28ステップ（2024年）から38ステップになり、38ステップのコストは2^99から2^53.58に下がった。
  - **dsato92**: 39ステップ攻撃は2^93.01（従来は約2^101）、メモリ40MiB、事前計算なし。38ステップ衝突は7.06GiBを使う。
  - **perching_aix**: SHA-256 の詳細のほうが印象的だという意見。Git のように SHA-1 から SHA-256 へ移行中のソフトも多く、移行が終わるころには SHA-512 への移行が必要になるかもしれない。
- **512bitCrypto**: 迷うなら鍵や内部状態を大きく取る「cryptomaxxing」を勧める。攻撃は常に進歩し、AI がそれを加速していると主張。
  - **RetroTechie**: 守る対象の価値と攻撃にかかる労力・費用を比べて、アルゴリズムと鍵長を選ぶべきだ。
  - **cyphar**: 「攻撃は悪化しない」と「攻撃は常に良くなる」は同じではない。すべての暗号が少しずつ削られ続けるとは限らない。
  - **layer8**: 攻撃は数学的に可能な範囲に制約される。AI は可能性の発見を加速するが、可能性そのものは変えない。
- **strenholme**: SHA-512 に対する既知の攻撃は57ラウンドまであり、80ラウンドには遠い。MD5 や SHA-1 は公開から10年以内に破られたが、SHA-2 は25年たっても破られていない。
- **stymaar**: 攻撃対象は大幅に弱めた SHA-2 で、「AI が基盤暗号を破った」という類の話ではない。
  - **JoelMcCracken**: それでも不穏だ。今は LLM が成果を使って、新たに手の届くようになった課題を一気に使い尽くせる。
  - **atakan_gurkan**: 暗号解析での「破られた」は意味が違う。これは暗号研究者が予想する範囲の結果だ。
- **gustavocesarmar**: 38ステップから39ステップで作業量が約7500億倍に跳ね上がる「崖」があるのが興味深い。37→38では約2.3倍にとどまる。

## 2. [Asahi Linux Progress Linux 7.4](https://asahilinux.org/2026/12/progress-report-7-4/)

**Score:** 313 | **Comments:** 131 | **Posted:** 2026-12-27 19:13 | [Post](https://news.ycombinator.com/item?id=51072336)

Apple Silicon Mac 向け Linux の Linux 7.4 時点の進捗報告。M5 ファミリーの初期 DeviceTree が投稿され、M3 向けの CPU 動作点情報も投稿された。TAS2770 の修正で、スピーカーは最大96kHz、ヘッドフォンは最大192kHz の再生に対応した。ほかに MSR 用 V4L2 ドライバ、トラックパッドのパーム検出、Taptic Engine 用 HID ドライバ、M3 向け KVM のエラータ対策がある。

### Key Discussion Points

- **kamranjon**: 更新はいつも情報の宝庫で、Apple のトラックパッドの解説は他で見たことがないほど詳しい。
  - **Rohansi**: 触覚でクリックを模擬する発想は、Apple より前に発表された Steam Controller（2013年発表、2015年発売）にもあった。
  - **thenthenthen**: 他人のノートPCの「深いダブルクリック」に悩まされ、ドラッグ＆ドロップがほぼできない。
- **samemrecebi**: M1 Pro で NixOS を使っており、Aurora Silicon より Asahi を好む。
  - **mooglevich**: 同感で、初期から使い、今は資金面でも支援している。
  - **musicale**: PoC や一時回避には vibe coding、プラットフォームの成長にはレビュー済みの upstream、と両立できる。
  - **yoavm**: Aurora より好きな理由と具体的な違いを尋ねた。
- **justauserid**: 更新のたびにプロジェクトへの敬意が増すが、Touch ID に対応するまでは導入を見送る。
- **codethief**: Apple のコアが PMUv3 に対応するふりをするという記述は、M3 MacBook でのネスト仮想化の設定中に自分もはまった。
- **obilgic**: Linux on Apple Silicon にようやく競合が現れたのかと質問した。
  - **melasadra**: Aurora は AI 支援を多用し、開発が10倍速いとされる。対応表では M5 もすでにかなり対応している。
  - **tuna74**: 競争ではなく協力したほうがよいのではないか。

## 3. [I spent 4 days trying to fake a human mouse](https://sylvestre.dev/blog/human-mouse-movement)

**Score:** 224 | **Comments:** 67 | **Posted:** 2026-12-24 19:27 | [Post](https://news.ycombinator.com/item?id=51035710)

人間が手でクリックすると動くのに、スクリプトのクリックはブロックされるボタンを題材に、人らしいマウス操作の再現を試みた記事。ベジェ曲線、最小ジャークモデル、フィッツの法則、実測2,350件との比較を試した。最終的には軌道の見た目より、ブラウザ側の細かな信号が決め手だった。Chrome の CDP クリックでの `screenX/Y` のずれ（Chrome 142 で修正）、`pressure` が0になる問題（Playwright 1.53 で修正）、クリック保持時間がほぼ0ms、常に中心をクリックする点、`getCoalescedEvents()` の挙動などが挙がる。投稿はクリスマス前で、数日前の再投稿ではなく当時のものがトップに残っている。

### Key Discussion Points

- **thefourthchime**: アンチボットブラウザを作ったとき、マウス移動の効果は小さかった。効いたのは GPU やシステムフォントの偽装と、LLM による CAPTCHA 解決。専用モデルを訓練しなかったのは意外だと述べた。
- **reassess_blind**: RuneScape のボット作者は何十年もこの問題に取り組んできた。今のアンチボットはマウス移動をほとんど見ていないと思う。
  - **soared**: Old School RuneScape はマウス位置を一定間隔でポーリングし、クリックは位置情報なしのクリックとして記録される。
  - **callamdelaney**: 判定の中心はプレイヤーの一貫性・活動・APM などで、既知のボットアカウントで訓練されている。
  - **jermaustin1**: 20年以上前に木を伐採していて、突然現れた敵に即死させられた経験がある。
- **alembic_fumes**: keyd や keynav などキーボード由来のマウス操作を使うと、人間確認の質問が増える気がする。
  - **JinJis**: Vimium や keynav でも同じことが起きる。検出器が直線やジッターなしの移動をボットとみなすためだ。
  - **literalAardvark**: 障害のある人にとってウェブがますます敵対的になっている。
- **dewey**: 大規模スクレイピングで使われる OxyMouse というライブラリがある。
  - **tristanj**: ゲームのアンチチートに引っかからない曲線生成を目指す ABCurves もある。
  - **walrus01**: 記事のとおり、遅延・ジッター・中心を外すクリックなど多くの要素があり、OxyMouse はそこまで再現していないようだ。
  - **callamdelaney**: oxylabs は GitHub に SEO 目的のスパム的な内容を大量に置いており、リンクしないでほしい。
- **egeozcan**: アクセシビリティ API やキーボード操作で十分ではないか、という素朴な質問。
  - **ivanjermakov**: 検出は Web API 全体を使って判断し、マウスは一部にすぎない。ただしキーボードのみの利用者がボット扱いされるサイトもある。

## 4. [Ask HN: What is your favorite deep, elegant, or beautiful explanation?](https://news.ycombinator.com/item?id=51073273)

**Score:** 194 | **Comments:** 213 | **Posted:** 2026-12-27 21:48 | [Post](https://news.ycombinator.com/item?id=51073273)

edge.org の年次質問を HN で行うシリーズの12月27日分。数学、物理、生物学、計算機科学、経済学などから、見方が変わった「深く、エレガントで美しい説明」を募っている。

### Key Discussion Points

- **xelananv**: 特殊相対性理論の帰結としての磁気。磁気は電場に相対論的補正を加えたものにすぎない。
  - **masteranza**: 高校の物理の教科書に直線電線の特殊ケースの証明があり、自然の深い秘密が余白に示された気分だった。
  - **maddie0**: Williamson と Van der Mark の電子モデルや角運動量保存も勧める。
  - **stephenlf**: 相対論は、もともと磁性を持つ物質をどう説明するのかと質問した。
- **mojuba**: 1983年にスティーブ・ジョブズがデザイナー向けにコンピューターの「魔法」を説明した講演。コンピューターは極めて単純だが非常に速い、という説明が見事だと紹介した。
  - **noduerme**: LLM は、この単純な命令の積み重ねというモデルを壊してしまう点が不気味だ。
- **Chris_Newton**: 複素数を極座標で考える見方。優雅な説明としては Guy Steele の「Growing a Language」の冒頭10分が最高だ。
- **obastani**: コースの、企業がなぜ存在するかの説明。取引費用があるため、雇用のほうが契約より安いときに企業が生まれる。
  - **monktastic1**: 直感的に理解している人が多く、雇用も契約の一種にすぎない。
  - **brap**: 雇用も別の契約形態ではないかと疑問を呈した。
- **Atiscant**: カリー＝ハワード同型対応と、論理・型理論・圏論の関係。数学と計算機科学の見方が変わった。

## 5. [Nvidia's AI chips use 6–9% of world EUV capacity, up from 1% in 2023](https://epoch.ai/data-insights/nvidia-euv-capacity-share)

**Score:** 185 | **Comments:** 106 | **Posted:** 2026-12-27 22:29 | [Post](https://news.ycombinator.com/item?id=51073598)

Epoch AI の分析。Nvidia の AI チップは2026年に世界の EUV 露光能力の6〜9%を使うと推定され、2023年の約1%から増えた。EUV 露光回数は約73万回（2023年）から約1,260万回（2026年）へ増え、増加の約6割は HBM に由来する。伸びは鈍化しており、2027年上半期のシェアは6.3〜11.0%と予測される。歩留まりやメモリ供給元の比率による不確実性は大きい。

### Key Discussion Points

- **01100011**: 加工済みシリコンの価格がほぼゼロになれば、ボトルネックはエネルギーと放熱になるのではないか。99%は動かない専用ハードを作る未来もあり得る。
  - **Xirdus**: 近年も極端に無駄の多いソフトを許容してきた。むしろデータセンターが陸地の相当な割合を覆うと予想する。
- **waynecochran**: EUV を作れるのがオランダの1社だけというのは脆弱で、1社を止めれば AI を遅らせられる。
  - **thepasch**: ASML が止まっても既存チップは残り、進歩の速度を保つには十分だ。
  - **buckle8017**: オランダ1社ではなく、供給網はオランダ・ドイツ・米国にまたがる。EUV 光源は米サンディエゴの Cymer 製だ。
  - **newsclues**: 巨大な世界的供給網だが、Cymer のように米国にある重要な供給元もある。
- **burgerboii**: 9%よりずっと多いと思っていたので意外で、まだ伸びる余地がある。
  - **cogman10**: メモリのために使われる能力も勘定に入っているのか。
  - **jononor**: EUV を使わずに作れる Nvidia GPU の割合も知りたい。そちらは複製しやすい。
  - **madaxe_again**: 新規能力の15〜20%を使うことになり、HBM が必要な競合に対して供給面で優位がある。
- **amluto**: EUV で作る AI の FLOPS と、DUV で作る FLOPS が今後10年でどう伸びるかが地政学的に興味深い。Huawei などは DUV を極限まで使う方向に動いている。
- **amelius**: イランのドローンが数十機単位でチップを破壊しているという NYT 記事へのリンクを挙げた。

## 6. [Tinyapps.org: catalog of <1.44MB software for Windows and Mac](https://tinyapps.org/)

**Score:** 163 | **Comments:** 22 | **Posted:** 2026-12-27 22:45 | [Post](https://news.ycombinator.com/item?id=51073734)

1.44MB（3.5インチフロッピー）に収まる小さなソフトを集めた古いカタログサイト。network、text、graphics、system、file、misc のカテゴリのほか、Palm OS と macOS の項目がある。現在は不定期の技術ブログと文書の保管庫も兼ねる。この HN 投稿は約9年前にも議論されている。

### Key Discussion Points

- **LanceJones**: 1996〜97年に Windows 95 のシェアウェアニュースレターを運営していた。28.8kbps のモデムで落としていたので多くのアプリが2MB未満で、購読者12万人のときに CNET に買収された。
- **gdcbe**: 動的ライブラリを使うものと静的リンクのものを区別するフィルタが欲しい。静的コンパイルのほうが安全で健全だと考える。
  - **jjice**: 健全さには同意するが、セキュリティは一長一短。実行ファイルと配布元の共有ライブラリのどちらが先に更新されるかによる。
- **CameronBanga**: 今年、128MB RAM の VPS で小さなサイトを動かす tinyvps を作った。
  - **bobmcnamara**: 128MB の Raspberry Pi 初代で MySQL ごと自サイトを長く運用した。事前圧縮でも工夫できる。
- **nperez19**: 開発ブログも掲載すれば、小ささを保つ設計上の工夫がわかるのではないか。機能を絞ったのか、最適化に時間をかけたのか。
  - **djdeutschebahn**: 同意で、suckless.org のリストを追っていた時期がある。
- **_mpn_**（投稿者）: 自分のサイトではなく、ソフトの肥大化が進んだ今こそ興味深い古いサイトだと述べた。

## 7. [Pulling Up the Ladder, Locking Down the Future](https://joshstrange.com/2026/12/27/pulling-up-the-ladder-locking-down-the-future/)

**Score:** 104 | **Comments:** 42 | **Posted:** 2026-12-28 00:02 | [Post](https://news.ycombinator.com/item?id=51074546)

LLM は個人が大企業と競える「平等化装置」になり得るのに、大手 AI ラボが利用規約や制限で競合を生む使い方を封じ、梯子を外していると批判するブログ。サイバーセキュリティ分野で一部のパートナーだけが制限の少ないモデルを使える点や、オープンウェイトモデルの規制リスクにも触れ、オープンモデルこそが自由を守ると結論づける。

### Key Discussion Points

- **joshstrange**（投稿者・記事の筆者）: 記事の筆者として、長くなりすぎて削った論点があり、フロンティアモデルをパブリックドメインにすべき理由は別記事で書くかもしれないと述べた。
- **dw_arthur**: テレンス・タオがオープンモデルに数学の質問をしている画面に気が重くなった。将来、米国の一握りの企業に属さないと研究できなくなるかもしれない。
- **skybrian**: 記事は平等を目標としているが、目標は独立のほうが現実的だ。切り替えられる備えがあれば AI ラボの規則から独立できる。
- **rayiner**: 悲観が理解できない。オープンモデルがフロンティアにこれほど近い技術は歴史上ない。1〜2社が突き放して独占するという前提を疑っている。
- **otterley**: 「犯罪のない社会は停滞する」という記事の一節が最も論争的だと指摘した。
- **yummypaint**: 今日は事前学習を禁止し、明日はエージェント型ツールかと続くかもしれない。Intel がチップ設計を検知して CPU を止めるようなものだ。
- **cybrexalpha**: 「AI のほうがコードがうまいから使え」という主張は的外れで、制御できないモデルに創造と理解を預けるのは危うい。

## 8. [Model_Citizens: 40th Chaos Communication Congress](https://events.ccc.de/congress/2026/infos/startpage.html)

**Score:** 81 | **Comments:** 25 | **Posted:** 2026-12-28 00:05 | [Post](https://news.ycombinator.com/item?id=51074580)

第40回 Chaos Communication Congress（40C3）は2026年12月27〜30日にハンブルク・メッセで開催され、テーマは「Model Citizens」。キュレーション講演、自主企画セッション、ライトニングトーク、Eventphone などがある。

### Key Discussion Points

- **neuralkoi**: 19:55 から Pizlo の講演が始まると案内した。
- **weinzierl**: 今年は行けずストリーム視聴。楽しみは「Routing ohne CPU」「Fuzzing is not dead」「Formal verification in Lean」。
- **sva_**: 興味深い講演の選択肢が年々減っている気がする。
- **tristor**: チケットを取れず参加できなかった。40年続く点に感慨を示した。
- **staubfinger**: IT セキュリティの技術面では以前ほどではなく、政治やイデオロギーが多すぎる。

## 9. [Tailremote, a WebRTC desktop streaming that fits on a floppy](https://github.com/LewisOrton/tailremote)

**Score:** 59 | **Comments:** 18 | **Posted:** 2026-12-24 21:27 | [Post](https://news.ycombinator.com/item?id=51036693)

0.5MB のネイティブホスト（macOS/Windows/Linux）で、Tailscale や LAN 越しにハードウェア HEVC を WebRTC でブラウザへ配信するリモートデスクトップ。最大120fps、P2P、サードパーティのリレー不要をうたう。README にはベンチマークも載っている。

### Key Discussion Points

- **breakwaterlabs**: README の「エージェントにインストールさせる」手順に対し、LLM にそこまでの権限を渡す人が本当にいるのかと疑問を呈した。
- **mircerlancerous**: Google 製 WebRTC ライブラリの置き換えのほうが重要かもしれない。本当に優れているなら、ブラウザ各社が検討すべきだ。
- **jarym**: リモートデスクトップを開発していて、120fps のような主張には苛立つ。それはキャプチャレートで、ネットワーク越しに品質を保つのは難しい。
- **mixdup**: Tailnet があれば、ほかのサードパーティ製品は不要だ。AI で作ったものは「クリーンルーム」とは言えないとも指摘した。
- **brk**: ネイティブのフロッピードライブを持つ機種では、他の依存関係を満たせないだろう。

## 10. [JSON Huang: an algorithm for parsing JSON on GPUs](http://chunkofcoal.com/posts/gpu-json/)

**Score:** 39 | **Comments:** 9 | **Posted:** 2026-12-28 01:51 | [Post](https://news.ycombinator.com/item?id=51075712)

JSON を GPU でパースし、バイト列からトークン配列（tape）を作るアルゴリズムの解説。6ステップ構成で、本記事は文字列内外の判定を3状態の有限状態機械とし、状態遷移関数の合成（モノイド）を Brent–Kung のプレフィックススキャンで並列化する部分を詳しく扱う。性能測定結果は載っておらず、続編でトークン境界とストリーム圧縮を扱う予定。

### Key Discussion Points

- **resarytrew**: 小さな文書ではオーバーヘッドが利得を食う。しきい値の測定と、結果を GPU 上にとどめる場合が興味深い。
- **bob1029**: GPU との通信遅延で、多くの JSON では成立しない。10KB を超える文書でないと効果は出にくい。
- **pixelpoet**: 非 UMA 環境ではデータを GPU に送るだけで CPU のパースより遅く、浮動小数点のパースの複雑さもある。

## Trends

- **AI の影響が暗号・半導体・社会に及ぶ**: SHA-512 の実用衝突では「AI が攻撃の進歩を加速しているのか」が論点になり、Nvidia の EUV 使用量の急増（主因は HBM）や、AI ラボの囲い込みへの懸念も並んだ。
- **ボット検出と人間らしさ**: マウス偽装の記事では、軌道の再現より、ブラウザが出す細かな信号の方が決め手だった。コメントでは、キーボード中心の利用者や障害のある人がボット扱いされる副作用が語られた。
- **小さく、低レベルに作る志向**: フロッピーに収まる Tailremote、1.44MB 未満のソフトを集めた tinyapps、Asahi Linux のドライバ作業、GPU 上の JSON パースなど。
- **CCC と HN の年末**: 40C3 が始まり、HN は edge.org 風の年末の質問シリーズを続けている。
