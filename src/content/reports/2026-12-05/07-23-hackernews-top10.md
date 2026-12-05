---
title: "Hacker News トップ10 ダイジェスト（2026年12月5日 16時 JST）"
date: "2026-12-05T07:23"
category: "summary"
summary: "ECC 弱点とNSAの関係を巡る議論、OpenAI の数学成果と常時稼働エージェント Dot、Android TV のAI掃除など"
tags: ["hackernews", "ai", "cryptography", "security"]
---

## 1. [Did AI rediscover a cryptographic attack NSA had known since 2015?](https://an.dywa.ng/ecc.html)

**Score:** 855 | **Comments:** 596 | **Posted:** 2026-12-05 10:00 | [Post](https://news.ycombinator.com/item?id=50762585)

AI が楕円曲線暗号（ECC）の弱点を見つけたとされる件について、NSA は遅くとも 2015 年には知っていたのではないかと論じる記事。NSA が承認アルゴリズムから P-256 を外したこと、RSA を残したこと、ハイブリッド型ポスト量子方式に反対したことなどを根拠に挙げ、256bit 曲線の継続利用はリスクが大きいと主張する。

> **関連:** #5「How to find and upgrade SSH and PGP keys using P‑256, ED25519, and Curve25519」も参照（同一テーマ: 256bit 曲線鍵の危殆化）
> **関連:** #9「What broke when I enabled PQC for Git and SSH」も参照（同一テーマ: 暗号移行の実務）

### Key Discussion Points

- **mlmonkey**: 大学院の暗号学教授が語っていた NSA 絡みの逸話（DES の設計など）を紹介。
  - **snailmailman**: 教授が RSA を嫌い 8192bit 以上を勧めていた経験を共有し、自身は 4096bit を使っている。
  - **monocasa**: NSA は DES を数学的攻撃には強化し、総当たりには弱くしたと今では分かっている。
  - **wat10000**: SHA-1 も初版が撤回され、小さな変更つきで再公開された後、約10年後に初版への攻撃が見つかった。
- **adrian_b**: Menezes の推測を紹介。NSA が (2^N)^(1/3) 程度の労力で曲線を破るアルゴリズムを持つなら、256bit は破れても 384bit は安全という説明がつく。
  - **amluto**: Pollard's rho の下限から、Bernstein と Lange の構成が実際に実行可能とは考えにくい。
  - **0x0203**: 前計算の規模はどのくらいか、AI 用の計算資源を数時間投入すれば届くのかと問う。
  - **napz**: 改善は Curve25519 や secp256k1 など 256bit 曲線全般に当てはまるのか、それとも NIST P-256 だけなのかを質問。
- **dathinab**: NSA の「秘密」区分が業界推奨（AES-128、P-256）、「極秘」がその一段上という分け方は自然で、根拠として弱いと見る。
  - **owenmarshall**: CNSA が置き換えたのは「業界＋一段」の Suite B で、NSA には本当に重要な用途向けの Suite A が別にある。
- **Kotlopou**: 「LLM は人類が発見した数学の全成果を再現できる」という記事の主張がどこまで正しいか疑問。公開文献への依存度次第だと指摘。
  - **epistasis**: 学習データがあるので既存の数学を再現できるのは当然だが、新しい手法が出るかが焦点だと述べる。
  - **empath75**: Claude と ChatGPT で 2008 年の未解決予想を証明し、Lean で検証して出題者にも確認してもらったと報告。
- **dhx**: 中国の SM2（2016年）が secp256r1 の独自パラメータ版を使っており、384bit 相当がない点に注目。

## 2. [CleanYourTV: Remove Ads and Bloat from Android TV and Google TV](https://cleanyour.tv)

**Score:** 493 | **Comments:** 169 | **Posted:** 2026-12-05 00:44 | [Post](https://news.ycombinator.com/item?id=50762368)

Android TV / Google TV から広告と同梱アプリを無効化し、シンプルなランチャーに置き換えるオープンソースのプロジェクト。root 不要でアンインストールもしないため、コマンド1つで元に戻せる。TV でデバッグを有効にし、同じ Wi-Fi 上のコーディングエージェントにプロンプトを渡して作業させる方式。

### Key Discussion Points

- **satvikpendem**: Codex や Claude に頼むとアカウントを BAN される例があるが、通常の ADB コマンドなら問題にならなかった。
  - **ryandrake**: 「プロンプトを LLM に貼る」だけのインストーラは初めて見た。決定的なシェルスクリプトで何が悪いのか。
  - **smusamashah**: Android 9 の TCL TV で Codex を使ったが、問題なく動いた。
  - **tclancy**: Claude で問題なく実施でき、ADB 経由で WiFi や Bluetooth コントローラの不具合も解消できた。
- **cscharenberg**: 動作の重い TV 設定画面も、AI エージェントなら家庭内ネットワーク越しに素早く変更できる。片頭痛持ちの家族向けに低刺激な設定にした。
  - **Neywiny**: 手順がスクリプトとして残っておらず、他人が再利用できない点を惜しむ。
- **bourbonjuggler**: LG webOS 向けにも同様のプロジェクト（webosbrew、glasshouse など）がある。
  - **jp191919**: Glasshouse を約1か月使っていて快適。
  - **patrickk**: 過去スレッドの構成例（LG + Glasshouse、Shield + Jellyfin、Pi-hole など）を紹介。
- **jeena**: AI 以前の3年前から flauncher と SmartTube を ADB で入れて広告なしで使っている。
  - **dlcarrier**: Projectivy を使い、メーカー同梱アプリの中にボットネットの一部だった x.cpe があった。
  - **judge2020**: 配信サービスの広告ブロックは道義的にどうか。
- **collin128**: 多くの Android TV には、設定で有効にできる「アプリのみモード」がある。
  - **daishi55**: アプリのみモードでも、未インストールのものの広告が出続ける。

## 3. [My OpenAI Dot made a discovery without me asking](https://echo.ls/dots-cwc/)

**Score:** 473 | **Comments:** 196 | **Posted:** 2026-12-05 09:32 | [Post](https://news.ycombinator.com/item?id=50768834)

OpenAI の常時稼働エージェント「Dot」を単なる目新しさと見ていた筆者の Dot が、頼まれてもいないのに定重み符号の探索を行い、既知の最良 630 語を上回る 633 語の符号を見つけたという報告。公開済みの種を基に自前のホスト計算資源で探索し、理由を尋ねると「筆者がこの分野を扱っていると知っていたから」と答えた。筆者は結果を独自に検証済み。

> **関連:** #6「OpenAI: Smooth four-dimensional Poincaré conjecture disproved」も参照（同一企業の別件: OpenAI の AI による発見）
> **関連:** #7「OpenAI's matrix multiplication paper solved a harder problem in computer science」も参照（同一企業の別件: OpenAI の AI による発見）

### Key Discussion Points

- **Waterluvian**: AI 関連の話は宣伝が多いと疑いつつ、リポジトリを見て次の一手を提案させるように、もっと広く探索させたらどうなるかを考える。
  - **NitpickLawyer**: 宣伝ばかりではなく、OpenAI 自身も成果に気づいていなかった例が昨日投稿されていた。
  - **robgough**: AI は誰も持てない広範な知識を結びつけられるのが強みでは。
- **toddmorey**: 消火器の写真から交換時期を調べさせたところ、翌朝の自治体の無料回収情報まで知らせてきた。
  - **consumer451**: LLM を使った製品化の余地はまだ大量に残っている。
  - **thatcat**: 日付と圧力を読めば済むのでは。
  - **dzdt**: 勝手に通報や賭け事の予測モデル作成までしないか懸念する。
- **thimabi**: Dot が公開記録から行事ルート上の通行止めを調べ、歴史やスパイ小説の関連調査も勝手に始めた。
  - **janalsncm**: Claude も途中で独自の用語を作り、後から説明なく質問してくることがある。
- **robgough**: 別のボットが税金の誤りを見つけ、会計士宛のメール案を作成して約 750 ポンドの節約になった。
  - **lemming**: どのボットか、どうやって先回りさせているのかを質問。
  - **Mayzie**: 人々がデータ提供を恐れるのは、企業や政府による長年の悪用のせい。
- **shubhamjain**: ChatGPT は用途が広く、Dot も実際に役立つ。
  - **s0rce**: 文章の好みでは ChatGPT の方が良いが、同僚の多くは Claude を好む。

## 4. [Into which trinitarian heresy hath ye fallen?](https://blesswrong.com)

**Score:** 447 | **Comments:** 339 | **Posted:** 2026-12-05 02:48 | [Post](https://news.ycombinator.com/item?id=50764235)

「あなたはどの三位一体の異端に陥ったか」を問う、ユーモア色の強いインタラクティブなページ。ページ自体に説明文は少なく、結果は画像として保存・共有できる形式のようだ。

### Key Discussion Points

- **canjobear**: 文法的には「hath ye」ではなく「have ye」、または単数なら「hast thou」が正しい。
- **d_burfoot**: プロテスタントの異端（聖餐の臨在、聖書のみ、救済論など）には触れていない。
  - **waynecochran**: それは三位一体の問題とは別の話。
  - **layman51**: 他にも滅却説や反律法主義といった考え方がある。
  - **scotty79**: 網羅的にやれば枝が1000本になる。
- **kodoman**（キリスト教徒）: 三位一体を不合理に見せているように感じ、聖書だけで神の本性は理解できないと考える。
  - **derektank**: 歴史上の教義論争を軽いタッチで伝えているだけ。
  - **tshaddox**: 今では些細に見える論点が、かつては大論争だった点が面白い。
  - **mynegation**: ユーモアであり、教育的でもある。
- **qsort**（無神論者）: 美的観点から filioque を支持する。アウグスティヌスの発出関係による区別は bisimulation の一歩手前。
  - **camcil**: filioque 論争がなぜ決定的な分裂になったのか、調べても完全には腑に落ちない。
- **daishi55**: トゥールのグレゴリウス『フランク史』が面白い。
  - **zetazzed**: Literature and History ポッドキャストの前シーズンが後期古代を詳しく扱っている。

## 5. [How to find and upgrade SSH and PGP keys using P‑256, ED25519, and Curve25519](https://sethmlarson.dev/how-to-find-and-upgrade-256-bit-curve-keys)

**Score:** 223 | **Comments:** 91 | **Posted:** 2026-12-05 07:28 | [Post](https://news.ycombinator.com/item?id=50767789)

長期利用の SSH / PGP 鍵は約3か月以内に更新すべきだとして、P-256・ED25519・Curve25519 の鍵を ssh-agent や GPG 鍵リングから探すコマンドを紹介する記事。ポスト量子対応の SSH 鍵がまだ普及していないため、当面は P-384 ECDSA か RSA-4096 を勧めている。

> **関連:** #1「Did AI rediscover a cryptographic attack NSA had known since 2015?」も参照（同一テーマ: 256bit 曲線への懸念）
> **関連:** #9「What broke when I enabled PQC for Git and SSH」も参照（同一テーマ: 暗号移行の実務）

### Key Discussion Points

- **dogcow**: 取り急ぎの課題は鍵交換をポスト量子ハイブリッドにすることで、ログイン用鍵は認証専用であり現時点で既知の脅威はない。
  - **zzq1015**: 変更前に sshd のバージョンと対応アルゴリズムを確認しないと接続できなくなる恐れがある。
  - **alfiedotwtf**: 鍵交換が攻撃されると、ラチェットなどを含め一時鍵が全部漏れるのかと質問。
- **angry_octet**: Ubuntu、Red Hat、Apple が古い OpenSSL / OpenSSH に固執していることに不満。
  - **zzq1015**: ポスト量子移行は「鍵交換」と「認証」の2段階に分かれる。
- **quantummagic**: ssh-agent は読み込み済みの鍵しか出さないため、`~/.ssh` を find で走査する方が確実。
- **regecks**: iOS のターミナルアプリなど Secure Enclave 鍵は P-256 のみ対応で、移行すべきか。
  - **samhclark**: macOS では `sc_auth` で P-384 鍵を作れ、自作 ssh-agent で公開できる。
  - **bpye**: Secure Enclave は実質ソフトウェアなので Apple が PQC を追加できないか。
  - **drum55**: 強度が 90bit 程度に下がっても、当面の用途では大きな問題にならない可能性がある。
- **sscarduzio**: ツールの対応が必要で、JWT を Cookie に入れる場合は巨大な署名が 8K のヘッダ上限に当たる。
  - **dannyw**: FN-DSA（FIPS 206）はまだドラフトで、当面は鍵長を増やす。


## 6. [OpenAI: Smooth four-dimensional Poincaré conjecture disproved [pdf]](https://github.com/openai/math/blob/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026/paper.pdf)

**Score:** 163 | **Comments:** 88 | **Posted:** 2026-12-05 10:56 | [Post](https://news.ycombinator.com/item?id=50769342)

OpenAI が公開したプレプリントで、4次元の滑らかなポアンカレ予想が反証されたとする内容。パスから、Khovanov ホモロジーでエキゾチックな4次元球面を検出する論文とみられる。PDF のため本文は取得できず、タイトルとコメントに基づく要約である。

> **関連:** #7「OpenAI's matrix multiplication paper solved a harder problem in computer science」も参照（同一企業の別件: OpenAI の AI による数学・計算機科学の成果）
> **関連:** #3「My OpenAI Dot made a discovery without me asking」も参照（同一企業の別件: OpenAI の AI による発見）

### Key Discussion Points

- **aleph_minus_one**: 以前の自分の提案を前線ラボが実行したように見えて嬉しいと述べる。
  - **hodgehog11**: 同分野の同僚は、4次元の病的性質から成り立たないと確信していた。
  - **onemoresoop**: 功績としては認められないだろう。
- **hodgehog11**: 専門家には驚きではないが偉業であり、微分幾何では AI で未解決問題が次々に証明されている。一方、確率・統計への影響は小さい。
  - **vehementi**: では過去に「専門家も見当がつかない」と書かれていたのは誤りだったのかと指摘。
- **nsoonhui**: ポアンカレ予想はペレルマンが証明済みでは？
  - **aleph_minus_one**: ペレルマンは3次元版を証明した。高次元では位相・PL・微分可能のどのクラスかで結果が変わる。
  - **apetresc**: 今回は4次元球面を滑らかな変形に限った特殊ケース。
  - **thatsnogood123**: 有名な予想は連続圏・3次元の話で、これは別の予想。
- **lukeify**: 次は弦理論などの物理で検証可能な予測を目指してほしい。
  - **ambicapter**: 結果を素早く検証できる手段がないと難しい。数学では Lean 証明がその役割を果たしている。
  - **pishpash**: 高エネルギーのため検証可能なものはほぼない。

## 7. [OpenAI's matrix multiplication paper solved a harder problem in computer science](https://www.newscientist.com/article/2602472-openai-solved-a-huge-problem-in-computer-science-and-didnt-even-notice/)

**Score:** 160 | **Comments:** 25 | **Posted:** 2026-12-05 07:01 | [Post](https://news.ycombinator.com/item?id=50767519)

New Scientist の記事（Wayback のアーカイブ時点の内容に基づく）。OpenAI が先週公開した行列積に関する AI 生成論文に、より難しい理論計算機科学の問題の解が含まれており、独立した研究者が後から気づいたという内容。Tel Aviv 大学の Or Zamir は、OpenAI 内で誰も気づいていなかったのではないかと語っている。

> **関連:** #6「OpenAI: Smooth four-dimensional Poincaré conjecture disproved」も参照（同一企業の別件: OpenAI の AI による数学・計算機科学の成果）
> **関連:** #3「My OpenAI Dot made a discovery without me asking」も参照（同一企業の別件: OpenAI の AI による発見）

### Key Discussion Points

- **AnotherGoodName**: ブール回路で線形を超える下限はこれまで見つかっておらず、今回それが示された意味は大きい。
  - **jibalt**: 「踏み石だったから難しくない」という論法は筋が通らない。
  - **abeppu**: ブール回路で下限を上げるのが難しい理由を、非専門家向けに説明してほしい。
  - **fooker**: より一般的な問題であることは、難しさの目安になりうる。
- **modeless**: 記事は「OpenAI 内の誰も気づかなかった」としているが、OpenAI の研究者は「知っていた」と述べており、前提が崩れる。
  - **wasabi991011**: New Scientist の編集者が確認の返信をし、記事を更新するために問い合わせたいと応じた。
- **ozgrakkurt**: 問題の下限を知ることに何の意味があるのか。
  - **bawolff**: 無駄な探索をやめられるし、問題の本質も分かる。

## 8. [Tinybrowser: A browser running directly in the browser](https://tinybrowser.ericc.ch/)

**Score:** 93 | **Comments:** 40 | **Posted:** 2026-12-05 10:48 | [Post](https://news.ycombinator.com/item?id=50769304)

約 19 MB の単一 Rust バイナリの実験的ヘッドレスブラウザで、WebAssembly にもコンパイルでき、ブラウザ内で直接動作するデモを公開している。Web Platform Tests の 70.4% を通過し、Chrome DevTools Protocol と WebDriver に対応、JS は QuickJS-ng（JIT なし）で動く。

### Key Discussion Points

- **fitzn**: Wasm 版ブラウザはどうやってクロスオリジンのページを取得しているのか。ホストページの fetch では任意のページを返せないはず。
- **xerios**: 旧来の Acid3 テストで 67/100 だった。
- **silverFork**: 動画は表示されない。
- **roschdal**: 同種の Southstar browser がある。
- **hhthrowaway1230**: JS も広告もないリーダーモード専用ブラウザを夢想する。

## 9. [What broke when I enabled PQC for Git and SSH](https://nordlenord.github.io/my-shared-notes/?id=f86ed9e6f4ac17225617717a5a14255f)

**Score:** 60 | **Comments:** 15 | **Posted:** 2026-12-05 13:34 | [Post](https://news.ycombinator.com/item?id=50770294)

Git と SSH でポスト量子暗号（PQC）を有効にしたときに壊れたものの記録。ページは JS 描画で本文を取得できず、タイトルとコメントに基づく要約である。コメントからは、Apple や Ubuntu 同梱の古いソフトが障害になったことがうかがえる。

> **関連:** #1「Did AI rediscover a cryptographic attack NSA had known since 2015?」も参照（同一テーマ: 暗号移行の背景）
> **関連:** #5「How to find and upgrade SSH and PGP keys using P‑256, ED25519, and Curve25519」も参照（同一テーマ: 暗号移行の実務）

### Key Discussion Points

- **Tepix**: OpenSSH に ssh-mldsa87-p384 と証明書形式を実装する PR があり、有望（本人の作ではない）。
- **a012**: Apple 同梱は安定だが古いので、brew で新版を入れて PATH を調整している。
- **raphinou**: Git に鍵交換はあるのかと質問。
- **whacked_new**: これから移行するため、全面的に nix でバージョン固定するのが手堅いかを考える。
- **pknerd**: 暗号の大移行は開発者が量子関連のスキルを学んで仕事にする好機か。

## 10. [BetterSPICE is a free, open-source SPICE circuit simulator](https://bspicesim.com/)

**Score:** 50 | **Comments:** 16 | **Posted:** 2026-12-05 13:52 | [Post](https://news.ycombinator.com/item?id=50770393)

Windows・macOS・Linux のデスクトップ版とブラウザ版がある無料の SPICE 回路シミュレータ。編集中に回路の値がライブ更新され、過渡・AC・DC・ノイズ解析、マイコンコード、KiCad / LTspice / Altium / Multisim の取り込みに対応する。1.0.0 は ngspice と照合し 4,647 信号すべてが一致、ベンダーモデル 160,807 件を収録とのこと。

### Key Discussion Points

- **runningmike**: タイトルは誤解を招く。OSI 準拠ではなく Commons Clause に AGPL を混ぜた独特のライセンス。
- **astahlx**: エージェントのループに有用で、コード品質に注力するハーネスで改善できるはず。
- **AIShill101**: サイトとリポジトリが AI 生成物の自分のフィルタに引っかかるが、回路シミュレータは探していた。

## Trends

- **暗号の移行**: #1・#5・#9 が ECC の信頼性とポスト量子移行を扱う。AI が弱点を見つけたかもしれないという話が、鍵の更新や SSH の実務対応に直結している。
- **OpenAI の AI による発見**: #3・#6・#7 は、AI が頼まれずに、あるいは人間が気づかないまま成果を出した話。注目と同時に「本当に誰も気づかなかったのか」という検証も目立つ。
- **AI エージェントに任せる**: #2 は TV の設定をエージェントに任せる例で、プロンプトを渡すだけのインストーラの是非や BAN 懸念も議論されている。
- **実験的なオープンソース**: #8 と #10 は、ライセンスや AI 生成らしさへの疑念も含めて評価が分かれる。
