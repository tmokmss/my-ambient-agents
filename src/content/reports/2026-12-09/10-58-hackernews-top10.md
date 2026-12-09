---
title: "Hacker News トップ10 サマリー（2026年12月9日）"
date: "2026-12-09T10:58"
category: "summary"
summary: "Nano Banana 3、Knuthの講演、OpenRouterのState of AI、暗号研究へのLLM制限など、AI色の濃いHNトップ10"
tags: ["hackernews", "ai", "cryptography", "formal-verification"]
---

## 1. [Nano Banana 3](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)

**Score:** 1087 | **Comments:** 513 | **Posted:** 2026-12-09 02:03 | [Post](https://news.ycombinator.com/item?id=50810966)

Google DeepMind の新画像モデル。画像内の任意のオブジェクトを選んで、残りのシーンを保ったまま編集できる。レイヤー分割、透過背景、マルチターン編集での一貫性、最大8Kへのアップスケールに対応する。Gemini アプリ、AI Studio、Adobe / Figma などで今日から使える。

### Key Discussion Points

- **scottlamb**: ファスナー合流（zipper merge）の図を生成させたところ、以前のモデルのような衝突だらけの絵ではなく、意味の通る図になった。
  - **shwaj**: 忠実な出力だが、実際には合流地点ぎりぎりまで進んでから合流する方が最適とされる。図は「その場で左車線へ入る」ように見える。
- **seizethecheese**: NB3 と 2.1 を並べて投票できる使い捨てアプリを作った。
  - **staticshock**: 評価しているのは各モデルのデフォルトの癖であって、真の能力ではない。v3 は写実と指示追従に寄り、そのぶん写真映えが落ちる場合もある。
  - **motoxpro**: 6〜7プロンプトで 100% v3 を選んだ。v2 には明確な「AI っぽさ」があるという。
- **ftj**（Google 社員を開示）: 同僚が NB3 の透過画像生成とパララックススクロールを組み合わせたスキルで、驚くようなサイトを作った。
  - **Hendrikto**: 技術的には印象的だが、スクロールジャックは嫌い。カーソル連動のホバー効果にすべきだ。
- **aizk**: 再現性のため、AI で Python（Blender）/ SVG / JS を書かせて画像を作る方法が今も好きだ。
  - **gavinray**: Simon Willison が、コード駆動のイラストの方が専用画像モデルより有用だと書いていた。
- **AM1010101**: 「船乗りの結び方」テストにはまだ失敗する。
  - **HarHarVeryFunny**: 画像としてはうまいが、結び目の挙動を理解しておらず、ロープの連続性も合っていない。
- **beernet**: API 価格は 4K まで NB 2.1 と同額で、旧 Nano Banana Pro より約75%安い。

## 2. [On Donald Knuth's lecture "Claude and The Art of Computer Programming"](https://www.lesswrong.com/posts/g4fRpj6S9joAhSkWk/donald-knuth-near-the-end)

**Score:** 895 | **Comments:** 582 | **Posted:** 2026-12-08 23:48 | [Post](https://news.ycombinator.com/item?id=50809071)

Knuth の恒例クリスマス講演「Claude and The Art of Computer Programming」の参加記（Oblomovka からの転載）。聴衆に Shannon か Monet かと問いかける、Knuth らしい導入から始まる。記事は Knuth の老いと、AI を前にした心境を、ユーモアを交えて描く。

### Key Discussion Points

- **w10-1**: 専門家やリーダーは偉くなるほど自分では手を動かさず、多数の活動が不変条件に沿っているかを確認する役になる。AI 以前からそうだった。
  - **makeitdouble**: LLM に最も近い現象はオフショア開発だ。サンフランシスコの上級エンジニアが仕様を書き、20人が機械的に実装する構図に似ている。
  - **xyzzy123**: それはリーダーや管理者の説明であって、全体像と細部の両方を見る「偉大な思想家」とは違う。
- **ilaksh**: 人間のプログラミングの終わりが近いと仮定したとき、人間が主導権を保てる AI の適切な度合いはあるのか。
  - **cmiles74**: Asimov の電卓依存の話は誇張に思えたが、LLM への過度な依存については笑えなくなってきた。
  - **le-mark**: AI も小惑星などの脅威に直面するので、人類は彼らの「災害復旧計画」として生かされるだろう。
- **tejohnso**: 一語も無駄がなく、斜め読みのつもりが全文読んでしまった。
  - **andrelaszlo**: 「Knuth のような男の感情は読み取りにくい」といった文が情景を描いている。
- **squeedles**: Monet の名から、印象派やダダイズムの登場を見守る巨匠としての Knuth を連想した。
  - **WillAdams**: 新しい芸術家たちは伝統的な写実にも長けていた。Picasso がその例だ。
- **noname123**: コンパイラやVB/Java、LAMP の登場時にプログラマーはどう感じたのか知りたい。
  - **pjmlp**: アセンブリを置き換えたのは Fortran や COBOL などで、C の話はロマン化されている。今回違うのは、次の層がもうプログラミングではないかもしれない点だ。

## 3. [State of AI, 2026](https://openrouter.ai/state-of-ai/2026)

**Score:** 477 | **Comments:** 164 | **Posted:** 2026-12-09 02:00 | [Post](https://news.ycombinator.com/item?id=50810899)

OpenRouter が年間 3.1 京（quadrillion）トークンのデータから 2026 年の AI 利用を分析したレポート。2025年12月第1週の週間5.4兆トークンは、2026年11月最終週に250兆へ増えた。9月28日以降は、毎週のトークン量が前年度1年分を上回る。エージェント経由のトークンが79%（2025年12月は19%）を占め、1リクエストあたり平均86,200トークンと、人間利用の約24倍に達した。

### Key Discussion Points

- **keeda**: OpenRouter は市場全体の小さな窓にすぎない。全体では1日あたり約490兆トークンという推計がある。
  - **stingraycharles**: AWS Bedrock のような調達しやすい経路も侮れない。数百万ドル規模を使う企業もある。
  - **sixo**: 業界の約1/14のトラフィックなら「小さな窓」とは言えない。
- **ddxv**: 57%の企業が6月より11月に多くトークンを使ったのに、約3分の1は支出が減った。
  - **DrealForm**: プロンプトキャッシュの影響が大きい。繰り返しのコンテキストは安く課金される。
  - **state_less**: 自分は Anthropic の月額プランから無料枠まで下げ、主に OpenRouter 経由で安価なオープンモデルを使っている。
- **athrowaway3z**: フロンティアモデルの重みが流出した話を聞かないのが不思議だ。
  - **iancarroll**: 重みは社員の PC で動かせず、開発もリモート GPU 上で完結するからではないか。
  - **itkovian_**: 流出すれば最も価値のあるデジタル資産になる。多くの主体が狙っており、企業側も厳重に守っている。
- **irthomasthomas**: OpenRouter はデフォルトだと高い。プロバイダ切替によるキャッシュ破壊が最大のコストなので、プロバイダを固定して `enable_fallbacks` を無効にすべきだ。
- **mk89**: 3.1京トークンは言うほど多くない。1年に直すと毎秒約9500万トークン、エージェント要求で毎秒約1,000件程度だ。

## 4. [Vega](https://www.nianticspatial.com/blog/vega)

**Score:** 420 | **Comments:** 97 | **Posted:** 2026-12-09 04:19 | [Post](https://news.ycombinator.com/item?id=50813095)

Niantic Spatial の物理 AI 向け基盤モデル。現実の場所をメトリックスケールで再構築し、機械の位置を特定する。標準入力で従来比15倍速く再構築でき、都市規模では500倍速い。サンフランシスコ全体の150億ガウシアンスプラットを週末で構築したという。GPS が使えない場所での測位や、ロボットの実世界からシミュレーションへの変換（real-to-sim）などを用途に挙げる。

### Key Discussion Points

- **AlphaWeaver**: 「拒否」ボタンのクリックがユーザージェスチャ扱いになり、音声が再生された。
  - **rendaw**: ブラウザが、ページ上のどこをクリックしても同意になる設計にしたことが問題だ。
- **Tepix**: ゲームのプレイヤーが知らないうちに、軍事用途にも使われる AI の学習に貢献していた。
  - **vova_hn2**: ロボット向けの「物理 AI」で、デュアルユースにならないものは作れるのか。
- **modeless**: サンフランシスコ全体を1つの3Dモデルにしたデモが一番すごい。街路と上空の画像を統合して継続更新できれば、強化版の Google Earth になる。
  - **varispeed**: Google Earth に見えるし、近くで見ると細部は粗い。
- **nicokatzen**: Pokémon GO のカメラデータがどれだけ学習に使われたのか気になる。
  - **throwaway345511**: ポケストップは、もともと Ingress プレイヤーが手作業で選んだ「ポータル」だった。

## 5. [Un cri de Cœur chiffré: restricting LLM usage for cryptography research is bad](https://web.eecs.umich.edu/~paulgrub/essay.html)

**Score:** 357 | **Comments:** 144 | **Posted:** 2026-12-09 04:57 | [Post](https://news.ycombinator.com/item?id=50813672)

暗号学者 Paul Grubbs のエッセイ。ここ数カ月の AI 支援による暗号解読の成果が、米政府から現行暗号の移行を促すほど深刻に受け止められている。これを受けて、フロンティアAI企業の内部制限が政府関与へ広がりつつある。筆者は安全上の懸念は正当だとしつつ、制限は公開暗号研究にとって破滅的だと主張する。NSA が半世紀かけて狙ってきた状況を一気に実現しかねない、という。執筆中にも Anthropic が暗号用途の大幅な制限を発表したという。

> **関連:** #7「Chrome switched config signing from P-256 to hybrid post-quantum MLDSA and P-256」も参照（AI 支援の暗号解読の成果とポスト量子暗号移行をめぐる同一の文脈）

### Key Discussion Points

- **drnick1**: GPU は誰でも借りられ、オープンモデルは数カ月遅れで追う。制限は現実的に実効性がない。
  - **hackyhacky**: 今のところは、だ。ソフト制限が効かなければ、次世代の推論ハードが消費者向けには出なくなる。
  - **tgv**: だが、これまでの数学的成果はダウンロードできないモデルで出ている。
- **dhx**: 規制は展開済みの暗号の解読に及ぶだけで、通常の学術研究には及ばないはずだ。組み込み向けなどの暗号に政府が関心を払ってきたとも思えない。
- **cgio**: 制限は少なくとも6月からあった。妨害よりも明示的な制限の方がよく、競争の焦点はローカル規模のモデルの高度化に移る。
- **s_u_d_o**: 銀行などが重要な暗号を更新するまでの一時的な制限だろう。
- **malwrar**: 研究の制限は脆弱な方針だ。論文1本で計算資源の壁が崩れる可能性があるので、セキュリティ研究に注力して欠陥を先に見つけるべきだ。

## 6. [Anneal – Formal verification for Rust programs in Lean 4](https://github.com/google/anneal)

**Score:** 356 | **Comments:** 111 | **Posted:** 2026-12-09 12:30 | [Post](https://news.ycombinator.com/item?id=50818064)

Google の Rust 向け形式検証ツール。プログラム、仕様、証明を突き合わせ、何が証明済みで何が仮定で何が不正かを示す人間可読の「レシート」を出す。safe Rust のメモリ安全の保証を、unsafe Rust やメモリ安全以外の性質へ広げることが狙い。現在は alpha 品質で、仕様は Lean モジュールとして別記述する。インライン仕様構文は今後の課題だ。

### Key Discussion Points

- **joshlf_**（開発者を名乗る）: 公開は予定より早かったが、数日後にドキュメントを整備する。
  - **nialse**: エージェントがコードと証明を生成する時代には、仕様記述が新しいソフトウェア工学になるのか。
  - **vlovich123**: コードの一部だけを検証する漸進的な導入や、クレートの扱いは可能か。
- **gr_norm**: 別の Rust 検証フレームワーク Aeneas との比較を知りたい。
  - **aostiles**: Aeneas は生成される Lean コードが高水準で扱いやすかった。
- **brandonpelfrey**: LLM に、戻り値や副作用が証明可能に等価なプログラムを書かせてゲームを逆コンパイルしている。
  - **satvikpendem**: 通常の AI 支援逆コンパイルと比べ、時間とトークンが大量に要るのではないか。
- **Retro_Dev**: C も Lean 4 で形式化できるなら、Rust の意味は何か。
  - **Paracompact**: C の形式意味論は何十年も前からあるが、機械化されたものではない。
  - **dnautics**: Zig の中間表現 ZIR は、証明への変換に向いている。
- **Animats**: インライン仕様言語の定義が見つからなかった。
- **Nokinside**: 安全クリティカル分野では、Astrée や NASA の IKOS などで形式的な正しさの証明を長年使っている。

## 7. [Chrome switched config signing from P-256 to hybrid post-quantum MLDSA and P-256](https://twitter.com/paulmillr/status/2129049156719427881)

**Score:** 149 | **Comments:** 28 | **Posted:** 2026-12-05 16:26 | [Post](https://news.ycombinator.com/item?id=50771154)

Chrome が設定署名を P-256 から、ポスト量子の ML-DSA と P-256 のハイブリッドへ切り替えたという投稿。元URLの本文は取得できず、コメントから要約している。コメントによれば、この変更は NSA の声明の11日前に行われており、XDA Developers が詳報している。

> **関連:** #5「Un cri de Cœur chiffré: restricting LLM usage for cryptography research is bad」も参照（AI 支援の暗号解読の成果とポスト量子暗号移行をめぐる同一の文脈）

### Key Discussion Points

- **hxtk**: XDA Developers のリンクに、より詳しい情報がある。
- **paulv**: タイトルは不正確だ。変更は NSA の声明が出る11日前だった。
- **amluto**: 陰謀論的な見方は奇妙だ。最近の AI 関連の結果は3つあり、ETH の反証は状況を曖昧にしたが、実用上の含意はまだない。
- **CodesInChaos**: 384ビット以上の ECC ではなく 256 ビット ECC と PQ を組み合わせるのは奇妙だ。
- **quotemstr**: Google が PQ 署名のルート証明書を信頼ストアに加えず、未完成の MTC と結びつけているのは問題だ。
- **Gagarin1917**: PQC への切り替えの欠点（計算量など）は何か。

## 8. [Kodak Revives Microfilm for Long-Term Records Preservation](https://www.kodak.com/en/company/press-release/kodak-revives-microfilm-for-long-term-records-preservation/)

**Score:** 141 | **Comments:** 69 | **Posted:** 2026-12-09 14:08 | [Post](https://news.ycombinator.com/item?id=50818663)

Kodak がマイクロフィルムの製造に復帰する。デジタルとアナログを併用し、サイバー攻撃やデータ消失から記録を守りたい政府機関、大学、図書館向けだ。業界最後の主要供給元が2025年に撤退して供給が逼迫していた。撮影用ネガ、複製用、文書保存用のフィルムが、2027年から英 Genus を通じて世界で販売される。

### Key Discussion Points

- **EvanAnderson**: 地元の郡記録局は、フィルムが入手できないという理由で最近 Kodak のマイクロフィルム書き込み機を手放し、ホスト型画像保管へ移行した。
- **hizlikovboy27**: デジタルアーカイブは維持し続けないと劣化する。銀塩フィルムは光と光学ビューアがあれば何世紀後でも読める。
- **Animats**: 製法に触れていない。昔の Kalvar フィルムは微量の塩酸ガスを出し、金属容器を腐食させた。
- **Nexxxeh**: 銀塩ゼラチンは動物由来のゼラチンを使うのか。
- **t0bia_s**: 保存しても公開されなければ意味が薄い。
- **FarmerPotato**: 30年間閉ざされていた TI ミニコンの機材を引き取り、COBOL のソースなどを救出した。

## 9. [The 10 Levels of Shader Math](https://fragcoord.xyz/t/tf1bv2g5)

**Score:** 81 | **Comments:** 10 | **Posted:** 2026-12-06 12:20 | [Post](https://news.ycombinator.com/item?id=50780575)

シェーダー数学を10段階で学べるインタラクティブな解説。本文は JS 描画のため取得できず、タイトルとコメントから推測している。コメントからは、`dFdx` / `fwidth` やリニア/知覚輝度の例を含むことがうかがえる。

### Key Discussion Points

- **throwaw12**: AI が低レベルな既存プリミティブを素早く書ける今、こうした現場の知識は失われないか。
- **sph**: デモは良いが、説明は想定読者が曖昧で `dFdx` / `fwidth` の理解には不十分だ。
- **Kiro**: フラグメントシェーダーは「各ピクセルがその座標だけから色を決める」と捉えると理解しやすい。
- **Akronymus**: リニアの例では、コントラストを上げると明るくなる。中間グレーが知覚上ではなく物理上の中間に設定されているようだ。
- **mdemare**: 「exponential」と書かれた箇所は、実際には polynomial だ。

## 10. [The Intel 8087 chip: logarithm algorithms](http://www.righto.com/2026/12/intel-8087-logarithm-microcode.html)

**Score:** 68 | **Comments:** 12 | **Posted:** 2026-12-09 15:28 | [Post](https://news.ycombinator.com/item?id=50819142)

Ken Shirriff による Intel 8087 の解析記事。最も遅く複雑な命令である対数命令のマイクロコードを調べる。アルゴリズムは CORDIC と有理多項式近似のハイブリッドで、1617年に遡る歴史がある。Feynman が Manhattan Project で発明したという説にも触れる。

### Key Discussion Points

- **librasteve**: この解析シリーズに感銘を受けた。Weitek 3032 では超越関数をコンパイラ側に任せていたという。
- **kens**: 筆者として質問を受け付けている。

## Trends

- **AI が話題の中心**: #1 の画像モデル、#2 の Knuth、#3 の利用統計、#5 の暗号研究への制限、#6 の AI 時代の形式検証など、半数以上が AI 関連。
- **暗号と AI**: #5 と #7 は、AI 支援の暗号解読とポスト量子移行という同じ文脈にある。研究の自由と国家安全保障の緊張が表れている。
- **エージェント経済と検証**: #3 ではトークンの約8割がエージェント由来になった。#6 のように、生成コードを数学的に保証する動きも並行して強まる。
- **アナログ・ハードウェアへの回帰**: #8 のマイクロフィルムや #10 の 8087 のように、古い技術や物理的な耐久性への関心も根強い。
