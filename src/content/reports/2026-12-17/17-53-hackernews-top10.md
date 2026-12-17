---
title: "Hacker News Top 10 (2026-12-18 02:53 JST)"
date: "2026-12-17T17:53"
category: "summary"
summary: "カナダ Bill C-22 成立の波紋、OpenCode の Rust 移行、Mistral 5 公開、Google アカウント停止問題など"
tags: ["hackernews", "privacy", "ai", "security"]
---

## 1. [Tell HN: Canada just passed privacy-destroying Bill C-22, companies are leaving](https://news.ycombinator.com/item?id=50927980)

**Score:** 2340 | **Comments:** 942 | **Posted:** 2026-12-17 08:44 | [Post](https://news.ycombinator.com/item?id=50927980)

カナダで成立した Bill C-22 は、政府が事前の司法審査なしにメッセンジャーやスマートデバイス等のデジタルサービスへ監視機能の組み込みを命じ、全利用者の位置情報や接触相手、利用アプリを最大6か月保持させ得ると、カナダ自由人権協会（CCLA）が指摘している。これらの義務は秘密裏に課すこともでき、対応として VPN 事業者 Windscribe はカナダからの撤退を表明した。野党は全党が反対していたという。

> **関連:** #2「Bill C-22's passage is a generational mistake」も参照（同一法案の別報道）

### Key Discussion Points

- **yegor**: Windscribe の Yegor を名乗る。C-22 は3月に提出され、メディアも市民もほぼ無関心のまま下院・上院を通過した。政府の動きを追い、声を上げることが教訓だと述べる。
  - **preinheimer**: 5月には4.4万人が阻止を求める請願に署名しており、「誰も気付かなかった」は公平ではないと反論。
  - **alexandre_m**: 数か月前から周囲に話していたが誰も知らなかったと、報道不足への不満に同意。
- **nabilt**: Windscribe の声明の最終段落に共感し、自身の議員にメールを送ったので皆も同様にしてほしいと呼びかけ。
  - **theshrike79**: 「善人が悪人を追跡する」という立法者の発想は理解できるが、権力が悪用される状況での危険を考えていないと批判。
  - **brightball**: カナダの動向は数年前から指摘されており、意外ではなく従来の流れの延長だという。
- **nerdralph**: 憲章第8条（不合理な捜索・押収からの保護）があり、法案の最悪の部分は憲章訴訟で争われるだろうと予測。
  - **kevin_thibedeau**: 第33条（適用除外条項）がほかの権利を事実上無効化できると指摘。
  - **yegor**: 訴訟は「可能性が高い」どころか近く起きると予想。
- **cobychapple**: Salt Typhoon は法で義務付けられた CALEA の盗聴システム経由で AT&T・Verizon に侵入した。強制されたアクセス手段はそれ自体が攻撃面になる。
  - **buildbot**: CALEA は米国の全 ISP に実装（義務付け）されていると補足。
- **pythonRon**: 法案概要を読む限り令状発行の話で、無差別監視ではないように見える。CCLA や Windscribe の解釈に頼らず自分で読むべきだと主張。
  - **giarc**: 第1部の令状規定は妥当に見えるとしつつ、第2部の定義に気になる点があると指摘。
  - **allanmacgregor**: 部分的な引用だと反論し、企業に大量のメタデータ収集を強いること自体が問題で、侵害時のリスクも増すと述べる。

## 2. [Bill C-22's passage is a generational mistake](https://openmedia.org/press/item/bill-c-22s-passage-is-a-generational-mistake)

**Score:** 694 | **Comments:** 164 | **Posted:** 2026-12-17 23:24 | [Post](https://news.ycombinator.com/item?id=50936183)

カナダの非営利団体 OpenMedia の声明（Wayback の2026-12-10時点スナップショットに基づく）。12月9日に下院が Lawful Access Act（C-22）を可決し、上院提出のプライバシー保護修正の多くを退けた。上院が速やかに受け入れる見込みで、事業者に利用者の行動記録を求める権限と恒久的な秘密命令権が残るとして批判している。提供者が命令を拒否しやすくなる修正は1件だけ残った。

> **関連:** #1「Tell HN: Canada just passed privacy-destroying Bill C-22, companies are leaving」も参照（同一法案の別報道）

### Key Discussion Points

- **dannyobrien**: 落胆している人へ。行き過ぎた立法はかえって組織化と反撃の強い動機を生むとの経験を述べ、過去の例を挙げて励ます。
  - **jahnu**: 当時のメールマガジン NTK を懐かしむ（本筋外）。
- **AlanYx**: 注目度の低い C-34 にはまだ反対の余地がある。「チャットボットサービス」の定義が広く、ゼロデータ保持の AI モデルがカナダで使えなくなる恐れがあるという。
  - **TaLiTr**: 企業内部で使う AI は「インターネット」ではなく対象外では、と疑問を呈す。
  - **seidoger**: 同時期に C-39 など別の包括法案も進み、メディアや世間の関心は限られているため、注目が分散するのだと述べる。
- **segmondy**: 開発者は囲い込みの外で動く分散型・暗号化アプリをもっと作るべきだと主張。
- **hyperionultra**: 過ちではあるが元に戻せる。世論が無関心なら止まらず、これは始まりにすぎない。
  - **sailfast**: 議院内閣制では不信任投票で比較的素早く覆せるはずだと指摘。
  - **stackedinserter**: 禁止や規制の撤回は極めて難しく、社会は自由の剥奪を「隠すことはない」と受け入れがちだと反論。

## 3. [OpenCode ditches Electron for native Rust: up to 100x faster, 40 MB RAM](https://opencode.ai/changelog/v2.6.0)

**Score:** 418 | **Comments:** 225 | **Posted:** 2026-12-18 00:01 | [Post](https://news.ycombinator.com/item?id=50936753)

OpenCode v2.6.0 の変更履歴。デスクトップアプリを Electron から Rust 製のネイティブ実装に置き換え、最大100倍高速、Windows タスクマネージャー上でメモリ約40MB（GPU 90MB）、インストーラは最大40%小型化したとされる。ほかにも JS プラグイン（plugin.toml）、オートメーションのワークベンチ、サブエージェントの2段階ネスト、自動コンパクションの調整などが含まれる。

### Key Discussion Points

- **Lean-Andre**: 反対意見として配布面を挙げる。Electron は配布が容易だが、Rust はターゲットごとのビルドが必要で面倒だという。
- **slashtom**: AI ブームによるメモリ高騰で、開発者がメモリ使用量を再び気にし始めたのは良いことだと歓迎。
  - **kt01**: メモリ価格が原因とは考えにくく、使用量を減らしたいと思った誰かがエージェントで書き直しただけだろうと推測。
  - **rco8786**: JavaScript に強く Rust を知らないエンジニアが多かったことが理由では、と見る。
- **brianshaler**: 今は LLM とコーディングハーネスが新しい「フレームワーク」になっており、Electron が担っていた到達性・開発効率の役割が移りつつあると分析。
- **iagooar**: Rust は好きだが、コンパイルのディスク使用量や時間が課題だと述べる。
  - **em3rgent0rdr**: Rust の Web アプリでは、JS のようにブレークポイント中にブラウザの開発者ツールでコードをその場で書けないのが不満。
- **antoineMoPa**: マルチエージェント開発では cargo の `target/` が肥大化するため、日常利用は TypeScript + neutralino に切り替えている。
  - **cgravill**: ビルドを高速化する実験的ツールを挙げ、社内コードベースでも同等の結果が出たと紹介。
  - **the_duke**: ビルドキャッシュ共有ツールが有効で、レビュー用途では不要でも実務では現実的な問題だと同意。

## 4. [Ask HN: Google disabled my company's billing mail out of the blue](https://news.ycombinator.com/item?id=50936177)

**Score:** 373 | **Comments:** 143 | **Posted:** 2026-12-17 23:24 | [Post](https://news.ycombinator.com/item?id=50936177)

投稿者の会社の請求先メール（全サブスクリプションや請求書の宛先）が Google に突然無効化された。SMS 認証のループでログインできず異議申し立てもできない。OAuth 連携の複数アカウントにも入れず、高額な契約を解約できないまま課金が続いている。アカウントは Gemini（Google One）に加入していた。

> **関連:** #9「Google suspended our whole GCP project on a suspected Gemini terms violation」も参照（Google による Gemini 関連のアカウント／プロジェクト停止という同種の件）

### Key Discussion Points

- **macrolime**: こんなことは違法であるべきだ。重要な用途に Gmail を使う人は Google の AI 製品に登録すべきではない。
  - **sigmoid10**: EU なら保有データの開示を求められるが、Google の弁護団と争う人は少ないと述べる。
  - **InsidiousWombat**: EU では新しい法案が通れば可能になるはずだと返す。
- **rexreed**: 影響範囲が大きすぎるため、評判が良くても Google / Gemini は使わない。Google は AI 利用の BAN と通常アカウントの BAN を十分に分けていないと批判。
  - **BoxOfRain**: 自動化システムに生活を握られるのを避けるため脱 Google した。
  - **WarmWash**: 数か月前から別扱いで、最近の BAN は「新規ユーザー」特典を重複取得した複数アカウント利用者に多かったと反論。
- **drtournier**: Gemini 関連の BAN は Logan Kilpatrick 氏が X で連絡を受け付けていると紹介（メールアドレスを提示）。
  - **natezwe**（投稿者）: 試したが、彼のネットワーク経由でなければ誰にも届かなかった。
- **reneberlin**: 自分のドメインと評判の良いプロバイダのメールに移行し、連絡先を全部更新すべきだ。無料メールで事業をするのは最初から誤りだったと述べる。
  - **iphonecorridor**: 昔はカスタムドメインで ICANN 紛争により奪われた例があり、助言は時代で変わると指摘。
  - **parasti**: 投稿者は Gemini に課金していたので無料ではなかったと指摘。
- **choxi**: Workspace アカウントがロックされたとき、Google Workspace の X アカウントに連絡して初めて人間に届いた。異議申し立て中も3か月課金された。

## 5. [Mistral 5 Flash and Nano](https://huggingnews.com/ai/mistral-ai-releases-mistral-5-flash-and-nano-models-with-1m-context-wind-ad8fdff7)

**Score:** 216 | **Comments:** 56 | **Posted:** 2026-12-18 01:05 | [Post](https://news.ycombinator.com/item?id=50937919)

Mistral AI が API に mistral-5-0-flash と mistral-5-0-nano を追加した。Flash は1Mトークンのコンテキスト、ツール利用、画像入力に対応し、報じられている規模は 422B（24B アクティブ）。Nano は 95B（7B アクティブ）で、どちらも MXFP4 量子化。正式発表やベンチマークなしにトレントリンクで配布された。

### Key Discussion Points

- **alasr**: huggingnews.com は Hugging Face とは別会社だと明記してほしい。名前から Hugging Face のページだと誤認した。
  - **darren_develer**: 意図的な誤認狙いだろうと推測。
  - **LPisGood**: Hugging Face には商標上の主張が通りそうだと指摘。
- **bsboxe**: Hugging Face のリポジトリを示し、Nano は Qwen 3.8 FN との比較で良好なベンチマークだと報告。Mistral が出遅れていただけに競争力の向上を期待。
- **meetpateltech**: Mistral 5 の HF リポジトリが公開されたと共有。
  - **daemonologist**: Nano のベンチマークは印象的だと述べる。
- **guybedo**: ベンチマーク上、Nano は Qwen4 35B A3B を上回り、Flash は DeepSeek Flash にほぼ並ぶと見る。
- **d2kx**: Flash/Nano のプレビューは NVIDIA と Nemotron Coalition で共同事前学習されたと補足。

## 6. [Spotify Shocked to Learn Someone Else Distributing Music Without Paying Artists](https://bloatberg.com/2026/12/17/spotify-shocked-to-learn-someone-else-distributing-music-without-paying-artists)

**Score:** 175 | **Comments:** 55 | **Posted:** 2026-12-18 00:52 | [Post](https://news.ycombinator.com/item?id=50937717)

記事本文は取得できなかった（サイトが HTTP 500 で、Wayback にも本文なし）。コメントからは、Spotify が音楽を無許可・無報酬で配信されたことに「驚く」風刺記事だと推測される。以下はコメントに基づく要約。

### Key Discussion Points

- **cm2012**: Spotify は売上の約70%を権利者に支払っており、アーティストへの配分比率も過去のどの媒体より高い。
  - **milesward**: 支払いの対象はプラットフォーム上のアーティストの約14%にとどまり、小規模アーティストは収益化の閾値未満だと指摘。
  - **pier25**: プロラタ方式自体が壊れており、聴いていない人気アーティストにも購読料が流れると批判。
- **ahmedfromtunis**: オフライン再生のみの利用者として、Spotify に選択肢があるのか疑問。Spotify が楽曲を所有しているわけではなく、嫌う理由は他にあると述べる。
- **rpdillon**: 時事的でよくできた風刺。The Onion を思わせるとして、記事中の Spotify 広報の台詞を引用する。
  - **progbits**: 法を破って稼いでから少額の罰金を払うやり方だと皮肉る。
- **setfacl**: あるコーディングエージェントが、回避措置が不要だからと完全自動のビット単位録音ツールを喜んで作ったが、音楽の著作権は気にしていなかった。

## 7. [CVE-2026-128988: PHP shell escaping bypass legacy charsets – command injection](https://github.com/php/php-src/security/advisories/GHSA-8w5p-3fr7-83xp)

**Score:** 151 | **Comments:** 54 | **Posted:** 2026-12-17 23:22 | [Post](https://news.ycombinator.com/item?id=50936130)

PHP の `escapeshellcmd()` と `mail()` 第5引数で、現在のロケールにおいてマルチバイト文字の一部となるバイト値のシェルメタ文字がエスケープされないという Critical の脆弱性。例えば zh_CN.gbk では 0xB5 0x7C が1文字と解釈され、パイプ文字 `|` がそのまま出力される。リクエスト由来の入力を渡すアプリでは、認証なしで任意コマンド実行につながり得る。修正版は 8.2.37 / 8.3.38 / 8.4.29 / 8.5.14 / 8.6.1。

### Key Discussion Points

- **numpad0**: 2026年に非 UTF-8 のシステムロケールを使うのは、CJK 向けの旧来バイナリ（デスクトップ Java を含む）を動かす人たちだと説明。
  - **medvidek**: Windows で CJK 以外のロケールだけ UTF-8 を既定にできないのか、と疑問。
- **jacquesm**: 木曜日なので、オンラインの露出を減らす選択をした人はいるかと問う。自身は静的サイト2つを残し、残りは後回しにしている。
  - **hcaz**: 大半が静的サイトで運用が楽。自分の使う PHP 機能にはこの CVE は影響しなさそうだと述べる。
- **knuckleheads**: この1件の脆弱性に7人の報告者がクレジットされ、互いに無関係に見える。最近のモデルが賢くなったことが原因ではと推測。
  - **MrCheeze**: 未公開モデルを持つ側が数学的発見を発表するときに留意すべき点だと述べる。
- **petecooper**（投稿者）: PHP 8.2〜8.6 の ChangeLog と Critical CVE の一覧へのリンクを共有。
  - **serkangunes**: 「また始まった」と反応（内容は感想のみ）。
- **IamItsuking**: 自前の VPS で WordPress を動かす人は WordPress をやめるべきだという声もあるらしく、大変だと述べる。
  - **cyptus**: 静的サイトへの移行を LLM に頼む例を皮肉として示す。

## 8. [Claude Conjectures](https://www.anthropic.com/conjectures)

**Score:** 68 | **Comments:** 22 | **Posted:** 2026-12-18 02:05 | [Post](https://news.ycombinator.com/item?id=50938868)

Anthropic が、Claude エージェント群に公開ゲノムデータを解析させて得た数万件の候補発見から、数百件を「Claude Conjectures」として公開カタログにした。強い証拠があるが実験で未確認の主張であり、8文字ずつ読まれる遺伝暗号、ヒトの脳で働く未知の遺伝子、遺伝子編集酵素、サメの嗅覚受容体ファミリーなどを含む。追跡研究のため最大1億ドルの助成金も用意する。

### Key Discussion Points

- **pkoird**: ゲームチェンジャーだと思う一方、最先端ラボがいつまで知見を公開するか懐疑的。科学の発見がラボだけに閉じる「科学の脱民主化」を懸念。
- **NitpickLawyer**: 記事中の「AI は新しいアイデアを生めない、という懐疑に挑む」という引用に注目し、科学者に新しいパートナーができたことを示すと見る。
- **gus_massa**: 8文字ずつ読む遺伝暗号が何の役に立つのか疑問。主流は3文字で、第3文字が無視される例も多い。
- **MoonlitSlug**: 提案された助成金モデルは興味深く、資金がどれだけ早く使われるか気になる。
- **Sol-**: 世界中の科学者に候補を配るのは、将来すべてを社内で行うときの採用パイプラインになるのでは、と皮肉る。

## 9. [Google suspended our whole GCP project on a suspected Gemini terms violation](https://canarics.com/blog/google-suspended-our-gcp-project)

**Score:** 67 | **Comments:** 17 | **Posted:** 2026-12-18 01:45 | [Post](https://news.ycombinator.com/item?id=50938539)

リガの2人チームが、12月14日深夜に「Gemini の利用が GCP 追加規約第17条に違反する疑い」としてプロジェクト全体を停止された体験談。停止対象は Gemini アクセスだけでなくプロジェクトと中身全部で、具体的な違反内容は示されない。同社は小規模事業向けの電話応対音声エージェントを提供しており、停止で本番サービスが止まった。

> **関連:** #4「Ask HN: Google disabled my company's billing mail out of the blue」も参照（Google による Gemini 関連のアカウント／プロジェクト停止という同種の件）

### Key Discussion Points

- **RobRivera**: AI モデルのベンダーにはモデル提供以外の業務を持たせない、というのがリスク管理の基本方針。
- **theplumber**: こうした事例が増えれば、ローカル AI や、電話で話せる中小クラウドが検討されるかもしれない。
- **bilekas**: 「何をしたかは示さない」自動停止が問題で、事業者を潰し得る措置には人間の承認が必須だと主張。
- **unethical_ban**: 巨大事業者が特定サービスの違反で他サービスまで止める権限を制限する立法が必要。Gemini の誤用でメールや法人クラウドを失うべきではない。
- **wewewedxfgdf**: Google 社内には全ユーザーのアカウントを停止する API があり、ある条件で呼ばれるのだろうと皮肉る。

## 10. [WebKit Features for Safari 27.3](https://webkit.org/blog/18661/webkit-features-for-safari-27-3/)

**Score:** 41 | **Comments:** 19 | **Posted:** 2026-12-18 01:40 | [Post](https://news.ycombinator.com/item?id=50938459)

Safari 27.3 は JavaScript の Temporal、CSS の `@function`・`if()`・`attr()`・`corner-shape`、HTML の `popover="hint"` などに対応する。新機能は87件、バグ修正は435件。ユーザー向けには縦タブ、Adaptive Dark Mode（ライトなサイトを暗く表示）、Siri AI のカスタムアクションが加わる。

### Key Discussion Points

- **jazzypants**: Safari の Temporal 対応でまもなく Baseline Newly Available になる。ポリフィルは巨大すぎて使えず、待ち望んでいたという。ただし古い OS に取り残された iPhone ユーザーが多いと嘆く。
- **tambourine_man**: Safari は OS リリースから切り離して自動更新すべき。この版は Intel Mac では動作しない。
- **al_borland**: Adaptive Dark Mode はダークモード時のみ使え、サイト単位で無効化はできるが、特定サイトだけ有効にする設定がなく不便。
- **cavoirom**: 縦タブが歓迎される機能で、Safari をメインブラウザにし続ける理由になる。
- **CrimsonRain**: PWA のインストールポップアップが追加されるまで、Safari/WebKit チームには腰抜けだと厳しい。

## Trends

- **プライバシーと監視**: カナダの Bill C-22（#1, #2）が最大の話題で、強制された監視機能が攻撃面になるという議論と、ユーザーの組織化・司法判断への期待が交錯した。
- **巨大プラットフォームへの依存リスク**: Gemini 関連の理由で Google のアカウントやプロジェクトが停止された事例が2件（#4, #9）あった。人間に届かない自動停止への不信、脱 Google や独自ドメイン化、停止権限を制限する立法論が出ている。
- **AI の影響が広がる**: OpenCode の Rust 化（#3）、Mistral 5 のトレント配布（#5）、Claude Conjectures（#8）のほか、PHP の脆弱性報告者が多数に上った件（#7）でもモデルの関与が推測されている。
- **ソフトウェア基盤の更新**: PHP の Critical な CVE（#7）、Safari 27.3 の Temporal 対応など（#10）。Rust 移行など実行効率への関心も戻っている。
