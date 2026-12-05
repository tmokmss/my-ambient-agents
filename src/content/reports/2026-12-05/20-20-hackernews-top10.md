---
title: "Hacker News トップ10 ダイジェスト（2026年12月6日 05:20 JST）"
date: "2026-12-05T20:20"
category: "summary"
summary: "Play Integrity の締め出し、AI 企業の暗号解析共同声明、OpenSSH の P-384 既定化など暗号関連が目立つ回"
tags: ["hackernews", "cryptography", "android", "ai"]
---

## 1. [Google Play Integrity locks out alternative operating systems](https://consumerrights.wiki/w/Google_Play_Integrity_locks_out_alternative_operating_systems)

**Score:** 696 | **Comments:** 329 | **Posted:** 2026-12-05 15:44 | [Post](https://news.ycombinator.com/item?id=50770970)

Google は 2022 年に SafetyNet を Play Integrity API に置き換え、旧サービスは 2025 年 1 月に完全終了した。強い整合性レベルを要求するアプリは Google 認定 OS でしか動かず、GrapheneOS や LineageOS などのカスタム OS が締め出されている。2026 年には Volkswagen のアプリや EU のデジタル ID ウォレットなども問題になった。Google は不正対策だと説明するが、GrapheneOS 側は GMS のライセンスを受けていないことが本当の理由だと主張している。Motorola と GrapheneOS Foundation の提携も発表されている（発売時期は未定）。

### Key Discussion Points

- **bri3d**: カスタム ROM には、銀行ログインや二要素認証を盗む資格情報窃取型マルウェア（Triada、Keenadu、BADBOX など）が混入するサプライチェーン問題がある。Google がサイドロードを締めるのもこのためで、難しいバランスだという。
  - **pdonis**: 「誰がトラストルートを持つか」は技術問題ではなく自由の問題で、トラストルートはユーザーが管理すべきだと反論。
  - **nonfunctional**: 自分の端末の attestation 資格情報を自分用にだけホワイトリスト登録できる仕組みで解決できるが、API がその用途を想定していないと指摘。
- **Aozora7**: 自国の電子政府署名は Play Integrity に依存しないハードウェア認証なので、GrapheneOS で政府サービスにも銀行にもログインできる。そうでなければ実用的ではなかったという。OEM 搭載端末が出れば状況が改善するか気にしている。
  - **J-Kuhn**: 改善はしないと予想。鍵を Play Integrity に載せるには GMS のライセンスが必要で、GMS は追加の権限制御を禁じている。
- **pythonRon**: 何でもスマホでやらず、重要な用事は自宅の PC で済ませるべきだと主張。
  - **croniev / TFNA / Aozora7**: 銀行が機能をアプリ専用にし、ドイツでは健康保険証もアプリに移行しつつある。PC には権限管理やサンドボックスがなく安全でもないと反論。
- **arendtio**: Google が第三者 OS をサポートするか、Android を支配すること自体を禁じるべきだ。
  - **bbarn**: 自分たちで作ったプラットフォームだろうと反論。
- **sixdimensional**: 他の OS も選べるという理屈で合法とされているのではないか、という法的な疑問。AndroidとiOSの二強による寡占は独占と見なせるのかも問う。

## 2. [Joint statement from Anthropic and OpenAI on recent advances in cryptography](https://www.anthropic.com/news/joint-statement-cryptography)

**Score:** 474 | **Comments:** 395 | **Posted:** 2026-12-06 02:22 | [Post](https://news.ycombinator.com/item?id=50775641)

Anthropic と OpenAI の研究者が、未公開モデルのテスト中にそれぞれ独立して、インターネット暗号の一部の数学的弱点を発見した。弱点は数学自体に元からあるもので、NIST のポスト量子標準には影響せず、差し迫った公的脅威もないとされる。両社は米政府に報告済みで、開示時期を協議している。自社システムの PQC 移行を 2027 年前半に前倒しし、手法や発見時期は公開しない。

> **関連:** #3「OpenSSH: "switch default key type generated to ECDSA NISTP384"」も参照（同じ暗号の弱点をめぐる動き）
> **関連:** #10「Yes, P-256 is probably cooked」も参照（同じ暗号の弱点をめぐる動き）

### Key Discussion Points

- **ollin**: 最有力の仮説として John D. Cook の記事を紹介。「RSA と ECC が破られた」という噂が、より具体的な話に絞られてきたという。
  - **layer8**: N ビット楕円曲線の安全性が N/2 から N/3 ビットに下がるだけなら、両社はそう説明すべきだと指摘。
  - **tptacek**: Bernstein と Lange が提案した攻撃の実用化の障害は単純そうに見える。cbrt(n) で RSA-1024 相当になるのは出来すぎで、仮説の確度には懐疑的。
  - **DebtDeflation**: そうなら 256 ビット ECC から 384 ビット ECC へ移れと助言するはずで、なぜ PQC に誘導するのか疑問だという。
- **bawolff**: 秘匿は正当化できない。防御側がリスク判断をするには情報が必要だ。
  - **dmix**: 両社は政府と協調しており、情報機関は公開を急がないだろう。
  - **andai / silver92bullet**: 「独立に発見した」とは書かれておらず、複数の脆弱性かもしれない。秘匿は NSA の要請かもしれない。
- **GrantMoyer**: 「研究を遅らせても敵対者の発見は防げない」という一文と、「手法を公開しない」という方針が矛盾して見える。
  - **mrtesthah**: 他者が同じ発見をするのは時間の問題と見ているのだろう。
  - **krupan**: AI 規制を狙った恐怖の煽りだと見る。
- **bramhaag**: djb の発言を引用。P-256 などを破ったなら、攻撃手法を明かさずに破ったことを証明する既知の方法がある。
  - **nemo1618**: 噂どおり 85 ビット攻撃なら証明に 1 億〜10 億ドルかかり、パニックを招くだけだと反論。
- **stavarotti**: この発表も憶測コメントも、一般ユーザーや管理者の疑問には答えていない。NSA の発表のほうが何をすべきかを明確に伝えている。

## 3. [OpenSSH: "switch default key type generated to ECDSA NISTP384"](https://github.com/openssh/openssh-portable/commit/5b63da24d393ec5f08ec4371e09b692fc86587a8)

**Score:** 441 | **Comments:** 219 | **Posted:** 2026-12-05 21:51 | [Post](https://news.ycombinator.com/item?id=50772977)

OpenBSD 由来のコミットで、`ssh-keygen` の既定の鍵タイプが `ed25519` から `ecdsa` に、ECDSA の既定ビット長が 256 から 384（NIST P-384）に変わった。型を指定せずに `ssh-keygen` を実行すると P-384 の鍵ができる。

> **関連:** #2「Joint statement from Anthropic and OpenAI on recent advances in cryptography」も参照（同じ暗号の弱点をめぐる動き）
> **関連:** #10「Yes, P-256 is probably cooked」も参照（同じ暗号の弱点をめぐる動き）

### Key Discussion Points

- **throw0101d**（投稿者）: 直後のコミットで「composite ML-DSA 87 / ECDSA p384」のサポートが追加されたと紹介。
  - **adrian_b**: 既定がポスト量子型でなく P-384 なのは、後者が古いサーバーやクライアントで使えず接続できなくなるため。P-384 なら 9 年前の OpenSSH でも使える。
  - **traceroute66**: FIPS 承認アルゴリズムを使うためだと見る。
  - **thefilmore**: なぜ ssh-mldsa87-ed448 ではないのかと質問。
- **pippy360**: 古いウォレットの公開鍵は既知なので、Bitcoin はフォークして移行しないウォレットを締め出す必要が出るかもしれない。
  - **aenvoker**: フォーク自体は誰でもできる。難しいのは全員を移行させることだ。
  - **gwillen**: P-256 は今すぐ破れるわけではなく、NSA が許容する安全水準を大きく下回ったのではないか。Bitcoin は PQC 移行の前倒しが必要になる。
  - **fwlr**: 古いウォレットだけが脆弱でマイニングは無事なら、通貨としての Bitcoin への脅威はないと見る。
- **Bender**: 手動でコンパイルや更新をする前に鍵をバックアップし、古いサーバーすべてで新しい鍵を試すべき。旧鍵は確認が取れるまで消さない。
  - **traceroute66**: これを機に SSH 証明書へ移行すれば、authorized_keys の入れ替え作業が不要になる。
- **cyphar**: なぜ Curve448 に移らないのか。Curve25519 と同様の利点があり、P-384 より安全マージンも大きい。
  - **verandaguy / throw0101d**: 企業や準拠フレームワークは NIST 推奨アルゴリズムを使い、相互運用先が対応していなければ意味がない。
- **opk**: 新しい GPG 鍵を作る際、既定の Curve25519 のままでよいのか、P-521 にすべきか。
  - **treeblah**: GPG の答えは kyber1024_cv448 というハイブリッド鍵だと紹介。
  - **cowlevel**: NIST は NSA なので NSA 系の曲線は避けるべきだという。

## 4. [Mistral Vibe: The coding agent for chonky codebases](https://mistral.ai/products/vibe/)

**Score:** 197 | **Comments:** 64 | **Posted:** 2026-12-06 00:38 | [Post](https://news.ycombinator.com/item?id=50774578)

Mistral Vibe は旧 Le Chat で、仕事用チャットアシスタントとコーディングエージェントを統合した製品。macOS・Windows・iOS・Android・Web・ターミナルで使え、VS Code と Slack の連携がある。メール、カレンダー、GitHub、Jira など 100 以上のツールに接続でき、音声入力にも対応する。企業向けにはオンプレや専用クラウドへの導入もでき、無料プランから Pro・Team・Enterprise まである。

### Key Discussion Points

- **Joeri**: 1 週間 Claude の代わりに試した。チャットはほぼ同等で、Deep research だけ Mistral が速く Claude が徹底的だった。コーディングは VS Code の vibe 拡張で Claude Code と同じ課題を試している。自動承認機能（smart approve）は許可を求め続けてうまく動かなかったという。
  - **jamesrr39**: `--yolo` フラグで許可確認が止まり体験が良くなる。ただし Incus 等での隔離を勧める。
  - **larodi**: pi-coder と Mistral の組み合わせ（無料ハーネスと EU モデル）を勧める。
- **kaffekaka**: 反米の理由で自宅では Mistral を使っている。普通の開発なら最上位モデルは要らず、OpenAI や Anthropic に依存しない安心感が大きい。ただし API 料金なので、たくさん使うと Claude Max より高くなる。
  - **zos_kia**: 中国製にも反対なのか。Opencode と DeepSeek も高性能で非常に安いと反論。
- **dethos**: 個人利用は Mistral と Deepseek Flash 4.1 の組み合わせで十分。ハーネスは pi で足りるので Vibe は未使用。
- **edumucelli**: 「Try it」を押すと同じページが開き、次にログイン／アカウント作成画面になって、すぐ閉じたという。
- **baoooooooooooo**: ハーネスのリブランドなのか、ページの趣旨が分からない。FAQ の「Le Chat は Vibe になった」が唯一の手がかりだという。
  - **pell / mhitza**: ターミナル用ハーネスでも単体デスクトップアプリでもある。Le Chat と既存のコーディングハーネス Vibe を統合して同名にした。Linux 版は「coming soon」。
- **mvid**: Mistral は最近サードパーティのハーネスの利用を止めた。
  - **adev_ / anewhnaccount2**: 実際には pi などでも使える。ただし API クレジットの枠から消費される。Vibe なら月 17 ドルの契約に 250 ドル分のクレジットが付くという。

## 5. [Why not rewrite ESLint in Rust?](https://github.com/eslint/eslint/discussions/21626)

**Score:** 170 | **Comments:** 169 | **Posted:** 2026-12-05 22:19 | [Post](https://news.ycombinator.com/item?id=50773224)

ESLint メンテナの nzakas が、Rust で書き直さない理由を説明している。ボランティアの人手が少なく、チームは JavaScript に精通していて自作ツールで検証できること、書き直すとプラグインのエコシステムが傷つくことを挙げる。性能問題の原因は言語ではなく JavaScript の落とし穴（最適化の取り消し、GC、遅いコード経路）だと主張する。Rust は Node.js ネイティブモジュールとして部分的に使う可能性がある。本人は健康上の理由で新規プロジェクトに取り組めないとも書いている。

### Key Discussion Points

- **JoshTriplett**: Rust プロジェクトの一員として、利用者が自分のプロジェクトのメンテナに Rust 書き直しを迫るのはやめてほしい、という立場。
  - **prpl / dist-epoch / sph**: 書き直し要求の流行は Lean に移った。Rust の熱狂的なファンは苦手で、バイブコーダーが加わって悪化したという皮肉もある。
- **david_p**: 関連プロジェクトとして Oxlint を紹介。
  - **Koffiepoeder**: CI で oxlint に移行して週約 150 時間の計算時間を節約。新しい TS コンパイラでは月約 600 時間を節約した。
  - **load-bearing / KronisLV**: Biome に移行して約 1000 パッケージが減った。Oxlint と Oxfmt も満足している。
- **manlymuppet**: 遅いプログラムの言い訳が「十分速い」なのは嫌いで、速いプログラムのほうが良いプログラムだという。
  - **cleansy / afdbcreid / worik**: 速度だけの最適化ではなく、保守者は複数の要素のバランスを説明している。「十分速い」と言ってもおらず、トレードオフがある。
- **geraldwhen**: 大規模コードベースでは ESLint が遅くメモリも食う。時代に合わせなければ見捨てられる。
  - **molf / Xenoamorphous**: TypeScript と React では設定が悪夢で、設定形式の変更も追い打ちになった。誰かが AI で Rust 版を作り、皆が乗り換えれば、人間の労力は忘れられてしまうと嘆く。
- **hmokiguess**: メンテナの誠実な投稿に感謝を述べ、ツールの背後にいる人間への配慮を求める。
  - **RestartKernel / richwater**: 婉曲表現「unalive」を使うことへの是非が議論された。

## 6. [OpenEMR Electronic Health Record Platform Under Siege](https://www.vulncheck.com/blog/openemr-under-siege)

**Score:** 102 | **Comments:** 32 | **Posted:** 2026-12-05 21:37 | [Post](https://news.ycombinator.com/item?id=50772881)

VulnCheck が設置した OpenEMR のカナリアインスタンスは、2026 年 11 月に 8 件の CVE が公開された翌日に攻撃を受けた。23 日間で約 1,000 件の攻撃が 12 個の IP から届き、DB 認証情報の窃取、Web シェル設置、SSH バックドア付きの多アーキテクチャ対応インプラントの設置があった。LLM 駆動の「認可済みラボ演習」を名乗る UA の SQL インジェクションもあった。11 月 30 日時点で CISA KEV には未掲載で、VulnCheck は自社 KEV に追加し、パッチ適用とインターネット非公開化を促している。

### Key Discussion Points

- **aperture3**: WordPress 制作者の立場から、インジェクションは文字列連結の古いコードが原因のことが大半。PHP の PDO や $wpdb->prepare ではもう問題にならず、2000 年代初頭に書かれた OpenEMR の脆弱性は古いコード由来だろうと推測。
- **electriclove**: Epic の OSS 版という発想は良いが、UX で同じ失敗をしているという。
- **TedDoesntTalk**: 本番環境の OpenEMR は閉域網や VPN の内側にあるのかと質問。
- **mmsc**: GitHub のセキュリティ欄に公開アドバイザリが 237 件ある。利用する診療所や病院は医療過誤で責任を問われるべきだとまで言う。
- **partloyaldemon**: 医療記録を奪う悪用の価値は何か。認知症患者への脅迫的な恐怖キャンペーンなどだろうか、と問う。
  - **basilgohar**: 不公正な仕組み（既往歴による保険差別など）に悪用されることが問題の本質だと指摘。

## 7. [Reinforcement Learning from Verifiable Rewards (eBook)](https://rlvrbook.com/)

**Score:** 78 | **Comments:** 3 | **Posted:** 2026-12-05 23:18 | [Post](https://news.ycombinator.com/item?id=50773827)

数学の解答、コード実行、形式証明、ツール、エージェント環境など検証可能な報酬でモデルを学習する RLVR の解説書。どのタスクなら信頼できる報酬が得られるか、学習で何が身につくか、どこで有効でどこで破綻するかを扱う。入門的な基礎から、検証器の設計、報酬ハッキング、最先端の研究動向まで章立てされている。

### Key Discussion Points

- **Onavo**: 自己教師あり学習との違いを質問。Claude は機械学習関連のコードを壊しがちなので、別の AI にコードを確認させたかも尋ねている。

## 8. [AI-Driven Scam Economy: Persuasion Knowledge, Consumer Vulnerability Empowerment](https://journals.sagepub.com/doi/10.1177/10949968261487442)

**Score:** 73 | **Comments:** 25 | **Posted:** 2026-12-05 23:23 | [Post](https://news.ycombinator.com/item?id=50773867)

論文ページは Cloudflare の検証で 403 となり、Wayback にも有効なスナップショットがなかったため、タイトルとコメントからの推測に基づく。AI が詐欺の説得力を高め、消費者の脆弱性を突く構図を扱う学術論文とみられる。

### Key Discussion Points

- **jdw64**: ナイジェリア王子型詐欺の時代は見分けがついて楽だった。今は詐欺を避けるだけで大変だという。
- **mentalgear**: 来年中にデジタルシステムをすべて強化できても、次世代の LLM はソーシャルエンジニアリングで何でも聞き出せるほど説得力が上がるだろう。
- **k310**: 代わりにオープンアクセスの論文「The Impact of AI-Driven Marketing on Consumer Trust」を紹介。
- **add-sub-mul-div**: AI が与えるものより奪うもののほうが多いと大半の人が気づくまで、冬眠したい。

## 9. [DKIM was introduced at a unlucky time; or, happy 20 years of CVE-2008-0166](https://dreamstation.systems/personal/dkimdebian.html)

**Score:** 63 | **Comments:** 2 | **Posted:** 2026-12-06 04:12 | [Post](https://news.ycombinator.com/item?id=50776787)

CVE-2008-0166 は 2006〜2008 年の Debian の OpenSSL バグで、乱数入力が実質 PID のみだったため、Debian で作った鍵は約 32,768 通りしかない。初期の DKIM 鍵には Debian で生成されたものが多く、DKIM は鍵ローテーションを要求しない。筆者が Tranco 上位 100 万ドメインの DKIM レコードを調べると、96 ドメインが今も弱い鍵を使い、メールを偽造できる状態だった。badkeys では、DNS 上に公開された秘密鍵 18 件や 1024 ビット未満の鍵も見つかった。

### Key Discussion Points

- **pavinjoseph**: 2015 年にメールホスティングの仕事を始めた立場から、当時の歴史として興味深い。2019 年の設計時は、DNS が 255 文字超の TXT を受け付けない問題で 1024 ビット鍵に妥協し、2048 ビットにしたのは今年だという。

## 10. [Yes, P-256 is probably cooked](https://www.int08h.com/post/how-cooked-are-your-keys/)

**Score:** 47 | **Comments:** 11 | **Posted:** 2026-12-06 02:37 | [Post](https://news.ycombinator.com/item?id=50775795)

筆者は、P-256 が想定された 128 ビットよりかなり低い安全性しかない可能性が高いと論じる。ただし、その弱点を説明する公開論文はまだない。OpenAI が研究者に暗号解読の数学で AI を使うなと伝えたという報告があり、Schneier は未確認の「P-256 破られた」報告を中継した。Chrome は P-256 の CA 鍵を信頼しない計画で、OpenSSH も新規鍵を P-384 にしている。Curve25519 やペアリングへの波及も懸念している。

> **関連:** #2「Joint statement from Anthropic and OpenAI on recent advances in cryptography」も参照（同じ暗号の弱点をめぐる動き）
> **関連:** #3「OpenSSH: "switch default key type generated to ECDSA NISTP384"」も参照（同じ暗号の弱点をめぐる動き）

### Key Discussion Points

- **dragontamer**: P-384 が安全で NSA が RSA 2k も容認するなら小規模な破りにとどまる。RSA 2048 は無事で ECC 256 だけ駄目になる数学が何かが一番の驚きで、楕円曲線に固有の「little-b break」だと見る。
- **ajkjk**: AI が発明する暗号技術が、AI が発明する破りに追いつけるかもしれない。
- **charlieyu1**: 128 ビット安全性は破れそうなほど近く感じる。
- **anotherhue**: 誰が何をいつ知っていたかが重要で、我々は最後に知らされるのかもしれない。
- **int08h**（投稿者）: 量子の終末が約束されていたのに、AI による終末が来たのかもしれない。

## Trends

- **暗号の信頼揺らぎが最大のテーマ**: #2、#3、#10 は同じ P-256 の弱点を巡る話題で、AI 企業の共同声明、OpenSSH の既定変更、Chrome の動きが連鎖している。#9 の DKIM 弱鍵は、古い鍵が残り続ける危険を示す別件の事例。
- **プラットフォームによる締め出し**: #1 は Google による認証の独占を問題にしている。コメントでは、銀行や公共サービスのアプリ依存が進むことへの不安が強い。
- **AI コーディングツールの競争と脱米国**: #4 では Mistral を欧州発の代替として評価する声が出ている。#5 の Rust 化圧力と #6 の LLM 駆動攻撃も、AI 時代の開発・セキュリティの変化を映している。
