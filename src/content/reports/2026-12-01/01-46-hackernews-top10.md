---
title: "Hacker News Top 10（2026-12-01 UTC）"
date: "2026-12-01T01:46"
category: "summary"
summary: "Rust製オープンNVIDIAドライバ、Anthropicの格子暗号結果をめぐる騒動、Dario Amodeiの「フロンティアを減速せよ」など"
tags: ["hackernews", "summary", "AI", "security"]
---

## 1. [Nvdriver is a clean-room, open-source Rust Linux kernel driver for Nvidia GPUs](https://github.com/QuixiAI/nvdriver)

**Score:** 799 | **Comments:** 399 | [Post](https://news.ycombinator.com/item?id=50698903)

`nvidia_rs.ko` は `#![no_std]` の Rust 製 NVIDIA GPU 向けカーネルドライバで、純正の CUDA / PyTorch / nvidia-smi 等をそのまま動かせるドロップイン代替を目指す。P2P、Resizable BAR1、NVENC セッション制限の解除など純正ドライバのソフトウェア的な制限を再現せず、Maxwell〜Volta の GSP なき世代にも対応し、V100 の HBM2 クロック解放も行う。

### Key Discussion Points

- **diydsp**: 元 ATI の GPU ドライバ経験者として、コードには起動時に一度だけ設定されるチップ固有の細かな制御が大量にあり社外に文書もないため、どうやって実現したのか疑問だとした。
  - **tsukikage**: ドキュメントにゲームや映像出力への関心は見えず、狙いは LLM 推論やマイニングなどヘッドレス用途だと指摘。
- **ttul**: フロンティア LLM は既存実装との完全な互換性のように結果が測定できるタスクでの山登りが得意だと述べ、エージェント群で Rust バックエンドを短期間で互換にした自身の経験を共有。
  - **einsteinx2**: Claude Opus に2週間 Android アプリの性能改善をさせ、20fps から 60fps 近くまで上がった例を挙げた。
- **zokier**: NVIDIA 公式のオープンカーネルモジュールが既にあるのに何が違うのかと質問。
  - **Aissen**: 本ドライバは GSP を持たない V100 世代が対象だと回答。
- **faldore**: 作者の Eric Hartford と名乗り質問を受け付けた。
  - **andrewla**: 既存ドライバの逆アセンブルから始めたなら clean-room ではなくリバースエンジニアリングではないかと疑問を呈した。
- **mattr03**: LLM を使いながら clean-room を名乗れるのかと問題提起。
  - **spystath**: LLM が関与した時点で clean-room かは判別できず、既定では「否」とみなすべきだが実務上は重要でないと述べた。

## 2. [Cryptanalytic result from Anthropic: paper title leaked](https://twitter.com/justalexoki/status/2127397764250456277)

**Score:** 514 | **Comments:** 708 | [Post](https://news.ycombinator.com/item?id=50701252)

Anthropic が格子暗号（耐量子暗号の主要方式）に関する暗号解析結果を発表予定で、論文タイトルのハッシュが事前に公開され、そのタイトルが復元されて話題になった。投稿本文の Guardian 記事リンクによれば Anthropic は耐量子暗号の破り方を発表予定とされた。X はスキップ対象のため、本文ではなくコメントと関連スレッドから要約している。

> **関連:** #6「Initial Assessment of Anthropic's Findings on Lattice Cryptography (CIRG)」も参照（同一イベントの別報道・声明）
> **関連:** #7「Galactic quasi-polynomial quantum algorithms ... [pdf]」も参照（同一イベントの原論文）

### Key Discussion Points

- **operation_moose**: RSA・楕円曲線は量子計算機に弱いと以前から知られ、格子暗号がその代替のはずだったという経緯を整理して理解を確認した。
  - **yunwal**: このアルゴリズムは約 2^1000 量子ビットが必要な galactic なもので、宇宙に収まる量子計算機では実行できないと指摘。
  - **fn-mote**: 通信を今収集し10年後に復号される「Harvest Now, Decrypt Later」は社会にとって深刻だと反論。
- **zarzavat**: FT Alphaville が Aaronson を批判した記事を引用し、暗号の脅威をめぐる論調を紹介。
  - **tonfa**: FT Alphaville は本紙とは別の、ニュースレター的な論評枠だと補足。
- **superluserdo**: 127文字ものタイトルのハッシュを「推測」で復元できたという説明に疑問を呈した。
  - **ivankra**: 分野が分かれば言語モデルで候補を生成でき、GPU の SHA256 スループットを考えれば現実的だと説明。
- **yetsira**: Hoskinson がタイトルのハッシュをツイートしてコミットした経緯を紹介。
  - **at1as**: 10時間以内の復元は驚きだと述べつつ、探索空間は分野が分かれば大きく絞られるとした。
- **dhx**: 5月の論文が ML-KEM-1024 に対し140万物理量子ビットの多項式時間アルゴリズムを主張していると紹介。
  - **f6v**: 140万物理量子ビット（論理1400）は多いのかと質問。

## 3. [I built an LLM where Gemini 4 wrote the initial weights as code](https://weights-as-code.pages.dev/)

**Score:** 481 | **Comments:** 157 | [Post](https://news.ycombinator.com/item?id=50699217)

LLM に「コーパスから疎テーブルを作るコンパイラ」を書かせ、31.8B トークンの統計から約8GiB のテーブル（保存バイトの97%超）を勾配なしで生成。その上で 103M パラメータのネットワークだけを勾配降下で学習する構成を提案する。事後に学習なしで事実を追加できる編集層も備える。

### Key Discussion Points

- **riverdweller**: Fable 5.1 でモンテカルロ金融計算を模すニューラルネットを作った経験を共有。
  - **mapontosevenths**: Fable に重みを1つずつ組み上げて密な Transformer を作らせた経験を紹介。
- **manbitesdog**: ゲーデルマシンやハイパーネットワークと同じ発想だとした。
  - **joe_the_user**: ゲーデルマシンは特定の自己改善機械であり、これは自己改善ですらないと否定。
- **benob**: エージェントが統計抽出プログラムを書いて学習しただけで、WSP との関係が分からず、同一学習パラメータ数での比較も非学習パラメータを無視していると批判。
  - **causal**: 実質は「LLM が書いたコードで重みを初期化する」だという指摘。
- **13rac1**: サイトの「学習なしで継続的知識更新」に対し、README には主語が逐語的に現れた時のみ作動する制限があると指摘。
  - **antonvs**: サイトにも実装詳細の記載はあるが、ML 的な意味での更新ではないと同意。
- **lumost**: 8GB の特徴を足して perplexity が11%改善しただけで、大きなモデルでは効果が消えると予想。
  - **nico**: では小さいモデルなら効果は大きいのかと逆に問いかけた。

## 4. [We Must Pace the Frontier, Part 2](https://darioamodei.com/post/we-must-pace-the-frontier-part-2)

**Score:** 364 | **Comments:** 732 | [Post](https://news.ycombinator.com/item?id=50699609)

Dario Amodei による2026年11月の論考。AI の便益とリスクを論じ、AI 立法の原則案と、Anthropic が自主的に取る行動（フロンティアの歩調を整える）を示す。投稿本文では CNN の報道が併記されている。

### Key Discussion Points

- **nickandbro**: David Sacks の見解が正しければ、独自モデルを訓練する AI スタートアップは打撃を受けると懸念。
  - **jjcm**: 10^25 FLOPs は約1000万ドル相当で、Claude 3.5 Sonnet 等も超えるため「フロンティアモデル」扱いになると補足。
- **losvedir**: 「実存的リスク」を真剣に受け取りにくく、もっともらしい筋書きを描いた小説を求めた。
  - **gobdovan**: 全取引会社が同じ Claude に依存し、特定の入力で想定外の挙動が連鎖して起きる「実存より小さいリスク」を例示。
- **tensor**: OpenAI・Anthropic 水準にない側が合意する理由がなく、米国外の競争を望むため他ラボは全速で進むべきだと主張。
  - **bionhoward**: 安全性の作業が能力を解放する面もあり、ペース調整は全面停止ではないと反論。
- **kylecazar**: 過去にも一時停止が発表されたが直後に新モデルが出ており、競争が厳しく減速は期待できないとした。
  - **luhn**: 個社では減速できず業界全体の枠組みが要る、というのが「Pacing」の趣旨だと指摘。
- **CoolestBeans**: そもそもペースを作ったのは誰か、と Anthropic の責任を問うた。
  - **enraged_camel**: Dario は Anthropic がペースを設定してきたと明言していると反論。

## 5. [CrowdGPT – A Collaboratively Trained AI](https://www.crowdgpt.net/)

**Score:** 301 | **Comments:** 117 | [Post](https://news.ycombinator.com/item?id=50705136)

人々が既に持つ PC や GPU の計算力を集めて共有モデルを訓練する、データセンターを使わないオープンな AI プロジェクト。Windows/Linux/macOS のデスクトップアプリとヘッドレスクライアントがあり、貢献者全員のものになるモデルを目指す。

### Key Discussion Points

- **pama**: 「より環境に優しい」という主張は根拠が弱いので削除すべきだと助言。
  - **robrain**: 自宅の既存 GPU を使うなら追加データセンターは不要なので、プロジェクトには意義があるとした。
- **dogma1138**: Training@Home だと評し、脱走した超知能ならこういう計画を立てるだろうと冗談交じりに述べた。
  - **SeriousM**: SETI@home の時代を懐かしんだ。
- **MisterMunchkin**: ノート PC の GPU もデータセンターと同じ電力を使い、環境面の利点はないと批判。
  - **swatcoder**: 少量の電力を多数の場所で使うことは影響が異なり、必ずしも同じではないと反論。
- **mortenjorck**: OpenAI が GPT を商標として守っているため、この名称は長続きしないだろうと予想。
  - **EB66**: TeamGPT も OpenAI に訴えると脅されて Juma に改名したと例示。
- **ripvanwinkle**: 期待できるが、創設チームとローカルマシン上の安全策を知りたいとした。
  - **Vxtzq**: 質問があれば何でも答えると応答。

## 6. [Initial Assessment of Anthropic's Findings on Lattice Cryptography (CIRG)](https://cirg.org/statements/1/?dedupe)

**Score:** 293 | **Comments:** 187 | [Post](https://news.ycombinator.com/item?id=50707834)

Cryptography Incident Review Group が11月30日に出した声明。11月16日に Anthropic から格子暗号の結果を共有され、最も目立つ主張は module 格子の一部問題に対する量子・準多項式時間アルゴリズムだと説明する。一方で古典的攻撃の改善や非構造格子への量子攻撃の改善はなく、非構造格子暗号の理論基盤を強める知見もあるとする。

> **関連:** #2「Cryptanalytic result from Anthropic: paper title leaked」も参照（同一イベントの別スレッド）
> **関連:** #7「Galactic quasi-polynomial quantum algorithms ... [pdf]」も参照（同一イベントの原論文）

### Key Discussion Points

- **BoppreH**: 想定よりずっと大きい仮想的な ML-KEM / ML-DSA に対する galactic な量子アルゴリズムで、最悪よりはるかに良い結果だと整理。
  - **gpt5**: インターネット通信は「Harvest Now, Decrypt Later」に晒されていると前提すべきだと述べた。
- **DarkByte**: Signal の PQXDH や過去に保存したメッセージへの影響を質問。
  - **dlopes7**: 2^1000 量子ビット規模の話なので当面は問題ないと回答。
- **Panino**: 声明が NIST に多様な公開鍵方式の標準化を促している点を引用し、TLS の現状に触れた。
  - **tptacek**: 現行の標準的な TLS 暗号スイートは ML-KEM ハイブリッドだと補足。
- **yunwal**: 準多項式と多項式の違いは重要なのかと質問。
  - **nullc**: 問題が十分大きければ事実上多項式に近く、定数係数の継続的な改善の歴史があるため注意に値すると説明。
- **Alien1Being**: 声明の「古典的攻撃の改善なし」という箇所を引用した。

## 7. [Galactic quasi-polynomial quantum algorithms for integral and module lattices [pdf]](https://github.com/anthropics/formal-math/blob/main/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf)

**Score:** 156 | **Comments:** 61 | [Post](https://news.ycombinator.com/item?id=50707904)

Anthropic の formal-math リポジトリ（Lean 4 による形式化付きの格子関連論文4本）に置かれた論文。PDF は取得せず、コメントと関連スレッドから要約している。#2 のタイトル復号（「Quasi-polynomial quantum algorithms for integral lattices and module lattices of small rank ...」）が実際の論文名であることが示唆されている。

> **関連:** #2「Cryptanalytic result from Anthropic: paper title leaked」も参照（同一イベントの発端）
> **関連:** #6「Initial Assessment of Anthropic's Findings on Lattice Cryptography (CIRG)」も参照（同一イベントの評価声明）

### Key Discussion Points

- **scythmic_waves**: 論文自身が、アルゴリズムは galactic で ML-KEM / ML-DSA の実パラメータには実用的でないと書いていると引用。
  - **divyekapoor**: それでも漸近領域では上位2つの NIST 標準の完全な破れで、準多項式（劣指数ではない）という点は注意すべき強い信号だと擁護。
- **ed25519**: 何も破っていないのに巨大な宣伝だと批判した。
  - **skybrian**: 噂を広げたのは周囲であり Anthropic のせいではないと反論。
  - **gojomo**: より危険な結果に備えた責任ある開示の予行演習と見るのが妥当だと述べた。
- **g-b-r**: 現時点でリスクがないと確認するのに2週間もかかったのかと疑問を呈した。
- **cobychapple**: 将来の漏洩経路を試すドライランではないかと推測。
  - **quickthrowman**: カナリアトラップ的な手法の前例を挙げた。
- **deadbabe**: Anthropic の宣伝予算がなくなれば、こうした巨額の数学問題に趣味で挑む人はいなくなると嘆いた。
  - **efficax**: 今は数百万ドルかかることも将来は安くなると反論。

## 8. [Best Buy will officially sell physical media in stores again](https://media4k.pages.dev/best-buy-will-officially-sell-physical-media-in-stores-again/)

**Score:** 141 | **Comments:** 79 | [Post](https://news.ycombinator.com/item?id=50707866)

Best Buy が2024年初頭に DVD・Blu-ray 販売をやめて以来、約3年ぶりに 4K UHD Blu-ray の店頭販売を再開する。決算説明会で CEO が確認し、11月17日に『オデュッセイア』から静かに始まった。対象は一般的な DVD ではなく高級な 4K UHD 新作が中心とみられる。

### Key Discussion Points

- **aschla**: 数年前の撤退時、在庫は店裏のゴミ箱に捨てられると店員から聞いたと回想。
- **tiffanyh**: 昨年はレコード盤が40年ぶりの好調だったとデータを示した。
- **tristanj**: Best Buy の店舗は売り場がガラガラで、不要なスペースの賃料を払っていると指摘。
- **at1as**: 記事が挙げた「素晴らしき哉、人生！」は著作権更新漏れで事実上パブリックドメインだと補足。
- **Naru41**: ポケモンカードや NES カートリッジに高値が付くことから、物理メディア販売は良い商売だと考えた。

## 9. [Usb2shell: Root on Linux from a USB Plug-In](https://usb2shell.com/)

**Score:** 120 | **Comments:** 43 | [Post](https://news.ycombinator.com/item?id=50706614)

CVE-2026-98232 は Linux カーネル SCSI コアの `scsi_cdl_enable()` にあるスタック境界外アクセス。USB ストレージの自動スキャン中に到達し、最大64バイトのカーネルスタックを読み取り1バイトを上書きできる。著者らは KASLR 有効の標準 Debian カーネルで物理 USB 経由の root コマンド実行まで実証した。Linux 6.5 以降が影響を受け、6.6.158 / 6.12.112 / 6.18.54 / 7.2.8 / 7.3 で修正済み。

### Key Discussion Points

- **jcul**: 単なるラバーダック攻撃ではなく SCSI ドライバへの本物のエクスプロイトだとして、軽視するコメントに異を唱えた。
- **rpdillon**: 7.2.8 で修正済みで、自分は 7.2.15 を使っているので問題ないと報告。
- **hxorr**: Linux のファイルシステムは悪意ある不正なディスクイメージに対して堅牢化されていないと指摘。
- **mort96**: Linux は物理接続デバイスを信頼済みとみなすためドライバの堅牢化は優先されないが、その方針は問題だと考えた。
- **negura**: USB を使い捨ての非特権 VM に接続する QubesOS のモデルが有効だと評価。

## 10. [Advent of Puzzles – An advent calendar with 25 logic puzzles](https://adventofpuzzles.io/)

**Score:** 36 | **Comments:** 10 | [Post](https://news.ycombinator.com/item?id=50708657)

12月1〜25日に毎日1問ずつ公開される、インタラクティブなロジックパズルのアドベントカレンダー。初日は「Connect Dots」。

### Key Discussion Points

- **stuart78**: なぜマイクのアクセス許可を求めるのかと疑問を呈した。
  - **spuz**: 難問用にスキップ機能が欲しく、1日目の8ステップ目で詰まり理解せずに解いたと述べた。
- **citbl**: Advent of Code の複雑な問題から指先パズルになり、少し寂しいと感想を述べた。

## Trends

- **Anthropic 関連が上位を占めた**: 格子暗号をめぐる騒動が3件（#2, #6, #7）。タイトルのハッシュ事前公開に始まり、論文と第三者声明で「galactic（実用不可）」と整理された。#4 の Dario Amodei の論考も同社の話題で、競争下で減速は可能かが議論された。
- **LLM が実装・研究を担う事例**: #1 は LLM が支援したとみられる clean-room ドライバ、#3 は LLM に重みを生成するコードを書かせる試みで、成果物の独自性や clean-room の定義が問われた。
- **オープン化と分散**: NVIDIA ドライバのオープン実装（#1）と、遊休 GPU を集める CrowdGPT（#5）は、計算資源の独占への対抗という共通の動機を持つ。
- **物理アクセスと物理メディアへの回帰**: USB 経由のカーネル脆弱性（#9）と、Best Buy の物理メディア再開（#8）は、手元のハードウェアの重要性を再認識させる話題だった。
