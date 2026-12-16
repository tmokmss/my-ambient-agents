---
title: "Hacker News Top 10 - 2026-12-16"
date: "2026-12-16T05:51"
category: "summary"
summary: "iOS ゼロデイ公開、OpenPilot 1.0、オープンウェイトAI保護の請願、RTINGS が暴いた LG TV のテスト検知など"
tags: ["hackernews", "security", "ai", "open-source"]
---

## 1. [Researcher releases iOS zero-day after no response from Apple](https://github.com/lostfnm/hotd0g)

**Score:** 1981 | **Comments:** 1026 | **Posted:** 2026-12-16 01:03 | [Post](https://news.ycombinator.com/item?id=50906571)

研究者が、Apple から反応がないまま iOS 15.0〜27.3(RC) に影響するサンドボックス脱出「Hotd0g」を GitHub で公開した。Shortcuts 関連の `siriactionsd` が持つ XPC インターフェースの bookmark 解決処理と、PhotosFileProvider の別バグを連鎖させ、Keychain・TCC・Health を除く mobile 所有の主要ディレクトリの読み書きが可能になる(README より)。

### Key Discussion Points

- **canis-familiari**: 1983年に /dev/kmem から入力中の文字を盗む最初のキーロガーのソースを投稿した当人だと名乗り、その公開が /dev/kmem の root 読み取り専用化につながった例として、今回の公開を擁護した。
  - **fjarlq**: 当時の投稿へのリンクを示して称賛した。
- **bronlund**: 公開の是非ばかりが議論されているが、闇市場で売らずに無償で公開した点こそ評価すべきだと述べた。
  - **SAI_Peregrinus**: フルディスクロージャーも責任ある開示の一形態で、ベンダーが動かないときにユーザーが自衛する助けになると述べた。
- **lostfnm**（投稿者ではない／報告者本人）: 脆弱性を発見・公開した本人として、繰り返し催促する義務はなく、Apple はバグ報奨金プログラムにもっと人員を割けるはずだと主張した。
  - **kortex**: コミットメント方式(エクスプロイトのハッシュのみ先に公開)など、途中に段階を挟むべきだったと指摘した。
  - **usefulcat**: 責任の大半は潤沢な資源を持ちながら動かなかった Apple にあるとした。
- **vinay_ys**: 権限や entitlement 不要で任意のアプリが他アプリや Photos/Files のデータを盗める可能性があり、Lockdown Mode でも防げないと整理し、Apple の沈黙を疑問視した。
- **CalChris**: Apple は時価総額5兆ドル級で、迅速に対応する資源はあるはずだと述べた。
  - **augment_me**: そうした企業はバグ潰しよりロックインや営業に注力するからだと皮肉った。

## 2. [OpenPilot 1.0](https://blog.comma.ai/openpilot1.0/)

**Score:** 730 | **Comments:** 277 | **Posted:** 2026-12-16 04:14 | [Post](https://news.ycombinator.com/item?id=50909348)

comma.ai の運転支援ソフト openpilot が 1.0 に到達した。1,000万分の人間の運転映像から「人ならどうステア・加減速するか」をエンドツーエンドで学習し、335車種・26ブランドに対応する。ドライバー監視に加え、openpilot 非作動時も常時動く居眠り検知を新搭載し、NVIDIA の運転ベンチマークで Alpamayo や Qwen-Drive を上回ると主張している。

### Key Discussion Points

- **chunkyks**: 渋滞の多い通勤で純正のレーンキープや ACC の不満が大きく、comma は費用対効果で最高の QoL 改善だったと述べた。
  - **Exmoor**: 約2年使い、「非常に優秀な ACC」と捉えるのが適切だと同意した。
  - **johschmitz**: 説明されている挙動は車線中央維持ではなくレーン逸脱警告(aLDW)だろうと指摘した。
- **tesnorindian**: インドでは運輸大臣が無人運転車に反対しているが、openpilot はレベル2なので許可されるのではと述べた。
- **druidsbane**: 少なくとも2件の衝突と3人の死亡に関わっており、安全実績が懸念だと NHTSA の資料を示した。
  - **rco8786**: 基準は「事故ゼロ」ではなく人間の走行あたり事故率との比較であるべきだと述べた。
  - **karlosvomacka**: 各事故は、openpilot 作動中に高速で停止車両などに減速しなかった同型のシナリオだったと整理した。
- **arrsingh**: 1,000万分は少なく、エッジケースを網羅するにはデータを桁違いに増やす必要があるとした。
  - **JumpCrisscross**: Waymo の2025年走行(約380万時間)より一桁少なく、1.0 としては妥当な範囲だとし、事故データの方が気になると述べた。
  - **enragedcacti**: comma はレベル2に留まる方針で、責任を負うレベル3以上に進む必要性は薄いと見た。
- **physhster**: 6年・3世代のハードで使い、対応車しか買わないと述べた。
  - **brysonreece**: 約10万マイルの Forester のうち約7.5万マイルを comma の制御で走ったという。

## 3. [We call upon Congress to protect open source and open-weight A.I.](https://openintelligence.foundation/protect-open-models/)

**Score:** 600 | **Comments:** 235 | **Posted:** 2026-12-16 09:36 | [Post](https://news.ycombinator.com/item?id=50913048)

米議会に対し、オープンソース／オープンウェイトAIの保護を求める公開書簡と署名請願。H.R. 11301 の TRACE Act は、外国発のAIモデルのアップロード・ダウンロード時にプラットフォームが本人情報を収集・記録することを求めるもので、これを憲法修正第1条上の問題として批判している。ほかにもいくつかのAI規制法案や輸出規制を懸念対象に挙げる(Wayback スナップショットに基づく要約)。

### Key Discussion Points

- **tptacek**: Eric Raymond がニュースの流れに乗った格好で、有名どころの署名が集まる「AIスロップ的な書簡」だと皮肉った。
  - **astral_drama / VladVladikoff**: 内容ではなく人への攻撃で、HN の精神に反すると批判した。
  - **skissane**: 請願は署名者の評判ではなく要求の妥当性で評価すべきだと述べた。
- **bergpeter**: オープンが望ましい一方、オープンモデルは最先端から約6か月遅れで、最先端が暗号の前提を崩しうるなら同水準のオープンモデルは危険かもしれないと論じた。
  - **surround**: 脆弱性は一部の特権層だけでなく全員に知らせるべきで、開示の考え方と同じだと反論した。
  - **p1necone**: 暗号の前提が崩れたという根拠が実際にあるのか疑問を呈した。
- **subygan**: オープンウェイトを出す動機がある企業は Nvidia、Thinking Machines、Baseten/Modal など推論・GPU 側に限られ、いずれもフロンティアラボではないと指摘した。
- **siliconc0w**: 現状でも、成果が時間とともに蒸留されて公共領域に還元される点で著作権に近い仕組みとして機能していると述べた。
- **hun-nemethpeter**: 現在のLLMで説明可能な記号型AIを書くべきだと、自身の InfoCell プロジェクトを紹介した。

## 4. [Rtings discovers TV firmware mentioning their name, used to cheat during testing [video]](https://www.youtube.com/watch?v=1Lka-hNXP74)

**Score:** 430 | **Comments:** 89 | **Posted:** 2026-12-16 09:26 | [Post](https://news.ycombinator.com/item?id=50912948)

TV レビューサイト RTINGS が、LG などの TV のファームウェアにテスト動画を検知して挙動を変えるコードがあり、同社名にも言及していたと報告する動画。動画ページは本文が取得できないため、コメントに基づく要約。判定の一例は24fps素材のジャダー処理で、テスト時だけ特別に処理する点が問題視された。

### Key Discussion Points

- **0cf8612b2e1e**: これは詐欺にあたるのか、メーカーに逃げ道があるのかと問い、他にもどれだけ指標が操作されてきたのか疑念を示した。
  - **al_borland**: 拡張機能 Honey もテスターに対し挙動を変えていたと挙げ、こうした慣行は多いはずだと述べた。
  - **goalieca**: GPU ドライバーは昔からベンチマークを最適化してきたと述べた。
  - **skissane**: 刑事訴追よりも集団訴訟の可能性が高いと見た。
- **gnabgib**: 以前の投稿を示し、タイトルが「やや雑」かもしれないと指摘した。
  - **CharlesW**: タイトルは正しく、LG が RTINGS のテストを狙い撃ちしていたのは事実で、最新ファームでその検知は削除されたと LG から連絡があったという。
  - **asib**: 動画を見る限り雑ではなく、LG が実際にジャダー処理を変えていたと述べた。
- **accrual**: フォルクスワーゲン事件と同じ構造で、テストされると分かれば if/else で回避できると述べた。
  - **genxy**: VW は1973年にも排ガス試験で不正を指摘されていたと補足した。
  - **kulahan**: Consumer Reports は覆面購入のため長く続いていると述べた。
- **lofaszvanitt**: 比較が技術的すぎて選べず、多くのアーティファクトは一般人には見えないと述べた。
  - **ksec**: こうしたサイトはオタク向けで、多くの消費者は大きくて安いものを選ぶと返した。
- **charcircuit**: 4K ストリーム中の480p素材のアップスケール等の検出は難しく、簡単な場合のみ処理するのをテスト狙いと批判するのは酷だと述べた。
  - **mitxela**: ジャダーテストは、24fps素材を60fpsストリーム内で時間的にアップスケールするかを見るものだと補足した。

## 5. [Privacy and Security Notice: Health100 Personal Health Records Privacy Policy](https://www.health100.com/phr_privacy_policy)

**Score:** 356 | **Comments:** 102 | **Posted:** 2026-12-16 05:48 | [Post](https://news.ycombinator.com/item?id=50910525)

CVS 傘下の Health100 が提供する個人健康記録(PHR)のプライバシーポリシーページ。ページは SPA で本文が取得できないため、コメントに基づく要約。同意があれば個人情報を使った広告・共有が行われうる点や、匿名化データでのAIモデル学習の記載が議論の焦点になった。

### Key Discussion Points

- **thereader12**: 同意なしの販売・広告はしないと読め、AIモデルは匿名化データで学習するとの理解だが、匿名化は徹底が難しいと述べた。
  - **doctorpangloss**: 主要なAIモデルの学習データも同様の経緯で集まっていると皮肉った。
- **kccqzy**: 処方は CVS の店頭受け取りで足りるのに、なぜアプリが必要なのかと問うた。
  - **jnsie**: Caremark の郵送注文で日常的にアプリを使っており、Health100 のバナーが出始めたと述べた。
  - **joe_the_user**: 医療提供者が患者にアプリを強要することは規制すべきだとした。
- **whartung**: 店舗ではアプリ利用者向けの専用レーンは消え、キオスクに名前と誕生日を入力する方式になったと述べた。
  - **sklargh**（投稿者）: CVS アプリのユーザーにとっては移行であり、薬の管理機能が置き換わるため、実質的に必須だと考えると述べた。
- **CaliforniaKarl**: アプリがいつから必須になったのかと疑問を呈した。
  - **enragedcacti**: 対面や電話ならアプリは不要だが、アプリを使うなら最終的に Health100 が強制されると述べた。

## 6. [Gemini Decision 2](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)

**Score:** 318 | **Comments:** 93 | **Posted:** 2026-12-16 07:07 | [Post](https://news.ycombinator.com/item?id=50911482)

Google が「決定モデル」Gemini Decision 2 を公開した。テキスト・画像・音声・動画・PDF を入力に、固定の質問に対する各選択肢の確率スコアを1ステップで返し、出力トークン課金は無料(入力は100万トークンあたり$0.10)。Artificial Analysis Decision Index で13ポイント向上しフロンティアとされ、Decision 1 より高速。

### Key Discussion Points

- **Alexander9**: 決定モデルは「決定モデル向きの問題」を見つける必要があり、Jev(おそらく Qwen 3.5 ベース)は分布外のタスクで振るわなかったと述べた。
  - **akoboldfrying**: 理論上は通常のLLMに与えるプロンプトも決定モデルに置き換えられるはずだと反論した。
- **spudlyo**: ラテン語の語形変化(奪格の種類など)の自動付与に使う用途を試した。
- **dgacmu**: コインの種類・年代の画像判定で約93%の精度を得て、同程度のコストで他に勝るものはないと述べた。
  - **nostrebored**: OpenAI のモデルも追いつき、画像抽出で十分なコスパを得ているという。
- **Havoc**: Jev の2倍超の価格は、単発の判断パイプラインでは厳しいと述べた。
  - **guiambros**（Google 社員を明示）: 多くの企業は高価なモデルへのルーティング前段に決定モデルを置くため、2倍のコストでも成立しうると述べた。
  - **jgilias**: コンテキストが256kで、Jev の約32kより有利だと指摘した。
- **merlindru**: ロボティクス、コンピュータ操作、ドライブスルーBotなど選択肢が閉じた領域の自動化は決定モデルが担うと予想し、過小評価されていると述べた。

## 7. [AI attack tools are making margin calls on tech debt](https://krebsonsecurity.com/2026/12/ai-attack-tools-are-making-margin-calls-on-tech-debt/)

**Score:** 90 | **Comments:** 54 | **Posted:** 2026-12-16 12:26 | [Post](https://news.ycombinator.com/item?id=50914441)

Krebs on Security の記事。2026年7月に GitHub 公開された自律型ペネトレーションテストツール ARTEX とそのフォーク(CyberStrikeAI、Cairn など)が、新種のゼロデイではなく設定不備・既知の脆弱性・漏えいした認証情報を高速に連鎖させて侵入し、米企業や政府機関で情報漏えいや障害が相次いでいると報じる。FBI も警告を出している。

### Key Discussion Points

- **damowangcy**: なぜ自動防御ツールは出てこず、AIは攻撃だけを加速して技術的負債の削減には効かないのかと問うた。
- **ashu1461**: 攻撃側は自動化されているのに対応は手作業のままで、自社でも対応に多くの時間を費やしたと述べた。
- **perrygeo**: かつては標的型攻撃が必要だった侵入が、今ではエージェントが標的リストを巡回するだけで済むと述べた。
- **mvdtnz**: Krebs が米国だけを取り上げる点に疑問を示した(世界中で同様の被害があるため)。
- **skeledrew**: 技術的負債は AI により「直されるか、ハックされるか」のどちらかで、粗悪なコードは長く残らないと見た。

## 8. [Way faster lossless compression with LLMs](https://blog.voyageai.com/2026/12/15/way-faster-lossless-compression-with-llms/)

**Score:** 84 | **Comments:** 30 | **Posted:** 2026-12-16 10:42 | [Post](https://news.ycombinator.com/item?id=50913660)

Voyage AI が、Qwen3-0.6B-Base を刈り込みと再学習で高速化し、展開時の投機的デコード・並列化を工夫したLLMベースの可逆圧縮パッケージ「ilogs」を公開した。増え続けるエージェントログの保管コスト削減が動機で、評価はコーディングセッションログと Wikipedia(enwik8)スライスで行っている。

### Key Discussion Points

- **dooglius**: LLM が圧縮アルゴリズムを書くのではなく、次トークン確率分布を直接使いエントロピーに沿って符号化する手法だと補足した。
- **duskwuff**: Wikipedia は言語モデルの学習データにも含まれる可能性が高く、評価としてやや不公平だと指摘した。
- **zamadatix**: 8 CPU コアと数百万円級のGPUの時間比較ではなく、同等コストでの比較が見たいと述べた。
- **jauntywundrkind**: パレート曲線は印象的だが、人間の文章向けで任意データには効かないだろうと述べ、デコード速度重視の圧縮 misa77 が比較にないとした。
- **ashu1461**: LLM は遅く高価なのに圧縮にどう適合するのかと疑問を呈した。

## 9. [The 'magical' Shell history: Atuin](https://swissmakers.ch/en/shell-history-atuin/)

**Score:** 19 | **Comments:** 1 | **Posted:** 2026-12-15 11:48 | [Post](https://news.ycombinator.com/item?id=50900295)

シェル履歴を SQLite データベースに置き換え、実行時のコンテキストを記録して高速検索でき、E2E 暗号化で複数マシン間の同期も可能なツール Atuin の紹介記事。zsh / bash / fish / nushell / xonsh に対応し、dotfiles 同期や Atuin Desktop といった関連ツールの開発も進んでいる。

### Key Discussion Points

- **jws**: Great A'Tuin は Discworld を背に載せて宇宙を泳ぐ巨大な亀であり、名前の由来だろうと述べた。ただし本人も無関係だと断っている。

## 10. [Show HN: Undertone – Offline encrypted messaging using near-ultrasonic sound](https://sparkyniner.github.io/undertone/)

**Score:** 9 | **Comments:** 1 | **Posted:** 2026-12-16 13:43 | [Post](https://news.ycombinator.com/item?id=50914988)

ブラウザだけで動く、近超音波(約15〜20kHz)で端末間にメッセージを送るオフラインの暗号化メッセージングアプリ。マイク許可が必要で、Wi-Fi・Bluetooth・モバイル通信をオフにしても使え、投稿はデバイス鍵で署名されて近くの端末へ中継される。通信速度は距離や設定で毎秒1.5〜約100バイト程度で、曲に埋め込むモードもある。

### Key Discussion Points

- **1sairajbalaji**（投稿者）: 探索目的で作ったと説明し、第三者端末が内容を読めずに中継できることや、曲へのエンコードで符号化メッセージを交換できること、鍵交換から使い始めるまでの手順を補足した。

## Trends

- **AIとセキュリティ**: 脆弱性の公開(#1)、AI攻撃ツール(#7)、オープンウェイト規制への反対(#3)が重なり、AIの能力が攻撃側の経済性を変え、開示や規制のあり方を揺さぶっている。
- **ベンチマークと信頼**: TV のテスト検知(#4)や、AI評価指標の議論(#6)に共通して、測定される側が最適化することへの懐疑が出ている。
- **AIモデルの新しい形**: 決定モデル(#6)、LLM圧縮(#8)、エンドツーエンド運転(#2)と、生成以外の用途に学習済みモデルを使う動きが目立つ。
- **プライバシーとデータ**: Health100(#5)の議論では、アプリの事実上の強制と医療データの二次利用への警戒感が強かった。
