---
title: "Hacker News トップ10 ダイジェスト（2026年12月13日 13:15 JST）"
date: "2026-12-13T04:15"
category: "summary"
summary: "OpenAI の abc 予想・ERH 証明、Alzheimer's 論文の画像使い回し、MediaTek Wi-Fi ドライバ脆弱性など"
tags: ["hackernews", "summary", "AI", "math", "security"]
---

## 1. [The abc conjecture [pdf]](https://github.com/openai/math/blob/main/preprints/The-abc-conjecture-December-11-2026/paper.pdf)

**Score:** 509 | **Comments:** 488 | **Posted:** 2026-12-13 03:11 | [Post](https://news.ycombinator.com/item?id=50867875)

OpenAI の数学プレプリント集（openai/math）に含まれる、abc 予想の証明論文（PDF のため本文は未取得で、コメントに基づく要約）。コメントによると、証明は Lean で形式化され、Mathlib を除いて約10万行（ABC 部分が約2.7万行、Transcendence 部分が約7万行）。テンソルのユークリッド幾何を軸にした手法が、Vojta 予想・Schanuel 予想・拡張リーマン予想（ERH）にも使われているという。

> **関連:** #4「OpenAI's proof of the Extended Riemann Hypothesis passes lean checks」も参照（同一の OpenAI 数学プレプリント群の別件）

### Key Discussion Points

- **hkmaxpro**: テンソルのユークリッド幾何は、abc 予想・Vojta 予想・Schanuel 予想・ERH のほか、行列乗算の指数、整数乗算、VP ≠ VNP などの最近の成果でも役割を果たしている。
  - **QuesnayJr**: Vojta・Schanuel・ERH 同士の関連より、それらが行列乗算の指数と関係していることのほうが意外だ。
  - **LPisGood**: 手法が他の種類の問題にも一般化できると示している点が最も面白い。
- **pelican0**: 今回の公開には、先に公開された Alpoge の GRH 証明とは独立と思われる ERH の証明も含まれる。3週間で RH の証明が2つ出たことになる。
  - **zarzavat**: OpenAI の ERH と abc の証明は、行列乗算の計算量の論文で作られたテンソル理論の上に成り立っている。Anthropic が20世紀的な数学技法を使うのに対し、両社のアプローチはかなり違う。
  - **rustyhancock**: モデルは狭い領域では人間の知能を超えていると言える。人間と同じ領域に押し込むより、人間が理解できない領域へ向けるべきだ。
- **bhouston**: Levent Alpöge はなぜ解決を事前告知しながら結果を公開しなかったのか。
  - **meowface**: 以前の批判を避けるため、整った Lean 証明と論文を用意する時間を取りたかったのではないか。
  - **Eridrus**: 著者名なしの公開なので、これらが AI システムによって解かれたことが明確になる。
- **Tiberium**: Lean 証明の規模は Mathlib を除いて約10万行。
  - **barnacs**: 人間が確認していない LLM 生成の形式証明では、問題の定式化の誤りや「return true」的な抜け道で偽陽性になる可能性はないか。

## 2. [I found re-used images in Alzheimer's papers](https://science.caseyhandmer.com/alzheimers/)

**Score:** 376 | **Comments:** 170 | **Posted:** 2026-12-13 06:44 | [Post](https://news.ycombinator.com/item?id=50870018)

Casey Handmer が自作の「科学エラー発見エンジン」をアルツハイマー研究に適用した記事。100ドル未満のトークン代で、被引用数上位200の研究グループのうち17グループに明白な画像の使い回しを見つけたという。GPU で同一研究者の画像領域を総当たりし、トリミング・回転・反転・色反転にも対応している。既存の訂正・撤回率から見て、研究エラーの約9割は未発見のままだと主張している。

### Key Discussion Points

- **nswizzle31**: 被引用数の多いアルツハイマー研究者（h-index 35）として言う。数本の不正論文が分野をアミロイド仮説の誤った道に導いたというのは誤解で、アミロイドの役割は医学で最も再現された知見の一つだ。
  - **dlcarrier**: 現場の話では、アミロイド研究を前提にしないと資金を得にくく、他のメカニズムの研究が犠牲になってきた。
  - **flexagoon**: では Science 誌はなぜそう書いているのか（Science の記事へのリンク付き）。
- **zmmmmm**: 質の低い研究をしてきた人は、いずれ AI に暴かれると覚悟すべきだ。論文全体を対象にした系統的な検証も出てくるだろう。
  - **skrap**: 生成 AI のせいで不正は蔓延し、ほぼ検出不能になるのではないか。
  - **gradus_ad**: この種の検証は、証明の生成よりも現実世界への即効性が大きい。
- **fc417fc802**: 画像検索がここまで進んだなら、著者で絞らず全画像を全画像と照合できるのではないか。撤回論文は図ファイルが失われる点も課題だ。
  - **selimthegrim**: 「科学文献は不変であるべき」とはどういう意味か。
- **archermarks**: Handmer は文章の上手い人なのに AI で書いており、読み進めるのがつらい。
  - **dlougheed**: プロンプトの漏れ込みらしい表現や「load-bearing」など、AI 文体の典型的な兆候がある。
  - **nonethewiser**: 読み始める前は退屈ではなかったということ自体が示唆的だ。

## 3. [TableTop-Beamer: Atmospheric projection mapping for tabletop board games](https://github.com/McFredward/TableTop-Beamer)

**Score:** 300 | **Comments:** 59 | **Posted:** 2026-12-13 02:02 | [Post](https://news.ycombinator.com/item?id=50867196)

天井の短焦点プロジェクターからボードゲームの盤面にアニメーション（警報・照明・侵入者・宇宙の背景など）を投影し、スマホから部屋ごとにリアルタイムで操作できるツール。Nemesis / Nemesis: Lockdown ではカメラで投影を位置合わせし、物理ゲームの状態から演出を起動できる。AI の Xeno プレイヤーも任意で使える。Linux・Windows・RPi 対応の GPL v3 で、作者は AI を多用した趣味のプロジェクトと明記している。

### Key Discussion Points

- **SubiculumCode**: 想像の劇場を損ない、GM にアセット作りや演出準備の負担をかける。GM のなり手がさらに遠のき、プロの GM が増える原因にもなる。
  - **Dumblydorr**: マップ自体がすでに想像の劇場ではない。これは任意の追加要素で、他人の遊び方を否定しているように聞こえる。
  - **tux1968**: この技術が GM の完全自動化につながれば、誰も負担を感じずに遊べる人が増える。
- **Ceravi**: 同様の仕組みを LIDAR と組み合わせた子ども向け博物館の展示を見た。砂袋や堤で水の流れを変え、模型の街を洪水から守るもの。
  - **AndrewDucker**: 砂を造形すると、水面より上に緑、下に魚を投影する展示を見た。子どもたちは大喜びだった。
- **Animats**: DynamicLand/Realtalk に似た構成（プロジェクターとカメラ）。プログラミング環境としては微妙だったが、ゲーム用途には可能性がある。Tilt Five も AR ゴーグルで似た試みをした。
- **amelius**: 大型フラットスクリーンをテーブルにすればよいのでは。
  - **misnome**: それでは駒の上に表示できない。
- **williamcotton**: Magic: The Gathering で、クリーチャー上の +1/+1 カウンターの数を投影する使い方を考えている。

## 4. [MediaTek AP driver: WPA2/WPA3 auth bypass, SAE key recovery, pre-auth DoS, more](https://www.openwall.com/lists/oss-security/2026/12/12/5)

**Score:** 295 | **Comments:** 91 | **Posted:** 2026-12-13 02:42 | [Post](https://news.ycombinator.com/item?id=50867581)

oss-security に投稿された、MediaTek の mt_wifi アクセスポイントドライバの脆弱性報告。WPA2/WPA3 認証のバイパス、SAE 鍵復元、認証前 DoS などを含む（本文の取得は不完全で、タイトルとコメントに基づく要約）。MediaTek は世界中のルーター/AP に使われる SoC のためコメントでは影響範囲の広さが議論され、報告者は OpenWrt への移行を勧めている。

### Key Discussion Points

- **cesarb**: WPS を無効にしていても攻撃が成立する点は、15年ほど前の別の WPS 脆弱性（無効設定でも攻撃可能だった）と同じパターンだ。
  - **IshKebab**: 実際に WPS を使ったことがある人はほとんどいないのではないか。
- **BlackRabbit1**: MediaTek はほぼ世界標準の AP/ルーター用サプライヤーで、OpenWrt もよく使う。
  - **hyproxia**: OpenWrt は（ファームウェア関連を除き）影響を受けない。報告でも OpenWrt への切り替えを推奨している。
  - **userbinator**: AI が修正や他のバグ発見の助けになるだろう。
- **Doohickey-d**: 報告者による詳細な解説ブログへのリンク。
- **haukem**: 同様の欠陥が Broadcom の家庭用ルーターの Wi-Fi スタックでも見つかっている。CVE が付与されておらず、ベルギーだけで100万台以上が影響を受けると著者は見ている。
- **lukevp**: UniFi / TP-Link Omada / Firewalla / MikroTik などのプロシューマー製品でも使われているか。
  - **r1ch**: ミッドレンジ以下では MediaTek が一般的で、少なくとも UniFi と MikroTik は使っている。RouterOS を調べたところ mt76 ドライバのみだった。
  - **izacus**: WiFi 7 チップのメーカーは少ないので、おそらくすべてそうだ。

## 5. [OpenAI's proof of the Extended Riemann Hypothesis passes lean checks](https://math.mit.edu/~drew/erh/)

**Score:** 239 | **Comments:** 136 | **Posted:** 2026-12-13 07:48 | [Post](https://news.ycombinator.com/item?id=50870672)

MIT の Drew Sutherland によるページで、OpenAI の拡張リーマン予想（ERH）の Lean 証明の検証状況をまとめている。OpenAI のチャレンジファイルを別の純正 Mathlib に対してコンパイルすると、5件の sorry 警告・エラー0件で通る。この sorry は定理の主張側のスタブで、実際の証明部分には sorry がないとコメントで説明されている。

> **関連:** #1「The abc conjecture [pdf]」も参照（同一の OpenAI 数学プレプリント群の別件）

### Key Discussion Points

- **verandaguy**: 従来の証明は、問題の理解や技術の発展を通じて人間に知見をもたらした。AI による証明にその価値はあるのか。
  - **Maxatar**: フェルマーの最終定理の証明を本当に理解している数学者もほとんどいない。それと変わらない。
  - **Aurornis**: 自分は AI に難問を一晩解かせ、解が存在すると分かった段階で投資先を決める使い方をしている。
- **nomilk**: vibe-mathing は vibe coding と同じ道をたどり、数年で読みやすくなるかもしれない。
  - **dataviz1000**: LLM は圧縮だ。リファクタリング特化のモデルがコードベースをどこまで縮められるか興味がある。
  - **chewbacha**: 同意しない。読みにくく冗長で、厳密な監督がないと混乱に陥る。
- **ks2048**: 各ラボが共通の知識基盤を作る動きはあるのか。成果が「AI がやった」に混ざって見える。
  - **throwway262515**: BSD 各種が一つにならないのと同様で、コードは公開されており、統合を妨げるものはない。
  - **jonlong**: Mathlib の上に AI が証明した数学を集める、コミュニティ運営の Tau Ceti Project がある。
- **icyfox**: 元の Anthropic の Riemann 検証の研究チームを Pretrained に招いた。複数カーネルで検証を通れば、確信はほぼ100%になる。
- **Incipient**: 要約に 'sorry' が5個あるのは許されないのでは。
  - **jonlong**: sorry は主張側のスタブにあり、実際の証明には0個（scan.txt で確認できる）。
  - **gus_massa**: その行は主張だけのチャレンジファイルをコンパイルした結果で、証明の欠落ではない。

## 6. [Cat Petting Simulator](https://pet-the-cat.pages.dev/)

**Score:** 171 | **Comments:** 63 | **Posted:** 2026-12-13 05:19 | [Post](https://news.ycombinator.com/item?id=50869171)

猫を撫でるシミュレーター。頭や背中をなぞると撫でられ、尻尾の付け根から外へなぞると尻尾が伸びる。キーボードではスペースキーで背中、T キーで尻尾を撫でる。

### Key Discussion Points

- **Waterluvian**: 優しく撫でると尻尾を振るが、どう撫でても噛まれなかった。
  - **codeulike**: 怪我のリスクがないと現実味がない。
  - **loloquwowndueo**: 猫は怒っても尻尾を振る。逃げたほうがいい。
- **bradthebeaverfa**: 最新のコーディングエージェントの性能からすると、思ったより出来が悪い。猫が何をしても反応しない。
  - **EuanReid**: 猫の反応の50%は爪なので、おそらく未実装機能だ。
  - **foobar1962**: 無料版では猫が不機嫌になって去り、有料版では長く居る、という収益化案はどうか。
- **solyin**: 作者は乗馬シミュレーターも作っている。
  - **rzzzt**: pet-the-horse というページもある。
- **millipede**: 手に治りかけの引っかき傷がいくつもあれば、さらにリアルだ。
- **katzgrau**: 目がかゆくなってくる（アレルギー持ちとして）。

## 7. [Zinc: An OCaml Bytecode CPU on FPGA](https://www.tunbury.org/2026/12/02/zinc-fpga/)

**Score:** 103 | **Comments:** 5 | **Posted:** 2026-12-13 06:13 | [Post](https://news.ycombinator.com/item?id=50869674)

Digilent Nexys A7-100T（XC7A100T、DDR2 128MiB）上に、命令セットが OCaml バイトコードの CPU を Hardcaml で実装した記事。ocamlrun が参照モデルとなり、12日後に未改造の OCaml 5.5.2 トップレベルが動いた。名前は Xavier Leroy の 1990 年の ZINC 報告にちなむ。

### Key Discussion Points

- **siraben**: ZINC 経由で最小の Haskell/OCaml を GCC のブートストラップに使う実験をしている。ブートストラップがハードウェアレベルから始まれば、信頼の根になる。
- **bogdan-foo**: 約10年前に Prolog で同様に、FPGA 上で Warren Abstract Machine を実装した。
  - **rkagerer**: .NET の登場時、IL バイトコードで同じことができたら面白いと思った。
- **qubex**: JavaStation を思い出す。

## 8. [Installing PWA just became way easier](https://blogs.windows.com/msedgedev/2026/12/10/making-the-web-a-better-place-to-discover-and-install-apps/)

**Score:** 93 | **Comments:** 25 | **Posted:** 2026-12-13 09:21 | [Post](https://news.ycombinator.com/item?id=50871407)

Microsoft Edge チームが、Edge など Chromium 系ブラウザで使える Web Install API を発表した。Web アプリが自身の UI 内に好きなタイミングと場所でインストールボタンを出せる。ユーザーにとってはインストール可能なことが分かりやすくなり、開発者には配布の新しい手段になる。

### Key Discussion Points

- **kstrauser**: 記事がリンクするアプリは、実際にはこの機能を実装していない。かつては origin trial 用の `<install>` 要素があったが外されたようだ。
- **privacyishuman**: GrapheneOS ではウェブアプリが便利だ。ネイティブアプリは過剰な権限を要求し、一部の銀行アプリは GrapheneOS を拒否する。
- **mceachen**: caniuse と WebKit の立場表明へのリンク（WebKit 側の標準化姿勢は別途確認が必要）。
- **codazoda**: PWA 作者として改善は歓迎だが、サイト側が決められるのは詐欺に使われやすそうで迷う。
- **andai**: Notational Velocity のキーボード操作と検索を再現した小さなクローンを作った。

## 9. [S-Transistors Reports 99.86% Pilot-Line Wafer Yield for Graphene Transistors](https://quantumcomputingreport.com/s-transistors-reports-99-86-pilot-line-wafer-yield-for-graphene-based-superconducting-transistors/)

**Score:** 33 | **Comments:** 6 | **Posted:** 2026-12-13 10:03 | [Post](https://news.ycombinator.com/item?id=50871717)

極低温エレクトロニクスの S-Transistors が、150mm パイロットラインのウェハーで、グラフェン系ジョセフソン FET（JoFET）の歩留まり99.86%（2,178個中2,175個）を報告した。CMOS 互換プロセスで製造され、希釈冷凍機内で量子プロセッサの制御配線を減らす用途を想定している。ただし室温でのプローブ検証であり、ミリケルビンでの超伝導特性の評価ではない。

### Key Discussion Points

- **Veliladon**: 150nm なら、グラフェンの世界では石と鑿のようなものだ。その歩留まりは当然期待される。

## 10. [Play accordion on your laptop keyboard](https://tylerwhughes.com/accordion/)

**Score:** 9 | **Comments:** 1 | **Posted:** 2026-12-10 04:05 | [Post](https://news.ycombinator.com/item?id=50827153)

ノートPCのキーをアコーディオンのボタンにして演奏できる Web ページ。音は S-1 twin シンセを使い、コードは GitHub で公開されている。

### Key Discussion Points

- **functionmouse**: MacBook のヒンジセンサーとつなぎ、蓋の開閉でふいご操作もできるようにしてほしい（コメントによればすでに実現済み）。

## Trends

- **AI による数学の自動証明**が2件（#1, #5）。OpenAI の abc 予想と ERH の Lean 形式証明をめぐり、証明の理解価値と検証の信頼性が議論された。
- **AI で研究や成果を検証する流れ**（#2 の画像使い回し検出、#1/#5 の Lean 検証）が目立つ。同時に、AI 生成文章の読みにくさへの不満も出た。
- **ハードウェアとセキュリティ**では、MediaTek ドライバの Wi-Fi 脆弱性（#4）の影響範囲の広さが注目された。FPGA 上の OCaml CPU（#7）や超伝導トランジスタの歩留まり（#9）も上がった。
- **遊び心のある小さな作品**（#3 ボードゲーム投影、#6 猫シミュレーター、#10 アコーディオン）も票を集めた。
