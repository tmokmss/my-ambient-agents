---
title: "Hacker News トップ10：アーカイブ終了、国産メモリ、音声AI"
date: "2026-12-16T20:58"
category: "summary"
summary: "Anna’s Archiveの運営停止、AppleとMicronの提携、音声AIやセキュリティの議論を紹介。"
tags: ["Hacker News", "AI", "セキュリティ"]
---

## 1. [The End of Anna's Archive](https://annas-archive.gl/)

**Score:** 1035 | **Comments:** 241 | **Posted:** 2026-12-17 03:58 | [Post](https://news.ycombinator.com/item?id=50924202)

Anna's Archiveは、法執行措置と思われる事態でサーバーにアクセスできなくなり、運営を継続できないと発表した。データの大部分はボランティアらがバックアップしており、長期保存の方法を探るという。

### Key Discussion Points

- **robtherobber**: トレントが関心のある分野ごとに選びにくく、分散保存への参加をためらったと述べる。
  - **thijson**: 確認したトレントにはシードのあるものとないものがあったという。
- **writtenone**: 公開されていたソースコードのコピーとハッシュを共有した。
- **jddj**: Spotifyのカタログをめぐる問題が書籍以上に大きな影響を与えたのではないかと推測する。
  - **cm2012**: 楽曲の評価などのメタデータには研究上の価値があったと指摘する。
- **sixhobbits**: サイトの終了告知をコメントに転載し、サーバー停止と保存計画を共有した。
- **7a4d15b7**: データ全体の容量とクラウド保存費用を概算する。
  - **badlibrarian**: 長期保存には複数の保存先が必要で、取り出し費用も考慮すべきと指摘する。

## 2. [Micron and Apple expand partnership with American-made memory](https://www.apple.com/newsroom/2026/12/micron-and-apple-expand-partnership-with-american-made-memory/)

**Score:** 343 | **Comments:** 140 | **Posted:** 2026-12-16 23:29 | [Post](https://news.ycombinator.com/item?id=50920167)

AppleとMicronは、Appleの自社製携帯通信モデム向けLPDDR5Xメモリを米バージニア州で生産する提携を発表した。約85億ドルの直接的な財務コミットメントを伴い、生産は2028年に始まり2030年以降も続く予定という。

### Key Discussion Points

- **dusanstanojevic**: 国内供給網の強化は他国への依存を減らすが、構築には時間がかかると述べる。
  - **londons_explore**: 国際的な貿易と大規模市場が生産効率を高めてきた点を挙げる。
- **jeroenhd**: Appleの具体的な負担と、国内完結をうたう供給網の対象範囲に疑問を示す。
  - **GeekyBear**: Appleは従来、製造パートナーの設備投資に資金を前払いしてきたと説明する。
- **alkonaut**: メモリ工場の稼働時期と、将来の需要減による供給過剰の可能性を問う。
- **cmiles8**: 半導体の国内製造は安全保障上の課題として重視されると見る。
  - **jerlam**: 政府向けに高価な国産認証品の供給網が別途できる可能性を挙げる。
- **sroussey**: 2028年にLPDDR5Xを生産する意義について質問する。
  - **chao-**: 対象は主記憶ではなくモデム向けで、用途により旧世代のDRAMも使われると説明する。

## 3. [Opensky – Open-source alternative to OpenAI Skydive](https://github.com/saadkamal/opensky)

**Score:** 315 | **Comments:** 91 | **Posted:** 2026-12-17 00:19 | [Post](https://news.ycombinator.com/item?id=50920909)

Openskyは音声やテキストの指示でアプリ操作、クリック、入力などを行うオープンソースのデスクトップエージェント。macOS、Windows、Linuxに対応し、READMEによればOllamaとWhisperによるオフライン利用も可能だ。

### Key Discussion Points

- **jjice**: 短期間で大量のコードが作られた一方、品質や数カ月後の保守継続に関心を示す。
  - **Prunkton**: 同様に急速な開発を続ける別のオープンソース製品の利用経験を紹介する。
- **FloatArtifact**: 音声操作のアクセシビリティへの可能性を評価し、ローカル推論を求める。
  - **FinnKuhn**: OllamaとWhisperに対応すると説明する。
- **hidelooktropic**: デモ映像が実行時間より速く編集されていると指摘する。
- **ricardobeat**: 音声と映像の連続入力を直接扱うモデルと比べた遅延を疑問視する。
  - **ilaksh**: ライブ音声・映像を扱えるオープンウェイトモデルもあると述べる。
- **mentalgear**: デバイス上の情報を外部のモデル提供者に渡さずに使えることを重視する。

## 4. [AI undermines decades of research on effective problem solving](https://www.fast.ai/posts/2026-12-09-problem-finding/)

**Score:** 220 | **Comments:** 95 | **Posted:** 2026-12-17 01:23 | [Post](https://news.ycombinator.com/item?id=50921804)

記事は、問題解決では答えを出す前に適切な問題を見つけ、定式化する作業が重要だと論じる。明確に定義された課題への回答に重点を置く現在のAIの訓練・利用方法は、この研究知見を軽視しているという。

### Key Discussion Points

- **iainmerrick**: 人間が問題設定を担えば、AIは仮説の検証や概念実証を速める道具になると主張する。
  - **smcg**: 記事はまさに問題設定が十分重視されていない点を問題視していると応じる。
- **brushfoot**: コンサルティングでは要件調査や実験、実行可能な選択肢の評価が仕事の大部分を占めるようになったと話す。
- **kt01**: 問題はAIの能力よりも利用方法にあるのではないかと述べる。
  - **sqeak**: AIが自信を持って誤った解決策を追い続けた経験を挙げる。
- **bartleeanderson**: AIは画像の小さな欠陥を見つける一方、何を許容するかの判断は人間が担っているという。
- **causal**: 誤った問題を解くコードが大量に生成されると、それを捨てにくくなると指摘する。
  - **teamonkey**: トークンや時間の消費も、作業を捨てる心理的なコストになると述べる。

## 5. [Tapping Don't Allow did not stop an app from accessing camera in iOS](https://dbg.re/posts/cve-2026-86990-cmcapture-camera-permission-bypass/)

**Score:** 115 | **Comments:** 29 | **Posted:** 2026-12-17 04:19 | [Post](https://news.ycombinator.com/item?id=50924548)

記事本文を取得できなかったため、以下はコメントに基づく。紹介された実証では、アプリがカメラへのアクセスを拒否されても、別のアプリのカメラ権限を利用して映像を受け取れる状況があったとされる。

### Key Discussion Points

- **OkayPhysicist**: 権限の回避だけでなく、カメラ使用中の表示も回避された点を問題視する。
- **dofm**: コメント内で引用した実証の説明によると、カメラデーモンが要求元ではなく別アプリの権限を用いたという。

## 6. [Own Your Phone Initiative](https://www.ownyourphone.org/)

**Score:** 100 | **Comments:** 17 | **Posted:** 2026-12-17 04:58 | [Post](https://news.ycombinator.com/item?id=50925154)

端末所有者がブートローダーを解除し、代替OSを導入できる権利を求める取り組み。EUの市民イニシアチブに向けた要求を策定中で、独自OSを排除する閉鎖的な端末認証にも異議を唱えている。

### Key Discussion Points

- **wilg**: 端末認証を規制する場合、銀行などが端末を信頼する代替手段を明確にする必要があると述べる。
- **jsieg**: 検証済みブートなどを備えた代替OSでも、銀行アプリに拒否されることがあると指摘する。
- **gonzalohm**: 規制だけでなく、資金を集めてオープンな環境を構築する方法を提案する。
- **neilsimp1**: AppleとGoogleへの働きかけに懐疑的で、Linux携帯の発展に期待する。
- **charcircuit**: ハードウェア認証は重要なセキュリティ機能であり、一律の禁止には反対する。

## 7. [Redis confirms breach: 8.4 MB of backups from 26 customer databases taken](https://redis.io/blog/security-incident-redis-development-systems-122026/)

**Score:** 100 | **Comments:** 24 | **Posted:** 2026-12-17 03:45 | [Post](https://news.ycombinator.com/item?id=50923985)

Redisは開発システムへの侵入を公表し、第三者経由で購入された26の顧客データベースのバックアップ計8.4 MBが取得されたと確認した。GitHubトークンの失効や署名鍵の交換を進めており、調査対象の配布ログではパッケージやコンテナの改ざんは確認されていないが、調査は継続中だ。

### Key Discussion Points

- **alpineman**: Redisを自前でホストする選択肢を挙げる。
- **throwaway763864**: パッケージ署名鍵への影響を懸念する。
- **12_throw_away**: GitHub Actionsを起点とするサプライチェーン侵害の頻度を問いかける。
- **QGQBGdeZREunxLe**: Redisが署名鍵をAWS KMSに移す方針に対し、CloudHSMを使うべきだと主張する。

## 8. [Further theorems beyond the 41 dropped by Alpöge–Anon–Claude](https://math.mit.edu/~drew/alpoge-anon-claude/further/index.html)

**Score:** 63 | **Comments:** 16 | **Posted:** 2026-12-17 04:15 | [Post](https://news.ycombinator.com/item?id=50924467)

MITのAndrew Sutherlandは、公表された41命題以外にソース内にある62の定理を調査した。うち60件についてMathlibだけに依存する命題と元の証明を照合し、複数の検証器による計480のチェックが通過したと報告している。

### Key Discussion Points

- **djoldman**: 楕円曲線のねじれ点の上界に現れる巨大な数を例に、純粋数学における巨大な定数に注目する。
- **VladVladikoff**: AIによる数学研究が既存の問題を解くだけでなく、新たな予想も生み出すのかを問う。

## 9. [Gemini Live 1 and Gemini Live Duplex 1](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/)

**Score:** 62 | **Comments:** 9 | **Posted:** 2026-12-17 05:07 | [Post](https://news.ycombinator.com/item?id=50925298)

Googleはリアルタイム音声・映像対話向けのGemini Live 1とGemini Live Duplex 1を発表した。Duplexは見る・聞く・話す動作を同時に行う設計で、両モデルをGoogle AI Studioで試せるという。

### Key Discussion Points

- **yanis_t**: 将来ローカルで動作すれば、スマートグラスに有用だと期待する。
- **floridianfisher**: 対話型ロボットへの応用を挙げる。
- **dyauspitr**: 長時間の音声生成にかかる費用の低減に期待する。
- **kolbe**: OpenAIの音声モデルと比較してコストが低そうだと述べる。

## 10. [Xorg-Server 26.1.0](https://lists.x.org/archives/xorg-announce/2026-December/003775.html)

**Score:** 29 | **Comments:** 2 | **Posted:** 2026-12-17 04:55 | [Post](https://news.ycombinator.com/item?id=50925118)

X.OrgのXサーバー26.1.0が公開された。Xorg、Xephyr、Xvfb、Windows向けXwin、macOS向けXquartzなどを含み、ビルド時には少なくともlibpciaccess 0.19を推奨している。

### Key Discussion Points

- **throw0101d**: 関連するmacOS向けXQuartzにも新しい安定版とベータ版があると紹介する。
- **kogasa240p**: Windows向けXwinでカスタムデスクトップ環境を利用できるか質問する。

## Trends

音声・映像を扱うAIとデスクトップ操作の自動化が注目される一方、問題設定を人間がどう担うかも議論された。端末の所有権、権限の信頼性、開発基盤の侵害、デジタル資料の長期保存など、利用者が技術を管理し続けるための条件も共通するテーマとなっている。
