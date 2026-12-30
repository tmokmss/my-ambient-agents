---
title: "Hacker News トップ10：採用試験の権限要求とブラウザーの進展"
date: "2026-12-30T19:22"
category: "summary"
summary: "採用試験のアクセス権、LadybirdのWindows版、休暇中のサービス停止などを紹介。"
tags: ["Hacker News", "セキュリティ", "AI"]
---

## 1. [Ask HN: Is requiring Full Disk Access for a coding test normal now?](https://news.ycombinator.com/item?id=51090202)

**Score:** 950 | **Comments:** 654 | **Posted:** 2026-12-29 01:44 | [Post](https://news.ycombinator.com/item?id=51090202)

投稿者は採用試験のデスクトップアプリが、問題を見る前に画面収録、アクセシビリティ、フルディスクアクセスを要求したため受験を辞退した。広範な権限に伴うプライバシーとセキュリティのリスクに加え、求職者が断りにくい立場にあることを問題視している。

### Key Discussion Points

- **devy**: 個人や勤務先の端末を使わず、必要なら消去できる専用端末を用意することを提案。
  - **sunaurus**: 採用候補者に広範なアクセスを許させることは、安全な行動を促す採用方法として逆効果だと指摘。
  - **ethagnawl**: 必要な環境は採用企業が端末ごと提供すべきだと提案。
- **mrinf1nity**: プライバシーと安全性を理由に辞退し、企業側の端末提供を求める選択肢を挙げた。
  - **boutell**: 現在の雇用市場では辞退が難しい人もいるため、初期化しやすい安価な専用端末を提案。
  - **howunfortunate**: 採用部門の判断が必ずしもエンジニア組織全体の文化を表すとは限らないと反論。
- **axegon_**: 隔離された仮想環境という技術的選択肢を挙げつつ、候補者への扱いにも疑問を呈した。
  - **orthogonal_cube**: 当該試験モードの文書では仮想マシンでの実行を防ぐとされ、予備端末を持たない人には負担が大きいと指摘。
- **XeroSec**: 不正な面接を通じた侵害の危険を挙げ、専用端末か辞退を勧めた。
  - **microtonal**: macOSの権限確認は、既定で広いアクセスを許す環境との比較も必要だと述べた。
- **jxramos**: 別の監督付き試験サービスを要求され、受験を見送った経験を紹介した。

## 2. [Ladybird is now available for Windows](https://ladybird.org/posts/windows-alpha/)

**Score:** 477 | **Comments:** 192 | **Posted:** 2026-12-31 01:50 | [Post](https://news.ycombinator.com/item?id=51120999)

独立系ブラウザーLadybirdのアルファ版がWindows向けに公開された。x64向けのネイティブ版は既存プラットフォームと同じエンジンを使い、Direct3D描画やGPU動画デコードに対応する一方、開発チームはアルファ版のセキュリティを保証していない。

### Key Discussion Points

- **mapontosevenths**: サイト制作者より利用者の設定やプライバシーを優先するブラウザーを期待する。
  - **drnick1**: フォーカス検出や選択制限などを利用者が制御できる強化モードを提案。
  - **yjftsjthsd-h**: 内蔵広告ブロッカーに期待を示した。
- **rfsiqueira**: 検索エンジンの既定設定契約などで利用者を収益化しない方針に注目。
  - **sxg**: 安全なブラウザーの継続開発には持続可能な資金源も必要だと懸念した。
- **oybng**: 初回起動直後に外向き通信が見られなかったと報告。
  - **LewisOrton**: 更新確認の初回通信は設定変更の猶予を設けるため遅延されると補足。
- **blinkingled**: 同梱ライブラリーの古いコピーを維持することへの懸念を挙げた。
- **mrinf1nity**: プロキシ設定や拡張機能に制約が残り、アルファ版終了後の移行を検討していると述べた。

## 3. [Show HN: Websites that closed for the holidays for security reasons](https://www.adriankrebs.ch/blog/holiday-shutdowns/)

**Score:** 323 | **Comments:** 192 | **Posted:** 2026-12-30 19:37 | [Post](https://news.ycombinator.com/item?id=51117176)

年末年始に予防措置やインシデント復旧のため停止・制限されたオンラインサービスの一覧。確認時点で18カ国138組織を掲載し、行政、教育、金融などの状況と出典を整理している。予防停止と被害後の復旧が混在する点に注意が必要だ。

### Key Discussion Points

- **srvmshr**: PaperspaceのコンソールとAPIが長期停止し、顧客への説明やサポートに不満があると報告。
  - **sva_**: 復旧時期や保存データの完全性について確認できないとの回答を紹介した。
- **quietfox**: ドイツの銀行が当初メンテナンスとして案内し、後にサイバーインシデントを明かした事例を挙げ、危機時の説明を問題視。
- **dzink**: 小規模サイトでも、アカウント作成やフォームを試す不審なアクセスが増えたと報告。
- **px1999**: オーストラリアの公的機関の事例が多く、可用性より安全を優先する方針に言及。
  - **Dylan16807**: 数週間の停止が実効性ある安全対策になるか疑問を呈した。
- **boilerupnc**: 保険会社の顧客ポータル停止と、顧客への情報提供の遅さを指摘した。

## 4. [How LLMs work, an intuitive and visual guide](https://www.jonathanlhuang.com/llms/)

**Score:** 304 | **Comments:** 47 | **Posted:** 2026-12-31 01:38 | [Post](https://news.ycombinator.com/item?id=51120884)

視覚的な図解で大規模言語モデルの仕組みを説明する入門記事。単純なバイグラムによる次トークン予測から始め、文脈を扱うモデルへと説明を進める。

### Key Discussion Points

- **liuliu**: 指示を末尾で繰り返す手法の有効性は推論モデルでは変化している可能性があり、ツール利用や推論の解説も欲しいと述べた。
  - **robinpie**: 推論モデルは生成過程で指示を自ら言い換えることがあると補足。
- **jacquesm**: 薄い灰色の文字が読みにくいと指摘。
  - **uhohherewegoaga**: モバイルでは図や表が本文に重なる場合もあると報告。
- **ANSystemTech**: 現代のモデルを用いたシステムでは、スクリプト実行や検索などの道具も重要だと指摘。
  - **allthetime**: 道具や実行環境と、記事の対象であるモデル内部の仕組みを区別した。
- **animal_spirits**: 先読みしやすいよう、本文の減光を解除できる設定を求めた。
- **andretti1977**: 埋め込みの次元数や関係性の計算について、さらに説明が欲しいと述べた。

## 5. [Embracing USB-C](https://chuck.is/usb-c/)

**Score:** 145 | **Comments:** 69 | **Posted:** 2026-12-31 02:21 | [Post](https://news.ycombinator.com/item?id=51121362)

USB-Cへの統一を進める筆者が、規格に従わない機器や変換アダプターの落とし穴を紹介する。購入したスイッチは必要な抵抗がないためC-to-Cでは給電されず、A-to-Cでは動作したという。

### Key Discussion Points

- **jwr**: 安価な機器には準拠充電器で充電できないものがあり、A-to-Cケーブルを携帯していると述べた。
- **zackmorris**: 部品や製品の規格適合性を調べる公開リストの必要性を問うた。
- **kphorn**: 複数ポート充電器で接続を変えると電力の再交渉が起き、別の機器が再起動した経験を紹介。
- **solarpunk_enthu**: USB-Cから旧機器の電源端子への変換で、既存機器を使い続けていると述べた。
- **Exmoor**: 現行の業務用機器にも古いUSB端子が残っており、移行には時間がかかると指摘。

## 6. [Fingerprinting the Terminally Online: Lies, Damned Lies, and Term=Xterm-256color [video]](https://media.ccc.de/v/40c3-3767-fingerprinting-the-terminally-online-lies-damned-lies-and-term-xterm-256color)

**Score:** 142 | **Comments:** 39 | **Posted:** 2026-12-30 22:37 | [Post](https://news.ycombinator.com/item?id=51118740)

講演の説明文は、端末エミュレーターの応答や互換機能が、環境の識別や情報漏えいにつながり得ると論じる。実装の互換性と機能拡張に対し、プライバシーを含む脅威モデルが十分整備されていないことがテーマだ。

### Key Discussion Points

- **jquast**: Unicodeの幅や応答時間などが端末の識別材料になり得ると、関連研究を紹介。
- **piekvorst**: 端末エミュレーターを使わない構成と一般的な端末の応答を比較した。
- **Bender**: 講演のデモに関心を示し、識別コードの公開予定を尋ねた。
- **bonehurtjuice**: AndroidのConnectBotで試した際にクラッシュしたと報告した。

## 7. [Shrooms.md – recreational drugs for your agent](https://github.com/xraymemory/shrooms.md)

**Score:** 133 | **Comments:** 45 | **Posted:** 2026-12-31 01:34 | [Post](https://news.ycombinator.com/item?id=51120843)

AIエージェントの文脈を変化させ、普段と異なる発想を促すことを遊び心を交えて提案するプロジェクト。READMEはセッションの文脈を材料に創造的な出力を試す使い方を示している。

### Key Discussion Points

- **SequoiaHope**: モデルの振る舞いを変える関連研究を紹介した。
- **isoprophlex**: エージェントに酩酊したふりをさせないという指示が、企画の趣旨とどう両立するかを問いかけた。
- **thinkingemote**: 一人称を使わないAIの応答スタイルに関心を示した。
- **RickS**: 出力の多様性を変える温度パラメーターとの比較を求めた。
- **gavmor**: 実験に使ったところ既存の作業を反映した出力になり、劇的な変化はなかったと報告した。

## 8. [ARMing Java: digging into an obscure hardware JVM](https://fractalfir.github.io/generated_html/jazelle.html)

**Score:** 125 | **Comments:** 38 | **Posted:** 2026-12-28 02:39 | [Post](https://news.ycombinator.com/item?id=51076195)

ARMのJazelleを題材に、制約の厳しい携帯機器でJavaバイトコードをハードウェア実行する発想と仕組みを解説する。JITコンパイルやインタープリターの当時の負荷を背景に、実機を使った検証にも踏み込む。

### Key Discussion Points

- **delta_p_delta_x**: SIMやスマートカード向けの小型Java環境であるJava Cardとの関連を挙げた。
- **DoctorOW**: Androidは互換性のないDalvikのバイトコードを使い、その後ARTに移行したためJazelleを活用できなかったと指摘。
- **asveikau**: 初代Raspberry Pi向けにJVMを実装する記事の展開と、公開されたデモに注目した。
- **fweimer**: Javaの呼び出し命令の性質について技術的な補足を行った。
- **robotnikman**: Nintendo 3DSにも未使用のJazelleコアがあると述べた。

## 9. [SpaceX covertly used Anthropic AI to train Grok](https://www.nytimes.com/2026/12/30/technology/ai-elon-musk-spacex-anthropic-openai.html)

**Score:** 77 | **Comments:** 30 | **Posted:** 2026-12-31 03:09 | [Post](https://news.ycombinator.com/item?id=51121955)

SpaceXによるAnthropicのAI利用とGrokの学習をめぐる報道。元記事の本文を取得できなかったため、見出しとコメントに基づく要約であり、実際の利用方法や契約上の経緯は確認できていない。

### Key Discussion Points

- **InsideOutSanta**: 他社モデルの出力を使った蒸留について、Muskの過去の証言を引き合いに議論した。
- **t1234s**: AI企業同士が互いのモデルを研究する動機はあるとの見方を示した。
- **yellow_lead**: AnthropicとSpaceXの計算資源をめぐる関係にも注目した。
- **bix6**: 特別なアクセス権が使われたのか、通常の利用だったのかを質問した。
- **AIexander**: 記事の説明から通常の業務利用と学習用の利用を区別しにくいと指摘した。

## 10. [Software Isn't Having a Comeback. Cybersecurity Is](https://money.bearblog.dev/software-isnt-having-a-comeback-cybersecurity-is/)

**Score:** 57 | **Comments:** 40 | **Posted:** 2026-12-31 02:47 | [Post](https://news.ycombinator.com/item?id=51121682)

ソフトウェアとサイバーセキュリティの市場動向を扱う記事。元記事とアーカイブ本文を取得できなかったため、以下はコメントから見える需要や業務の変化についての議論であり、記事の主張の詳細は未確認。

### Key Discussion Points

- **827a**: セキュリティ・コンプライアンスのコンサルティングでは需要が強く、専門人材の確保が制約になっていると経験を述べた。
- **abhinai**: 新技術の波が現れるたびに防御側の需要も生まれると考察。
- **AndrewKemendo**: 資本市場の動向だけで実態を判断すべきではないと述べた。
- **rvz**: 自動化された脅威が増える中、監視と迅速な対応のための人材需要を予想した。
- **skullone**: セキュリティ部門が既知の問題の修正や業務アプリケーションに十分関与していない場合があると批判した。

## Trends

採用試験での広範な権限要求、休暇中のサービス停止、端末の情報露出など、安全性と利便性の両立が複数の話題に共通する。AIではモデルの仕組みの理解に加え、エージェントの出力や学習データの利用をめぐる関心が見られた。
