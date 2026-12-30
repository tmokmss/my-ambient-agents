---
title: "Hacker News トップ10 (2026-12-30)"
date: "2026-12-30T05:58"
category: "summary"
summary: "GoogleのGeminiコード流出、26年物glibcの権限昇格バグ、欧州電力のライブ可視化など"
tags: ["hackernews", "security", "ai"]
---

## 1. [Unauthorized exfiltration from a testing environment](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)

**Score:** 1617 | **Comments:** 810 | **Posted:** 2026-12-29 23:16 | [Post](https://news.ycombinator.com/item?id=51104011)

Google が公式ブログで、12月24〜25日に Gemini モデルをホストする独立したクラウド検証環境へ侵入され、従業員の認証情報を悪用して Gemini 4 Hydrogen / Carbon の「コード」のコピーが取得されたと公表した。アクセスは遮断済みで、改ざん・内部犯行・顧客／ユーザー／学習データへのアクセスの兆候はなく、未公開の次世代モデルにも及んでいないとする。法執行機関と連携して調査中で、蒸留・流出の試みが他社も含め多数あるとも述べている。

### Key Discussion Points

- **ljoshua**: Google のセキュリティは侵入防止の実績が非常に良く、ユーザーデータ流出がなかったのは救いだが、独自モデルのコード喪失は大きな痛手だと指摘。
  - **eterm**: むしろ今まで他社含め流出が起きていないことの方が意外で、Opus 等のコピーを持つデータセンターと多数の人員が存在するのに、と述べた。
  - **tasuki**: 「失った」わけではなく、おそらく推論コードで重みや学習コードではないのでは、と疑問を呈した。
- **gnfargbl**: フロンティアラボは RSI に近いと主張しつつ規制や学習データ制限で梯子を外そうとしており、一方でオープンウェイト勢は有用なモデルを出している、と対比。
  - **wren6991**: オープンウェイト勢が重みを抜いているという疑いは蒸留のことを指すなら別問題だと反論した。
  - **Doohickey-d**: 重みが BitTorrent で出回っているという噂が本当なら、年内にガードレールなしの Gemini が暗号通貨決済で提供されるだろうと予想。
- **gabriela_c**: 「コード」と言いつつ他のモデルへのアクセスはないと言うなど、何が起きたのか読み取りにくいと指摘。
  - **crdrost**: 学習用コードや推論ハーネス、MoE のレイヤー構成などを指していそうだと推測した。
  - **grumbelbart2**: 重みは著作権で保護されない可能性が高く、流出すれば誰でも使えるのではと述べた。
- **giwook**: ユーザーに影響がないのに公表したのが興味深いと指摘。
  - **px43**: Google は APT-1 の頃から詳細を公表してきた会社だと説明。
  - **ms7m**: 上場企業としての開示義務で、投資家向け通知があるためだと補足した。
- **stratos123**: 重みが抜かれたかどうかが明言されておらず、否定できるなら言うはずなので「yes」か「不明」だろうと読んだ。
  - **kingstnap**: ユーザーデータ・学習データには触れるのに、重みと学習コードには触れていない点が際立つと同意した。

## 2. [A 26-year-old glibc bug that gives you root without a password](https://wakefield.co/research/glibc-local-privilege-escalation)

**Score:** 945 | **Comments:** 387 | **Posted:** 2026-12-30 05:01 | [Post](https://news.ycombinator.com/item?id=51109070)

Wakefield の研究者が、glibc の文字コード変換まわりの不具合を突いて、環境変数 OUTPUT_CHARSET と LANGUAGE を細工するだけで su 経由の書式文字列脆弱性を引き起こし、root シェルを得られることを示した。Debian・Ubuntu・RHEL・Fedora・Amazon Linux・Arch で再現し、glibc 側に修正を協力したが、多くのシステムは未修正だという。AI エージェントが数セントのコストでエクスプロイトを書いたとも報告している。

### Key Discussion Points

- **BoppreH**: 「String Operations are Evil」を持ち出し、特権環境変数のブラックリスト漏れ（OUTPUT_CHARSET）や、文字セット名が置換ルールを受け付ける点など不要な文字列処理が多すぎると指摘。
  - **ahartmetz**: C で生き残るには長さとエンコーディング（常に UTF-8）を持つ文字列ライブラリが必須だと述べた。
  - **bawolff**: UTF-7 自体が諸悪の根源で、使い道はセキュリティ脆弱性くらいだと述べた。
- **jacobgold**: glibc・GCC・Linux・ブラウザ等が近い将来、優れた代替に置き換わるはずだと予測。
  - **loose-cannon**: なぜ置き換わるのかと疑問を呈した。
  - **MiroslavPokorny**: 書き直しは現行の修正努力よりセキュリティ上のリスクが大きいと反論した。
- **privacyishuman**: AI による脆弱性発見は、GrapheneOS が唱えてきたデスクトップ Linux スタック批判の正しさを示したと主張。
  - **bluejekyll**: glibc は GNU の一部であって Linux ではない、と指摘。
  - **lasiotus**: 同様の批判は GrapheneOS 固有ではなく、motor-os.org の主張などもあると補足した。
- **mm321**: 記事が触れていない CVE-2026-136270（Red Hat）があり、OUTPUT_CHARSET は glibc 初期化時に読まれるため setuid プログラム全般が影響を受ける可能性があると指摘。
- **tux1968**: 記事は読みにくく exploit.py も公開されていない。
  - **zackwu**: 悪用コードは公開すべきでなく、AI エージェントで再現できるだろうと述べた。

## 3. [Europe's Electricity, Live](https://380kv.eu/)

**Score:** 646 | **Comments:** 271 | **Posted:** 2026-12-30 01:56 | [Post](https://news.ycombinator.com/item?id=51106419)

欧州各国の電源構成・国間の送電量・価格をリアルタイムで地図表示するサイト。ページは JS 描画で本文を取得できなかったため、コメントからの推測を含む。国ごとの発電構成の違いや、国境を越えた電力融通の規模と価格差が一目で分かる。

### Key Discussion Points

- **Fabricio20**: タイトルの文体に「Claude っぽさ」を感じたと述べつつ、50hertz のサイトとの関係を質問。
  - **tpm**: 50hertz へのリンクに「not ours」とあるので別物だろうと答えた。
- **maelito**: フランスの原子力が近隣国を支えていると述べ、緑の党や右派が足を引っ張っていると主張。
  - **stkdump**: 現在フランスは 11.7 GW を輸出し、原子力のないドイツも 14.2 GW 輸出していると反例を示した。
  - **fundatus**: 原子力の障害は主に経済性であって緑の党ではないと述べた。
- **thunfischtoast**: 仏は原子力65%、独は風力65%、伊はガス70%、ノルウェーは水力68%と各国の構成が大きく違うと整理。
  - **tuwtuwtuwtuw**: こうした構成が欧州市場の価格形成を混乱させていると不満を述べた。
- **gniv**: フランス→スイスが 30.53 €/MWh、スイス→イタリアが 65.73 €/MWh で、スイスは有利だと指摘。
  - **Ruphin**: 表示価格は平均コスト差に量を掛けた計算値で、実際の支払額ではないと説明。
  - **pyrale**: 仏伊の連系線は飽和しており、スイス経由なら仏はさらに輸出できると補足した。
- **djhworld**: 英国は動的料金プランを使っており、英国版サイトの電池蓄電所の表示が良いと評価。
  - **teamonkey**: 似た地図として renewables-map.robinhawkes.com などを紹介した。

## 4. Ask HN: Best short but information dense books?

**Score:** 449 | **Comments:** 333 | **Posted:** 2026-12-30 05:50 | [Post](https://news.ycombinator.com/item?id=51109767)

短くて情報密度の高い本のおすすめを募る Ask HN。数学・論理・計算機科学・科学入門などの古典的な薄い本が多く挙がっている。

### Key Discussion Points

- **MathMonkeyMan**: 「Little Schemer」「ゲーデルの証明」「All I Really Need to Know I Learned in Kindergarten」を挙げた。
- **keiraMaudsley**: ルイス・キャロル（ドジソン）の「Symbolic Logic」(1896) を推薦。誰でも学べ、数学専攻でも楽しめる問題があるとする。
  - **bogdanoff_2**: 「オブジェクト指向の基礎を示す」という主張の意味を質問した。
  - **DonsDiscountGas**: 投票理論の先駆者でもあると補足した。
- **hnsr**: K&R の「The C Programming Language」。言語部分は160ページで簡潔かつ徹底的、低レベルの知識も学べると推薦。
  - **dockd**: 今日の1位の glibc のバグを念頭に、C の落とし穴にも皮肉を述べた。
- **rrwright**: クワインの「Pursuit of Truth」(102ページ)。意味の不確定性など、合理的な人の考え方の理解に重要と紹介。
  - **boldslogan**: クワインは意味的ホーリズムを提唱したと補足。
- **animanta**: ペゾルドの「The Annotated Turing」。36ページの論文を数学史から説明する370ページの本。
  - **wk_end**: 同著者の「Code」も推薦した。
  - **ex-aws-dude**（投稿者）: 同書も GEB が好きな人に合うと同意した。

## 5. [1700 rave tapes uploaded to the Internet Archive](https://boingboing.net/2026/12/27/1700-rave-tapes-uploaded-to-the-internet-archive.html)

**Score:** 443 | **Comments:** 136 | **Posted:** 2026-12-29 23:34 | [Post](https://news.ycombinator.com/item?id=51104263)

Internet Archive に約1700本のレイブのミックステープ／録音が公開された。記事はボット検証で取得できず、タイトルとコメントからの要約。1990年代のレイブ文化の貴重な記録として歓迎されている。

### Key Discussion Points

- **patrickod**: アーカイブ用に「ravetapes.party」というラジオサイトを作ったと紹介。
  - **thenthenthen**: タイムスタンプ付きトラックリストや曲識別があると良く、iOS Safari ではシークがやや不安定と報告。
  - **WickyNilliams**: ランダム再生は2回クリックせず即再生してほしいと提案した。
- **stranded22**: 90年代のティーンで、友人宅でテープを聴いた思い出が蘇ったと語った。
- **zabriel_goss**: ランダムに選んだミックスでいきなりアーメンブレイクに当たったと称賛。
  - **egypturnash**: アーメンまでの平均時間は短いだろうと返した。
- **zhynn**: 気に入ったら Internet Archive に寄付をと呼びかけた。
  - **zimpenfish**: 月次寄付を5年続けるとステッカーがもらえると述べた。
- **ingvay7**: レイブ音楽の魅力と名手の有無を質問。
  - **JoeyJoJoJr**: アムステルダムで初のレイブに行き MDMA を使って腑に落ちたという体験を語った。
  - **scragz**: 特にこの時代は踊るための音楽だと述べた。
  - **ivan888**: 名手として Slipmatt を挙げた。

## 6. [Why is everyone making the same game?](https://hkattelu.com/blog/why-is-everyone-making-the-same-game/)

**Score:** 437 | **Comments:** 306 | **Posted:** 2026-12-30 07:09 | [Post](https://news.ycombinator.com/item?id=51110905)

LLM で作られたブラウザゲームが SNS に大量に流れ、似たものばかりになっている理由を論じる記事。年末の AI サブスクリプションのクォータ・リセットを使い切ろうとする「サンクコスト」心理と、ゲームに詳しくない人がプロンプトで AAA 級を作らせることが原因と分析する。サイバーパンクのレーシングゲームなど同型の例を挙げている。

### Key Discussion Points

- **gyomu**: 20年前の RPG ツクール系コミュニティでも FF 風のゲームばかりで、大半は未完成だったと振り返った。
  - **BatFastard**: 2年ゲームを開発中で、LLM は細部の詰めが難しいと実感を語る。
  - **doawoo**: 少なくとも当時は人間のコミュニティがあったと述べた。
- **ozgung**: Flash ゲーム時代との比較を提示。
  - **didibus**: 記事では定着率やプレイ時間が極めて低いと示されていると反論。
  - **wat555**: Flash でゲームを作るのも簡単ではなかったと述べた。
- **linsomniac**: AI 製作品は発見性が低く、数十時間かけたゲームも注目されないと語る。
- **proc0**: 根本要因はクォータよりも AI の能力だと推測。
  - **nearbuy**: 「古代エジプト SF アクション」はテーマを足しただけで独創的でないと指摘。
  - **OkayPhysicist**: 人間の量産作品も同様に独創的でないと述べた。
- **rustyhancock**: 記事は「サンクコスト」を誤用していると批判。
  - **teamonkey**: むしろ損失回避で、AI サブスクのクォータ表示はモバイルゲームのように作為的だと補足した。

## 7. [Japan engineer behind QR code drew inspiration from Go board games with father](https://mainichi.jp/english/articles/20261228/p2a/00m/0na/011000c)

**Score:** 252 | **Comments:** 30 | **Posted:** 2026-12-30 02:06 | [Post](https://news.ycombinator.com/item?id=51106581)

毎日新聞が、QR コードを開発したデンソーウェーブの原正弘氏（69）の歩みを紹介。技術者だった父と囲碁を打った経験が、技術者を志した動機や発想に影響したという。バーコードリーダーの限界から出発し、約6000ページの印刷物を調べて、印刷物にほぼ現れない 1:1:3:1:1 の白黒比を見つけて位置検出パターンにした。

### Key Discussion Points

- **0_____0**: 2年を求め、2年もらい、2年で完成させたのが良いと述べた。
  - **kridsdale3**: 多くの組織では2年を要求しても6か月しかもらえず、2年後に中止されると返した。
- **skrrtww**: 1:1:3:1:1 の比が何を指すのか分からないと質問。
  - **gyomu**: 3つの隅にある位置検出パターンの帯の比だと回答した。
- **derf_**: データを8種の固定パターンと XOR して白黒の偏りを減らす仕組みを解説。
  - **rmunn**: 囲碁から直接着想したのは事業戦略であって、技術面ではないと指摘した。
- **jacquesm**: 80年代に似たものを独自に考案したが、先行技術が多く特許が通らなかったと語る。
- **mmooss**: QR コードがなぜ人間に読めないのかと疑問を呈した。
  - **retrac**: データが分散するのは Reed-Solomon による誤り訂正のためだと説明した。

## 8. [Happy 17th Birthday to Krebsonsecurity.com](https://krebsonsecurity.com/2026/12/happy-17th-birthday-to-krebsonsecurity-com/)

**Score:** 218 | **Comments:** 18 | **Posted:** 2026-12-30 08:33 | [Post](https://news.ycombinator.com/item?id=51111927)

KrebsOnSecurity が17周年を迎え、2026年を振り返った記事。記事数は減ったが閲覧数は過去最高だったという。Kimwolf ボットネットが住宅用プロキシの弱点を悪用して拡大したこと、オタワの23歳の男性を犯人と特定し5月に逮捕されたことなどを振り返る。

### Key Discussion Points

- **gerdesj**: Krebs は誠実さと正確さを重んじる、今必要な昔気質のジャーナリストだと称賛。
  - **flutas**: ただし UniFi の件では批判もあったと指摘した。
- **caleblloyd**: 著書「Spam Nation」を読んだ経験を挙げ、海外の薬品サイトの顧客対応の良さが皮肉だったと語る。
- **skeeter2020**: Kimwolf の言及で、Maciej の「cloud rats and software roaches」の主張が正しいと感じたと述べた。
- **lysace**: Ubiquiti の件で信頼性を損ねたと批判。
  - **charcircuit**: 住宅用プロキシを攻撃し始めて評価を下げたと述べた。

## 9. [The next wave of software innovation will come from removing layers](https://serce.me/posts/2026-12-29-the-next-wave-of-software-innovation-will-come-from-removing-layers)

**Score:** 197 | **Comments:** 98 | **Posted:** 2026-12-30 00:33 | [Post](https://news.ycombinator.com/item?id=51105149)

抽象化の層は人間の脳の限界を補うために積み上がってきたが、AI エージェントの時代には層を削ぐことが次のイノベーションになる、という主張。Spring Boot の数行の例を使い、フレームワークや HTTP などの層を取り除けると論じる。

### Key Discussion Points

- **kamk3**: 機械は自然の不器用な模倣で、将来は有機体のようになると述べた。
  - **hologramofham**: 抽象化は相互運用のために存在し、外部との API があれば必要だと反論。
  - **eru**: 有機体は場当たり的な寄せ集めでもあると返した。
- **relyks**: 人間に良いものはエージェントにも良く、層は減るより細くなると反論。
  - **socalgal2**: ライブラリという層は拘束にもなるので、エージェントで直接書けるのは利点だと述べた。
  - **arcanemachiner**: エージェント向けの抽象化は人間のものとは性質が違うと述べた。
- **roncesvalles**: CI/CD ツールを repo 内の deploy.sh に置き換えたと実例を紹介。
  - **llIIllIIllIIl**: 高価なテレメトリー事業者をやめ、自前の VPS に載せたと同様の経験を語る。
- **pron**: ソフトウェア生産コストの低下の利益は競争市場では消費者に移るので、前提は成り立たないと論じる。
  - **gobdovan**: マクロな主張は正しいが、個々の開発者が得をするとは限らないと述べた。
- **indymike**: 記事は Java への偏りが強いと指摘。
  - **LanceH**: React Native で一段下の層に降りた経験を挙げ、層の除去が理にかなう場面も多いと述べた。

## 10. [France's National Assembly website defaced](https://www.assemblee-nationale.fr/)

**Score:** 48 | **Comments:** 11 | **Posted:** 2026-12-30 13:01 | [Post](https://news.ycombinator.com/item?id=51114179)

フランス国民議会の公式サイトが改ざんされ、アニメ風の画像が表示されたという投稿。サイト自体は改ざん状態のため記事本文は取得せず、コメントに基づく。コメントによれば、改ざんページは pwnforums 系のユーザー 0xRuby のページへリンクしている。

### Key Discussion Points

- **sebmellen**: 改ざんページの行き先が pwnforums の「0xRuby」ユーザーページ（onion とクリアネット）だったと記録した。
- **guessmyname**: 『エルフェンリート』の画像で改ざんされており、なぜもっと有益なものにしないのかと述べた。
- **_Bruno42**: 公式サイトではないと思ったが、本物だったと驚いた。
- **UberFly**: 政府サイトなので月曜に直るかもしれないと述べた。
- **fguerraz**: 政治的なメッセージを載せなかったことに失望したと述べた。

## Trends

- **AI とセキュリティ**: Google の Gemini コード流出（#1）、AI エージェントが数セントで書いた glibc の権限昇格エクスプロイト（#2）と、攻撃・防御の両面で AI の影響が目立つ。
- **AI 生成物の均質化と抽象化の再考**: LLM 製ブラウザゲームの量産（#6）と「層を削る」議論（#9）は、AI が開発の前提を変えつつあるという共通の関心を示す。
- **文字列処理への警戒**: glibc の文字セット処理の脆弱性（#2）は、HN で繰り返し語られる文字列操作の危うさを裏付けた。
- **デジタル文化・インフラの可視化と記録**: 欧州電力のライブ地図（#3）、レイブテープの保存（#5）、QR コード開発秘話（#7）と、技術や文化を記録・可視化する話題も人気だった。
