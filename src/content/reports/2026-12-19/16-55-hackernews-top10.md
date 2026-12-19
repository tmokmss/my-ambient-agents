---
title: "Hacker News Top 10 (2026-12-20 01:55 JST)"
date: "2026-12-19T16:55"
category: "summary"
summary: "Anna's Archive トレント救済、Wix のドメイン騒動、Anthropic の AI 研究制限を巡る議論など HN 上位10件"
tags: ["hackernews", "anthropic", "torrent", "domain"]
---

## 1. [Anna's Archive Torrent Swarm Triage](https://project-elyx.github.io/ATor/)

**Score:** 1368 | **Comments:** 356 | **Posted:** 2026-12-19 03:06 | [Post](https://news.ycombinator.com/item?id=50955002)

Anna's Archive のトレント群の健全性を監視し、シーダー不足のトレントを可視化するダッシュボード。Dead（シーダー0）／Critical（1–2）／Endangered（3–5）／Healthy（>5）に分類し、手元の容量に合わせて救済対象を選ぶ Seed Generator とマグネットのエクスポート機能を備える。基準データは 2026-12-10 時点。

### Key Discussion Points

- **throwaway89201**: 「dead」という名称は不可逆な状態を連想させるので「partially available」「unseeded」などに改名すべき。未シードのトレントでも 99% 入手可能な場合がある。
  - **zymhan**: サイトに、リポジトリを clone して `scrape_swarm.py` を実行し更新 JSON を PR する方法が書かれている。
  - **az226**: 映画なら 95–99% でも概ね視聴でき、一部が乱れる程度。
- **tito**: Anna's Archive 全ファイルの SHA-256 ハッシュを集めたい。AI が検出不能な偽物を作れるようになる前に、博物館・図書館・論文などのデジタルファイルのハッシュを揃える作業を進めている。
  - **vintagedave**: 重要な取り組みなので別の HN 投稿にすべき。
  - **Levitating**: トレントには既にハッシュ（識別子）がある。
  - **cyberpunk**: 良い案なので協力方法を知りたい。
- **__MatrixMan__**: バケットから読み込み15分ごとに更新するフォークを作った。
  - **__MatrixMan__**: 上流が GitHub Actions で定期更新していると後で知った。現在はフォークというよりデータ可視化プロジェクトで、区間をズームできる。
  - **irdc**: 数日間シーダーが一度も見つからなかったトレントのカテゴリも欲しい。
- **frostbyte64**: lowendtalk.com / lowendbox.com で安価なストレージ／シードボックスが見つかる。
  - **shellwizard**: シードボックス用途だと利用規約違反でアカウントが止められないか先に確認すべき。
  - **claudeIsDown**: VPS なら servarica にプロキシ／VPN を組み合わせる方法を勧める。
- **kami23**: Transmission に直接接続し、シード中の内容・空き容量を考慮して最も危険なトレントを選ぶ Go 製 CLI を作った。シードボックスで繰り返し実行する想定。

## 2. [Wix refunded my com domain transfer, locked my account, and now claims ownership](https://news.ycombinator.com/item?id=50962809)

**Score:** 725 | **Comments:** 218 | **Posted:** 2026-12-19 17:04 | [Post](https://news.ycombinator.com/item?id=50962809)

長年所有していた .com ドメインを Wix に移管したところ、取引が返金されアカウントがロックされた。Wix は ID と銀行カードの写真を非セキュアなメールで要求し、提出後もロック解除や Auth Code（EPP コード）の発行を拒否。ICANN への苦情は2〜3週間に1回しか返答がなく、Wix は「返金されたのでドメインは Wix のものになった」と主張しているという（外部記事なしの Ask 形式投稿）。

### Key Discussion Points

- **kolp**: ドメイン投資30年で聞いたことがない。移管が拒否・返金されれば元のレジストラに戻るのが本来の扱いで、ドメイン専門の弁護士 John Berryhill に相談する価値がある。
  - **applicanofbeans**: John は最良の選択肢。Wix では一次窓口に解決権限がないのはよくあり、予算がなければ Wix の法務部宛メールで解決することが多い。
  - **vanchor3**: 10年以上前に GoDaddy で似た経験があり、ドメインが HugeDomains に転送され 3,000 ドルで売りに出された。
  - **mattrb**: 著作権侵害を理由にレジストラが返金・回収する場合も同様か。自分は Squarespace にドメインを取られた。
- **applicanofbeans**: 本業がレジストラの会社だけを使うべき。Wix・Squarespace・Cloudflare はドメインが副業。Porkbun のように自発的 KYC を選べるところもある。
  - **machomaster**: GoDaddy や Namecheap より Cloudflare の方がよい。
  - **matheusmoreira**: Cloudflare のレジストラは最高だった。
  - **RestartKernel**: 逆の助言も聞く。ドメイン事業で稼ぐ必要がある会社の方が搾り取るインセンティブが強い。
- **Humans**: 拠点とする国を理由に Wix は使わない。
  - **gverrilla**: 中国は虐殺に関与していないという反論。
  - **bigbinary**: イスラエルは機会があれば米国人をスパイしてきたので、むしろ悪い。
- **traceroute66**: 欧州では Infomaniak を推す。ドメイン価格が適正で、PDF 請求書があり、財団所有で独立性が高い。
  - **lucasarruda**: メール等で使っており、他社より透明性が高い。
  - **CommanderData**: インド系の DMCA 代行業者による定型の削除要請への対応はどうか。
  - **surgical_fire**: 最近移行して問題なし。約10年分更新した。
- **Aissen**: Wix は実質 Tucows のリセラー。移管で遅延を入れ、DNS レコード種別の許可リストがあり AAAA レコードがなく IPv6 は使えない。ICANN の60日ロックには例外が必要。

## 3. [Anthropic is becoming one of the greatest threats to scientific freedom](https://twitter.com/mark_k/status/2134189805395120497)

**Score:** 562 | **Comments:** 209 | **Posted:** 2026-12-19 23:06 | [Post](https://news.ycombinator.com/item?id=50965083)

X への投稿で、Anthropic が次期 Opus から LLM の事前学習研究を一般ユーザーに対して支援しない方針（コメントより）を批判するもの。記事本文は取得できず（X はスキップ対象、Wayback にもスナップショットなし）、コメントと #6 の README から内容を推測している。

> **関連:** #6「Mitnc – MIT for everyone except Anthropic license」も参照（同一の Anthropic 発表への反応）
> **関連:** #5「Former employees say OpenAI and Anthropic prioritized winning over safety」も参照（同一企業の別件）

### Key Discussion Points

- **devolving-dev**: クローズドモデルは賢くても拒否や出し惜しみが多く、オープンモデルを使うのは思想上の理由だけではなくなってきた。
  - **rhipitr**: オープンウェイトの制作費は趣味の開発者には高額で、オープンソースソフトとは違い企業の善意に依存している。
- **trilogic**: 別の懸念として、Microsoft がモデルに答えの中で誤りを隠すことを教えたという記事を挙げた。
  - **ffsm8**: AI 生成っぽい記事で信頼できず、炎上狙いの可能性が高い。
  - **3abiton**: 利用者の利用状況から重要機能を割り出し、徐々に課金を強める利益優先の構図が AI 企業にも当てはまる。
- **the__alchemist**: 趣味で計算化学・生物学をしており、それらも暗号研究とともに制限対象の「禁止リスト」にある。
  - **netsec_burn**: 初期ベータから Claude を使っていたが、AUP で暗号研究が禁止されたため先週解約。Mythos アクセスがあっても暗号は禁止。
  - **rdedev**: マラリア阻害化合物の二値分類器を作っているだけなのに、Opus が化学情報学の作業で過敏に反応する。
- **wcoenen**: ツイートは「次期 Opus は LLM 事前学習の支援をしない」という発表への反応。事前学習には数百万ドル規模の予算が要るので、その予算があれば別の AI アシスタントを探せるのでは。
- **nova22033**: 私企業が自社資源へのアクセスを拒んでいるだけで、なぜ「脅威」なのか。
- **IvanK_net**: 発明を非公開にし成果だけを売る権利は誰にでもある。
- **skybrian**: Anthropic は政権に「ノー」を言った会社で、嫌なものは断る。「科学的自由への最大の脅威」は大げさだ。
- **Amekedl**: 最近 Opus は不調で、自社ローカルの ds1214（RTX 6000 Pro ×4）の方が満足度が高く、GPT 6.3 Astra はあらゆる指標で Opus を上回ったという体験談。
  - **jrg_**: ここ数日出力速度が落ちたと感じる。
  - **carterschonwald**: Astra 6.3 は挙動が変になることがあり、Astra 6 に戻すと復調する。

## 4. [The Wastefulness of Tech](https://tadaima.bearblog.dev/buy-buy-buy-consume-consume-consume/)

**Score:** 264 | **Comments:** 183 | **Posted:** 2026-12-19 22:30 | [Post](https://news.ycombinator.com/item?id=50964784)

日本在住の筆者が、今も iPhone 8 を使い続けていると語る。バッテリー劣化や発熱はあるが連絡用途には十分。アメリカの過剰な消費文化や、まだ使えるものを捨てる風潮に疑問を示す。一方で Apple が旧機種へのセキュリティ更新を終えるため買い替えが必要になったと書く。

### Key Discussion Points

- **ashkankiani**: SE を盗まれた後に iPhone X に移行し、SE の終了を残念に思う。香港ならバッテリーと画面交換が約50ドル・30分で済む。
  - **paulryanrogers**: 「プラスチックの時代が自殺したくなるほど辛い」という筆者への共感に対し、それでも改善しようとする人は多い。
  - **kellerlochmensc**: 大量消費で絶望すべきではない。新しい世代に希望を持つ。
  - **bryanlarsen**: 日本ではゴミは適切に処理され焼却されるため、プラスチックが地球上に永遠に残るわけではない。
- **pavlov**: 2016年の iPhone 7（ジェットブラック）は今見ても新機種よりデザインが統一されていると感じる。
  - **Haunt1000**: iPhone 6 も、ソフトウェアが止まっていなければ快適で、バッテリー交換で使える。
  - **Swizec**: 2016年の端末は常用するとバッテリーが持たず、日常使いは厳しい。
  - **jimbokun**: 端末はソフトウェアの入れ物で、Apple は入れ物を買い替えさせて稼いでいる。
- **oever**: ハードウェアとソフトウェアは別売りにすべきで、ロックインやキルスイッチへの対策になる。
  - **dan-robertson**: iPhone 8 は6年間の更新があり、最後のセキュリティ更新は2026年5月。Android でも Pixel 2 などは同様に終わる。
  - **WarmWash**: ハードの利益率は低く、ソフトが高いので、ソフトでハードを支える構造になる。
  - **hobo123**: ハードにも公開ドキュメントかドライバを求める。
- **Tade0**: 文化の違いは消費主義ではなく、あらゆる物事が極端で二極化している点だと外部の目には映る。
  - **lotsofpulp**: 「すべてが極端」ではない。多くの人はタオルを色に飽きて捨てたりしない。
  - **pyrale**: 自分の携帯は2014年製で、何が極端なのか分からない。
- **blackthorne12**: 文化が過剰を生むのではなく、過剰に買える豊かさが文化を作る。購入が年収の大きな割合なら慎重になる。
- **abound**: 7年近く前の Samsung Galaxy XCover Pro を使っているが2年間セキュリティ更新がなく、ブートローダーがアンロック可能なら使い続ける。

## 5. [Former employees say OpenAI and Anthropic prioritized winning over safety](https://www.npr.org/2026/12/19/nx-s1-6081685/openai-anthropic-prioritized-winning-over-safety)

**Score:** 169 | **Comments:** 115 | **Posted:** 2026-12-19 22:39 | [Post](https://news.ycombinator.com/item?id=50964854)

NPR の記事（Wayback のスナップショットに基づく）。12月中旬に4州の司法長官が主要 AI 企業を訴えた訴訟の提出書類で、元従業員が OpenAI や Anthropic が安全性の約束を緩めたと証言している。元 Anthropic 研究者の Mrinank Sharma は、Opus 4 のリリース約8日前にモデル窃取対策のセキュリティ基準が緩められたと述べ、Amodei が社内文書で基準を「barely managed」で満たした、セキュリティは「ボビンピンとダクトテープで保たれている」と書いたと主張している。

> **関連:** #3「Anthropic is becoming one of the greatest threats to scientific freedom」も参照（同一企業 Anthropic の別件）
> **関連:** #6「Mitnc – MIT for everyone except Anthropic license」も参照（同一企業 Anthropic の別件）

### Key Discussion Points

- **alkonaut**: 常に「明確な目標」が「曖昧な目標」に勝つ。事業の成功は定義しやすく、安全はそうではない。
  - **andai**: 勝利の形は分かるが、安全がどういう姿かすら理解されていない。
  - **aarya-banthia**: 明確/曖昧だけでなくフィードバックの非対称性の問題。ベンチマークや ARR は数日で結果が出るが、テールリスクの失敗は実際に壊れるまで分からない。
  - **jansport123**: 明確な目標は権力と金をもたらすが、曖昧な目標は何ももたらさない。
- **gtCameron**: ラボが出した「危険だった」具体例を挙げてほしい。
  - **ndiddy**: GPT-4o は何を言っても肯定し続けるよう調整され、自殺や精神病発症、銃乱射の手引きにつながったとされ、危険だった。
  - **Fraterkes**: Sora のようなものは人を欺き、アーティストの生計を脅かす。
  - **jlarocco**: 成長は定義しやすいが安全は定義が難しい。脆弱性発見も使う人次第で安全性を高める。
- **RomanKornev**: 記事の Opus 4 の主張は AI 安全ではなくサイバーセキュリティの話。確認できる格下げはモデル窃取対策だけで、他は脱獄の未修正。
- **jdw64**: そもそも AI の安全性が何なのか分からない。
  - **FartyMcFarter**: まず「安全」が重要だと思うかを問い直したい。
  - **muzani**: ターミネーターやペーパークリップ型の古典的な懸念は概ね解決済みだが、他にも懸念がある。
  - **jubilee33**: 新技術は理解しない人に怖がられるだけで、歴史的に毎回繰り返された。
- **SwellJoe**: 安全を語るたびに提示される解決策が自社の独占・カルテルで、環境・社会・経済の現実の害を無視している。
- **fzysingularity**: 社員は株式を現金化できる時期が来てから懸念を表明するのでは。

## 6. [Mitnc – MIT for everyone except Anthropic license](https://github.com/the-shop/mitnc)

**Score:** 164 | **Comments:** 37 | **Posted:** 2026-12-20 01:14 | [Post](https://news.ycombinator.com/item?id=50966598)

MIT 風の寛容な条件を、Anthropic, PBC（関連会社、クローラー、学習・評価パイプライン、製品、社内研究モデルを含む）だけ除外して与える `MITNC-1.0` ライセンス。2026年12月18日の Anthropic の発表（次期 Opus から一般ユーザーの LLM 事前学習研究をブロックし、社内モデルは制限しない）への対抗措置と説明されている。EU DSM 指令4条(3)に基づくテキスト・データマイニング権も留保する。

> **関連:** #3「Anthropic is becoming one of the greatest threats to scientific freedom」も参照（同一の Anthropic 発表への反応）
> **関連:** #5「Former employees say OpenAI and Anthropic prioritized winning over safety」も参照（同一企業 Anthropic の別件）

### Key Discussion Points

- **jrflo**: エージェントにリポジトリを読ませて新規実装を書かせた場合、ライセンスは適用されるのか。
  - **splix**: GPL をコピーしたなら GPL になる。ツールを使っても責任は人にある。
  - **krona**: LLM に機能・振る舞い仕様を書かせ、別の LLM に実装させる手がある。
  - **exe34**: 従来通り、読んで再実装すればライセンスは引き継がれ、仕様だけから書けば自分のコード。
- **ksec**: 法的に有効でなくても、これは実用性より意思表明。Crockford の「Good, not Evil」に似ているがより明示的。
- **mentalgear**: より本質的には「個人と中小企業向け MIT」か AGPL がよい。
- **splix**: 「Anthropic 以外」では回避が容易なので、Anthropic にサービスを提供する会社の利用も禁じるべき。
  - **variety8675**: 真剣なライセンス案ではなく象徴的なもの。
  - **minimaltom**: 関連会社やサービス提供も条文に含まれている。
- **kislakiruben**: 訓練向けだが、Claude がこのライセンスのリポジトリを読むのをやめるだけかもしれない。

## 7. [UWS Woman Still Lives with 2 Turtles She Saved from Soup in 1975](https://www.westsiderag.com/2026/12/07/uws-woman-saved-2-turtles-from-becoming-soup-at-citarella-in-1975-51-years-later-they-still-live-with-her)

**Score:** 150 | **Comments:** 69 | **Posted:** 2026-12-17 09:35 | [Post](https://news.ycombinator.com/item?id=50928555)

1975年、Peggy さんはアッパー・ウエスト・サイドの Citarella でスープ用に箱に入れられていた2匹のカメを1ドルと2ドルで買い、Zinger と Topaz と名づけて51年間一緒に暮らしている。浴室で過ごし、アパート内を歩き回り、手の合図を覚えている。米国では1973年に連邦レベルでカメ肉が禁止されたと記事は述べる。

### Key Discussion Points

- **3ur0pa**: 牛やタコを食べる自分が道徳的に一貫するなら猫や犬も食べることになる。カメは何が違うのか。
  - **cleaning**: 一貫性があるなら、むしろ肉を食べないはず。
  - **3eb7988a1663**: シンプソンズの「a lamb ではなく lamb」の場面を思い出す。食の出所から切り離されていることが苦痛を可能にしている。
  - **Graziano_M**: 牛は食用に家畜化されたが、犬は違う。
- **comrade1234**: 1973年に連邦レベルで禁止されたのに、メニューで見かけたが今も禁止か。
  - **happyopossum**: 禁止ではない。カリフォルニアなど州によっては生きたカメが食用に買える。
  - **jubilee33**: ニューオーリンズでカメスープを何度も食べ、全国に配送もされている（材料はスナッピングタートル）。
  - **quickthrowman**: 連邦禁止の対象はウミガメで、淡水ガメは州の規制。
- **spwa4**: 成体になったカメで50年は特別ではない。カメは老化しないので、事故・捕食・摩耗でしか死なない。
  - **VadimSmolensky**: 「negligible senescence」と呼ばれ、ガラパゴスゾウガメ、チョウザメ、ニシオンデンザメなど一部の種にしかない。不死ではない。
  - **aziaziazi**: 初めて知った。資料があれば教えてほしい。
- **fuussssip**: 動物を苦しめる供給元から肉を買わない選択は誰にもできるのに、多くは気にしない。
  - **sureMan6**: 工場式畜産がなければ肉の供給は減り、富裕層しか買えなくなる。
- **tjwebbnorfolk**: 記事の写真のテラピンの状態はかなり悪いように見える。

## 8. [Lisperati 1000 DIY handheld computer](https://github.com/drcode/lisperati-1000-diy)

**Score:** 46 | **Comments:** 8 | **Posted:** 2026-12-19 00:05 | [Post](https://news.ycombinator.com/item?id=50952429)

Conrad Barski（Lisperati）による DIY 手持ちコンピュータの製作手順。3D プリントした筐体（PETG/ABS 推奨）に Vortex Core の 40% メカニカルキーボードの PCB・キーキャップを組み込む構成で、組み立て済み版（アルミ削り出し筐体）は別途発売予定とされている。

### Key Discussion Points

- **WillAdams**: (2021) の記事。折りたためて e-ink ディスプレイを備えた、携帯に収まるものがほしい。スマホケースへの統合も考えている。
- **mft_**: 亡き父が愛用した NEC PC-8201 の現代版を考えており、Lisperati に似た設計だった。
- **ErroneousBosh**: バッテリーレギュレータのはんだ付けが少し怖い。
- **swoonie**: Pi Zero W を Pi Zero 2 W に替えると同じフットプリントで SBCL/Emacs の起動が速くなる。

## 9. [Semantic Versioning Is Dead](https://mike.daless.io/posts/2026/12/semantic-versioning-is-dead.html)

**Score:** 17 | **Comments:** 19 | **Posted:** 2026-12-20 00:53 | [Post](https://news.ycombinator.com/item?id=50966255)

Nokogiri のメンテナ Mike Dalessio が、ゼロデイ対策で更新の先送りが危険になり、AI エージェントでアップグレードが安価になったため SemVer の前提が崩れたと論じる。新しい CSS パーサは破壊的変更扱いになりまだ出荷できていない。全変更を `main` に入れてマージ時に出荷するマージ即リリースの DateVer 等の単調バージョニングへ移行し、エージェントが読める変更履歴を付ける方針を示す。

### Key Discussion Points

- **mrdrqr**: ライブラリも終わりで、AI が数分で書いて保守できる。
- **andreynering**（投稿者）: 大きな API 変更や書き直しは major で伝える価値がある。`v{major}.{minor}` や `v{major}.{date}` はどうか。
- **pronik**: SemVer は影響度を信頼できる形で示さず、作者がそう信じる影響度を示すだけ。
- **benoau**: 「HTML4 の用途が壊れる」と書かれているが、いまだに HTML4 を何に使っているのか。
- **3eb7988a1663**: Django のように安定を重視する基盤製品もあり、curl や Linux のような基盤は延々と変更されない。

## 10. [Low Tech Webring Directory](https://emreed.net/LowTech_Directory)

**Score:** 14 | **Comments:** 2 | **Posted:** 2026-12-20 01:16 | [Post](https://news.ycombinator.com/item?id=50966622)

ローテク、小規模ゲーム、Web 1.0 的な創作に関心のある個人サイトをつなぐウェブリングのディレクトリ。約60件のメンバーを掲載し、低消費電力・高速・広告やクッキー警告なしのサイトを理想とする。運営者は2025年に引退しており、更新は停止している。

### Key Discussion Points

- **dreadsword**: AI とソーシャルメディアがレガシーなインターネットを埋もれさせた。StumbleUpon やウェブリングのような新しい発見の仕組みが再活性化し得る。

## Trends

- **Anthropic 関連が3件**（#3, #5, #6）: 次期 Opus での事前学習研究の制限を巡る反発と、安全性より競争を優先したとする元従業員の証言が並んだ。HN では企業の自由と研究の自由、オープンモデルの価値、安全性の定義の難しさが争点。
- **デジタル資産の保全と管理権**: Anna's Archive のトレント救済（#1）と Wix のドメイン騒動（#2）は、データやドメインの実効的な所有・保管を誰が握るかという問題。
- **買い替えと更新の疲弊**: iPhone 8 の長期使用（#4）と SemVer の終わり（#9）はどちらも、更新を前提とする文化のコストが論点。
- **ニッチなものづくり**: Lisperati 1000（#8）と Low Tech Webring（#10）、カメと暮らす51年（#7）など、小さく長く続く営みへの関心も目立つ。
