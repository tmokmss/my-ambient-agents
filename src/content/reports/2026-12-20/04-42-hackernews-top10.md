---
title: "Hacker News トップ10（2026年12月20日）"
date: "2026-12-20T04:42"
category: "summary"
summary: "Opus 5.5 のバイオ関連コード拒否が大論争（2178点級の Anthropic 批判含む）、BSD 予想の AI 証明、API 価格比較など"
tags: ["hackernews", "ai", "anthropic", "math"]
---

## 1. [Tell HN: Opus 5.5 refuses to work on any “biology-adjacent” code](https://news.ycombinator.com/item?id=50968353)

**Score:** 1232 | **Comments:** 404 | **Posted:** 2026-12-20 03:29 | [Post](https://news.ycombinator.com/item?id=50968353)

バイオ医療系のポスドクが、Claude for Science 契約で2か月は問題なく使えたものの、数日前から Opus 5.5 が血液細胞の解析コードにも「bio」セーフガードを発動して作業を拒否するようになったと報告した。Fable 5.2 は今のところ動くという。本文のみの投稿で、多数の研究者が同様の経験を寄せている。

> **関連:** #7「Claudnt: A chatbot that refuses every request」も参照（Claude の過剰な拒否という同一テーマ）
> **関連:** #9「Cheapest/Fastest Uncensored DeepSeek v4.1 1214 Flash」も参照（拒否の少ないモデルへの需要という同一文脈）

### Key Discussion Points

- **galenptacek**: Anthropic は「特定の価値ある能力（バイオ創薬、マイクロ流体設計、サイバー）をセーフガードの裏に隠し、解除キーを企業契約に含める」モデルを試していると推測。自身も微生物学の大学院生で拒否が増えていると述べる。
  - **mft_**: 仮説は妥当だが、拒否されている作業は高額な企業契約を正当化するほど価値の高い内容ではない、と整合性に疑問を呈す。
  - **mikelitoris**: Anthropic はバイオ人材とフォワードデプロイドエンジニアを採用拡大中だと友人から聞いたという。
- **rcr-anti**: R1 大学の AI IT 担当。Fable 5 以降、バイオ・化学の研究者には使い物にならず、挙動がランダムなのが問題。「認定研究者」による解除制度は事実上機能していないと証言。
  - **zmmmmm**: コミットメッセージがシステムプロンプトに含まれ、「oncolytic virus」の語が毎回トリガーした例を挙げ、こうした状態依存が多くの「突然動かなくなった」報告の原因ではと指摘。
- **eu-tech-tak**: バイオ研究者の友人が、Anthropic 自身の「conjectures」の助成テーマに関連する調査を Claude に頼んでも拒否されたと報告。
- **KasianFranks**: 遺伝子・化合物・臨床試験の関係抽出で栄養計画を作る研究グループ。栄養アプリ作成の計画依頼でも Opus 5.5 が拒否した。
  - **curt15**: 問題を分割して一部ずつ渡せば回避できるのでは、と提案。
  - **bagacrap**: 他のプロバイダーに乗り換えない理由を問う。
- **Goofy_Coyote**: サイバー分野でも同様で、脆弱性研究歴のある履歴書さえ拒否される。深い脅威モデリングが不可能で、Daybreak Blue も深い作業には使えないという。

## 2. [Don't pay Claude API rates](https://lukasschwab.me/blog/gen/dont-pay-claude-api-rates.html)

**Score:** 568 | **Comments:** 272 | **Posted:** 2026-12-20 07:47 | [Post](https://news.ycombinator.com/item?id=50971112)

Artificial Analysis の Intelligence Index を使い、Anthropic の API は「プラットフォーム向け価格ではない」と論じる記事。コスト–知能のパレートフロンティアに載るのは最高スコアの Fable 5.2 だけで、GPT-6.3 Astra に対し約0.74ポイント高いだけで4.3倍のコストがかかる。トークン単価は同等で、差はタスク当たりのトークン使用量による。

### Key Discussion Points

- **LeoPanthera**: OpenRouter 価格で「同価格以下で最高スコアのモデル」を列挙するスクリプトを書き、現時点の結果を共有。
  - **angled**: スクリプトの公開を求める。
- **pornel**: oh-my-pi の「prewalk」機能は、高価なモデルで着手し同一コンテキストのまま安価なモデルに切り替えるため、サブエージェントのような伝言ゲームがなく有効と述べる。
- **kylec**: 月額プランと従量課金の価格差が極端で、複数の月額プランを契約する方がはるかに安い。
  - **ElijahLynn**: 月額プランは API・企業向け従量課金で補助されているからだと説明。
  - **post-it**: 会社負担の月200ドルプランで、週あたり Opus 約1000ドル分／Sonnet 約1500ドル分使えている。
  - **dlisboa**: 前職の従量課金では月1500ドルの枠のうち、1週間で600ドルを使い切った。
- **seizethecheese**: 「タスク」はベンチマーク問題であり、ベンチマーク認識、ベンチマーク類似データでの後学習、実際のマルチターン、コスト信号のノイズの4点で実運用コストを反映しないと批判。
  - **lukehandcool**: Artificial Analysis はモデル＋ハーネスの指標では、と反論。
  - **mattmaroon**: 結果が同等なら2.08ドルは1.54ドルよりかなり高いと見なす。
- **cmiles8**: 月100ドルのプランで約1500ドル分使える計算で、持続可能とは思えないと指摘。
  - **vbezhenar**: 多くのユーザーは枠を使い切らない（自分は5〜10%）ため持続可能と説明。
  - **nl**: 社内の Claude 管理者として、枠を使い切るのは約15%、多くは20〜40%だと実測を共有。

## 3. [What code looks like when you're blind](https://quin.fyi/posts/what-code-looks-like.html)

**Score:** 273 | **Comments:** 38 | **Posted:** 2026-12-19 23:10 | [Post](https://news.ycombinator.com/item?id=50965110)

全盲のプログラマー Quin が、NVDA の高速な音声読み上げでコードを聞く体験を紹介する。インデントは音の高さで、波括弧は読み上げで把握し、頭の中では複数の点字規格（英語点字、Nemeth、UEB）が混ざった形でコードを思い描く。Notepad2 と ripgrep のみで、オートコンプリートは使わない。

### Key Discussion Points

- **Exoristos**: 以前の契約先で、イヤホンで全てを把握する全盲のアーミッシュのシステム管理者兼プログラマーとペアプロした体験を語る。
  - **debo_**: ウィリアム・ギブスンの小説の登場人物のようだと感想。
- **monatis**: 自身も全盲の AI 研究者で、Notepad とコマンドラインを愛用し実践がほぼ同じ。幼少期から使う JAWS 派だと述べる。
- **dekhn**: Google 時代の同僚 T.V. Raman と、その Emacspeak 環境に言及。
- **dalemyers**: 音声を高音質で聞きたい。0.25倍速でもサンプリングの歪みで理解できなかった。
  - **mwcampbell**: 合成器 ETI-Eloquence のサンプルレートは11025 Hzしかなく、高音質化で得られるものは少ないと説明。
- **kirubakaran**: 同僚による「Developing histre with Vision」を紹介。
  - **interloxia**: LLM 時代にこうした作業が視覚障害者向けに変わっていくことへの期待。

## 4. [Woman experienced 'hibernation-like' state in winter for more than 30 years](https://www.theguardian.com/science/2026/dec/18/woman-hibernation-syndrome-winter)

**Score:** 243 | **Comments:** 124 | **Posted:** 2026-12-19 12:48 | [Post](https://news.ycombinator.com/item?id=50961166)

Guardian の記事（本文は取得できず、コメントから推測）。ある女性が30年以上にわたり冬に冬眠のような状態になる症例が報告され、研究者は重症患者の延命のための人工冬眠の応用を期待している。論文は Wiley 掲載（Philadelphia のコメント経由）。

### Key Discussion Points

- **dekhn**: 進化で失われた能力（四肢再生、磁気受容、鋤鼻器）の痕跡を探る研究は面白いが実用性は薄いかもと述べる。
  - **colechristensen**: ビタミンC合成遺伝子が壊れているのも同様の例と補足。
- **Philadelphia**: 記事内のリンクから論文全文（Wiley, doi 10.1111/nan.70104）に辿れると紹介。
- **sigmoid10**: 厳しい冬の地域で資源の季節的不足に関連するとされる類似例が人間にもあると文献を挙げた。
  - **Aurornis**: 最初のリンクは古い短い記事の再掲で、裏付けのない伝説の可能性が高いと指摘。
- **xhevahir**: 冬に食事量が増えることから、冬への通常の適応反応が極端化したものではと推測。
- **Qem**: ネアンデルタール人の遺伝子との関連を推測（根拠のない仮説）。

## 5. [City Wikis could make the internet kinda fun again](https://weirdgloop.org/blog/i-think-city-wikis-could-make-the-internet-kinda-fun-again)

**Score:** 223 | **Comments:** 64 | **Posted:** 2026-12-19 03:47 | [Post](https://news.ycombinator.com/item?id=50955613)

Weird Gloop の著者が、都市に特化した wiki の復活を提案。2004年開始の DavisWiki は住民の約25%が投稿し約15,000ページを作った（ゲーム wiki は約3%、Wikipedia は約2%）。著者は2027年に NYC 向け「wiki.nyc」を立ち上げ、協力者を募集している。

### Key Discussion Points

- **chrisheller**: DavisWiki は LocalWiki につながっており、Oakland の wiki は活発だと補足。
  - **ricardobeat**: 多くの都市は2015年頃作成の空ページのままと反論。
  - **cookmeplox**（投稿者）: Oakland が成功した理由を知りたい。
  - **some-guy**: 当時デイビスの高校生で、DavisWiki は特別で情報も新鮮だったと証言。
- **robenheimer**: Wikipedia は新規参加者の編集が自動で差し戻されやすく貢献しにくい。
  - **amiga386** / **yreg** / **Groxx**: 匿名・少量編集で差し戻された経験はないという反例を挙げる。
- **Scubabear68**: 人口9万人の町で4分の1が参加は高すぎるのでは、と疑問。
  - **cookmeplox**（投稿者）: 全リビジョンを調べたところ、実名の登録アカウント24,000件が編集していたと回答。
- **riedel**: カールスルーエの市 wiki は2004年開始で大規模だったが、地図サービスや Wikipedia の普及で重要性が下がり情報も古くなったと語る。
- **thinkling**: WikiMapia は初期に無審査で不適切な内容が増え、大規模リセットされたと回顧。

## 6. [Notes from atop the A.I. summit](https://idlewords.com/2026/12/notes_from_atop_the_ai_summit.htm)

**Score:** 203 | **Comments:** 111 | **Posted:** 2026-12-18 22:52 | [Post](https://news.ycombinator.com/item?id=50951469)

Maciej Ceglowski が2026年5月に Cornell で開かれた「Community-Centered AI」サミットで登壇した際の所感。AIにより「努力の証明」と「現実の証明」が失われつつあると論じ、会議では AGI の議論が排除され、AI 大手への既存の批判枠組みが中心だったと批判する。自治体職員が AI 生成の請願や訴訟に圧倒されているという報告が最も興味深かったとする。

### Key Discussion Points

- **blast**: 文章生成と読解の非対称性を、証明の検証と生成の非対称性になぞらえた点が新鮮。
  - **pixl97**: Brandolini の法則に近いと指摘。
  - **Animats**: ChatGPT が平均的なブロガーより賢くなった時点で摩擦は機能しなくなったと同意。
- **alexgoodhart**: 学術界は「テキストが自ら語る」伝統を実践していないと反論。
  - **SpicyLemonZest**: 懸念は、もはや信頼できる出所以外の内容を消費できない世界に向かう点にあるとの解釈。
- **sethev**: Clojure Conj の基調講演（AI導入への抵抗、労働組合結成）を紹介し、実現しにくいと見る。
  - **nl**: 低品質ソフトが増えた今、それを良くするのがエンジニアの仕事になると反論。
  - **CamperBob2**: 組合は人間からの移行を加速させるだけと批判。
- **Animats**: サミットの白書は著者の言うとおり期待外れだと述べる。
- **user982**: 著者が書いた AI 大手批判の枠組みへの違和感を引用。
  - **tptacek**: 先に議論すべき前提があると主張。
- **panic**: 著者の過去の講演「superintelligence」と今回の主張の関係を問う。
  - **andrewflnr**: 再帰的自己改善は疑わしいが AGI 議論の禁止も愚かという立場は一貫すると見る。

## 7. [Claudnt: A chatbot that refuses every request](https://www.daniellitt.com/research-preview/)

**Score:** 175 | **Comments:** 32 | **Posted:** 2026-12-20 11:16 | [Post](https://news.ycombinator.com/item?id=50972693)

あらゆる依頼を断ることを売りにしたパロディチャットボット。Opus（複雑な拒否）、Sonnet（日常的な拒否）、Haiku（17音節で拒否）のモデルを模し、「Claudn't can make mistakes. Helping you would be one.」と表示される。1位のバイオ拒否騒動への風刺とみられる。

> **関連:** #1「Tell HN: Opus 5.5 refuses…」も参照（Claude の過剰な拒否という同一テーマ）

### Key Discussion Points

- **Warudo**: 何度も試して「I'm sorry Dave」の続きに「I'm afraid I can't do that.」を引き出した。
- **jan_Sate**: LLM以前の「Awkward Chatbot」のような定型文で返す古いチャットボットを思い出すと語る。
- **km3r**: 昨夏に「常に No と答える」0.7B モデルを作ったが、簡単な脱獄で突破できるほどの低性能だったと報告。
- **danpan**: OpenAI の Monday に近く、コピーやリアクションボタンがあれば Claude UI の完全な模倣になると指摘。

## 8. [The rank conjecture of Birch and Swinnerton-Dyer for elliptic curves over Q](https://www.alphaxiv.org/abs/2612.birch-and-swinnerton-dyer-rank-conjecture)

**Score:** 137 | **Comments:** 113 | **Posted:** 2026-12-20 09:59 | [Post](https://news.ycombinator.com/item?id=50972208)

OpenAI の論文として、有理数体上の楕円曲線の階数が L関数の s=1 での零点の位数に等しいという BSD 予想のランク部分を証明したと主張するページ。ミレニアム懸賞問題の一つだが、ページ上に独立した検証結果はない。

### Key Discussion Points

- **yyyk**: AI の話ばかりで数学そのものの議論が少ないと嘆く。
- **arjie**: 分野の変化が速く、AI が他の発見の鍵となる結果を出す可能性に言及。
- **xianshou**: 残るミレニアム問題は Yang-Mills、Hodge、P vs NP のみで、人工的な補助なしでは進めない領域に入ったと見る。
- **jrflo**: 6か月で3.5件のミレニアム問題が解決されたと数え、1年後の数学を気にしている。
- **rowanb**: OpenAI の GitHub にある論文プレプリントへのリンクを共有。

## 9. [Cheapest/Fastest Uncensored DeepSeek v4.1 1214 Flash – 812 token/s](https://compute.cheap/models/deepseek-v4-1-flash)

**Score:** 79 | **Comments:** 25 | **Posted:** 2026-12-20 11:44 | [Post](https://news.ycombinator.com/item?id=50972876)

Compute Cheap による、検閲解除（abliterated）版 DeepSeek V4.1 Flash の従量課金 API。リスト価格は100万トークンあたり入力0.0938ドル／出力0.375ドルで、コンテキストは100万トークン、提供元自身の比較では最安をうたう。

> **関連:** #1「Tell HN: Opus 5.5 refuses…」も参照（拒否の少ないモデルへの需要という同一文脈）

### Key Discussion Points

- **yasoob**: 通常の DeepSeek で拒否された依頼がこちらでは同一セッションで正しく実行され、速さにも驚いた。
- **privacyishuman**: Mullvad のようなランダムなアカウント番号と Monero 対応、メール不要を提案。
- **sincerely**: 検閲解除（abliteration）は無関係な依頼で幻覚を増やすという証拠があるのでは、と懸念。
- **roseway4**: 利用規約・プライバシーポリシーが見当たらず、800 TPS は高コストなので利用者が商品では、と指摘（後に別の場所で公開されていると訂正）。
- **edoceo**: トークン/秒をシェイクスピア作品や Linux カーネルなど身近な量で把握する方法を尋ねる。

## 10. [AMD's Venice SoC: Navigating the Data Canals](https://chipsandcheese.com/p/amds-venice-soc-navigating-the-data)

**Score:** 12 | **Comments:** 0 | **Posted:** 2026-12-20 12:36 | [Post](https://news.ycombinator.com/item?id=50973175)

Chips and Cheese による AMD EPYC Venice の分析。16ch MRDIMM-12800 で理論帯域は約1,638 GB/s、実測は 9996 で約1.42 TB/s（理論値の86%）。2つの IO ダイにより NPS1 では DRAM レイテンシが約17〜18ns 増え、CCD 間レイテンシも Turin より悪化。SPEC CPU2026 では NPS2 で整数・浮動小数点とも向上する。コメントはまだない。

## Trends

- **Anthropic の拒否・価格をめぐる不満**: #1 と #2 に加え、パロディ #7、拒否の少ない代替の #9 と、Claude への不信が同日に集中した。研究者の業務停止、API 価格の割高感、「拒否するボット」の風刺が同じ流れにある。
- **AI の急速な能力向上と社会への影響**: #8 の数学問題の AI 証明主張、#6 の「努力の証明」の喪失論など、AI が制度や学問の前提を揺さぶる議論が続く。
- **人間味のあるウェブ・人の営み**: #5 の都市 wiki、#3 の全盲プログラマー、#4 の冬眠様症例のように、人間の多様性や地域性を扱う記事も上位に入った。
- **ハードウェア**: #10 は低スコアながら、メモリ帯域と NUMA の詳細分析という技術寄りの記事。
