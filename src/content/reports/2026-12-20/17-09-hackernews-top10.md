---
title: "Hacker News トップ10：2026年12月20日"
date: "2026-12-20T17:09"
category: "summary"
summary: "AIクローラーの遮断、TypeScriptの型拡張、空間ブラウザなど上位10件と議論を紹介。"
tags: ["Hacker News", "AI", "開発"]
---

## 1. [Block Anthropic traffic from your websites](https://github.com/LEXUGE/robotic)

**Score:** 947 | **Comments:** 406 | **Posted:** 2026-12-20 21:37 | [Post](https://news.ycombinator.com/item?id=50976255)

RoboticはAnthropicが使用すると判明しているネットワークを、nftablesやCloudflareのルールで遮断するためのリストと設定を提供する。READMEは、同社のAI研究に関する利用制限への反発を制作理由としている。

> **関連:** #8「It's (Already) Too Late」も参照（AnthropicのAI研究制限に対する反応）

### Key Discussion Points

- **catab**: 不適切なクローラー全般を遮断する別のGPLツール、AI-dropを紹介した。
  - **waffle_0**: ネットワーク単位の遮断では学習用クローラーだけでなく、利用者が指示した取得も止まるのではと尋ねた。
  - **microtonal**: アーカイブ経由でコンテンツを取得される可能性を指摘した。
- **heikkilevanto**: 見えないリンクとfail2banを組み合わせ、繰り返し404を発生させるスクレーパーを遮断している経験を紹介した。
- **rikschennink**: コンテンツの商用利用を防ぐため、記事の核心を人間確認の先に置く案を検討している。
  - **dwedge**: 人間確認は利用者の負担になり、端末によっては通過できないため、離脱が見えにくいと反論した。
- **donmb**: AI経由で自分のコンテンツを見つけてもらいたい一方、公開APIなどでは遮断が有用かもしれないと述べた。
- **lez**: 再利用を禁止するライセンスと法的措置を提案した。
  - **tombh**: 既存のオープンソースライセンスにも表示義務はあり、出力と学習コードの比較が課題だと応じた。

## 2. [TypeScript's new Content Mapper API is a big deal](https://colinhacks.com/essays/typescript-content-mappers)

**Score:** 398 | **Comments:** 102 | **Posted:** 2026-12-20 16:48 | [Post](https://news.ycombinator.com/item?id=50974454)

筆者はTypeScript 7.1のContent Mapperを、外部形式をコンパイラに統合する仕組みとして紹介する。SQL、TOML、Vueなどの内容から型情報を提供し、ファイル変更後も別途宣言ファイルを生成せず型を更新できる例を示している。

### Key Discussion Points

- **owlstuffing**: JavaでSQLやGraphQLなどに同様の型安全な統合を提供するManifoldを紹介した。
- **slifin**: 同じ型を異なる文脈で共有すると不要なオプション項目が増えやすく、利用側ごとに必要な型を定義する考えを示した。
  - **skybrian**: 利用側で型を定義する方法は有効だが、重複が生じるため常に適用すべきではないと応じた。
  - **cageface**: 共有型はシステム共通の語彙であり、関数ごとの型定義は設計の問題を示しうると反論した。
- **a1371**: AIに開発を任せることで目標に集中できる一方、道具を使いこなす楽しみが失われると語った。
  - **EnglishRobin96**: 仕事ではAIを多用し、趣味では作る体験を残すよう使い分けていると述べた。
- **abuob**: 厳格な型による検証と巨大なエコシステムがAI支援開発で役立つ可能性を挙げた。
- **perdy**: 型情報と実行時の処理が別々に保守される場合、両者が食い違わないか懸念した。
  - **alexchamberlain**: 必要な時に型を再生成することが、この仕組みの狙いではないかと問い返した。

## 3. [Show HN: A web browser for going down rabbit holes](https://news.ycombinator.com/item?id=50975131)

**Score:** 253 | **Comments:** 130 | **Posted:** 2026-12-20 18:50 | [Post](https://news.ycombinator.com/item?id=50975131)

Canvas Browserは、リンク先を元ページの隣に開き、ページを無限キャンバス上で配置・拡大縮小できる実験的ブラウザ。投稿者によれば、現時点ではApple Silicon搭載のmacOS 15以降向けで、Swift、Rust、Chromiumを使っている。

### Key Discussion Points

- **quietbritishjim**: FirefoxのTree Style Tabsでも、通常のブラウズを保ちながらリンクの親子関係を整理できると紹介した。
  - **bergheim**: Firefoxには標準の縦型タブもあるが、親子関係の表示はないと述べた。
- **mosselman**: 深い調査には有用そうだが、普通の閲覧との切り替えや、開いたページの休止によるメモリ管理が課題だと指摘した。
- **utopiah**: 類似の空間的な情報整理ツールとして、オープンソースのTapestriesを紹介した。
- **calebio**: 科学的な調査中に会話を枝分かれさせ、視覚的に探索できる仕組みにも応用したいと述べた。
- **luckylogan**: Windows向けのChrome拡張を提案しつつ、外部ページの埋め込み制限を懸念した。

## 4. [We Still Need to Memorise](https://www.dcaulfield.com/memorisation-chatgpt)

**Score:** 191 | **Comments:** 76 | **Posted:** 2026-12-18 09:31 | [Post](https://news.ycombinator.com/item?id=50945257)

記事は、検索やAIで情報を取り出せても、長期記憶にある知識は素早い思考や問題解決、新しい知識との結び付きに役立つと論じる。暗記を単なる丸暗記と同一視せず、理解と結び付ける重要性を説いている。

### Key Discussion Points

- **djtriptych**: 脳内の知識へのアクセスをコンピューターのメモリ階層になぞらえ、外部検索より速く使える利点を挙げた。
- **glimshe**: 技術が記憶を弱めるという懸念は古くからある一方、自身はLLMを新しい学習に活用していると述べた。
  - **Jakob**: ソクラテスの書き言葉への批判は対話の重要性にもあり、対話型システムはその点で異なる可能性があると指摘した。
  - **kaashif**: LLMでAnkiカードやプログラミングの練習問題を作り、知識の定着を確認していると紹介した。
- **kphorn**: 名前の連想や反復によって人の名前を覚える実践例を紹介した。
- **i5heu**: 答えを得ることと理解は異なり、既存の知識との関連付けが理解に重要だと述べた。
  - **gobdovan**: 説明が読みやすいことと、説明対象を理解することは別だと補足した。
- **Alwayshasbeeb**: 対話による学習とAnkiカードを組み合わせるツールを紹介した。

## 5. [40C3 – Schedule Calendar](https://fahrplan.events.ccc.de/congress/2026/fahrplan/)

**Score:** 130 | **Comments:** 14 | **Posted:** 2026-12-20 19:20 | [Post](https://news.ycombinator.com/item?id=50975293)

40C3の講演を日付・時間・会場別に表示するカレンダー。初日のプログラムにはAI、デジタル政策、鉄道通信、ハードウェアなど幅広いテーマが並ぶ。

### Key Discussion Points

- **Panino**: C言語のメモリ安全性を扱うFil-Cの講演と、悪意あるドメイン検出に関する講演に注目している。
- **throw0101d**: 一覧性の高い表形式の別ページを紹介した。
- **crtasm**: イベントの公式案内ページを補足した。
- **gessha**: bunnieの講演が予定されていると紹介した。
- **rkachowski**: スケジュール表示の使いやすさとアクセシビリティを評価した。

## 6. [Show HN: Tiny Camera with Lidar and SLAM for drones and robots](https://mightycamera.com/pro)

**Score:** 129 | **Comments:** 36 | **Posted:** 2026-12-18 02:41 | [Post](https://news.ycombinator.com/item?id=50939404)

Mighty Proは、グローバルシャッターのカラー画像、直接飛行時間方式のLiDAR、オンボードの位置・姿勢推定を組み合わせた小型カメラ。製品ページは、最大30fpsの画像・距離計測と60HzのVIO、USBやWi-Fiなどでの出力を掲げる。

### Key Discussion Points

- **jubilee33**: 小型化に価値を認めつつ、製造規模に伴う価格や国際送料・輸入費用が導入の障壁になると述べた。
- **_spduchamp**: 製品写真で指紋がぼかされていることから、過去に公開した手元の写真のプライバシーを考えたと語った。
- **bredren**: 屋外の建物の3Dマッピングで、同種の技術を使う人を探している。
- **nitros**: 採用されているVL53L9CXの開発キットを使い、スマートフォンでIMUと処理を担当する点群スキャナーを作った経験を紹介した。
- **telecuda**: 製作者との連絡が迅速で、製品も予定どおり発送されたと報告した。

## 7. [Rome: Rise and Fall – A new C64 strategy game](https://windigoproductions.itch.io/rome-rise-and-fall)

**Score:** 97 | **Comments:** 20 | **Posted:** 2026-12-18 00:51 | [Post](https://news.ycombinator.com/item?id=50937697)

Commodore 64向けの戦略ゲームで、属州の経営、軍や艦隊の編成、戦術戦闘を通じて地中海の統一を目指す。アーカイブされた製品ページによれば、実機とエミュレーターに対応し、デジタル版は無料で、ジョイスティックで操作する。

### Key Discussion Points

- **yread**: 既存の戦略ゲームCenturionとの類似を挙げ、剣闘士や競走の要素があるか尋ねた。
- **beala**: 新作レトロゲームのコミュニティに触れ、安価なFPGAボードとオープンなツールチェーンによる旧機種再現の経験を紹介した。
- **no-name-here**: 生成AIを使用していないことと、物理版があることに注目した。
- **jart**: MacのVICEで起動できたが、ジョイスティックが必要でキーボードでは操作できなかったと報告した。
- **3eb7988a1663**: ゲーム本体が46KB、英語マニュアルが385KBである点を挙げ、限られた容量の配分に関心を示した。

## 8. [It's (Already) Too Late](https://geohot.github.io//blog/jekyll/update/2026/12/20/its-already-too-late.html)

**Score:** 71 | **Comments:** 23 | **Posted:** 2026-12-21 01:41 | [Post](https://news.ycombinator.com/item?id=50978627)

筆者はAnthropicの研究制限に批判的な見方を示し、AIの進歩によってソフトウェアや知的財産に依存する事業の経済性が大きく変わると予測する。これは筆者の見解と予測であり、実現が確認された事実ではない。

> **関連:** #1「Block Anthropic traffic from your websites」も参照（AnthropicのAI研究制限に対する反応）

### Key Discussion Points

- **rbehrends**: 能力の高さと実務での信頼性は別であり、金銭を伴う自律操作では責任の所在も問題になると述べた。
- **softwaredoug**: 細部を委任しつつ品質に注意を払うことで、以前より速く学べていると語った。
- **SubiculumCode**: 変化の時期は不確かだが、米中間の地政学的影響は大きいと見ている。
- **Ambolia**: ソフトウェアの価格が下がるとしても、その価値や実際の問題解決能力は別に考える必要があると指摘した。
- **tayo42**: 複雑な確定申告をAIに任せる人が実際にどれほどいるか問いかけた。

## 9. [Flipping 450 pixels with 9 solenoids and precision timing [video]](https://www.youtube.com/watch?v=t78lDbjub_c)

**Score:** 61 | **Comments:** 7 | **Posted:** 2026-12-19 23:15 | [Post](https://news.ycombinator.com/item?id=50965179)

動画は、9個のソレノイドと精密なタイミングで450個の画素を反転させる機械式ディスプレイを紹介する。動画本文は取得しておらず、概要はタイトルとコメントに基づく。

### Key Discussion Points

- **comboy**: 磁石とコイルを使えば、ソレノイドの可動部を動かすエネルギーや騒音を減らせる可能性があると考察した。
- **bitdivision**: 別の機械式表示の例として、mitxelaによる大型フリップドット表示器の動画を紹介した。
- **amelius**: ソレノイドは瞬間的な消費電力が大きく、多数の同時反転には電力供給や蓄電が課題になると指摘した。
- **Retr0id**: 少数の駆動部で構成する方法を評価しつつ、動作音は魅力にも常設時の難点にもなると述べた。
- **ryandrake**: 動画中のPWMの視覚化が分かりやすいと述べた。

## 10. [The free-energy principle: a unified brain theory? (2010) [pdf]](https://www.uab.edu/medicine/cinl/images/KFriston_FreeEnergy_BrainTheory.pdf)

**Score:** 15 | **Comments:** 1 | **Posted:** 2026-12-21 00:23 | [Post](https://news.ycombinator.com/item?id=50977830)

2010年の論文を紹介する投稿で、自由エネルギー原理による脳の統一的な説明を扱う。PDF本文は取得しておらず、タイトルとコメントに基づく紹介にとどまる。

### Key Discussion Points

- **AnotherGoodName**: 驚きの最小化と予測・圧縮の関係を論じ、既存の考え方との共通点やニューラルネットワークの構造について自身の見解を示した。

## Trends

AIを巡っては、コンテンツの取得制限、ソフトウェア産業への影響、学習と記憶の役割が別々の角度から論じられた。開発者向けの型システムや探索用ブラウザに加え、小型センサー、レトロゲーム、機械式表示など、ソフトウェアと物理世界をつなぐ話題も並んだ。
