---
title: "Hacker News トップ10（2026年12月4日 22時）"
date: "2026-12-04T13:25"
category: "summary"
summary: "Rex公開、オープンウェイトLLMの遅れ、Chrome の P-256 不信任、AI時代の知的負債など"
tags: ["hackernews", "ai", "security", "llm"]
---

## 1. [Rex is now available to everyone](https://www.superlogical.com/updates/rex-available-to-everyone)

**Score:** 930 | **Comments:** 320 | **Posted:** 2026-12-04 02:20 | [Post](https://news.ycombinator.com/item?id=50749139)

Superlogical が約2ヶ月のベータを経て、ターミナル「Rex」をウェイトリスト・アカウント不要で一般公開した。macOS / iPhone / iPad で動作し、Rex Server は Linux・Windows・FreeBSD に対応、切断しても残るセッションをエージェントやスクリプトから操作できる。無料でセルフホスト可能、テレメトリなし。Windows 版は2027年初頭、ネイティブ Linux クライアントも計画中。

### Key Discussion Points

- **mitchellh**: Superlogical の共同創業者として、複数の質問に FAQ 形式で回答すると投稿。
  - **the__alchemist**: 「マルチプレクサ」などの用語が分からず、何のためのものか知りたいと質問。
  - **ddritzenhoff**: オープンソースで職場利用の前提を満たしカスタマイズも自由なため Herdr を使い続けている。
  - **miki123211**: TUI 系ツールのアクセシビリティ対応の予定を質問。
- **hi_hi**: 解決する問題が分からない。ghostty を日常的に使っている自分は対象ユーザーではないのかと疑問。
  - **johnthedebs**: ローカルとリモートの差を最小化でき、tmux より優れたマルチプレクサ。
  - **dgunay**: 「マルチプレクサ」から「あらゆる作業向け」に進化するまで乗り換える大きな理由はない。
  - **eddieroger**: Tailnet 環境でどのマシンでもセッションを即再開でき、iOS での摩擦もなくなった。
- **naveensrini**: オープンソースでないターミナルに入力をすべて預けるのは不安。
  - **killingtime74**: T3 code や Herdr など、同等以上でオープンソースの選択肢がある。
  - **jubilanti**: クローズドな部品を含む macOS を使わないため Rex は使えない。
  - **lijok**: 実行しているビルドを監査しているのかと反問。
- **jwr**: Emacs が libghostty のおかげで文脈を理解する優れたマルチプレクサになっており、Rex の付加価値が見えない。
- **wiradikusuma**: tmux にモバイルアプリが付いたものか、まだ理解できていない。
  - **ttytty**: ターミナル＋tmux より高速な「ネイティブ tmux」と捉えればよい。
  - **droidjj**: GUI が直感的で、モバイル接続も楽に動く。
  - **f311a**: tmux + mosh にポート転送やドラッグでのアップロードなどを加えたもの。

## 2. [How far behind are open-weight models?](https://sebastianraschka.com/blog/2026/how-far-behind-are-open-weight-models.html)

**Score:** 711 | **Comments:** 567 | **Posted:** 2026-12-04 01:22 | [Post](https://news.ycombinator.com/item?id=50748168)

Sebastian Raschka が Artificial Analysis Progress Index を使い、2024年5月〜2026年12月のオープンウェイトモデルのプロプライエタリ最前線に対する遅れを測定した。主要モデルは概ね2〜6ヶ月遅れで、2026年12月3日時点では中国勢首位の Kimi K3.1 Pro が約93日、米国勢首位の Amazon Ergo が約177日の遅れとされる。

### Key Discussion Points

- **shermantanktop**: 「競争」の発想がベンチマーク比較の不毛な議論を生む。適切なガードレールがあれば2年前のモデルでも十分なタスクはある。
  - **segmondy**: 2年前は文字数も数え間違えたクラウドモデルが、今は遅れたローカルモデルでも GPU カーネルを書く。競争の視点には意味がある。
  - **amzok**: 研究レベルの数学問題では1年前のモデルは使い物にならず、数ヶ月の差でも大きい。
  - **ryandrake**: 無人運用で信頼できることを示すベンチマークは当面登場しないだろう。
- **agnosticmantis**: 情報や計算資源の非対称性の中でオープンモデルがここまで迫っているのは驚異的。クローズドなラボも蒸留の恩恵を受けているはずだと指摘。
  - **extraextra**: 蒸留を正当な利用として保護する立法を求める。
  - **woile**: 利用が増えるほど閉じたモデルの学習データも増える。
  - **redwood**: 蒸留の寄与と、それを防ぐ対策の効果はどの程度なのか。
- **gpt5**: Mythos は4月7日にプレビューされ、Fable 5 はそのガードレール版。この点を考慮すると実際の遅れは6〜7ヶ月とみる。
  - **SubiculumCode**: 政府の介入で最前線モデルのリリースが止まった経緯から、西側ラボは強すぎるモデルの公開を恐れている。
  - **ostif-derek**: Anthropic は数ヶ月前から社内で次世代モデルを持っているという主張。
  - **rester324**: ならば中国モデルにも非公開版があると考えるのが論理的では。
- **syntaxing**: 米国プロバイダー経由の DeepSeek Flash＋キャッシュで1ドル当たり1億トークン、月約7ドル。半年以上フロンティアモデルに課金していない。
  - **csbartus**: Claude の月100ドルプランをやめ、DeepSeek 利用の7ドルプランに移行。コード品質は同等以上。
  - **coldblues**: 試すたびに2〜10倍遅く品質も低い。達成率あたりで比べるべき。
  - **abalashov**: 同様の使い分けで、1年半ほど米国モデルを使っていない。
- **DCKing**: ベンチマークは役に立たず、各社がベンチマーク対策をしている。実際の差は数字より大きい。
  - **zahlman**: ほかに測る方法があるのか。
  - **JacobAsmuth**: 比較対象の Google モデルはすでにサブスクで提供されていない。
  - **MattSayar**: 全社が対策をしているなら条件は同じでは。

## 3. [I quit big tech to build with AI](https://drawsolve.com/blog/building-with-ai)

**Score:** 678 | **Comments:** 330 | **Posted:** 2026-12-04 09:55 | [Post](https://news.ycombinator.com/item?id=50754860)

製品設計エンジニア歴23年の James Stryker が、5ヶ月かけてスケッチを対話モデルに変える工学計算ツール DrawSolve を開発した経験談。AI は定型作業を取り除き、難しい判断を残すと述べ、AI を新機能の構築に使う企業はコスト削減だけに使う企業に勝つと主張する。リスクはモデルより周辺のループや構成にあるとも論じる。

### Key Discussion Points

- **fathermarz**: 自分の経験に最も近い記述。以前は退屈な1週間と数日の難所だったが、今は難しい判断の連続。
  - **inshortok**: 15年、シニア職は情報不足で判断を重ねる日々だった。
  - **tyre**: 労働時間や週の日数を短縮すべきでは。
  - **sheepscreek**: 激しい作業の後は脳が疲れ、数週間同種の問題を受け付けなくなる。
- **hologramofham**: 元の足場づくりは新モデルの文脈になったのだから無駄ではないのでは。
  - **Gareth321**: 諸刃の剣で、既存の設計に引きずられることも多い。
  - **James_Stryker_D**（投稿者）: 興味深い視点だが確かめにくい。
  - **BobbyTables2**: 人間のコードも書き直しで学びを活かすのは同じ。
- **kstenerud**: 1年間エージェント開発をしており、精神的負荷の指摘に同意。判断を後回しにする工夫で凌いでいる。
- **binarymax**: 定型的な業務ワークフローを作る仕事は、AI に代替される危険が大きい。
  - **crazygringo**: 仕事は消えず、監督に移るだけ。
  - **kohukohunui**: その種の仕事は危ういが、実際の雇用は先着順の面も大きい。
  - **James_Stryker_D**（投稿者）: 単なる接着だけなら置き換えられるが、余力で付加価値を増やせる。
- **ak39**: エージェントのおかげで、人間相手なら反発を招く基盤の書き直しが摩擦なくできるが、その副作用もある。
  - **James_Stryker_D**（投稿者）: ハードウェアでは量産の失敗コストが高く、設計を詰めるのが基本だった。

## 4. [Unmodified 748B DeepSeek-v4.1-Flash on one RTX 4090](https://axel-labs.com/research/deepseek-v4-1-flash-on-one-rtx-4090)

**Score:** 356 | **Comments:** 86 | **Posted:** 2026-12-04 05:30 | [Post](https://news.ycombinator.com/item?id=50751970)

Axel Labs が、量子化なしの 748B パラメータ DeepSeek-V4.1-Flash を、24GB の RTX 4090 1枚と AMD EPYC 9534 の1ソケットで動かした。重みの大半は 468.1GiB のシステム RAM に置く。約6,862トークンの SVG 生成でデコード平均 78.76 tok/s、初回トークンまで 4.5 秒。プライベートなローカルエージェント用ハードウェアの基盤と位置づけている。

### Key Discussion Points

- **proxysna**: RAM に 500GB 載せるのではなく、NVMe オフロードの最適化が見たい。
  - **hugmynutus**: NVMe/PCIe 5.0 デバイスには省電力のスリープ挙動があり、応答が遅くなる問題がある。
  - **Aurornis**: EPYC 9534 は12チャネル DDR5 で約450GB/s の帯域があり、RAM 運用が有利。
  - **ai_users_are_du**: 7万ドル規模の構成が採算に合うかは疑問。
- **bilekas**: AMD 9070（16GB）と64GB RAM で Qwen 3.8 27B（量子化3）が約9 tok/s にとどまる理由が分からない。
  - **PaulKeeble**: 120k コンテキストが16GB に収まらず RAM にあふれている可能性が高い。コンテキストを減らすべき。
- **edg5000**: 6GB の 2060 と 64GB DDR4 の古い Xeon で Qwen4 28B（MoE）が30 tok/s 出て、簡単なスプレッドシート作業もこなせた。
- **PcChip**: 32コア Epyc、DDR4 512GB、3090×2 と 4090×2 の量子化 DeepSeek 4.1 Flash で、デコード40 tok/s。
  - **walrus01**: DDR5・12チャネルの差が大きいのでは。
  - **bobbitybobob**: DDR5 の帯域差が大きく、78.8 tok/s は長い SVG 生成時の数値で、短い18プロンプトの平均は42.81 tok/s。
- **bz_bz_bz**: 「1枚の RTX 4090 と約2万ドル分の RAM で」と補足。
  - **these**: GPU より RAM に費用が移るのが要点。
  - **walrus01**: 12チャネル DDR5 の市場価格では約2.6万ドル規模。

## 5. [Keeping HTTPS Connections Safe in Chrome](https://blog.google/security/keeping-https-connections-safe-in-chrome/)

**Score:** 337 | **Comments:** 185 | **Posted:** 2026-12-04 14:16 | [Post](https://news.ycombinator.com/item?id=50756729)

Chrome は2027年3月15日から、ECDSA P-256 を使う認証局（CA）鍵に連なる証明書を信頼しなくなる。サイト運営者は P-256 のサーバー鍵から移行し、ハイブリッド ML-KEM 鍵共有を採用するよう促されている。Chrome は来年初頭に Merkle Tree Certificates への対応も予定している。

### Key Discussion Points

- **r721**: 同時期に Bruce Schneier が「ECC P-256 が破られたと信頼できる筋から聞いた」と追記していたことを紹介。
  - **maweaver**: 国家レベルの資源が必要、または未実用の「破り」と考えるのが最も整合的。
  - **BoppreH**: 暗号学での「破られた」は、目標強度より効率的な攻撃が可能という意味。
  - **rocqua**: 特定の曲線だけが破られたのに攻撃は現実的でない、というのは不自然。
- **erk__**: Firefox の同様の発表を紹介。
  - **bawolff**: Mozilla は、広く使われる公開鍵暗号で古典的暗号解読の大きな進展があったと理解しているが、詳細は知らされていないという。
  - **rocqua**: Firefox の方が穏やかで、禁止ではなく非推奨にとどめている。
- **Koffiepoeder**: NSA が推奨する P-384 / MLKEM-1024 ではなく、なぜ各ブラウザは X25519MLKEM768 に収束するのか。
  - **Dagonfly**: NSA の推奨は国家安全保障システム向け。MLKEM-768 で十分で、1024 は負荷が大きい。
  - **adrian_b**: 強いアルゴリズムはデータ量が増え接続確立が遅くなるため、移行しやすい768を先に標準化した。
- **izend**: P-256 が危ういなら secp256k1 はどうなのか。
  - **bigfatkitten**: NSA は2015年に国家安全保障システムでの secp256r1 を認めなくなった。
  - **usernomdeguerre**: 具体的な問題はブログに書かれておらず、最近の出来事なのか。
  - **sam_lowry_**: NIST の不透明なパラメータの理由が、ついに AI で判明したのだろうか、という皮肉。
- **sogoh**: ブラウザのルート証明書更新は容易でも、IoT・産業機器・車載では難しい。
  - **zamalek**: 一部の機器の所有権を取り戻せるかもしれない。
  - **Gigachad**: 更新できない機器はネットから切り離すべき。

## 6. [Intellectual Debt After Generative AI](https://www.noemamag.com/intellectual-debt-after-generative-ai/)

**Score:** 232 | **Comments:** 199 | **Posted:** 2026-12-04 16:24 | [Post](https://news.ycombinator.com/item?id=50757517)

James O'Sullivan は、生成 AI が「知的負債」を生んでいると論じる。人も組織も、背景にある理解なしに洗練された出力へ頼るようになるという主張で、Ward Cunningham の技術的負債の比喩を踏まえ、AI の利用がスキルを弱め自己評価を膨らませうるとする研究を挙げる。組織は専門性を育む機会を残し、AI 支援の成果を説明し責任を負う人を置くべきだと結論づける。

### Key Discussion Points

- **Overdrivr**: コーディングの委任は構わないが、技術的判断の委任はいけない。
  - **datadrako**: 技術的判断はコーディングの中で行われ、将来の判断の知識もそこで育つのでは。
  - **iillexial**: コーディングなしに技術判断はできず、レビューだけでは同じではない。
  - **friendzis**: 仕様を書いて展開だけを任せたつもりでも、偶然判断を委ねてしまうことがある。
- **vanelsas**: 頭を外注しないことが要点で、外注し続けると思考力が鈍る。
  - **mashpoe**: AI を避けても追いつけなくなるとは限らず、思考力を弱める方が危険。
  - **mcv**: 作るだけでなく、理解や心的モデルを改善することが仕事の一部。
  - **ngc248**: 自動運転のように常にハンドルに手を置いておく必要がある。
- **pif**: 初めて AI 製の PR を却下した。使うツールは問わないが、コードを理解し PR で要約できる必要がある。
  - **daemin**: 生成コードのレビューが放棄されつつある今こそ自動テストが重要。
  - **lolive**: 計画部分も PR としてコミットし、先に検証する二段階にすべき。
- **dot42**: エージェント開発で脳が衰えるのをリアルタイムで感じる。
  - **gregoriol**: むしろ単純作業の時間が減り、設計などに集中できる。
  - **xpct**: フィードバック間隔が空きすぎるのが原因で、プロンプトが遅くなる流れも逆行している。
  - **neal_jones**: 抽象度の高い層へ専門を移す必要があるのだと思う。
- **kaon_2**: 「技術的負債」の反対概念が欲しい。エージェントのおかげで CI/CD や監視が改善し続けている。
  - **mmahemoff**: 「技術資本」と呼べるかもしれないが、非対称性が興味深い。

## 7. [How I almost found the eMudhra d=4 Private Key](https://blog.hboeck.de/archives/910-How-I-almost-found-the-eMudhra-d4-Private-Key.html)

**Score:** 181 | **Comments:** 33 | **Posted:** 2026-12-04 18:15 | [Post](https://news.ycombinator.com/item?id=50758376)

eMudhra の複数の CA 署名鍵が、ECDSA の秘密値が極端に小さい（1つは「4」）ために安全でないと判明した件について、badkeys の開発者 Hanno Böck が「あと一歩で見つけていた」経緯を語る。小さな秘密値を調べるべきだというバグ報告はあり、テストの一部はそれを網羅していたが、チェック自体は実装していなかった。実際には Google の paranoid_crypto が小さな鍵のチェックを備えており、Wayne が発見した。

### Key Discussion Points

- **nraynaud**: 「Baby Step Giant Step」は小さい値から鍵を破る最良のアルゴリズムなのか。
  - **cowsup**: 総当たりなら小さな値を順に試すが、より賢い方法があると例で説明。
- **fzeindl**: 全 HTTPS IP をクロールして短時間の総当たりを試すのは現実的か。
  - **tgsovlerkhgsel**: Certificate Transparency があるので、標準的な CA 発行分ならクロールは不要。
  - **Retr0id**: 記事によれば、小さな鍵では BSGS が総当たりより効率的。
- **frereubu**: 小さな ECDSA 秘密鍵を使う動機は何か。速度の利点があるのか。
  - **Liquid_Fire**: eMudhra のインシデント報告に経緯がある。
  - **cmd123**: 怠慢だったのだろう。
  - **meindnoch**: 重大な無能さ。
- **ttouch**: 秘密鍵が素数でなくてよいのはなぜか。
  - **aaronmdjones**: 素数が必要なのは RSA で、ECDSA にその要件はない。

## 8. [Avoiding embarrassment is getting expensive](https://tornikeo.com/avoiding-embarrassment/)

**Score:** 177 | **Comments:** 103 | **Posted:** 2026-12-04 16:29 | [Post](https://news.ycombinator.com/item?id=50757548)

知的職業の多くは、拒絶・金銭リスク・人前での恥を避けられる道だったが、その利点が縮みつつあると筆者は論じる。AI で机上の仕事が安定でなくなるため、営業や利害の調整など、人と向き合う力の価値が上がると考える。知性だけでは解決せず、既得権益や対立を引き受ける覚悟が重要になる場面も多いという。

### Key Discussion Points

- **ceuk**: 「金銭的不安」がこの議論の大部分を担っているように見える。
- **dbspin**: 避けているのは恥ではなく、搾取への直接関与や不誠実さの演技の不快感では。
  - **Planktonne**: テック業界の実態に合わない。
  - **freetime2**: 管理職への道を断った自分の経験と合う。
  - **frereubu**: 机上の仕事にも不誠実さはあるが、種類が違う。
- **s08148692**: 技術職で時々恥をかかないのは意見を言わなすぎ。何度も恥をかいたが後悔はない。
  - **jit_hacker**: 間違いを認められること自体が重要。
- **geraneum**: 10年以上の経験でも共感できない。チームや上司、面接などで恥は常にある。
  - **anygivnthursday**: 未熟な案の発表や障害の説明で恥をかくことも多い。
  - **dsign**: 大企業勤めの方が起業家時代より恥をかいた。
  - **Loughla**: 職人仕事を理想化する風潮があるが、実際は大変。
- **creaktive**: ソフトウェア開発者の採用プロセスは10年前から恥ずかしいもので、優秀な人も拒絶される。
  - **DonsDiscountGas**: 面接は一時的だが、営業は毎日それを求められる。
  - **nkmnz**: 大手以外では、面接で恥をかく経験は避けにくかった。

## 9. [Memtest86+ v9.10 adds NUMA support for multi-socket servers](https://github.com/memtest86plus/memtest86plus/releases/tag/v9.10)

**Score:** 112 | **Comments:** 4 | **Posted:** 2026-12-04 13:17 | [Post](https://news.ycombinator.com/item?id=50756380)

Memtest86+ v9.10 はマルチソケット/マルチノードサーバー向けに NUMA をサポートし、最大2倍高速化した。古い CPU のメモリコントローラ情報の対応拡大、AMD の ECC サポート拡大、SMT スレッドの既定無効化、ARM64 と USB の修正を含む。Windows インストーラには EV Authenticode 署名が付いた。

### Key Discussion Points

- **mcraiha**: Memtest86+ と Memtest86 は別製品なので、HN はタイトルの「+」の扱いを直すべき。

## 10. [An OS with no threads: The Actor Model](https://www.timdbg.com/posts/dbgos-actor-model/)

**Score:** 109 | **Comments:** 44 | **Posted:** 2026-12-04 18:34 | [Post](https://news.ycombinator.com/item?id=50758542)

Tim Misiak の実験的な Rust 製 OS「DbgOS」は、アクター間のメッセージ通信のみで動き、スレッドもロックも共有書き込みメモリもない。各ハンドラは制限時間内に完了する必要があり、プリエンプションと再入を排除できる。重い処理は再開可能な単位に分割する必要がある。この制約により、状態を保ったままモジュールをホットスワップできる。

### Key Discussion Points

- **zoom6628**: 最初期のアクターモデルは、70年代の COBOL プログラムがキューで入出力をつないでいたものに近い。
- **tancop**: 線形型のメッセージ渡しで所有権を移せば、コピーなしでパイプラインを組める。
- **torginus**: 見出しは「スレッドなし」だが、非同期ハンドラの実行にはメッセージポンプのスレッドが必要では。
- **nvarsj**: Akka や Beam の経験では、アクターシステムの欠点はデバッグ。Akka はほぼ不可能だった。
- **MarceColl**: 永続化を標準で備えた、Elm 風の init/update/view アクターを自作している。

## Trends

- **AI の経済性と実務への影響**: #2・#4 はオープンウェイトと高性能ローカル推論が現実的になったことを示し、#3・#6 は AI 時代の判断の負荷や思考の外注といった人間側の課題を扱う。#8 は AI で知的職業の安全地帯が縮むという議論。
- **暗号の移行圧力**: #5 の P-256 不信任と、#7 の極端に小さな秘密値の CA 鍵は、暗号基盤の信頼性が揺らいでいる話として並ぶ（関連の明示はしないが背景は共通）。
- **開発者ツールの再設計**: Rex（#1）や DbgOS（#10）、Memtest86+（#9）のように、基盤ソフトの使い方を見直す動きも目立つ。
