---
title: "Hacker News トップ10 ダイジェスト（2026-12-07 07:47 UTC）"
date: "2026-12-07T07:47"
category: "summary"
summary: "Tencent の数学AI、Zürich の暗号文解読、NSA の AI 暗号研究規制案、Lean による特異点解消の証明など"
tags: ["hackernews", "AI", "math", "cryptography", "hardware"]
---

## 1. [Making open-source models reliable research assistants for mathematicians](https://hy.tencent.ai/research/hymath?langVersion=en)

**Score:** 869 | **Comments:** 307 | **Posted:** 2026-12-07 01:04 | [Post](https://news.ycombinator.com/item?id=50784883)

Tencent Hunyuan が、オープンモデルを数学者向けの研究アシスタントとして使えるようにした取り組みを公開した。コメントによれば、140題の未解決問題ベンチマークのうち65題を解決し（Hy4 単体で52題、ハーネス併用で追加13題）、解答は GitHub に公開されている。（記事本体は取得できなかったため、コメントに基づく要約）

### Key Discussion Points

- **lsb**: Artificial Analysis 指数で35程度のモデルでもこれだけ見つけたのは印象的で、最新の Qwen などローカルモデルでも適切なハーネスがあれば同様の成果が出るはずだと指摘。
  - **Balinares**: 証明ではなく、数学的に重要で真だと判断できる新しい予想を出せるモデルがあるのか疑問。
  - **CoolestBeans**: 数学の証明は推論能力の良い指標ではないのかもしれない。
- **albert_e**: 「65」が解いた問題数であることを記事から引用して整理（Hy4 単体52＋追加13）。
- **buildbot**: 自作の Lean 形式化ベンチ AutoFormBench（74問）で Hy4-Flash は32%と、ローカル／クラウドモデルの中で次点クラスの成績。
- **coffinbirth**: 主役は Lean による試行錯誤ループであり、結局は時間とトークン（お金）の問題ではないか。
  - **GuB-42**: チェスエンジンの探索・ルール・評価の3要素に例え、モデル・Lean・ハーネスの全部が寄与していると反論。
  - **shawnz**: 人間と同様にヒューリスティクスで導くランダム探索であり、総当たりではない。
- **fireflysentinel**: オープンモデルの知能は Haiku 以下だという評価もあり、まず Haiku で試すべきだと主張。
  - **rbehrends**: AA 指数は雑多な指標の寄せ集めで、分野別の能力は分からない。コーディング指数では主要なオープンウェイトモデルが Haiku を上回る。
  - **arational**: オープンウェイトを使えば結果や攻め筋を先取りされる心配がない。

## 2. [Cracking the cryptogram in a Zürich law firm's window](https://www.dogatekin.com/blog/zurich-cryptogram/)

**Score:** 501 | **Comments:** 79 | **Posted:** 2026-12-07 01:20 | [Post](https://news.ycombinator.com/item?id=50785014)

チューリッヒの法律事務所の壁面に刻まれた、48種類の記号による6パネルの換字式暗号を解読した記事。シミュレーテッドアニーリングと四文字連鎖の頻度でラテン語に収束し、パネル1は2015年の制作を記すコロフォン、パネル2〜6はオウィディウス『変身物語』第1巻の「四つの時代」の一節だった。

### Key Discussion Points

- **vivin52**: 機械が作る完璧さが今は人工的で安っぽく見え、不完全で偶然のものこそ有機的で貴重に感じると語る。
  - **OkGoDoIt**: 著者が Claude に丸投げせず手作業で解いたのが良く、手法の相談に AI を使うのは健全な使い方だと評価。
- **huhtenberg**: 換字式暗号の解き方を段階的に紹介するポーの『黄金虫』を再読すべきと推薦。
  - **acabal**: ブラウザで読めるリフロー版（Standard Ebooks）を紹介。
  - **SamBam**: 作中の英語文字頻度で T が10番目なのは、標準的な頻度表（T は2位前後）と合わず不思議だと指摘。
- **omoikane**: 手で解ける可能性のある換字式暗号が好きで、最近遊んだゲームにも手動で文字を割り当てる「コーデックス」機能があったと紹介。
- **Gehinnn**: ChatGPT でもこの種のパズルを一発で解けてしまうのが寂しいと述べ、共有チャットを提示。
  - **bdnsn**: 共有チャットから「4m 19s nachgedacht」と利用者の言語が漏れている点に注目。
  - **bonoboTP**: こんなことができるプログラムを作った人類の成果に感嘆。
- **ahmedfromtunis**: 先進国の人々が、ごく少数しか気づかない細部に注ぐ労力に驚くと述べる。
  - **ivanjovanovic**: チューリッヒは企業が遊び心ある発信をしやすい土地柄だと説明。
  - **ovi256**: テック系クライアントに「この事務所は分かっている」と伝える効果もあるのでは。

## 3. [Pelican Ride – a 3D ASCII pelican on a bicycle, rendered in a single <pre>](https://chetaslua.github.io/pelican-ride/)

**Score:** 373 | **Comments:** 81 | **Posted:** 2026-12-07 12:41 | [Post](https://news.ycombinator.com/item?id=50790743)

自転車に乗るペリカンを、単一の `<pre>` 要素内のASCII文字で3Dレンダリングしたインタラクティブなデモ（ページタイトルは「pelican.ride - an ASCII machine」）。記事本文はほぼ無く、コメントからリポジトリの存在と操作が可能なことが分かる。

### Key Discussion Points

- **velo_aprx**: AI 時代にこれがどれほどの労力か分からず、寂しい気持ちになる。
  - **FartyMcFarter**: かつては立派な技だったが、今では安っぽく見られてしまう。
- **qingcharles**: インタラクティブだと気づくのに少しかかった（下部に操作UI）。
  - **raffael_de**: 文字を選択しようとしたら動いて感心した。
- **astrobiased**: 独創的な作品ならAI利用は価値を損なわず、技術スタックの負担を減らして成果に集中できると擁護。
- **kinduff**: ズームアウトするとより細部が見え、FPSは下がる。
  - **thefourthchime**: iPhone Air では性能問題なし。
- **Fe2O3**: レンダラーを Node に移植し、24bit ANSI でターミナル実行できるようにした。
  - **kinduff**: ターミナルでズームアウトすると3Dモデルのようなものが見える。

## 4. [Anonymous Lean proof of resolution of singularities](https://www.math.ias.edu/~bhatt/resolutions/index.html)

**Score:** 334 | **Comments:** 189 | **Posted:** 2026-12-07 10:58 | [Post](https://news.ycombinator.com/item?id=50790089)

IAS のページで公開された、特異点解消定理の Lean による匿名の形式証明。ページは Cloudflare のチャレンジで取得できなかったため、コメントに基づく要約。コメントによれば、広中平祐がフィールズ賞を受けた制限版以来の約60年来の未解決問題への成果とされ、AI を使った大規模推論で作られたとみられる。

### Key Discussion Points

- **modeless**: 数学の発見速度が過去6か月で通常の約25年分に相当するという記事を挙げ、医療など他分野でも再現できるかが最大の問いだと述べる。
  - **boomlinde**: LLM が証明らしきものを出し検証器が却下を返す反復で成り立っており、検証可能な領域だからこその成果だと整理。
  - **luckystarr**: Lean に相当するものが生物学にあればできるが、フィードバックが数か月〜年単位だと遅くなる。
- **pkoird**: 代数幾何・数学全体にとって画期的な結果で、広中は制限版でフィールズ賞を得た、と文脈を説明。
  - **abixb**: ナビエ–ストークスやリーマン予想級の話なのかと質問。理論数学にこれほど技術界が沸くのは初めてだと述べる。
- **Aboutplants**: 大手ラボ以外の匿名の主体が出したことの方が大きなニュースで、推論費用は数百万ドル規模のはずだと指摘。
  - **dhx**: 著者のページによれば Fable 5.1 が中心で検証に Astra を使い、入力約1000億トークン・出力約3億トークン、総額約13.5万ドルと推定。
  - **noosphr**: 実務ではフロンティアモデルを使いつつ、公表コストの100分の1〜1000分の1で同等の成果が出せる。
- **fireflysentinel**（投稿者）: Azure 上の Lean ライブコンパイルを公開。
- **normcu**: コードの大きさより、定理の記述が問題を正確に定義しているかの確認が重要だと指摘。

## 5. [NSA weighing restrictions on AI-powered cryptography work](https://www.reuters.com/world/us-nsa-weighing-restrictions-ai-powered-cryptography-work-2026-12-06/)

**Score:** 279 | **Comments:** 278 | **Posted:** 2026-12-07 05:29 | [Post](https://news.ycombinator.com/item?id=50787397)

Reuters は、NSA が AI を使った暗号研究に制限を設けることを検討していると報じた。Reuters は既知のスキップ対象で、Wayback にも本文が無かったため、タイトルとコメントに基づく要約。

### Key Discussion Points

- **dantillberg**: NSA が古典的な暗号解読上の大きな弱点の存在を想定しているのではと推測。
  - **roca**: 「AI が見つけうる弱点があるかもしれない」と考えているだけで、既に発見済みかは重要でない。
  - **CoolestBeans**: 防御が目的なら、歴史の浅いポスト量子暗号の弱点探しこそフロンティアラボにやらせるべき。
- **ComplexSystems**: 90年代の暗号規制を連想する一方、暗号はもう終わりかもしれないと感じる。
  - **timr**: ここ数週間の根拠のない噂に基づく話だと反論。
  - **verandaguy**: 暗号の死は誇張だが、進展の速さに社会の備えが追いついていない懸念はある。
- **davesque**: フロンティアラボが国に恐れられ国有化の口実になりかねないと懸念。
  - **octoberfranklin**: 国有化すれば最も価値のある人材が去るため不可能に近い。
  - **cryptonector**: 規制を課せるなら国有化は不要だという見方。
- **rileymat2**: どの権限で制限できるのか。従来の輸出規制も国内で共有する暗号には適用されなかった。
  - **morpheuskafka**: 原子力の「制限データ」のような枠組みは暗号には適用されない。
  - **cryptonector**: 法的根拠は弱く、ラボが政府の契約業者である場合に最も強いとの趣旨（Claude に尋ねた結果として）。
- **rockskon**: NSA は規制機関ではなく、民間企業の暗号研究の公表を一律に制限はできない。

## 6. [Open source firmware for MediaTek MT7601U USB WiFi cards](https://github.com/matu6968/open-mt7601u-fw)

**Score:** 162 | **Comments:** 47 | **Posted:** 2026-12-07 06:33 | [Post](https://news.ycombinator.com/item?id=50788025)

MediaTek MT7601U 用のRAMファームウェアのオープンソース実装。Linux 標準の mt7601u ドライバと動作し、接続・鍵・チャネル・レート制御はLinux側、ファームウェアは起動・USB/DMA・eFuse・無線キャリブレーションを担当する。NDS32 向けにGCC 16でビルドし、イメージは約32KB。

### Key Discussion Points

- **bananaboy**: 開発者のおもちゃカメラのリバースエンジニアリングも見ていたと言及し、RE 中心の活動だと推測。
  - **mateusz6768**（投稿者）: 主に AI で作った。リバースエンジニアリングは GPT 6.1 Sol、残りの実装は GPT 6.2 Sol と Claude Sonnet 5.5。
- **mmaunder**: Wake-on-WLAN の処理を改造し、HMAC 認証された「ノック」でのみホストを起こすような使い方ができると指摘。
  - **toomuchtodo**: WireGuard が正しい鍵なしでは存在を隠せる点と同様のステルス性に言及。
- **cromka**: AI によるRE が普及し、署名なしのクローズドなファームウェアはほぼ無くなると予想。
  - **CamperBob2**: 逆に EU の Cyber Resilience Act が署名付き更新と安全な起動を要求するため、署名の普及が進むと反論。
- **hedora**: ファームウェアブロブは計画的陳腐化の主因であり、ソース化で古い機器が廃棄されずに済む。バックドア対策にもなる。
- **hizlikovboy27**: ドライバ／ファームのデバッグが容易になる点が重要。古いチップでは動くが、新しいハードの署名には未知数。

## 7. [I spent $715 trying to claim the Pangram bounty using the LessWrong corpus](https://www.lesswrong.com/posts/JgPRrqnRHqENDmTCy/i-spent-usd715-trying-to-claim-the-pangram-bounty-using-the)

**Score:** 119 | **Comments:** 80 | **Posted:** 2026-12-07 12:19 | [Post](https://news.ycombinator.com/item?id=50790598)

AI 文章検出器 Pangram の誤検出（偽陽性率0.0090%を謳う）を引き出す懸賞に、LessWrong の2020年以前の人間による文章など約1,200箇所で挑戦したが、1件も誤検出させられなかった。著者は Pangram を信頼できると結論づけ、新規ユーザーの投稿ではフラグ率が2024年16%から2026年74%に上昇したと報告している。

### Key Discussion Points

- **azakai**: 2020年以前のテキストだけで、LLM の学習データに含まれている可能性が弱点。
- **sebasv_**: 学習データに入っていれば過学習の見え方そのものであり、偽陽性率の検証にならない。新規に書いた未公開テキストで試すべき。
- **rcr-anti**: LLM で下書きした技術文書は、言い換えてもAI判定が残った。自分が LLM に似た書き方になってきたのかもしれない。
- **Aerroon**: 検索エンジンで2020年以前と判定できてしまう可能性があり、検証には新規テキストが必要。
- **8by3**: 著者が一部 Claude で書いたと述べるこの投稿自体が Pangram で100%人間と判定されたことに言及。
- **andai**: API料金が100語あたり約0.05ドルで、入力のみにしては高いのではないかと疑問を呈する。

## 8. [Hardware design rules you should never break](https://predictabledesigns.com/hardware-design-rules-never-break/)

**Score:** 118 | **Comments:** 35 | **Posted:** 2026-12-04 08:23 | [Post](https://news.ycombinator.com/item?id=50753954)

Predictable Designs による、回路・基板・電源・ファームウェア・筐体にわたる21のハードウェア設計ルール集。コネクタを基板の反対側に置かない、ウォッチドッグを有効にする、テストポイントを付ける、ESD保護を省かない、AC-DC電源を自作せず認証済みアダプタを使う、などを挙げる。

### Key Discussion Points

- **russdill**: スティッチングビアの EMI 抑制効果は多くが誤解で、波長に対して間隔が合わず、必要なのは信号のリターンパスが切り替わる箇所だけ。
- **childintime**: リチウム電池は NMC ではなく LiFePO4 を使えば安全で扱いやすく、3.3Vレールの UPS にもなる。
- **ryandrake**: リストは良い電気設計、商用製品向け（EMI/FCC）、利用者を締め出す施策の3つが混ざっていると指摘。
- **exmadscientist**: 入力保護と ESD 保護は熟練者でも見落とす。8/20µs サージ定格の ESD ダイオードを選ぶのが良い。
- **NegativeLatency**: デバッグポート無効化・カスタムファームウェア禁止の助言は反消費者的で電子ゴミを増やす。
- **winrid**: ESD 保護を省いた試作がそのまま現場投入され、粉塵でセンサーが誤動作した経験を共有。

## 9. [FreeCAD 26.3 released, moving to three releases a year](https://github.com/FreeCAD/FreeCAD/releases/tag/26.3)

**Score:** 80 | **Comments:** 38 | **Posted:** 2026-12-07 12:31 | [Post](https://news.ycombinator.com/item?id=50790663)

FreeCAD が年3回のカレンダー方式バージョン（次は27.1）に移行し、26.3 を公開した。複数ドキュメントの同時編集、質量特性コマンド、アセンブリのスナップショット、CAM の3+2加工、FEM の自動ヘキサメッシュ、BIM のレポートツールなどが加わった。

### Key Discussion Points

- **Always42**: SolidWorks > Fusion360 > FreeCAD > SketchUp という個人的評価で、FreeCAD は荒削りだが良くなってほしい。
- **ycui7**: 大規模アセンブリの性能が実用化の障壁ではないかと疑問。
- **stavros**: LLM に部品設計をさせる Solidcraft を試し、OpenSCAD の複雑な箱を一発で再現できた。
- **ReptileMan**: FreeCAD の開発速度向上を歓迎。バイブコーディング製 CAD アプリも増えている。
- **vrighter**: 内容未確定でも固定スケジュールで出荷し続ける方針に疑問を呈する。
- **beyondpeaksstud**: 年3回の小さなリリースの方が、テストもアップグレードも楽になるだろう。

## 10. [The software industry was built on a capability gap that no longer exists](https://blog.con.rs/2026/12/02/capability-gap.html)

**Score:** 42 | **Comments:** 27 | **Posted:** 2026-12-04 03:14 | [Post](https://news.ycombinator.com/item?id=50750056)

ソフトウェア産業は「作るのが難しく高価」という希少性から生まれたが、AI がそれを取り除いたと論じる記事。コードレビューなど旧来の規則がボトルネックになるとして、エンジニアリング時間でなく注意力を配分し、実ユーザーで検証する新しいルールを提案する。ネットワークや標準など規模が重要な領域は残るとする。

### Key Discussion Points

- **hoppp**: 同僚のバグ調査を頼られるほどの強みが LLM で消え、設計力があっても差になりにくいと実体験を語る。
- **einrealist**: 安く作れるのは学習済みの単純な領域でコンテキストに収まる場合に限られ、それ以外では LLM はすぐ破綻する。
- **sureglymop**: AI が強いのは変更・検証・修正のループを疲れず高速に回せるからだと指摘。
- **firefoxd**: 引用された「17日で年商100万ドル」の根拠を疑い、リンク先を辿ると印象が逆になると指摘。
  - **yellow_lead**: 同じ例について、本人は今はARRが0だと述べていると指摘。
- **yokoprime**: コードは安くなったが、一貫したプロダクトの維持は期待値が上がり、むしろ難しくなった。

## Trends

- **AI × 形式検証・数学**: Tencent の未解決問題ベンチ（#1）と Lean による特異点解消の証明（#4）が並び、検証器付きの AI ループが成果を出す流れが目立つ。その延長で、AI 暗号研究への NSA の規制検討（#5）にも議論が及び、暗号の将来への不安が語られた。
- **AI とクラフトの価値**: ASCII ペリカン（#3）や暗号解読の記事（#2）では「AI 時代に手仕事はどう見られるか」という複雑な感情が繰り返し語られ、ソフトウェアの希少性の喪失（#10）や AI 検出器の信頼性（#7）にもつながる。
- **ハードウェアとオープン化**: AI を使った RE で作られたオープンなファームウェア（#6）、設計ルール集（#8）、FreeCAD（#9）と、物理寄りの話題でもオープン化と AI の影響が議論された。
