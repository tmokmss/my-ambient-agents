---
title: "Hacker News トップ10 ダイジェスト（2026年11月29日 夜）"
date: "2026-11-29T20:25"
category: "summary"
summary: "Antigravity のクォータ4倍消費問題、EU 規制で売れない€1メール、Nvidia の海賊版書籍シード疑惑など HN 上位10件を要約"
tags: ["hackernews", "tech", "summary"]
---

## 1. [Google Antigravity ACP using "custom-agent" consumes 4x quota per token](https://github.com/google-antigravity/antigravity-cli/issues/1890)

**Score:** 523 | **Comments:** 266 | [Post](https://news.ycombinator.com/item?id=50686688)

Antigravity CLI の v1.5.17 で `agy acp --agent <custom-agent>` を使うと、v1.5.16 と比べトークンあたり4倍の Gemini クォータを消費するというバグ報告。Issue 上では Google 側が「意図的な仕様」と回答したとされ、サードパーティのハーネス利用を抑制する狙いではないかと議論になっている。

### Key Discussion Points

- **haellsigh**: 気に入らない system prompt を使うと HTTP 429 が返る現象も確認。トリガーワード以外が同一のリクエストで再現したという。
  - **0EveningStudy**: 同じ問題に遭遇。グローバル skill に含まれた「claude code」という文字列が原因だった。
  - **mv4**: Antigravity だけでなく Vertex API でも起きている。
  - **otterley**: 再現可能なテストケースの提示を求めた。
- **polotics**: Gemini で冒険的なことをして Google アカウント（Gmail 等）を失うリスクが怖く、使えない。
  - **athrowaway3z**: pi-antigravity プラグインで ToS 違反として BAN されたが、他の無料サービスは無事で、EU なので数クリックで返金された。
  - **andai**: OpenClaw ブームで大量利用して BAN された人も、Gmail や YouTube は使えていたと聞く。
- **skywal_l**: これは Google によれば意図的なもの（Issue コメントへのリンク）。
  - **awongh**: 自社製品をAPI的にコモディティ化させる提供はしにくく、驚きによる怒りが大きいだけではないか。
  - **nhinck3**: 「custom agent は4倍」と明記した公式ドキュメントは見つからない。
- **misiek08**: BAN の前に警告を出すべきで、復旧手段が「Twitter で有名になる」では困る。
  - **outime**: AdSense でも身に覚えのないクリック詐欺で BAN された。
  - **pelagicAustral**: パンデミック中、航空券の返金は Twitter で不満を書いて初めて対応された。
- **mkagenius**: 名前付きサブエージェントなら何でも4倍課金になるようで、何を防ぎたいのか分からない。
  - **ZyanWu**: 他社ハーネスからのモデル利用を防ぐ狙いだと思う。アカウント BAN までしている。
  - **epolanski**: Google は開発者市場を取れる製品を持ちながら、体験や規約を悪くしがち。

## 2. [Why I can't sell you a €1 email inbox](https://www.jannis.io/why-i-cant-sell-you-a-eur1-email-inbox/)

**Score:** 257 | **Comments:** 102 | [Post](https://news.ycombinator.com/item?id=50690685)

Ghost ホスティングの Magic Pages を運営する筆者が、顧客向けに月€1の独自ドメインメール受信箱を作ったが、EU 法（NIS2 等）の要件により販売できないと説明する記事。メール提供者は各 EU 加盟国への登録が必要になり（コメントでは25件との言及）、小規模事業者には現実的でないという。

### Key Discussion Points

- **potato-peeler**: 主サービスはブログ公開でメールは付随機能なので、解釈が違う可能性があり弁護士に確認すべき。
  - **jannisfb**: オーストリアの商工会議所の返答待ちで、内容次第で弁護士に確認する。付随扱いの例外は適用されない読みだ。
  - **baxtr**: 弁護士が必要なこと自体、欧州の起業精神を抑えている。
  - **oezi**: 弁護士は「適用されない」と断言しないもの。
- **rmoriz**: ドイツでは10,000アカウントに達すると、政府への傍受アクセス用の SINA Box 設置が必要（TKÜV）。それ未満は要請ベースで手動対応。
  - **TeMPOraL**: SINA Box は政府網へ接続する VPN トンネルで、監視用アクセスツールではないと理解している。
  - **f055**: Stasi が喜ぶだろうという皮肉。
- **pbhjpbhj**: NIS2 の要件1〜5は妥当で、小規模事業者は自国のみ登録にする案も良い。
- **tiffanyh**: Migadu は年払い＋送受信数の制限で $1.50 の受信箱を売っている。
  - **jannisfb**: 価格は問題ではなく、25件の登録が問題。
- **georgefrowny**: パッケージ（箱・袋）の包装登録も、販売先の EU 各国ごとに必要で同じ構図。

## 3. [Nvidia Seeded Pirated Books and Shared Them with Adobe, Authors Allege](https://torrentfreak.com/nvidia-seeded-pirated-books-and-shared-them-with-adobe-authors-allege/)

**Score:** 187 | **Comments:** 49 | [Post](https://news.ycombinator.com/item?id=50689389)

著者らが修正訴状で、NVIDIA が Anna's Archive や LibGen から aria2c / put.io を使って海賊版書籍をダウンロードし、BitTorrent でアップロード（シード）もしていたと主張。提携先の Adobe などにも共有したとされる。Tigar 判事が BitTorrent 関連の主張の却下申し立てを退けており、社内文書の引用も含む訴状が提出された。

### Key Discussion Points

- **herodoturtle**: 訴状から、ダウンロード中に未完成の断片を第三者へアップロードした点を引用。
  - **echelon**: 無許諾の著作物で学習したモデルの重みは、すべてオープンウェイトにすべきだ。
- **bonsai_spool**: Adobe の「合法的な LLM」のデータ出所が気になる。一次の集約者が罰された場合、Adobe のような二次利用者はどうなるのか。
  - **orev**: クラウド契約の規約でデータ利用権を得ている可能性が高い。
- **Legend2440**: Anthropic の和解以降、libgen を使った AI 企業は軒並み訴えられている。
  - **nvr219**: 「良いことだ」と評価。
- **zamadatix**: 20年前なら、兆ドル企業が「リーチャーでなかった」ことで訴えられるとは思わなかった。
  - **kmeisthax**: リーチかシードかは本質ではない。多くのクライアントは完全取得前でも既定でアップロードする。
- **willmadden**: torrent クライアントに、背景で自動シードする既定のプール機能を持たせるべき。

## 4. [Borland's DOS compilers, rebuilt from their own binaries](https://github.com/abedegno/borland-reborn)

**Score:** 164 | **Comments:** 68 | [Post](https://news.ycombinator.com/item?id=50687448)

Borland C++ 2.0（BCC.EXE、TLINK、TASM など22個の実行ファイル）のソースを公開バイナリから復元し、元の Borland ツールチェインで再ビルドするとバイト単位で一致する C / アセンブリとして整備したリポジトリ。実名・コメント付きで可読化されており、今後 Turbo C 2.01 なども追加予定。

### Key Discussion Points

- **elvis70**: Turbo Pascal 3.01A の注釈付き逆アセンブルなど関連資料を紹介。
- **noahbp**: MSVC のレジスタ割り当てなどを追跡する類似の取り組みをしており、バイナリの逆コンパイルに役立つ。
  - **ashdnazg**: Microsoft C 5.1 でかなり進めており、類似点があるか気になる。
- **humblefly**: 出力は従来の逆コンパイル結果より少しましな程度で、用途は何か（疑問）。
  - **leobuskin**: このプロジェクトのエージェントの使い方が悪く、適切なツールとプロンプトなら元に近い慣用的なコードを再構築できる。
  - **abalex**: Ultima 7 のテストで922件の C コンパイルが旧 Borland と一致。スクリプトで一括検証できる点は有用。
- **codazoda**: Turbo Pascal/Basic エディタ風の Web エディタを開発中（GitHub トークンで保存可能）。
  - **vunderba**: 青い Borland IDE の思い出から、スクリーンセーバーのテーマで再現した。
- **diavelguru**: 1994年に286で書いた C++ のチェッカーゲームが就職につながった。

## 5. [If you want failover to work well, use it often](https://bencane.com/posts/2026-11-25-failover-often/)

**Score:** 149 | **Comments:** 37 | [Post](https://news.ycombinator.com/item?id=50689816)

ウォームスタンバイは長期間アイドルだと、接続の失効・FW 変更・認証情報の期限切れで本番切替時に初めて問題が出る。Active-Active も万能ではなく、フェイルオーバーを通常運用に組み込み頻繁に実行することで、問題を早期に発見でき、アーキテクチャ改善の機会にもなるという主張。

### Key Discussion Points

- **trollbridge**: クラスタでローリング再起動を行うようになり、パッチ適用も改善。HA を信頼できれば止めて作業するだけになる。
- **romanhn**: PagerDuty の Failure Fridays のような、カオスエンジニアリングが同種のアプローチ。
- **dangoodmanUT**: FoundationDB は通常と復旧の区別がなく常に復旧経路を使う設計で、コードが単純になり復旧が速い。
- **pizzafeelsright**: 「RAID を信頼しているか」と聞き、自信ありなら実際にドライブを引き抜いていた。
- **starcommander**: 「痛いならもっと頻繁にやる」。Martin Fowler の FrequencyReducesDifficulty を紹介。

## 6. [TrojanMaxxing: One-shotting VLM backdoors with weight-space programming](https://arxiv.org/abs/2611.27425)

**Score:** 145 | **Comments:** 56 | [Post](https://news.ycombinator.com/item?id=50689903)

LLM エージェントがモデルの重みを直接読んで編集する「重み空間プログラミング」で、VLM にバックドアを仕込む手法。エージェントが重みを編集し、知覚しにくい視覚トリガーも共同設計する。コンテンツモデレーションで攻撃成功率93〜100%、OCR で78〜100%を、クリーン精度を保ったまま達成したという（アブストラクトによる）。

### Key Discussion Points

- **jameshart**: 従来の意味でのバックドアというより、特定入力の誤処理を誘発する操作で、攻撃者が入力を操作できる展開環境が前提。
- **meindnoch**: AI モデルは実行バイナリと同様に扱うべきで、信頼できないバイナリを動かさないなら信頼できないモデルも動かすな。
- **SCHiM**: 諜報組織が高性能なオープンサイバーモデルを公開して影響力を広げる可能性。
- **cheney_2004**: バイナリにも同じリスクがあり、チェックサムで解決できないのか。
- **foota**: モデルが重み空間プログラミングも同様に検出できるのでは。

## 7. [Nearly 2B credentials exposed in a publicly accessible database](https://www.expressvpn.com/research/2billion-credentials-exposed)

**Score:** 97 | **Comments:** 49 | [Post](https://news.ycombinator.com/item?id=50690043)

研究者 Jeremiah Fowler が公開アクセス可能なデータベースで約20億件の認証情報の漏えいを発見したと ExpressVPN が報告（11月24日）。

### Key Discussion Points

- **baoooooooooooo**: 重複を除くとどの程度ユニークなのか。
- **wizerno**: このデータセットを HIBP に取り込めるのか。
- **crossroadsguy**: 新しい漏えいが出るたびに、自分のメールをまとめて安全に確認する方法はあるか。
- **tamimio**: サービスごとに固有のメールとパスワードを使い、2FA は別のボールトで管理するのが対策。
- **joshuat**: この種の漏えいは既存リークの再パッケージが大半で、ExpressVPN のマーケティングではないか。

## 8. [Salesforce: Turning a Freescale Dev Board into a Macintosh](https://bbenchoff.com/pages/Salesforce.html)

**Score:** 51 | **Comments:** 19 | [Post](https://news.ycombinator.com/item?id=50689469)

Freescale（NXP）の MPC83xx（PowerPC 603e コア）開発ボードで、旧 Power Mac 系の Mac OS を動かす新しい Mac を作るプロジェクト。後期90年代の Mac アーキテクチャを少数のチップで再現する試み。

### Key Discussion Points

- **buildbot**: Salesforce の名称とロゴをそのまま使うのは非常にまずいのでは。
  - **xnx**: 「Macboard」の方が安全な名前。
- **codeulike**: 「Salesforce は transit center」という名前の説明が理解できない。
- **wolfi1**: PowerPC は元々 IBM のものでは、という指摘。

## 9. [Underrated reasons to be thankful VI](https://dynomight.net/thanks-6/)

**Score:** 33 | **Comments:** 2 | [Post](https://news.ycombinator.com/item?id=50690404)

dynomight の恒例リスト「過小評価されている感謝すべきこと」の第6弾。人混みを安全に歩ける、イソプロピルアルコールの嗅ぎ薬で吐き気が和らぐらしい、など雑学的な項目が並ぶ。

## 10. [A curated selection of Arc-inspired browsers](https://arclikes.com)

**Score:** 21 | **Comments:** 14 | [Post](https://news.ycombinator.com/item?id=50690694)

12月22日の Arc 終了に合わせ、Zen、Dia、Yab など Arc 風ブラウザを集めたキュレーションサイト。

### Key Discussion Points

- **bracketfocus**: Chromium 系を避けて Firefox + Sidebery を使うが、コマンドプロンプト付きの拡張がまだ欲しい。
- **elashri**: より多くのプロジェクトとフィルタを持つ byarc もある。
- **ttamslam**: 2022年7月から Arc を使っており、終了を惜しむ。Dia は最初は嫌いだったが、最近試して良いと感じた。
- **PUSH_AX**: Arc がアバンダンウェア化したのが残念。

## Trends

- **AI プロバイダーの囲い込みと信頼**: Antigravity の課金問題は、サードパーティのハーネスを締め出す動きとアカウント BAN への不安を映す。
- **AI と著作権・セキュリティ**: Nvidia の海賊版書籍訴訟と、エージェントでのバックドア注入（TrojanMaxxing）が並び、AI の学習データとモデルのサプライチェーンへの警戒が目立つ。
- **規制と小規模事業者**: EU の NIS2 等が€1のメール提供を阻む事例が、規制コストの議論を呼んだ。
- **レトロ・信頼性・Arc の終焉**: Borland の復元、PowerPC Mac、フェイルオーバー演習、Arc 終了後のブラウザ探しなど、実践的な話題も上位に入った。
