---
title: "Hacker News Top 10 (2026-12-03 14:58 UTC)"
date: "2026-12-03T14:58"
category: "summary"
summary: "NSAのPQC即時移行勧告とCloudflareの2027年PQC化、AI殺傷連鎖、AI誇大宣伝批判など"
tags: ["hackernews", "post-quantum", "AI", "security"]
---

## 1. [NSA advises immediate transition to post-quantum cryptography](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)

**Score:** 2493 | **Comments:** 1202 | **Posted:** 2026-12-03 00:52 | [Post](https://news.ycombinator.com/item?id=50730738)

NSAが国家安全保障システムの所有者・ベンダーに耐量子暗号(PQC)への即時移行を勧告した。NSA 公式ページは取得できなかったため、HN 上の解説記事（Filippo Valsorda 氏のブログ）による要約: 256ビット楕円曲線（P-256、X25519、Ed25519など）は破られた、または弱体化している可能性があるとされ、移行先は ML-KEM / ML-DSA、鍵交換にはハイブリッド方式が挙げられている。一方で現時点の脅威が「直ちに広範囲に及ぶ」とまではされていない。

> **関連:** #4「Cloudflare will be fully post-quantum in 2027」も参照（同一の PQC 移行をめぐる動き）

### Key Discussion Points

- **RobinL**: 同日の別のプレスリリースでは「最近のSIの進歩は暗号に対する差し迫った広範な脅威ではない」とされており、勧告との温度差がある。
  - **ibejoeb**: 同じ発表内の「フロンティアSI企業が暗号システムに影響する発見を開示した」という記述と矛盾するように見えると指摘。
  - **giancarlostoro**: 企業や組織の移行には長い時間がかかるため、脅威が確定する前に勧告を出すのは合理的だと述べた。
  - **_tk_**: NSAは以前からPQC移行を推進しており、先週の暗号をめぐる噂を受けて政府内から声明を求められたのではないかと推測。
- **6thbit**: 「火のないところに煙は立たない」と見るべきだが、RSA/ECDSAの破綻を告げる文言ではなく「transition」という穏当な語が使われている。
  - **xnorswap**: 「SI」の用語論争ばかりでRSA/ECCが破られる可能性の含意が議論されていないと懸念。
  - **pjc50**: Dual_EC_DRBGのように、既に侵害された暗号へ誘導する試みではないかと警戒。
  - **pmontra**: 「store now, decrypt later」攻撃があるため、組織によっては今すぐ移行が必要。
- **thesz**: 2015年のNSAのPQC声明も文言とタイミングが不可解だと受け止められたという過去の分析を紹介。
- **bananaquant**: 技術的詳細がなく、根拠は「将来破られる経路が見える」ことだけに見える。
  - **GTP**: 同じ不確実性はPQCにも当てはまるのではと反論。
  - **shusaku**: 広く使われる現行方式の一般的な弱点より、PQC側の弱点の方が可能性が高いのでは、と疑問。
  - **233mhz**: 各国の機関は既に通信を収集し続けており、新しい話ではないのでは。
- **CSMastermind**: CloudflareのCEOが「無視するな、大事だ、詳細はまだ話せない」と投稿したことを紹介。
  - **DavidPiper**: 銀行は他の保護策があるから大丈夫という論調に疑問を呈した。
  - **Taek**: CEOではなくBoneh氏やdjb氏など、より信頼できる専門家の見解を聞きたい。
  - **josalhor**: RSAとECの両方が破られるなら、P=BQPやP=NP、古典版Shor級の何かが必要で、事態はもっと大きいはずと推測。

## 2. [Stop It. Just Stop It](https://www.science.org/content/blog-post/stop-it-just-stop-it)

**Score:** 633 | **Comments:** 306 | **Posted:** 2026-12-03 21:40 | [Post](https://news.ycombinator.com/item?id=50744748)

science.org の記事は取得できず（Wayback にも本文なし）、コメントからの推測による要約。AI企業などが「X年で癌を治す」といった大言壮語を繰り返すのをやめ、実際に成果を出すことに注力すべきだと訴える Science 誌のブログ記事とみられる。

### Key Discussion Points

- **OtherShrezzing**: 結核は70年前から安価な治療法があるのに昨年110万人が死んだ。新薬の開発は病気を過去のものにする過程の小さな一環にすぎない。
  - **wraptile**: 強力なAIは新薬だけでなく新しい投与法なども生み、分野全体に複利的に効くので、主張もそこまで荒唐無稽ではないかもしれない。
  - **leonidasrup**: マラリアも同様の貧困病である。
  - **danso**: ボーローグが飢餓を事実上解決したが、根本問題は収量だけではなかったという類似例。
- **Misdicorl**: 純粋数学やソフトウェアはコンパイラ出力などのフィードバックループをLLMが直接見られるから強いが、生物医学の律速は被験者での試験と結果取得にある。
  - **afr0ck**: AI・情報系の人材が生物医学に入り手法を加速すべき。
  - **win311fwg**: だからこそ「人間エミュレータ」を作れるという期待があるが、経営者はそれを公には語らない。
- **abixb**: 以前は真剣だった組織や人物が使う扇情的な見出しの頻度を指標化できそうだと提案。
  - **nyeah**: ガルブレイスが小説で「非合理的期待指数」を半ば冗談で提案していた。
  - **impendia**: 「formerly」の根拠を問い、Aaronsonの信頼性が失われたとする理由を尋ねた。
- **duckqlz**: 「X年でYを治す」は資金集めにすぎず、著者の前提には無理があるという反論。
  - **solyin**: 「十分に精査」とは何を指すのかと疑問。
  - **techpression**: 分野を知らない人が解決すると言うなら、実際に成果で示すべきで、手元にあるのがマーケティングだけなのが問題。
- **red_admiral**: 「癌を治す」件について、知能は主要なボトルネックではないとする記事を紹介。

## 3. [Anatomy of an AI Kill Chain](https://ai-killchain.airwars.org)

**Score:** 360 | **Comments:** 263 | **Posted:** 2026-12-03 17:18 | [Post](https://news.ycombinator.com/item?id=50742477)

Airwarsによるスクロール型のインタラクティブ解説。軍事AIを、センサー/データ、監視、情報・識別、目標選定、攻撃、攻撃後評価の6段階に分けた架空かつ単純化した事例で示し、人間の監督と説明責任が薄れ、速度優先で致命的な誤りが起きうると警告する。物語は架空だが、技術はウクライナ・ガザ・イランなどで実際に使われているとされる。

### Key Discussion Points

- **xXSLAYERXx**: 1983年にミサイル警報を疑ったペトロフ氏の判断をAIが下していたらどうなったか。
  - **sandworm101**: AIも全変数が与えられれば警報を無視した可能性はある。ペトロフは預言者ではなく、多くの変数を考慮した合理的な人物だった。
  - **codybontecou**: チェルノブイリ風のドラマ化を望むと反応。
  - **luismedel**: 結果に直接関わり恐怖を感じることが判断に影響するが、微調整ではそれを再現できない。
- **s08148692**: AIが誤って民間人を殺すこと自体より、別の点を懸念すべきだという少数意見。
  - **moolcool**: 1979年のIBMの「コンピュータは責任を負えないので管理判断をしてはならない」という言葉を引き、現代は前半だけを利点と見ていると指摘。
  - **bko**: 知能を足せば精度が上がるはずだと、Palmer Luckeyの発言を引用して主張。
  - **adrianN**: 責任は必ず人間が負うべきで、自動化に責任を押し付けてはならない。
- **floodle**: 民間人の死ばかりを強調するのは兵士の命を軽んじることにならないか、と疑問。
  - **mmustapic**: 戦争の目的は相手を降伏させることで、指揮するのも兵士。
  - **scotty79**: 最初に道徳的な軍は、死に寄与した兵士全員を訴追する軍になる。
  - **akoboldfrying**: 昨日まで民間人だった徴集兵の例を挙げて賛同。
- **FinnKuhn**: 最悪のシナリオは、各段階でAIが誤りを重ねる前提に依存している。
  - **EdwardDiego**: 代替手段は絨毯爆撃だという主張は偽の二分法だと反論。
  - **Luker88**: イランで学校が爆撃された件や、空の公園に誘導爆弾が落ちた例があるのに、理論上の話とされている点を指摘。
- **aiisahik**: これは「AIが殺害を決めた」話ではなく、各段階に人間の判断があり、人間は誤差を知っていたはずだ。

## 4. [Cloudflare will be fully post-quantum in 2027](https://blog.cloudflare.com/project-quantum-leap/)

**Score:** 285 | **Comments:** 163 | **Posted:** 2026-12-03 21:26 | [Post](https://news.ycombinator.com/item?id=50744609)

Cloudflareは完全PQC移行の目標を2029年から2027年に前倒しした。AIを活用した研究の進展でリスクが高まったためで、現在ブラウザ接続の73%はPQC化済みだが証明書認証は従来方式のまま。2027年第1四半期にPQC対応のMerkle Tree Certificatesの発行を始め、同年中に全製品と社内基盤をPQC化し、重要ベンダーにも要求する。顧客には追加費用なしで提供される。

> **関連:** #1「NSA advises immediate transition to post-quantum cryptography」も参照（同一の PQC 移行をめぐる動き）

### Key Discussion Points

- **frostbyte64**: NSAとIETFが弱い暗号の標準化を買えるのかを論じたD. J. Bernsteinの記事を、健全な懐疑のために紹介。
  - **cobychapple**: 投稿はCurve25519の考案者によるもので一読の価値がある。
  - **murfalo**: 独立した投稿にするべきだと賛同。
  - **fer**: 必読だと同意。
- **neuwirth**: 取り組みは評価するが、Cloudflareを使わない側は自分で動く必要があり、マーケティング材料にすべきではない。
  - **goalieca**: Cloudflare利用でもオリジンへの接続を安全にする必要がある。
- **frays**: CloudflareのCEOが「RSAや楕円曲線を使うものはすべて侵害されたとみなせ」と述べたと紹介。
  - **DebtDeflation**: 古典的な新手法なのか量子ブレイクスルーなのか、区別が曖昧にされている。
  - **tekla**: CEOはその主張を半ば撤回した、とする投稿を紹介。
- **xinayder**: PQC推進に関するロビー活動や資金の影響が気になる。
  - **jgrahamc**: Cloudflareは誰からもロビーされておらず、元CTOとして量子コンピュータの脅威を理由に取り組みを始めた。
  - **rkozik1989**: 好機を利用するのは人の性で、組織的な動きではないのでは。
- **deskamess**: 証明書発行の観点で、Let's EncryptがMTCを発行できない理由はあるのか。

## 5. [Show HN: misa77 – Up to 3x faster decompression than zstd, with better ratios](https://github.com/welcome-to-the-sunny-side/misa77/tree/main)

**Score:** 134 | **Comments:** 41 | **Posted:** 2026-12-03 17:07 | [Post](https://news.ycombinator.com/item?id=50742379)

「一度書いて何度も読む」用途向けのLZ系圧縮器。単一スレッドのメモリ内で極めて高い展開速度を狙い、LZ4/zstd級の比率のレベルでは約2倍速く展開できるとREADMEにある。トレードオフは圧縮が遅いことで、圧縮中のメモリは入力サイズによらず一定、壊れた入力でも安全に終了する。

### Key Discussion Points

- **orlp**: 自分もzstdより最大6倍速く展開でき、比率と圧縮速度が同程度の圧縮器を開発中だが、圧縮速度ではmisa77が劣る場面があると述べた。
- **weitendorf**: 直近でbrotliを5〜10倍高速化できた。最適化されていないことで無駄になるストレージや帯域が多い。
- **powturbo**: 日次のマルチプラットフォームベンチマークをTurboBenchで公開している。
- **iagiagiag**: 200文字未満の小さなメッセージを数十億件圧縮する用途で、辞書を使って対応できるか質問（現状はzstdで約1:3）。
- **ramon156**: ベンチマークは検証可能でREADMEも明確で、AIの良い使い方だと称賛。

## 6. [Workers' share of economic pie has slid to less than 50%](https://www.wsj.com/economy/jobs/american-workers-gross-domestic-income-73176236)

**Score:** 114 | **Comments:** 71 | **Posted:** 2026-12-03 22:25 | [Post](https://news.ycombinator.com/item?id=50745275)

WSJの記事（ペイウォールで本文未取得）。タイトルとコメントからの推測として、米国の国内総所得に占める労働者の取り分が50%を下回ったと報じている。

### Key Discussion Points

- **siliconc0w**: 自社株買いの禁止、給与税の撤廃、キャピタルゲインを所得並みに課税、中央値の1000%超の役員報酬への課税を提案。
- **jscoto**: AIでさらに悪化し、かつて高給だった職が崩れる可能性がある。
- **dabinat**: AIは有益だが、富裕層への大きな贈り物でもある。
- **scotty79**: 人々の主な役割は労働者ではなく消費者で、必要なのは仕事ではなくお金だ。
- **Buttons840**: 労働所得の税率がキャピタルゲインより高いのに経済理論上の根拠はなく、資金を動かす側を優遇している。

## 7. [All Software Sucks](https://harmful.cat-v.org/software/)

**Score:** 63 | **Comments:** 49 | **Posted:** 2026-12-03 22:16 | [Post](https://news.ycombinator.com/item?id=50745164)

cat-v.org の「harmful stuff」サイトのソフトウェア項目（Wayback スナップショットを参照）。GCC、GNU、OOプログラミング、C++、Java、XML、SVN、GNOME などのカテゴリ別に有害とみなすソフトウェアの意見集で、Plan 9/suckless 系の価値観が背景にある。

### Key Discussion Points

- **elcritch**: この種のsuckless系リストは単純さと信頼性や品質を混同し、ノスタルジーも混ざっている。
- **primroot**: 著者(uriel)についてPlan 9 wikiのページを紹介した。
- **rykam**: ソフトウェアが「suck」とは具体的に何を意味するのか、複雑さと多様なエッジケースの中で客観的な尺度を問う。
- **myaccountonhn**: リスト中のndbはプレーンテキストを束ねてテーブルにする、古いGraphQLのような面白いツールだ。
- **zug_zug**: 低レベル技術についての個人の意見の羅列で、なぜ上がったのか分からない（C++がCより良い？SVGがPostScriptより悪い？など）。

## 8. [Show HN: HyScribe – A drop-in replacement for WordPress, written in Rust](https://github.com/hyscaler/HyScribe)

**Score:** 48 | **Comments:** 34 | **Posted:** 2026-12-03 21:28 | [Post](https://news.ycombinator.com/item?id=50744619)

既存のWordPressのDBとwp-contentにバイナリを向けるだけで動くとうたうRust製のWordPress代替（AGPL-3.0）。

### Key Discussion Points

- **bovermyer**（投稿者ではない）: ドロップイン代替ではなく移行ツールにしなかった理由は？ プラグインが核心機能に使われるので経路が見えない。
- **pier25**: 80%超のWPサイトは静的サイトの方がずっと良い。
- **monkey_monkey**: WPコアは最も小さな部分で、重要なのはプラグイン生態系だ。
- **Sid_Lmao**（投稿者）: 自分とチームによる初期段階のビルドなので、試してほしい。
- **baalimago**: PostgreSQLに対応しているか質問。

## 9. [Transferring Human Thoughts into Qwen](https://ruxytrace.com/research/thought-transfer/)

**Score:** 38 | **Comments:** 9 | **Posted:** 2026-12-03 22:20 | [Post](https://news.ycombinator.com/item?id=50745210)

公開された脳記録を小さなアダプタでQwen2.5-7Bの18層目へ写像し、頭の中で言った文を再現したという研究。必要なのは埋め込み電極と協力的な話者で、本人の同意なしには使えないとされる。

### Key Discussion Points

- **rutherblood**: アダプタが18層目の潜在表現を出すよう学習されているだけで、新規性が分からない。
- **jebarker**: 2025年の公開研究データはQwenの事前学習データに含まれていた可能性はどの程度か。
- **utopiah**: 「人間の思考」と言いながら実態は脳記録で、医療画像とは別物だと懐疑的。
- **semigroupoid**: アイデアは面白いが、文章が冗長で実質的な中身が読み取れない。

## 10. [Bayer's 'Feed a Bee' campaign was used to fight bee protections](https://www.grilled.media/feed-a-bee/)

**Score:** 14 | **Comments:** 2 | **Posted:** 2026-12-03 23:43 | [Post](https://news.ycombinator.com/item?id=50746447)

バイエルが2012〜2019年に展開した「ミツバチ保護」キャンペーンが、PR会社を通じてネオニコチノイド系農薬への批判を「junk science」と位置づけ、規制に対抗する目的だったと報じる記事。ミネソタ州やマサチューセッツ州などで規制法案が停滞・廃案となった。バイエルはミツバチの健康維持への取り組みを続けていると回答している。

### Key Discussion Points

- **cogman10**: 米国のリサイクル広告と同様に、企業が自らの取り組みを誇示して問題を消費者のせいにし、根本的な規制を避ける構図。

## Trends

- **暗号の転換点**: NSAの勧告（#1）とCloudflareの前倒し（#4）が同日に並んだ。具体的な根拠が示されないため、HNでは本当の脅威か、政治・マーケティングかで意見が割れた。
- **AIへの期待と責任**: 癌治療などの誇大宣伝（#2）、軍事AIの説明責任（#3）、労働分配率の低下とAIによる格差拡大への懸念（#6）が共通して議論された。
- **性能・実装系**: 展開速度重視の圧縮（#5）とRust製WordPress代替（#8）では、実測値や互換性の中身が問われた。
