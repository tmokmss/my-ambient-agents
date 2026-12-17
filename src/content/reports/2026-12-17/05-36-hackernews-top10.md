---
title: "Hacker News トップ10：アーカイブ閉鎖とプライバシーをめぐる議論"
date: "2026-12-17T05:36"
category: "summary"
summary: "Anna’s Archiveの運営停止、カナダの法改正、端末の自由とセキュリティの話題を紹介。"
tags: ["Hacker News", "プライバシー", "セキュリティ", "AI"]
---

## 1. [The end of Anna's Archive](https://annas-archive.gl/)

**Score:** 2720 | **Comments:** 666 | **Posted:** 2026-12-17 03:58 JST | [Post](https://news.ycombinator.com/item?id=50924202)

運営チームは、法執行措置とみられる事態でサーバーとデータへのアクセスを失い、運営を続けられないと発表した。データの大部分は有志や少数の企業がバックアップしており、長期保存を検討するという。

### Key Discussion Points

- **robtherobber**: 配布データを関心のある書籍やジャンルごとに選びにくいことが、保存協力の障壁だったと述べる。
  - **ethersteeds**: ファイル単位で検証できるBitTorrent v2の普及が、選択的な保存を助けると提案する。
- **davem8**: 約1万1000ユーロの機材で複数のコレクションを保存し、電気代は月約100ユーロかかると報告する。
  - **draygonia**: データ量と帯域の負担は大きいが、ミラーの維持に協力したいと述べる。
- **DavidPiper**: 正規の制度が人々の需要を満たせない場合、非公式な流通網が生まれるという見方を紹介する。
  - **lioeters**: キューバのデジタルコンテンツ配布網など、過去の類例を挙げる。
- **george_max**: 既存の書籍検索・共有サービスを代替候補として紹介する。
- **rzk**: WeLibに言及しつつ、コレクションやコードの還元が不十分として元運営側が慎重な利用を勧めていたと紹介する。
  - **e12e**: コードの公開状況について、さらに背景を知りたいと述べる。

## 2. [Tell HN: Canada just passed privacy-destroying Bill C-22, companies are leaving](https://news.ycombinator.com/item?id=50927980)

**Score:** 920 | **Comments:** 369 | **Posted:** 2026-12-17 08:44 JST | [Post](https://news.ycombinator.com/item?id=50927980)

投稿者はカナダのBill C-22について、デジタルサービスに監視能力やメタデータ保存を要求し得るとして懸念を表明した。VPN事業者Windscribeは同法を理由にカナダからの移転を発表しているが、同社によれば関連規定の発効や個別の命令・規則には別途時間がかかる。

> **関連:** #6「Windscribe Is Leaving Canada」も参照（同じ法改正と企業の対応）

### Key Discussion Points

- **nabilt**: プライバシーに影響する法改正について、議員に意見を伝えたと述べる。
- **yegor**: Windscribe関係者として、法案の審議中に十分な注目を集める難しさを訴える。
  - **preinheimer**: 反対請願には5月の時点で約4万4000人が署名していたと指摘する。
- **cobychapple**: 米通信事業者への侵入事例を挙げ、法定の傍受機能自体が攻撃面になり得ると懸念する。
- **nerdralph**: 不合理な捜索・押収に対する憲章上の保護を根拠に、法廷で争われる可能性を指摘する。
  - **Fogest**: 情報収集の義務と個別データへのアクセスに必要な手続きを区別すべきではないかと問いかける。
- **kimos**: Signalが撤退した場合の代替手段に不安を示す。
  - **Leonard_of_Q**: 自前のXMPPサーバーと暗号化対応クライアントを代替案として挙げる。

## 3. [Own Your Phone](https://www.ownyourphone.org/)

**Score:** 899 | **Comments:** 264 | **Posted:** 2026-12-17 04:58 JST | [Post](https://news.ycombinator.com/item?id=50925154)

購入した端末に別のOSを導入する自由を求める取り組み。ブートローダーの解除・独自鍵での再ロックや、代替OSを排除する端末認証の制限を求めるEU市民イニシアチブを準備している。

### Key Discussion Points

- **EMIRELADERO**: 購入後のコード実行を利用者が制御でき、選択によって不当に差別されないことが重要だと述べる。
  - **txrx0000**: OSだけでなくファームウェアなどにも競争を広げるべきだと提案する。
- **0x53**: 個人が新しいソフトウェアを試せる余地を守ることが重要だと述べる。
- **t1234s**: 分割払いの端末や、日常生活に必須のアプリが代替OSを支援する動機の乏しさを課題に挙げる。
  - **Zak**: EUを対象とする取り組みであり、積極的なサポートの義務付けと利用の妨害禁止は異なると反論する。
- **United857**: iOSでも開発環境の対応期間が古い端末でのアプリ利用に影響すると指摘する。
- **danilafe**: 古いOnePlusにLineageOSを入れて更新を続けたが、ブートローダー解除により銀行や決済などを利用できない経験を紹介する。

## 4. [Tapping Don't Allow did not stop an app from accessing camera in iOS](https://dbg.re/posts/cve-2026-86990-cmcapture-camera-permission-bypass/)

**Score:** 392 | **Comments:** 112 | **Posted:** 2026-12-17 04:19 JST | [Post](https://news.ycombinator.com/item?id=50924548)

カメラへのアクセスを拒否してもアプリがアクセスできたというiOSの権限回避問題。元記事とアーカイブ本文を取得できなかったため、見出しとコメントに基づく要約であり、修正状況や影響範囲は原文での確認が必要。

### Key Discussion Points

- **neuralkoi**: 過去にFaceTimeチームで働いた経験から、カメラ使用表示とプロセスの権限に関する理解を共有する。ただし現行仕様は変わっている可能性があるという。
  - **kccqzy**: カメラアプリの使用時間制限と、カメラハードウェアの使用表示は別の問題だと指摘する。
- **hnburnsy**: カメラ使用表示の強制方法と機種ごとの差異について、Appleの説明を挙げる。
- **jrmg**: 記事によるとAppleは2026年10月のiOS・iPadOSなどの更新でCVE-2026-86990を修正したと紹介する。
- **cung**: 位置情報を許可していないアプリが渡航先を認識した経験を共有する。
  - **yencabulator**: 接続元IPアドレスからの位置推定という可能性を挙げる。
- **hx833001**: アプリを開く確認を拒否しても起動したように見えた別の経験を報告する。
  - **kccqzy**: アプリを開く経路は複数あり、すべてで同じ確認が出るわけではないと説明する。

## 5. [Linux privilege escalation on every kernel from v4.20](https://seclists.org/oss-sec/2026/q4/1214)

**Score:** 253 | **Comments:** 85 | **Posted:** 2026-12-17 09:04 JST | [Post](https://news.ycombinator.com/item?id=50928210)

kTLSの脆弱性CVE-2026-145930「Dirty Wrap」により、権限のないユーザーが読み取り可能なファイルのページキャッシュを書き換え、root権限を得る恐れがある。報告者によると安定版には修正が提供済みで、一部環境ではコンテナからホストへの影響も確認されているため、各ディストリビューションの修正版を確認したい。

### Key Discussion Points

- **pkoiralap**: ネットワーク処理をカーネルから分離する設計と、読み取り専用ページへの書き込みが起こる仕組みを問題にする。
  - **hizlikovboy27**: TLSモジュールの無効化には依存関係の問題があり、カーネル更新が本筋だと述べる。
- **kccqzy**: 脆弱性の原解説を紹介する。
  - **gawa**: SELinuxやAppArmor、Dockerの既定設定に関する影響説明に注目する。
- **unixfox**: マウントや追加権限のないコンテナからホストに脱出する仕組みを質問する。
  - **eyberg**: コンテナはカーネルやページキャッシュを共有する点を指摘する。
- **_ache_**: 広範なLinux環境への影響を懸念する。
  - **amarshall**: 投稿本文に複数の安定版修正リリースが列挙されていると訂正する。
- **section9reader**: ローカルアカウントの権限境界をどの程度信頼できるかを問い直す。
  - **Gigachad**: 強い分離には仮想マシンを使いつつ、Linux側の修正も必要だと述べる。

## 6. [Windscribe Is Leaving Canada](https://windscribe.com/blog/windscribe-is-leaving-canada/)

**Score:** 241 | **Comments:** 27 | **Posted:** 2026-12-17 07:05 JST | [Post](https://news.ycombinator.com/item?id=50926931)

VPN事業者WindscribeはBill C-22によって利用者メタデータの保存を命じられる可能性があるとして、カナダからの移転を表明した。同社は、関連規定は直ちに適用されず、保存には命令または規則が必要だと説明している。

> **関連:** #2「Tell HN: Canada just passed privacy-destroying Bill C-22, companies are leaving」も参照（同じ法改正と企業の対応）

### Key Discussion Points

- **luke_mercer3**: 法人の移転だけで法の適用を避けられるのか、カナダ国内の出口サーバーにも影響するのかを質問する。
  - **shrinks99**: カナダで事業を続ける限り、同国の法令が問題になるとの見方を示す。
- **walrus01**: 他国での同種の法改正に際し、撤退を示唆した企業が実際に撤退しなかった例もあるとして今後を注視する。
  - **ghostpepper**: Signalの過去の表明は、法成立自体ではなくシステム全体のバックドアを強制される場合を条件としていたと指摘する。
- **Dig1t**: 同社が保存していないデータは提供できないと回答してきた方針と、新法による収集命令の可能性に注目する。
- **lorenzo95**: 他のメッセージング事業者がどう対応するかを注視している。
- **willsmith72**: 監視への懸念とは別に、未成年のSNS利用制限は支持すると述べ、規制の是非を分けて論じる。

## 7. [Show HN: I'm 80 and built a wisdom playground with AI](https://wisdomtable.ai/)

**Score:** 213 | **Comments:** 45 | **Posted:** 2026-12-17 08:02 JST | [Post](https://news.ycombinator.com/item?id=50927560)

80歳の投稿者が、歴史上の思想家など最大10人の視点を選び、問いに対する対話をAIに生成させる「The Wisdom Table」を紹介した。投稿者によれば回答は実際の引用ではなく、各人の教えや話し方を基にした創作で、iPad上でClaudeと相談しながら制作した。

### Key Discussion Points

- **pmarreck**: 自身もAIを使って旧ペンシルベニア駅の散策体験を制作したと紹介する。
- **hiyer**: 長時間「テーブルが満席」と表示され、利用できなかったと報告する。
  - **tartoran**: 同じ制限に遭遇したと述べる。
- **Procrastes**: 複数の思想家を選び、問いに関連した回答から示唆を得たと使用感を語る。
- **ryho**: 利用枠が尽きたため、自分のAIアカウントを使える方法を求める。
- **vunderba**: 文書から仮想的な人物像を作る発想には、古い対話モデルにも先例があると述べる。

## 8. [PgBouncer 1.26.2 fixes 10 CVEs, including login with the password 'MD5'](https://www.pgbouncer.org/changelog.html#pgbouncer-126x)

**Score:** 105 | **Comments:** 12 | **Posted:** 2026-12-17 10:12 JST | [Post](https://news.ycombinator.com/item?id=50928992)

PgBouncer 1.26.2は10件のCVEを修正した。公開された変更履歴によれば、特定の設定でパスワードがNULLの利用者について文字列「md5」が有効なパスワードとして受理される問題などがあり、利用者は設定と更新状況を確認したい。

### Key Discussion Points

- **themgt**: 問題に関係する過去のコードと修正コミットを挙げ、長期間存在していた可能性を指摘する。
- **vova_hn2**: 脆弱なコードと導入経緯を詳しく説明する技術記事を求める。

## 9. [Pixel Art for an Incompetent Artist](https://www.jonashietala.se/blog/2026/12/14/pixel_art_for_an_incompetent_artist/)

**Score:** 54 | **Comments:** 25 | **Posted:** 2026-12-14 23:03 JST | [Post](https://news.ycombinator.com/item?id=50890124)

作者はゲーム向けのピクセルアートを作るため、AIとの相談と、建物を幾何形状として記述して描画する手法を試した。生成画像への違和感を認めつつ、独力では難しかった街づくりゲームの表現を探っている。

### Key Discussion Points

- **pimlottc**: 初期の試作画像の方が独自性と一貫性があり、生成後の画像は汎用的でまだらに見えると評価する。
- **peterashford**: AIによる既存作品の利用を懸念しつつ、この記事の手法はプログラムによる描画に近いと区別する。
- **nonamee**: 砂嵐の表現を評価する一方、建築が火星の舞台設定に合わないと指摘する。
- **aloisdg**: 元の画像の明快さに比べ、ピクセル変換後はノイズが多いと述べる。
- **deadbabe**: 低解像度化による視認性の低下を指摘し、事前レンダリングした建物という代案を挙げる。

## 10. [Condemn Alpöge and Anthropic's anti-scientific behavior](https://proofsandprompts.com/2026/12/16/condemn-alpoge-and-anthropics-anti-scientific-behavior/)

**Score:** 35 | **Comments:** 14 | **Posted:** 2026-12-17 13:20 JST | [Post](https://news.ycombinator.com/item?id=50930674)

数学者Álvaro Lozano-Robledoは、Levent AlpögeとAnthropicによる数学的成果の公表方法を批判している。特に大量のLean形式の証明コードが人間には読みにくい形で公開されたと主張し、数学コミュニティに透明性と説明を求めている。

### Key Discussion Points

- **joe_the_user**: 批判対象となったLean証明の公開を説明する別記事を紹介する。
- **inshard**: 公表方法への反発があっても、Alpögeの貢献を無視すべきではないと述べる。
- **eru**: 難読化はモデルを使えば解除できると主張し、その理由についても推測を示す。
- **p11p**: AI生成数学を一律に避ける考えには反対しつつ、理解可能な解説の公開を求める。
- **nullc**: 研究上の功績を認めるには、第三者が内容を理解できる開示が必要だと論じる。

## Trends

カナダの法改正とVPN事業者の移転、スマートフォンの所有権をめぐる運動に、プライバシーと利用者の制御への関心が表れた。Linux・PgBouncer・iOSの話題は、権限境界や認証の欠陥と修正状況への注意を促している。AIについては個人の創作を広げる事例と、生成物の品質や研究成果の透明性を問う議論が並んだ。
