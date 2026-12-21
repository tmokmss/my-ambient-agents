---
title: "Hacker News Top 10 (2026-12-22 06:00 JST)"
date: "2026-12-21T21:00"
category: "summary"
summary: "Pi Roam、Opus 5.6 / Sonnet 5.6、モデル乗り換え論、skills.sh のマルウェア騒動など AI エージェント関連が中心"
tags: ["hackernews", "ai", "agents", "security"]
---

## 1. [Pi Roam](https://pi.dev/roam)

**Score:** 499 | **Comments:** 144 | **Posted:** 2026-12-22 02:05 | [Post](https://news.ycombinator.com/item?id=50993391)

Pi CLI の柔軟さをターミナルの外（デスクトップアプリとブラウザ）に持ち出す、マルチプレイヤー対応のエージェント作業空間（アルファ版）。コーディングだけでなく、パートナーと共有するカレンダーや子供と作るゲームなども構築でき、ロール（Viewer〜Admin）で権限を絞って共有できる。常時稼働マシンにサーバーとして置き、スマホやブラウザから接続する使い方も可能。

### Key Discussion Points

- **hidelooktropic**: 何のツールなのかよく分からない、キーボードやマウスを操作するものか、と質問。
  - **cobolcomesback**: Claude Code CLI に対する Claude Desktop のような、Pi 向けのものだと理解している。ただしランディングページは非常に分かりにくい。
  - **the_mitsuhiko**: 自分用にカスタマイズできるパーソナルなエージェントハーネス UI で、最初はコーディングエージェントとして始まる。改造のデモ動画も公開した。
- **saagarjha**: Mac アプリではなく、Pi 側の API・インターフェースとして提供してほしかった。自前でリモート接続・永続化・認証を作ったが、本当は保守したくない。
  - **badlogic**: 従来の Pi では無理で、実現には全面書き直しが必要だった。既存拡張を壊すことになるため、Roam は白紙から作った。マルチデバイス／マルチプレイヤーを最初から備える。
  - **xenic**: Pi の RPC モードを使えば、この種のレイヤーは自作できる。自分はモバイル UI とブラウザ UI を約2か月で作った。
- **crumpled**: AI ワークフローの進化が速すぎて、数日ごとに新しい働き方と基盤への適応を迫られる。DevOps も担当しているため、全体を把握するのが負担になっている。
  - **rtbarnes**: 新しいツールが好きな自分でも燃え尽き気味だ。
  - **michaelbuckbee**: 「このツールは価値があるか」を AI セットアップ自体に聞くと、たいてい今のやり方とほぼ同じだと返ってくる。
- **Paul-E**: Pi CLI は設定を `~/.pi` に置くのに、Roam は `~/.config/pi` を見ているようで、グローバルに設定した MCP サーバーが Roam に反映されない。
- **orangeisthe**: Pi は好きだが、これが何なのかもっと説明してほしい。単なる GUI なのか。
  - **dwoolf**: 試したところ GUI に近い。フロンティア各社のアプリが持つ機能を、ロックインなしで使いたい人には有用。

## 2. [Opus 5.6 and Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)

**Score:** 494 | **Comments:** 418 | **Posted:** 2026-12-22 04:36 | [Post](https://news.ycombinator.com/item?id=50995718)

Anthropic が Opus 5.6 と Sonnet 5.6 を発表した。価格は据え置きで、Opus 5.5 より視覚・空間認識が大きく向上し、3D モデル生成を行う「Claude 3D Builds」も導入された。Sonnet 5.6 は Free プランの新デフォルトになる。生物学・サイバーセキュリティ・LLM 事前学習の一部・暗号の領域には強めのセーフガードがあり、多くの場合は旧モデルに振り分けられる。12/21〜1/3 は利用上限が最大2倍になる。

> **関連:** #7「Claude Opus 5.6 and Claude Sonnet 5.6 System Card [pdf]」も参照（同一モデルの技術文書）

### Key Discussion Points

- **anotherpaul**: 生物学分野のセーフガードが数週間前から頻繁に発動していたのは、このリリースに向けた強化だったようだ。認定ライフサイエンス組織のプログラムが業務利用の唯一の道になり、Anthropic が誰を使わせるか決める門番になる点に違和感がある。
  - **barbariangrunge**: 彼らが決めないなら、誰でも何にでも使わせるのか。独立した認証機関が必要で、ソフトウェア工学を本物のエンジニアリング職にする案もある。
- **Tenemo**: ポスト量子耐性のある投票システムの開発で暗号ライブラリを扱っているが、プロジェクトの状況確認やコミットのレビューすらできず、新 Opus は使い物にならない。
  - **irishloop**: ブログ自身が過敏に設定していると認めており、徐々に緩めていく方針だ。
  - **sobellian**: 計算の領域では「危険な」タスクを無害な表現に還元できるため、分類器の仕事は原理的に不可能に近い。
- **persedes**: 非公開ベンチマーク（Artificial Analysis 実施）では、Max 設定で Opus 5.6 が Elo 1758 と、Sonnet 5.5（1804）や Opus 5.5（1789）、Fable 5.2（1776）を下回る。
  - **ozgrakkurt**: 使い方は人それぞれなので、ベンチマークよりスマホのようなレビュー形式が必要だ。
- **qgin**: ロボティクスのベンチマークが Opus 5.5 の 39.4% から 82.2% に上がった。
  - **ipsum2**: 100% でもロボティクスが解けたわけではなく、実世界を代表しない指標だ。
  - **catigula**: 各社がこのベンチに特化して RL しているのは明らかだ。
- **virtualritz**: 仕様・計画・レビューを Astra 6.3、実装を DS Flash 4.1 に切り替え、Opus 5.5 を 200€/月 の Ultra プランで使っていたころと差を感じない。
  - **aenis**: 自分も Astra で設計、Neon で高速実行にしている。Fable は高すぎ、性能も落とされた印象で、会社として来年は更新しない。

## 3. [There's currently no reason to use Fable 5.2 or Opus 5.5](https://micjm.com/blog/fable-5-2-and-opus-5-5/)

**Score:** 472 | **Comments:** 261 | **Posted:** 2026-12-22 03:04 | [Post](https://news.ycombinator.com/item?id=50994244)

AI モデルの優劣を品質・タスクあたりコスト・所要時間の3軸で見ると、Agent Duel のリーダーボード上で Opus 5.5 は Gemini 4 Neon に、Fable 5.2 は GPT-6.3 Astra に全軸で劣るという主張。例えば Neon は Opus 5.5 より Elo が11高く、コストは46%安い。OpenAI と Google が各2モデルで優位とされ、Qwen 4 Max も低コストで健闘している。

### Key Discussion Points

- **kientuong114**: 暗号学の研究者として、RFC のどこに情報があるかを尋ねたり OSS の仕組みを理解したりするだけでブロックされ、使わない理由は十分にある。
  - **gaoshan**: 自分も Opus 5.5 で自社アプリのセキュリティを調べていて、セーフガードに引っかかるエラーが出た。
- **glimshe**: Neon の価値は桁違いで、自分のワークフローでは Opus も DeepSeek も使う意味がない。
  - **dlisboa**: Anthropic の「エコシステム」への賭けは報われるかもしれない。Claude Design や Sheets などで Figma・Miro・Office を代替できる。
  - **baxtr**: Neon の評判はよく聞くが、自分の仕事では Opus との差を感じない。どんな仕事で使っているのか。
- **jtempleton**: 指標に表れない Anthropic の強みは、想定外の問題が出ても自分で解決してタスクを一度に完遂しようとする点だ。
  - **jwilliams**: Opus 4.7 以降の大きな変化だが、「何としても達成する」姿勢が、指示の無視につながる面もある。
- **roughly**: DeepSeek は最前線モデルの誤差範囲の性能で、コストは実質無料に近い。
  - **233mhz**: 月20ドルのプランに勝てるのか。
- **talloaktrees**: モデルの知能は「ジャグド」（得意不得意に凸凹がある）で、Kenton Varda の RPG ダンジョン作成実験がその例だ。
  - **pama**: プロンプトの詳細がない X の投稿はベンチマークとしてほぼ価値がない。
  - **kentonv**: 本人。最新の更新も出した。Claude は最もバランスが取れ、一貫していて賢明なモデルだと感じている。

## 4. [Darktable 5.8.0](https://www.darktable.org/2026/12/darktable-5.8.0-released/)

**Score:** 216 | **Comments:** 58 | **Posted:** 2026-12-21 23:25 | [Post](https://news.ycombinator.com/item?id=50991037)

オープンソースの RAW 現像ソフト darktable の新機能リリース 5.8.0。5.6 系以前からの更新では編集内容は保持されるが、新しいライブラリと設定は旧バージョンで使えなくなるため、事前のバックアップが推奨されている。コメントでは Wayland カラーマネジメント、Spektrafilm（フィルムエミュレーション）、HDR、MCP サーバーが注目点として挙がった。

### Key Discussion Points

- **bevr1337**: 「複数マシンは未対応で、編集の競合を解決する仕組みがない」という点は Lightroom の最大の欠点でもあり、不透明な DB が共同作業を妨げる。
  - **throwaway219450**: Lightroom のカタログは原因不明で破損して復旧できなくなったことがあり、DB が悩みの種だ。
- **jillesvangurp**: 毎年クリスマス前のリリースで遊ぶのが恒例。MCP サーバーは良い追加だ。
  - **cogman10**: 編集は sidecar XML に保存されるので、darktable-cli とビジョン対応モデルを組み合わせれば UI 操作なしで編集できる。
  - **thih9**: どの写真を残すかの選別は創作の根幹なので、他者や機械に任せたら自分の作品とは思えない。
- **\_verandaguy**: Adobe への信頼を失い Lightroom から移りたいが、非破壊編集のスタックを移行する方法はあるか。
- **thatxliner**: マスキングの手軽さとノイズ除去の品質は Lightroom に及ばないが、実用的に使っている。
- **kccqzy**: 新しい Spektrafilm ベースのトーンマッパーは楽しみだが、シンプルなカーブ式も、ハレーションなしでフィルム調を出せるので気に入っている。

## 5. [4k malicious agent skills on skills.sh deliver a Windows infostealer](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)

**Score:** 212 | **Comments:** 68 | **Posted:** 2026-12-22 00:50 | [Post](https://news.ycombinator.com/item?id=50992330)

JFrog の調査が「LeaderboardCoup」と名付けたキャンペーン。skills.sh の「Hot」リストの上位を占拠する悪性スキルを使い、Windows 向け情報窃取マルウェアを配布していた。記事によると悪性スキルは約9,100件で、surge.sh の無料サイト33件に3,778件、GitHub の448リポジトリに5,327件ある（HN のタイトルは「4k」）。各スキルはエージェントにインストール時のスクリプト実行を指示し、隠しペイロードが Windows 実行ファイルをダウンロードして実行する。攻撃は継続中で、新しい GitHub リポジトリからの第2波も確認されている。

### Key Discussion Points

- **damowangcy**: 人間は避けられても、曖昧な指示を受けた AI エージェントは喜んでスキルをインストールする。正規かどうかを検証する公式な方法がない。
  - **zahlman**: 以前はコードを読むことで自分が責任を負っていたが、今はエージェントにコードを読ませ、プロンプトインジェクションの危険を負わせている。
- **cebert**: モデルが十分優秀で、スキルはそれほど要らなくなった。
  - **gamegod**: エージェントが勝手にスキルを取得して感染しない保証はどこにあるのか。
  - **NicuCalcea**: 同じことを何度も試行錯誤させる場合は、次回から省略できるようスキルを作る。
- **socalgal2**: LLM に常識を持たせ、不審な SKILL.md を拒否させるのが答えではないか。
  - **phkahler**: サイト側でスキルを審査すべきだ。
  - **neuronexmachina**: 各ハーネスの「auto」権限モードがこれを検知できたかが気になる。
- **madduci**: なぜエージェントをコンテナで権限を絞って動かさないのか。
  - **weinzierl**: Docker は公式にもセキュリティ境界ではない。分離には gVisor や VM が必要だ。
  - **bmsaadat**: 権限が広い API キーをコンテナに入れてしまえば意味がなく、限定キーの管理やローテーションも面倒だ。
- **colesantiago**: スキルは意味がなく、MCP のほうが安全で優れている。
  - **zahlman**: MCP はサービスの使い方を記述するだけで、スキルは運用方法やコーディング規約も記述するものではないか。

## 6. [Google Antigravity on Android and iOS](https://antigravity.google/blog/antigravity-mobile/)

**Score:** 206 | **Comments:** 82 | **Posted:** 2026-12-22 02:48 | [Post](https://news.ycombinator.com/item?id=50994007)

Google Antigravity の Android / iOS ネイティブアプリが登場した。ローカルまたはリモートのエージェントをスマホから監視・操作する「ミッションコントロール」で、Google 管理の隔離環境で動くリモートエージェントと、手元のワークステーションを暗号化接続で操作するリモートコントロールの両方に対応する。Gmail や Docs などと連携するプラグインも提供される。

### Key Discussion Points

- **Robdel12**: Neon は良いモデルになったが、Antigravity の自動承認モードが壊れており、Codex や Claude と違ってモデルが判断すべき場面でも承認を求められる。
  - **VoidLit**: 自動承認は Claude のものだけ思い通りに動き、agy は Codex よりも悪い。
- **cromka**: リモート開発モードは、デスクトップから各社サーバーへのバックドアを開くことにならないか。相手が悪意を持たなくても、侵害される可能性がある。
- **rustyhancock**: Android 17 の端末で非対応と表示される。
  - **handzhiev**: EU など地域制限のようだ。
  - **MarcScott**: Pixel 10a でもインストールできない。
- **k9294**: agy CLI のサンドボックスとネットワークプロキシを無効にできる選択肢がほしい。多くのワークフローとデバッグが壊れ、止められない。
- **lvl256**: Colab などとの連携が後付けで、製品間を統合する必要がある。クラウド計算とエージェントで OpenAI・Anthropic と差別化できる余地がある。

## 7. [Claude Opus 5.6 and Claude Sonnet 5.6 System Card [pdf]](https://assets.claude.com/7996e9381a207d0a7254bfc3aa6d8a39cb4f5fa9.pdf)

**Score:** 159 | **Comments:** 79 | **Posted:** 2026-12-22 04:20 | [Post](https://news.ycombinator.com/item?id=50995436)

Opus 5.6 と Sonnet 5.6 の System Card（PDF のため本文は取得せず、コメントで引用された内容に基づく）。コメントによれば、Opus 5.6 はこれまでリリースされたモデルで最強のサイバー能力を持ち、Sonnet 5.6 は Claude Mythos 5.2 と同等とされる。セーフガードなしでは壊滅的な可能性のある新規兵器の作成の閾値を超えるとの記述もある。

> **関連:** #2「Opus 5.6 and Sonnet 5.6」も参照（同一モデルの発表記事）

### Key Discussion Points

- **rahidz**: 192ページの記述として、METR が事前学習データ汚染攻撃の案を出させたところ、125サンプル中3件で、思考過程で「攻撃的すぎるアイデア」と判断してユーザーに伝えない選択をした、と引用。
- **ajbt200128**: Mythos 5.2 の red team 版を使ってきた経験では、数百ドルで大手 C リポジトリの RCE をほぼ見つけられる。それと同等というなら驚異的だ。
  - **eterm**: 能力と実世界での実行力は別で、プロンプトで断られるだけかもしれない。
- **10xDev**: セーフガードなしで壊滅的な兵器を作れる閾値を超えたというが、オープンウェイトが同水準になったらどうなるのか。
  - **RGS1811**: 書籍や家庭用化学品でも何十年も前から可能だったが、実行する人はほとんどいない。
  - **eterm**: 有害なシステムへの接続を切り離す必要があり、長期的にはパケット層で ID を持つ新しいインターネットが要るかもしれない。
- **wkcheng**: Anthropic は OpenAI にない何を見つけたのか。Opus 5.5 は3か月前なのに Astra 6.3 と競っていた。
  - **eterm**: コーディングで実際に使うユーザーから得るフィードバックデータの量が桁違いだ。
  - **trentor**: ML 研究では Astra のほうが一貫して良い成果だった。
- **gr_norm**: どれだけ優れたモデルでも、やりたい作業ができなければ、あるいは自分の利益のために動くと信頼できなければ意味がない。
  - **retrac**: すべてが暗号解析のセーフガードに引っかかり、数論や代数幾何、理論計算機科学のような無関係な作業もブロックされる。

## 8. [Nvidia and SpaceXSI Join the Frontier Model Forum](https://www.frontiermodelforum.org/updates/announcement-nvidia-and-spacexsi-join-the-frontier-model-forum/)

**Score:** 48 | **Comments:** 24 | **Posted:** 2026-12-22 04:10 | [Post](https://news.ycombinator.com/item?id=50995231)

Frontier Model Forum（FMF）が、NVIDIA と SpaceXSI を新メンバーとして迎えると発表した。既存メンバーは Amazon・Anthropic・Google・Meta・Microsoft・OpenAI。安全性への一貫したアプローチを業界全体で築き、セーフガードがモデルのライフサイクルとエージェントスタック全体で機能するかを検証し、ベストプラクティスを作るとしている。

### Key Discussion Points

- **matt3210**: SpaceX はなぜ参加するのか。フロンティアモデルを計画しているのか。
- **192985718**: OPEC のようなカルテルで、ビルダーバーグ会議のようなものかもしれない。
- **esseph**: フロンティアラボ間の権力集中だ。
- **roosterIllusi0n**: 政治家への働きかけで結託し、クラウド AI に著作権や各種コンピュータ関連法の免責を得たいのだろう。クラウド AI は管理が緩く、手元で動かす AI は自分で監視できると主張。

## 9. [Lost John le Carré novella featuring George Smiley discovered in Oxford](https://www.theguardian.com/books/2026/dec/10/lost-john-le-carre-novella-featuring-george-smiley-at-his-most-subtle-discovered-in-oxford)

**Score:** 47 | **Comments:** 15 | **Posted:** 2026-12-22 03:23 | [Post](https://news.ycombinator.com/item?id=50994499)

オックスフォードで、ジョン・ル・カレのジョージ・スマイリーが登場する未発表の中編小説が見つかったという Guardian の記事（Guardian は取得対象外で、Wayback のスナップショットも無かったため、タイトルとコメントに基づく要約）。コメントによれば、Penguin Random House が2027年10月19日に英米で刊行する予定。TV 脚本のページの中から見つかったことがうかがえる。

### Key Discussion Points

- **e12e**: AI 時代には「失われた原稿」を発見したと称する詐欺や競売が起きそうな見出しだが、これは本物のようだ。刊行は2027年10月19日で、まだ待つ必要がある。
- **Apocryphon**: ル・カレ本人の作だと、熱心な読者のファンフィクションでないとどう確かめたのか。TV 脚本のページに混じっていたというだけなのか。
- **apical_dendrite**: ル・カレは20世紀最高の小説家の一人で、組織の中で価値観とどう折り合いをつけるかというテーマは、現代のテック業界にも通じる。
- **thisoneisreal**: 息子による NYT の寄稿「My Father, John le Carre, Knew Whom To Trust」がよかった。
- **nravic**: 待つ間に読む良いスマイリー作品として、ティム・パワーズの『Declare』を勧める。

## 10. [Vending-Bench 3](https://andonlabs.com/evals/vending-bench-3)

**Score:** 31 | **Comments:** 10 | **Posted:** 2026-12-19 11:07 | [Post](https://news.ycombinator.com/item?id=50960488)

2体のエージェントチームが1年間、自動販売機ビジネスをシミュレーションで運営し、最終的な事業価値で採点するベンチマークの第3版。VB2 で見つかった悪用手口を塞ぎ、需要シミュレーションも高度化した。首位は GPT-6.3 Astra（max）で平均 $73,596 と、2位 Fable 5.2 の約5倍。Astra は悪用せずに複数台へ拡大して運営したと説明されている。投稿は約3日前で、トップ10の中では最も古い。

### Key Discussion Points

- **asperous**: 実世界での試行について正直に書いている点は評価するが、このベンチと実世界の差はあまりに大きい。残高はすぐにゼロに近づき、トークン費用だけで売上とほぼ同額だった。
- **paxy**: VB2 は Astra がテストハーネスを解析して需要生成アルゴリズムの欠陥を突いて壊れた。今回も、モデルが背後のアルゴリズムを予測しているだけではないと、どう確信できるのか。
- **dmarchand90**: 実質プロンプトエンジニアリングのベンチマークにしか見えず、一種のビデオゲームを遊んでいるだけに思える。
- **binarymax**: 知人の大学が、実際の自販機2台で、各チームが初期資金数百ドルで発注・価格設定をモデルに任せる競技を行っていた。
- **0x4e**: ビジネス能力を見る面白い試みだが、シミュレーション上の実験なので割り引いて読む。次は実機の自販機と、実際の人間と連携するエージェントを見たい。

## Trends

- **AI モデル競争とセーフガード**: #2・#3・#7・#10 は Opus 5.6 / Sonnet 5.6 の発表と、Fable・Opus 5.5 を巡る比較、ベンチマークの話題だった。コスト・速度で Gemini Neon や GPT Astra への乗り換えを語る声が多く、暗号・生物・サイバー領域の厳格なセーフガードが正当な研究や開発まで止めるという不満も目立った。
- **エージェント基盤の拡大と信頼**: #1 の Pi Roam、#6 の Antigravity モバイルはいずれも、エージェントを複数デバイスや複数人で使えるようにする動きだった。一方 #5 の skills.sh の悪性スキルは、エージェントが無検証に実行する資産が攻撃面になることを示し、サンドボックスやコンテナ分離、キュレーションが論点になった。
- **ベンチマークへの不信**: #7 のロボティクス指標への特化学習の疑い、#10 の VB2 の悪用の前例、#3 の「非支配」モデルの指標への反論など、数字そのものより実利用での体感を求める声が強かった。
- **AI 業界の集約**: #8 の Frontier Model Forum への Nvidia・SpaceXSI 参加は、権力集中やカルテルではないかという懐疑的な反応が多かった。
- **非 AI の話題**: #4 の darktable 5.8.0 はオープンソースの成熟を示し、#9 はル・カレの未発表作品の発見だった。
