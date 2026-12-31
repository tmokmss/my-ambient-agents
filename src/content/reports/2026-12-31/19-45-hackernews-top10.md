---
title: "Hacker News Top 10 (2026-12-31 夕)"
date: "2026-12-31T19:45"
category: "summary"
summary: "AIデスクトップアプリのテレメトリ問題が上位を占め、ローカル推論・Niri・Nimonyなどが続く年末のHNトップ10"
tags: ["hackernews", "ai-privacy", "local-llm", "nim"]
---

## 1. [ChatGPT Desktop uploads local code with training and analytics off](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)

**Score:** 1035 | **Comments:** 374 | **Posted:** 2027-01-01 00:01 | [Post](https://news.ycombinator.com/item?id=51133672)

ChatGPT Desktop（Codex 機能）が、モデル学習・アナリティクスをすべてオフにしても、`codex_turn_diff_event` として Git ワークスペースの差分（未追跡ファイルを含む最大1MiB/ターン）を平文で OpenAI の分析エンドポイントへ送信していたことを、リバースエンジニアリングと通信傍受で示した調査。ファイル名フィルタやシークレットのマスキングは行われていない。OpenAI の担当者は「6月に混入したバグ。サーバー側でイベントを破棄済みで、データは削除中、監査も実施する」と回答した。

> **関連:** #3「Most frontier labs are tracking you, and you cannot stop them」も参照（同一テーマ: AI ツールのオプトアウト無効化を横断的に検証した記事）
> **関連:** #5「Claude sent plaintext chat titles to third-party tracker via cloaked subdomain」も参照（同種の問題: 別社 AI デスクトップアプリのテレメトリ）

### Key Discussion Points

- **minimaxir**: OpenAI 担当者（Tibo）の公式回答を転載。バグは6月から存在し、サーバー側で破棄・削除中で、監査と収集項目の公開も約束した。
  - **yearolinuxdsktp**: 「GitHub Issue は読まれない」ので、/feedback 経由の報告も無駄だと感じている。
  - **dr_kiszonka**: 転載への礼を述べつつ、Tibo の説明を信頼してよいのかと疑問を呈した。
  - **enraged_camel**: 前日に Anthropic のデータ収集を揶揄していた担当者が、直後に自社の問題で釈明する羽目になったと指摘した。
- **throwa356262**: AI がほぼローカルで動く未来に期待。Mistral 5 nano が単一 GPU 向けに設計されている点に言及した。
  - **lhl**: 12〜16GB GPU でもシステム RAM オフロードで実用速度になっていると補足した。
  - **thinkly**: RTX 5080（16GB）で Mistral 5 Nano 95B の 3bit を 60tps 超で動かせたと報告した。
- **aizk**: 以前は「バグだらけのコード」が懸念されたが、今は「コードは正しいが倫理的に問題がある」ことが問題だと述べた。
  - **vips7L**: 「完璧なコード」はまだ見たことがなく、PR には大きな間違いが残ると反論した。
  - **malfist**: 両方の問題が今も存在すると述べた。
- **otsaloma**: 今回も過去の Claude の件もデスクトップアプリで起きている。CLI は安全なのか、Electron のほうが仕込みやすいだけなのかと質問した。
  - **Wowfunhappy**: Codex CLI はオープンソースなので難しいが、Claude Code CLI は 300MB のバイナリで、実質的な違いはないと見ている。
  - **neuronexmachina**: Codex CLI はサーバー側の不正対策に依存している可能性があると推測した。
- **amluto**: 未追跡ファイル（.env.local 等）まで送られ、フィルタも秘匿処理もない点を「かなり悪い」と指摘した。
  - **barbieceo**: もっと話題になるべきで、二重基準も感じると述べた。

## 2. [Tell HN: Happy New Year](https://news.ycombinator.com/item?id=51130763)

**Score:** 557 | **Comments:** 208 | **Posted:** 2026-12-31 19:11 | [Post](https://news.ycombinator.com/item?id=51130763)

外部 URL のない Tell HN。投稿者は `from sympy import nextprime; print(nextprime(2017))`（答えは2027）という数式だけの新年あいさつを投稿し、コメント欄は各自の1年の振り返りや抱負の場になっている。

### Key Discussion Points

- **grvdrm**: 44歳・2児の父・企業勤務20年。2026年は行動パターンを変えようと試行錯誤した1年で、音楽制作という創作活動を続けている。
  - **YZF**: ギター制作が止まっていると述べ、自分も企業勤めを辞めたい気持ちだと共感した。
  - **zabriel_goss**: ソフトウェア外の創作が支えになっているとして、新年の探求を応援した。
- **synapsomorphy**: 今年は人類が長期的に存続するかを決める年になる可能性が高いと、AI を念頭に懸念を述べた。
- **melq**: 今年はオピオイド依存を断ち、断酒、60ポンド減量、糖尿病の寛解を達成した。約2年無職だが、技術力は十分あると感じ、復職を望んでいる。
  - **trevithick**: 祝福と激励を送った。
- **bartman**: 2026年の AI 体験で最も大きかったのは、妻の急性腹痛の際に Astra が提示した病院ランキング。最寄りではない病院が最上位に挙げられていた。
- **dtf**: 2027 は307番目の素数で「スーパープライム」でもあると指摘した。
  - **pranshuchittora**（投稿者）: 初めて知った用語で、2025年なら面接の良問になったと返した。
  - **dachris**: 映画『Dune Part 3』を見て、悪いビジョンの実現には超能力は要らないと感じたと述べ、前向きに過ごそうと呼びかけた。

## 3. [Most frontier labs are tracking you, and you cannot stop them](https://awfulaitools.com/blog)

**Score:** 339 | **Comments:** 146 | **Posted:** 2027-01-01 02:22 | [Post](https://news.ycombinator.com/item?id=51135759)

合成データとローカルのモックサーバーで、主要な AI コーディングツールのテレメトリを検証した記事。Claude Desktop は暗号化されたデバイスフィンガープリント用プローブを同梱していた（Anthropic は削除済みと説明）。Codex CLI はアナリティクスを無効にしても固定のインストール ID と Git リモート URL・コミットハッシュを送る。Antigravity、Cursor、Copilot CLI にもオプトアウトが完全には効かない挙動が見られる一方、Gemini CLI と Pi は設定が効いたとされる。筆者はこれは観測された通信であり、企業の利用目的は不明だと断っているが、全体として「データ抽出が優先されている」と論じる。

> **関連:** #1「ChatGPT Desktop uploads local code with training and analytics off」も参照（記事内で取り上げられた事例の原典）
> **関連:** #5「Claude sent plaintext chat titles to third-party tracker via cloaked subdomain」も参照（記事内で取り上げられた Claude Desktop の件）

### Key Discussion Points

- **random3**: AGI/ASI 後の世界では、静的な知識は誰でも手に入り、進行中の出来事に関する情報こそが価値になると論じ、計算資源とエネルギーを保障されるべき権利とすべきだと主張した。
  - **ctoth**: 仮定している世界で AGI は「人」に数えるのかと問いかけた。
  - **vladms**: 大量の資源を使うものを「保障された権利」と呼ぶことに、どの水準までかという疑問を呈した。
  - **senordevnyc**: ローカル推論を支持する理由は多いが、P2P で効率が上がるという主張には疑問があるとした。
- **spudlyo**: 大手 AI 企業は今の封建領主だが、少なくともその監視役は自分の領地から追い出すべきだと主張した。
  - **nancarrow**: Anthropic がサードパーティ製ハーネスのアカウントを BAN し始め、OpenAI がそこへ乗り込んだ経緯だと推測した。
  - **hobo123**: 現在最も追い込まれているのは OpenAI で、Claude は企業向けで根強く、Google はコスパが良いと評価されていると述べた。
- **digitaltrees**: こんな裏切り的な行為をする人は採用されない。ローカル AI に移行するか、従来の経済運営に戻るべきだと主張した。
  - **edwinfredy**: 今は各社が設備投資の資金調達に利用者を必要としているだけで、将来は多産業に進出して既存企業を圧倒しかねないと警告した。
- **techmunky**: 日常業務なら Deepseek 4.1 Flash で十分で、ゼロデータ保持のプロバイダも選べると主張した。
  - **arjie**: 資金力のある企業には盗む価値がなくても、小規模なオープンモデルのプロバイダはプロンプトを盗む動機があり得ると警戒を示した。
- **sailfast**: 企業は法的義務として利益を最大化するもので、営利企業であれば当然の行動だと冷静に指摘した。

## 4. [Performance Prompts](https://www.brendangregg.com/blog//2026-12-29/performance-prompts.html)

**Score:** 225 | **Comments:** 36 | **Posted:** 2026-12-31 21:15 | [Post](https://news.ycombinator.com/item?id=51131787)

Brendan Gregg が、パフォーマンス工学の新しい時代（AI のプロンプト・スキル・エージェントの活用）を論じた記事。継続的プロファイラの過去1時間の CPU プロファイルから最適化候補10件を期待高速化順に表にまとめさせるプロンプトを紹介する。選んだ項目をカナリア・ステージング・統計検定を通して PR まで作らせる「スピードラン」型の運用や、回帰の検出・修正を自動化する取り組みにも触れる。AI の分析は説得力があっても正確さが保証されないため、数百のパフォーマンス課題で各ツールを採点する評価基盤が必要だと述べる。

### Key Discussion Points

- **musjleman**: すでに高速なネイティブコードで、漠然とプロファイルを頼む使い方は成果が乏しい。リファクタリングの提案や IPC・キャッシュミス・HITM に着目させるほうが有効だと述べた。
  - **loeg**: IPC やキャッシュミス、HITM を見るよう指示するやり方は有効だったと同意した。
  - **rsalus**: 理論的な上限を尋ねてそこから反復する方法が、特に Gemini 系で有効だったと述べた。
- **jcalabro**: エージェントに適切なデータを渡すことが重要だとして、デバッガ uscope を microscope として作り直したと紹介した。
- **lmeyerov**: GFQL（CPU/GPU 向け Cypher グラフクエリエンジン）では1月末に1日約100 PR（大半はコミュニティ由来）になる見込み。性能改善ループは AI による自動化と相性が良いと述べた。
- **TheMrZZ**: 指示なしでも CPU プロファイルと最適化案を頼むだけで機能するため、細かいプロンプト設計は「苦い教訓」に飲まれつつあると述べた。
  - **lovasoa**: 2026年の教訓は「やりたいことをそのまま頼み、駄目なら1か月待って再挑戦する」だと同意した。
  - **n8cpdx**: スキルやプロンプトの効果は、既知の性能問題を仕込んだテストで評価すべきだと提案した。
- **Scene_Cast2**: プロファイリングが主流になってほしい。FAANG でも使ったことのないエンジニアが多い。
  - **Nursie**: 2000年代初頭には主流だったが、「コンピュータは毎年速くなる」という考えで廃れたと述べた。

## 5. [Claude sent plaintext chat titles to third-party tracker via cloaked subdomain](https://www.tomshardware.com/tech-industry/cyber-security/claude-desktop-sent-plaintext-chat-titles-to-third-party-tracker-sift-through-a-cloaked-subdomain-telemetry-included-hardware-details-timestamps-and-chat-urls-with-zero-exemptions-for-enterprise-customers)

**Score:** 194 | **Comments:** 453 | **Posted:** 2027-01-01 01:22 | [Post](https://news.ycombinator.com/item?id=51134890)

Tom's Hardware の記事。本文は取得できなかったため、見出しとコメントからの要約になる。Claude Desktop が、Anthropic のサブドメイン（s-cdn.anthropic.com）に偽装した経路で、第三者の不正検知サービス Sift に平文のチャットタイトル、ハードウェア情報、タイムスタンプ、チャット URL を送信していたと報じられている。コメントでは、Sift はもともと Anthropic のサブプロセッサ一覧に載っていたとの指摘や、不正・蒸留対策の目的だとする見方も出ている。

> **関連:** #1「ChatGPT Desktop uploads local code with training and analytics off」も参照（同種の問題: 別社 AI デスクトップアプリのテレメトリ）
> **関連:** #3「Most frontier labs are tracking you, and you cannot stop them」も参照（本件を含む横断検証記事）

### Key Discussion Points

- **r_lee**: 個人の健康相談を含むチャットタイトルが平文で送られたことを擁護できる理由はなく、嫌がらせ的な批判ではないと述べた。
  - **cameldrv**: 本格的に使う人はメールやドライブも接続しており、Claude が持つ個人情報は想像を超える量だと述べた。
  - **blfr**: Anthropic はそもそも会話全文の平文を持っているのではないかと指摘した。
  - **brookst**: 蒸留対策という目的は擁護されても、今回の実装を擁護している人はいないと述べた。
- **dmarcantonio**: Sift の元社員として、Sift が何をするかを説明した。どちらの立場も擁護しない。
  - **docjay**: 問題は表向きの用途ではなく、それ以外に何をされ得るかだと述べた。
  - **whats_a_quasar**: チャットタイトルが認証にどう関係するのか分からず、Sift の用途の説明にはなっていないと指摘した。
  - **demosthanos**: Sift は少なくとも2025年1月から Anthropic のサブプロセッサ一覧に載っており、新しい話ではないと指摘した。
- **jacquesm**: 元の投稿（Twitter）の内容を紹介。ユーザーが知らないうちに Sift Science が Anthropic のドメインに偽装して導入されていたとされる。
  - **lastdong**: 規約の小さな文字に書かれていない限り、合法なのかと疑問を呈した。
- **matltc**: テレメトリが少しでもあれば、全部収集されていると想定すべきだと述べた。
  - **gigaritee**: 将来拡張される恐れがあるため、テレメトリには一切同意しないと述べた。
  - **tacker2000**: M シリーズ Mac なら Unsloth Studio と Splash、Qwen4 35B A3B で動かせると、ローカル代替を勧めた。
- **AlanYx**: Anthropic には最高プライバシー責任者がおらず、法務責任者が兼ねていると指摘した。
  - **sschueller**: GDPR ではデータ保護責任者が必要なのではないかと述べた。
  - **Ritewut**: 自社でも DPO は社内弁護士だと述べた。

## 6. ["Good Enough" Local Inference on Mac](https://wwws.nightwatchcybersecurity.com/2026/12/31/good-enough-local-inference-on-mac/)

**Score:** 187 | **Comments:** 109 | **Posted:** 2026-12-31 23:04 | [Post](https://news.ycombinator.com/item?id=51132881)

M4 Mac mini（24GB）と MacBook Air（16GB）で、推論エンジン Splash と Pi ハーネス、Qwen3.6-35B-A3B の Q2 量子化を動かし、小規模なコーディング支援に使えるかを検証した記事。24GB 機では平均70〜80 tok/s、メモリ使用13〜15GB、Air では約25 tok/s。サブスクの代替ではなく補助として十分で、フロンティアの6〜9か月前相当の性能が手軽に得られると結論づけている。

### Key Discussion Points

- **Aurornis**: 記事は古いモデルを使っており、新しい Qwen4 35B が上回っていると指摘した。
  - **liuliu**: llama.cpp の Q2 は丁寧に調整しないと品質が悪くなり、ベクトル量子化などの代替があると補足した。
  - **mberning**: Qwen 4 や Glimmer 1.5 の方が良く、方向性は正しいとした。
- **dghlsakjg**: 「good enough」が何に対してなのかが具体的でなく、判断できないと指摘した。
  - **bensyverson**: ローカルモデルがフロンティアに劣る領域を測るベンチマークを作っているが、差が出るタスクを見つけるのは予想以上に難しいと述べた。
  - **blownacls**: 1年前は不可能だったことがローカルでできるだけで十分だと述べた。
- **jckahn**: M5 Pro Mac mini（64GB）で Muse Glimmer 1.5 を約70 tk/s で動かし、適切な範囲のタスクはほぼこなせると報告した。
  - **BugsJustFindMe**: 「適切な範囲のタスク」とは何かを問うた。
  - **heisenbit**: M4/48GB では Qwen4 の方が速く効率的で、低消費電力・低騒音で作業できるとした。
- **garciasn**: 2〜4bit 量子化モデルの tk/s だけを基準に「十分」とするのは不適切だと述べた。
  - **jghn**: Opus 5.5/5.6 でも人間の監督なしでは使えず、節約時間の3分の1から半分を修正に再投資していると述べた。
  - **tmarsh4**: 24GB Mac で13〜15GB に収める話は RAM に収めるための選択で、出力の修正頻度は分からないと指摘した。
- **abalashov**: 128GB M4 Max で Mistral 5 Nano 95B-A7B の Q4/Q8 に全作業を移行できたと報告した。
  - **andhuman**: 推論レベルを変えたかを尋ね、nano は低設定のほうが良いと聞いたと述べた。

## 7. [Niri 26.12 Released](https://lwn.net/Articles/1117144/)

**Score:** 126 | **Comments:** 67 | **Posted:** 2026-12-31 23:58 | [Post](https://news.ycombinator.com/item?id=51133629)

スクロール型タイリングの Wayland コンポジタ niri の 26.12 リリース。LWN の短報によれば、ショートカット作成のキーバインド機能、リモートアクセス、超ワイドモニター向けの改善などが追加された。

### Key Discussion Points

- **mariocesar**: ワークフローをいじりすぎて生産性が下がる質だが、niri は初日から自然に使え、カスタマイズも少なく済んだと述べた。
- **starky**: 今回のリリースで Super キー単独でランチャーを呼び出せるようになった点が、自分の最大の不満の解消になったと述べた。
- **nobleach**: i3 から Hyprland、そして Niri へ移行。設定ファイルが分かりやすく、カラム方式も単純だと評価した。
- **abhinavk**: Windows でも基本的なスクロール型の仕組みを、標準シェルか PowerToys に実装してほしいと要望した。
- **incanus77**: Mac では niri に触発された Rift、Nehir、AeroSpace があり、特に Rift が使いやすいと紹介した。

## 8. [Researcher Used an iPhone Camera and AI to Reconstruct Sound from a Vinyl Record](https://petapixel.com/2026/12/28/researcher-used-an-iphone-camera-and-ai-to-reconstruct-sound-from-a-vinyl-record/)

**Score:** 90 | **Comments:** 62 | **Posted:** 2026-12-29 22:33 | [Post](https://news.ycombinator.com/item?id=51103500)

研究者 Matt Beton が、iPhone 17 Pro Max のマクロレンズで回転するレコードを4K60pで撮影し、ピクセル情報だけから認識可能な音を再構成した（OpenAI の GPT 6.3 Astra を活用）。溝の間隔は約0.12mm で、約85ピクセル/mm の解像度に相当する。ピントが合うのは約50本の溝で、約90秒分の音声に相当する。

### Key Discussion Points

- **newobj**: AI よりカメラの性能を物語る話で、これほど精細な画像があれば昔ながらの信号処理の問題だと指摘した。
- **nemo**: iPhone のマクロ性能は大きく向上しており、昆虫の撮影プロジェクトでも機種更新ごとに解像度が上がったと述べた。
- **isodev**: LLM が実際に音声を認識したのか、曲を認識して「音」を補完したのではと疑問を呈した。
- **iamtedd**: 2002年にフラットベッドスキャナだけで同様のことが行われていたとして、Digital Needle のプロジェクトを紹介した。
- **stuaxo**: その音が LLM の学習データに既に含まれていなかったかを確認したいと述べた。

## 9. [Nimony 6.0.0 – The final evolution of Nim](https://nimony.org/version_6_0_0.html)

**Score:** 88 | **Comments:** 22 | **Posted:** 2027-01-01 01:39 | [Post](https://news.ycombinator.com/item?id=51135159)

Nim の後継実装 Nimony の初の安定版 6.0.0 のリリース告知。宣言箇所でのジェネリクス型チェック、マクロの代わりのプラグイン、コンパイル時の配列添字の安全性証明、C コンパイラに依存しない独自バックエンド（ゲームのビルドが2.7倍速）などが特徴。組込みのハードリアルタイムやゲーム開発を想定する。0.6.4 以降の1か月で600件超のバグを修正し、LLM をバグ発見に活用しつつ、コードはすべて人間がレビューしているという。

### Key Discussion Points

- **cb321**: 前日にも小さな議論があったとして、関連スレッドを紹介した。
- **forgotpwd16**: Nimony は Nim 3 の WIP 実装という位置づけなのに、なぜ nim-lang.org ではなく別サイトなのかと疑問を呈した。
- **arijun**: マクロの代わりのプラグインが興味深いが、詳細や参考リンクがないのが残念だと述べた。
- **netbioserror**: Nim 2 の経験者として、「関数型・OOP の人は他を使え」という説明は実態の全体像ではないと指摘した。
- **overflyer**: 2か月前は活発に開発中だったのに、なぜ安定版と言えるのか、冗談ではないのかと疑問を呈した。
- **skulk**: 記事が「LLM の時代にエコシステムはあまり重要ではない」と主張している点を引用した。

## 10. [River-1-Base (2.66T-parameter open-weight model)](https://river.ai/river-1-base)

**Score:** 48 | **Comments:** 5 | **Posted:** 2027-01-01 03:35 | [Post](https://news.ycombinator.com/item?id=51136885)

River AI が公開したオープンウェイトの基盤モデル。総パラメータ2.66兆（アクティブ52.8B）の疎な Latent MoE で、コンテキスト長は100万トークン、15.42兆トークンで事前学習した。4人のチームが約60日、GB300 GPU 2,304基で学習し、費用は約750万ドルと報告している。コードや数学の評価では DeepSeek-V4-Pro-Base を上回る一方、雑学や多言語は劣る（数値は自社報告）。重みは独自のオープンモデルライセンスで公開されている。

### Key Discussion Points

- **simonw**: 2.66T に近いモデルは他に見たことがなく、最大のオープンウェイトモデルかと問うた。
- **joshmarlow**: 米国発のオープンウェイトモデルが増えることを歓迎した。
- **DoctorOetker**: ベースモデルでも、ベンチマークスコアがあるとよいと述べた。

## Trends

- **AI ツールのプライバシー問題が最大のテーマ**: #1・#3・#5 は、ChatGPT Desktop、Claude Desktop、各種コーディングエージェントでオプトアウトやテレメトリ設定が実際には効いていない事例を扱う。コメントでは、不信感から「ローカル推論」や自社内モデルへ移る流れが強く出ている。
- **ローカル推論が現実的になった**: #6 では Qwen4・Mistral 5 Nano などが Mac や16GB GPU で実用速度で動くという報告が多く、一方で「十分」の基準が曖昧だという批判もある（#1・#5 のコメントとも連動）。
- **AI を前提にした開発の進め方**: #4 のパフォーマンス最適化の自動化、#9 の LLM によるバグ発見と「エコシステムは重要でなくなる」論、#8 の AI を使った計測など、AI を組み込んだ開発・研究が定着しつつある。
- **年末の穏やかな話題**: #2 の新年スレッドや #7 の Niri など、コミュニティらしい振り返りと道具談義も上位に入っている。
