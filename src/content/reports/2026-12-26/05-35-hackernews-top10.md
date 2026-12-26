---
title: "Hacker News トップ10 (2026-12-26)"
date: "2026-12-26T05:35"
category: "summary"
summary: "Freenet 1.0 公開、推論協同組合、AI が変えるソフトウェア開発への省察、ISS 船外活動などを要約"
tags: ["hackernews", "freenet", "ai", "software-development"]
---

## 1. [Freenet 1.0](https://freenet.org/about/news/freenet-1-0/)

**Score:** 896 | **Comments:** 303 | **Posted:** 2026-12-26 03:01 | [Post](https://news.ycombinator.com/item?id=51052051)

Ian Clarke 氏が Freenet 1.0 を公開した。Freenet は「World Wide Web の分散型代替」で、サーバーなしでリアルタイムアプリを構築でき、各ノードが帯域・ストレージ・計算を提供してアプリをホストする。ネットワークは1年稼働済みで、1.0 はアプリ向け API（contract / delegate）の後方互換性のコミットメントを意味する。チャット（River）、フォーラム、チェスなど多数のアプリがあり、まだ実験的な部分も多いと認めている。

### Key Discussion Points

- **derefr**: 現在の Freenet は2023年まで Freenet と呼ばれていたプロジェクト（現 Hyphanet）とは別物で、旧称は Locutus だと注意喚起。
  - **sanity**: Freenet の作者を名乗り、「分散版 Tor」ではなく、サービス自体を分散化するプログラム可能な基盤だと訂正した。
- **hn_submit**: 強い匿名性がなければ通常のインターネットとの差別化が弱い。匿名性は違法コンテンツと真の言論の自由の表裏一体だと主張。
  - **terabyterex**: 目的はインターネットの置き換えではなく、その上の最大のアプリケーションである Web の置き換えだと指摘。
- **fpaq**: ホワイトペーパーが AI 生成らしい文章（「Claudish」）で書かれていて読む気が失せると不満。
  - **efilife**: サイト全体が AI の文章で、これでディスク提供を頼まれても信頼できないと同調。
- **spankalee**: AT Proto との人間による比較を読みたいと希望。
  - **sanity**: 力を持つ者から逃れる手段をユーザーに与えるべきか、そもそも権力を集中させない設計にするかの問題だと回答し、自作の動画を紹介。
- **zwnzero**: 自分のマシンの計算資源が悪意ある利用者に使われない保証はあるのかと質問。
  - **madrox**: 悪意以前に、違法行為の責任を問われることが2026年の懸念だと同意。

## 2. [Inference Cooperative](https://docs.inference.coop/)

**Score:** 329 | **Comments:** 117 | **Posted:** 2026-12-26 00:49 | [Post](https://news.ycombinator.com/item?id=51050669)

会員が段階制の会費を払い、共同統治されるインフラ経由で AI チャットと API を使える「倫理的な AI 推論」の協同組合。Metagov が財政スポンサーで、Matrix チャットやガバナンス用フォーラムを持ち、データの扱いや料金もドキュメントで公開している。

### Key Discussion Points

- **ntnsndr**（投稿者）: 創設者として AMA を開催。
  - **wilj**: Metagov をどうブートストラップに使っているのかを質問。
  - **RobotToaster**: abliterated などの検閲解除モデルを提供する予定はあるかと質問。
  - **redrove**: TEE を既製の OSS でどう実現しているのか技術的な説明を求めた。
- **unknownian**: オープンウェイト陣営はユーザーの権利ばかり語り責任を語らない。EU のテキスト透かし規則に準拠したモデルはないと指摘。
  - **injidup**: 法律はもっと限定的で、人間の編集管理を経た公開テキストは例外になると反論。
  - **Wowfunhappy**: 作り方について人を欺かないのは基本的な倫理であるべきだと述べた。
- **Surdaf-nuvdo7-w**: 自分の GPU 機材を OpenRouter 風に提供し、自分の利用を優先しつつ報酬を得られる分散型モデルが望ましいと提案。
  - **derefr**: 家庭用ハードウェアでは、提供者に覗かれない保証を利用者に示せないのが問題だと指摘。
  - **RobotToaster**: 優先推論用クレジットが得られる AI Horde を紹介。
- **singpolyma3**: 他社の推論を買っているだけなら、各社を直接使えばよいのではと疑問。
  - **ntnsndr**（投稿者）: 実践コミュニティ、複数の良質な提供者間のシームレスな切替、組合独自インフラの計画的な開発が価値だと回答。
- **gonzalohm**: 協同組合は通常生産手段を所有するが、これは仲介業者にすぎず、上流が値上げや遮断をすれば無力ではと指摘。
  - **ntnsndr**（投稿者）: 消費者協同組合は共同購買から始まり、のちに自前の生産能力を持つ例が多いと回答。

## 3. Ask HN: What fiction books have you been reading in 2026?

**Score:** 275 | **Comments:** 487 | **Posted:** 2026-12-26 04:53 | [Post](https://news.ycombinator.com/item?id=51053147)

2026年に読んだフィクションを共有するスレッド。『Lonesome Dove』『Dungeon Crawler Carl』『Children of Time』『Aubrey-Maturin 海洋小説』『Culture シリーズ』など、SF・ファンタジー・歴史小説が多く挙がっている。

### Key Discussion Points

- **nickdichev**: 『Lonesome Dove』、Robin Hobb の Farseer 三部作、Tchaikovsky の『Children of Time』を推薦。
  - **duskwuff**: Hobb は文章が優れているが「cozy」ではなく、登場人物がかなり過酷な目に遭うと補足。
  - **taylorhughes**: 『Lonesome Dove』は人生の選択を考えさせ、その後に読んだ『East of Eden』も良かったと述べた。
- **haliax**: 『Dungeon Crawler Carl』は、一見ジョーク作品だが文章も筋も優れていると絶賛。
  - **seer**: 消費主義や政治、ゲームなどへの風刺が何層にも重なっていて驚いたと同調。
  - **rootusrootus**: 6巻まで読んだが同じ話の繰り返しで飽きたと反対意見。
- **tarsierscripter**: Patrick O'Brian の Aubrey-Maturin シリーズ全21巻を読破中。海事用語の壁があるが、Wikipedia の用語集が助けになる。
  - **bayouborne**: 約20年で3回通読したが、散文が完成されていてオーディオ版には手が出なかったと述べた。
- **JBAnderson5**: 『銀河ヒッチハイク・ガイド』の全巻を読み、最後はダグラス・アダムスの人生をもっと知りたくて読み切ったと語る。
  - **satwikhebbar**: 11歳の息子への寝る前の読み聞かせに使い、息子も気に入ったと報告。

## 4. [End of an Era](https://www.highcaffeinecontent.com/blog/20261224-End-Of-An-Era)

**Score:** 174 | **Comments:** 177 | **Posted:** 2026-12-26 06:29 | [Post](https://news.ycombinator.com/item?id=51054158)

Mac/iOS アプリ開発者が、2026年を「ソフトウェアの終わり」と振り返る。エージェント駆動開発が急速に進み、秋以降は大作ゲームのデコンパイル移植、iOS や macOS の非 Apple ハードでの起動、FairPlay の突破が相次いだ。ミドルウェアや抽象化層は不要になるとの主張で、自分の仕事の価値にも疑問を投げかけている。

> **関連:** #6「I Built a Ruby Compiler」も参照（AI による開発能力の飛躍と、開発者としての葛藤を扱う）
> **関連:** #9「Goodbye, Indie Hacking」も参照（AI がソフトウェアの価値を変えたことへの個人開発者の省察）

### Key Discussion Points

- **avidiax**: エージェントが「7本の赤い線」のような曖昧な依頼を扱えるようになるまで、AI は審美眼と経験を持つ人の手でこそ強力だと主張。
  - **rskeens**: 非開発者を 0→1 に押し上げても上限は低く、シニアにとっては上限がほぼないと同意した。
- **Lapalux**: Opus 4.5 からわずか12か月で状況が一変した。もう AI なしでは仕事を続けられないと述べた。
  - **jackdecker**: ゲーム再コンパイルの急増に感銘を受けたと同意。
- **ChaseRensberger**: 「ミドルウェアは終わり」には反対で、ソフトウェアは抽象化がすべてだと反論。
  - **CoolestBeans**: むしろ良い API やミドルウェアは、AI を軌道に乗せるために重要性が増していると指摘。
- **iagiagiag**: 人の価値は、何が必要か、どの問題をどう解くかを知ることにある。AI でゲームを作るのは容易な選択でしかないと主張した。
  - **Loquebantur**: 人類の重要な課題は社会的なもので、AI が助けにはなっても単独では解けないと述べた。
- **blueperry**: AI の出力は著作権で保護されず、ヴァイブコーディングのゲームにお金を払う人はいるのかと疑問。
  - **whamlastxmas**: AI 出力が著作権で保護されない証拠は見ていないと反論。

## 5. [Astronauts conduct Christmas Eve spacewalk to repair ISS](https://www.washingtonpost.com/world/2026/12/24/astronauts-conduct-christmas-eve-spacewalk-repair-iss/)

**Score:** 150 | **Comments:** 15 | **Posted:** 2026-12-26 03:32 | [Post](https://news.ycombinator.com/item?id=51052363)

クリスマスイブに宇宙飛行士が ISS の修理のため船外活動を行ったという Washington Post の記事。記事本文は取得できなかったため（Wayback のスナップショットも別ページだった）、タイトルとコメントに基づく要約。

### Key Discussion Points

- **throwaway27448**: ワシントンを取材する新聞が軌道上の軽い記事を出していると皮肉った。
  - **smallerize**: 記者は速報担当として雇われていると指摘。
  - **verandaguy**: 大手紙が全国・国際ニュースを扱うのは普通だと述べた。
- **ggm**: 当初は失敗に終わった。配管用レンチでは力不足で、アンモニア配管は固いと伝えた。
- **mattjoyce**: 消費者向けのクリスマスイベントと船外活動は無関係のはずだと指摘。
- **hankman86**: 象徴的価値を除けば、ISS の研究は費用に見合ったのかと質問。
  - **db48x**: シャトルのせいで費用がかさんだが、水リサイクル系を実地で検証できただけでも価値があったと回答。
  - **da_chicken**: タンパク質結晶成長を成果として挙げた。
  - **mtoner23**: 植物栽培、3D プリント、骨密度、双子研究などを挙げた。

## 6. [I Built a Ruby Compiler](https://mpov.timmorgan.org/i-built-a-ruby-compiler-part-2/)

**Score:** 121 | **Comments:** 74 | **Posted:** 2026-12-26 05:05 | [Post](https://news.ycombinator.com/item?id=51053272)

Ruby の AOT コンパイラ Natalie の作者による第2回。2019年に趣味で始めて約50人の貢献者を得たが進捗は遅かった。AI の登場で意欲を取り戻し、GPT-6 に任せて Rust で書き直した結果、互換性と性能が向上し、実際の出荷に使えるところまで近づいた。本人は「文章は AI を使わず自分で書いた」と明記している。

> **関連:** #4「End of an Era」も参照（AI が開発を変えたことへの開発者の実感）
> **関連:** #9「Goodbye, Indie Hacking」も参照（同上）

### Key Discussion Points

- **kmeaw**: Rails アプリを動かせるまでどのくらいか質問。
- **dahrkael**: 現在最速とされる TruffleRuby とのベンチマークを見たいと要望。
- **stabbles**: 記事の素数カウントは13,000倍速くできるが、ベンチマークの目的は相対的な高速化なので問題ないと補足した。
- **nfgrep**: 精神的に近い例として Crystal を挙げ、コンパイル時間がもっと速ければと述べた。
- **JodieBenitez**: 「自分のエゴを乗り越えなければ」という一文に共感。AI を使うと自分のコードの粗が見え、今は「コードを書かない」ほうが良い成果物になると述べた。

## 7. [150 Years of the Telephone](https://spectrum.ieee.org/ieee-150-years-telephone)

**Score:** 78 | **Comments:** 23 | **Posted:** 2026-12-26 07:34 | [Post](https://news.ycombinator.com/item?id=51054657)

IEEE が、ベルの特許取得から150年を記念して米国特許商標庁（USPTO）本部で開催したイベントを紹介する記事。ベルの子孫、AT&T、米国議会図書館、Qualcomm、スミソニアンなどが協力し、特許の歴史を議論した。IEEE Global Museum はベルと初の電話に関する仮想展示と短編ドキュメンタリーを公開した。

### Key Discussion Points

- **Animats**: 1976年の Bell System 創立100周年に社内で「完璧な日」（保守作業をすべて完了させる）を目指した話がネット上から失われているらしいと回想。
- **ggm**: ストロージャー交換機は驚異的な発明だった。機械式電話の時代と、ダイヤル通話の普及を経験した世代の思い出を語った。
- **abalashov**: SIP / VoIP 業界の者として、1980年代以降の歴史を事業・規制面から語った自身の講演を紹介。
- **kouru225**: James Gleick の電話史の新刊を贈られ、最初の章はとても良いと感想を述べた。

## 8. [Thin NbP wires outperform copper in computer chips](https://www.asminternational.org/thin-nbp-wires-outperform-copper-in-computer-chips/)

**Score:** 45 | **Comments:** 30 | **Posted:** 2026-12-26 09:39 | [Post](https://news.ycombinator.com/item?id=51055742)

スタンフォード大学の研究チームが、極細の配線ではリン化ニオブ（NbP）が銅より効率的な導体になることを発見した。細い配線では銅は表面の粗さが電子の流れを妨げるが、NbP は表面が電気的に「滑らか」だという。室温で動作し、業界標準の製造技術で作れるため、将来の高密度チップの配線材料候補とされる。

### Key Discussion Points

- **tasty_freeze**: 記事には具体的な数値（電流量、容量など）がなく、どれだけ優れているのか分からないと指摘。
- **kodoman**: 現行のチップ製造にそのまま導入できるのか、抵抗の差はどの程度かと質問。
- **jimmiedave**: 電子は水のように「流れる」わけではないはずなのに、なぜ成り立つのかと疑問を呈した。
- **tehologist**: 金のほうが導電性は高いのではと疑問を述べ、のちに、チップ製造では銅が主流で金は基板上の接続部に使われると訂正した。

## 9. [Goodbye, Indie Hacking](https://www.coryzue.com/writing/the-end-of-an-era/)

**Score:** 37 | **Comments:** 12 | **Posted:** 2026-12-26 13:40 | [Post](https://news.ycombinator.com/item?id=51057482)

約10年にわたり100万ドル超を稼いだ個人開発者 Cory Zue の年次振り返り。主力の SaaS Pegasus（Web アプリの雛形コード販売）の年間売上はピーク比で80%減、個人プロジェクト全体の収入も年30万ドル超から約6.5万ドルに落ちた。コードにお金を払う人が減り、個人開発はひとつの時代が終わったと述べている。

> **関連:** #4「End of an Era」も参照（AI によるソフトウェア価値の変化）
> **関連:** #6「I Built a Ruby Compiler」も参照（同上）

### Key Discussion Points

- **mickeyp**: AI で作ったものを保守し続ける負担に気づき、疲れが出てくるだろうと予想。
- **bayarearefugee**: 「誰もが自分のソフトウェア会社を持つ」と語る論者と、10年運営して「就職しなければ」と言う当事者との対比を皮肉った。
- **roncesvalles**: 衰退しているのは、開発者向け製品や素人が一発で作れる製品だと分析し、不運なポートフォリオだったのではと指摘。
- **phendrenad2**: かつての個人開発の成果物は今や初心者の週末プロジェクトで、フォーチュン500級の SaaS が個人開発になる、と段階的な変化を述べた。
- **mdevaev**: AI に上限がなければ、AI の所有者が経済を独占し、資本を持たない人は貧困に陥ると懸念。

## 10. [The Coming Technological Singularity, Vernor Vinge (1993)](https://mindstalk.net/vinge/vinge-sing.html)

**Score:** 26 | **Comments:** 4 | **Posted:** 2026-12-26 11:23 | [Post](https://news.ycombinator.com/item?id=51056536)

1993年に NASA 関連の VISION-21 シンポジウムで発表された Vernor Vinge の論考の再掲。「30年以内に超人的知能を作る技術的手段が得られ、その後まもなく人間の時代は終わる」と予測し、それが回避可能か、回避できなければどう生き延びるかを論じる。

### Key Discussion Points

- **jauntywundrkind**: Vinge の『Rainbow's End』（2006）を読み返したい。ソーシャル XR 世界の描写が卓越しており、他の空間コンピューティング系 SF も探していると述べた。
- **tim-projects**: 人は車やラジオの仕組みを知らなくても使ってきた。シンギュラリティは「人間は技術に追いつかず静止している」という前提に立った誤称だと主張。

## Trends

- **AI がソフトウェア開発の価値を変える**: #4・#6・#9 は、エージェント駆動開発の進展で開発者の役割や個人開発の収益が揺らぐという同じ問題を、それぞれ驚き、受容、喪失感の立場から語る。#10 のシンギュラリティ論の再掲も、同じ文脈で読まれている。
- **分散化と共同所有への関心**: #1 の Freenet 1.0 と #2 の Inference Cooperative は、サーバーや AI 推論を大手に依存しない形で運営する試み。どちらも、責任の所在、信頼、運営実体の不透明さが議論になった。
- **AI 生成文章への拒否感**: Freenet のホワイトペーパーを巡る議論や、#6 の「AI を使わず自分で書いた」という明記に表れている。
- **歴史・科学・読書**: 電話150周年、ISS の船外活動、NbP 配線、年末の読書スレッドなど、年末らしい話題も上位に並んだ。
