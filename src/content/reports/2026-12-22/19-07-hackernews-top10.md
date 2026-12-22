---
title: "Hacker News トップ10（2026年12月22日）"
date: "2026-12-22T19:07"
category: "summary"
summary: "Claudeの利用制限とデータ保持、科学向けAI、Apple Silicon上のLinuxなどを紹介する。"
tags: ["Hacker News", "AI", "開発"]
---

## 1. [Claude won't finish an XSS audit on my own website without “Defense Access”](https://www.comentr.com/aiml/01MAE52ZVHW781P059B8JC3B27)

**Score:** 1535 | **Comments:** 462 | **Posted:** 2026-12-22 15:05 | [Post](https://news.ycombinator.com/item?id=51002442)

投稿者は、自分のサイトのセキュリティ監査をClaudeに依頼したところ、Defense Accessが必要として作業を完了できなかったと報告した。投稿者は、不具合をテストで確認してから修正・再検証する進め方を取っていたと説明している。

> **関連:** #5「Claude Opus 5.6 requires data retention by default」も参照（同じClaudeの利用条件）
> **関連:** #7「Rattle, Anthropic's new language: 70% from open source, under 6% net-new code?」も参照（同じAnthropicの別製品）
> **関連:** #9「Ask HN: Are you going to stop using Claude at work?」も参照（Claudeの職場利用）

### Key Discussion Points

- **gnfargbl**: 防御と攻撃の両用性を理由に制限すると、開発者によるセキュリティ改善も妨げられると懸念する。
  - **mitthrowaway2**: 脆弱性を減らす作業を標準的な開発工程に組み込むべきだと主張する。
- **landr0id**: 自身の検証プロジェクトで複数モデルを試し、制限や結果に差があったと報告する。
  - **Anvoker**: 防御側の修正を遅らせる制限の影響を懸念する。
- **Teknoman117**: ハードウェアのドライバーとファームウェアの不具合調査でも、セキュリティ関連として制限された経験を挙げる。
- **GolDDranks**: Wi-Fi接続の不具合修正でも、認証処理に触れるため作業が難しくなったと述べる。
- **233mhz**: 自分で発見した入力処理の不具合を修正する依頼が拒否され、その後のセッションも使えなくなったと報告する。

## 2. [Mistral Discovery: Frontier AI in the hands of scientists](https://mistral.ai/news/mistral-discovery/)

**Score:** 723 | **Comments:** 139 | **Posted:** 2026-12-23 00:58 | [Post](https://news.ycombinator.com/item?id=51008586)

Mistralは、科学者、AI研究者、エンジニアを集めた研究チーム「Mistral Discovery」を発表した。科学上の難問と物理シミュレーションなどに取り組み、研究手法やデータの公開、CNRS・INRIA・CERNなどとの連携を掲げる。

### Key Discussion Points

- **rnxrx**: Mistralを米中以外に拠点を置く、重みを公開するモデルの選択肢として評価する。
- **hetspookjee**: 小型モデルの能力に注目し、今後の大型モデルにも期待する。
  - **VadimPR**: コーディング用途では別モデルの方がよかったと、自身の試用経験を述べる。
- **the__alchemist**: 計算化学や構造生物学に使えるモデルの選択肢を探している。
  - **jubilanti**: Mistralが2023年から公開重みモデルを提供してきた経緯を説明する。
- **bagacrap**: 他社の科学研究向けパートナーシップと比較し、実際の違いを見極めたいと述べる。
  - **super256**: 重みに加え、手法やデータ、推論過程の公開が差になると指摘する。
- **cautiouscat**: サブスクリプションを別の開発ツールからも使いやすくしてほしいと要望する。
  - **smodo**: Vibe以外のAPIキーも使えるが、利用枠は小さくなると説明する。

## 3. [Linux on Apple Silicon M1-M6](https://aurorasilicon.org/)

**Score:** 548 | **Comments:** 420 | **Posted:** 2026-12-22 22:38 | [Post](https://news.ycombinator.com/item?id=51006486)

Aurora Siliconは、M1からM6までのApple Silicon Mac向けLinux環境を提供するプロジェクト。複数のディストリビューション用インストーラーとカーネル・ドライバーを用意し、Windowsのネイティブ起動用ドライバーも開発している。

### Key Discussion Points

- **hmokiguess**: 推奨ディストリビューションのOmarchyを使いたくないと述べる。
  - **bhalloran**: インストーラーではFedora、Debian、NixOS、Arch Linux ARMも選べると補足する。
- **erikwb**: M1、M4、M5の機器でアルファ版を使い、速度やバッテリー、スリープに満足していると報告する。
  - **coldtea**: HDMIやBluetooth、音声などの対応状況を機種ごとに確認したいと尋ねる。
- **kevstev**: 使わなくなったM1 MacをLinuxのホームサーバーとして活用できるか関心を示す。
- **prateevk**: Macのハードウェアを好みつつ、Linuxを使えることが購入の選択肢を広げると述べる。
- **mattbrewsbytes**: OS上のAIツールにファイルへのアクセス権を与えることのプライバシー上の懸念を挙げる。
  - **VortexLain**: そのような機能は利用者の明示的な選択に委ねるべきだと述べる。

## 4. [Endometriosis: A cancer-like phenomenon](https://www.intechopen.com/chapters/1241764)

**Score:** 382 | **Comments:** 106 | **Posted:** 2026-12-22 23:08 | [Post](https://news.ycombinator.com/item?id=51006911)

この章は、子宮内膜症を慢性的な炎症を伴う良性疾患として説明し、浸潤や細胞死の回避など、がんと共通する性質を論じる。病態の複雑さを踏まえ、細胞・免疫学的な特徴を調べることが今後の診療や研究に役立つ可能性を示す。

### Key Discussion Points

- **leomos**: 妻と症状記録アプリを作り、食事や運動と症状の繰り返しの関係を把握する助けになったと話す。
  - **b3lvedere**: 妻が診断に至るまで何年もかかり、10人以上の婦人科医を受診した経験を共有する。
- **jjordan**: 診断の難しさと、専門的な手術を行う医師の予約待ちを指摘する。
  - **jdswain**: 娘の手術と保険適用についての家族の経験を述べる。
- **kenanfyi**: 妻がこれまでに3回手術を受け、さらに手術が必要になる可能性があると話す。
  - **Aurornis**: 治療法の開発には疾患そのものの複雑さも関わると指摘する。
- **sytse**: 病変の詳しい診断を通じ、適した治療法を探る事業に取り組んでいると述べる。
  - **corinne4**: 匿名化された症状や生活習慣の長期データを研究に役立てる構想を紹介する。
- **bicx**: 妻が複数回の手術を受け、ホルモン療法にもつらい副作用があったと共有する。

## 5. [Claude Opus 5.6 requires data retention by default](https://claude.com/changelog/claude-opus-5-6-data-retention)

**Score:** 381 | **Comments:** 193 | **Posted:** 2026-12-23 02:21 | [Post](https://news.ycombinator.com/item?id=51009951)

Anthropicの更新情報によると、Claude Opus 5.6は直接利用とクラウド経由のいずれでも原則としてデータ保持を必要とする。APIでゼロデータ保持の対象外となる場合、保持を有効にしなければリクエストはエラーになる。

> **関連:** #1「Claude won't finish an XSS audit on my own website without “Defense Access”」も参照（同じClaudeの利用条件）
> **関連:** #7「Rattle, Anthropic's new language: 70% from open source, under 6% net-new code?」も参照（同じAnthropicの別製品）
> **関連:** #9「Ask HN: Are you going to stop using Claude at work?」も参照（Claudeの職場利用）

### Key Discussion Points

- **fph**: 「デフォルトで保持が必要」という表現では、無効化できる条件が分かりにくいと指摘する。
  - **daemonologist**: 一部の組織は担当者への問い合わせを通じてゼロデータ保持を利用できるようだと補足する。
  - **nightpool**: 出力の安全性レビューに関する契約による例外に言及する。
- **daft_pink**: データ保持の方針を理由に利用停止を検討している。
- **ceroxylon**: モデル性能だけでなく、利用上の制限が継続利用の判断を左右すると述べる。
  - **amanfromhere**: 他の対象モデルにも保持期間がある一方、学習への利用停止設定は尊重されると説明する。
- **droidjj**: 弁護士として顧客の秘密を守る必要があり、データ保持が業務利用の障壁になると述べる。
- **harperlee**: 会話が旧モデルから新モデルへ自動で切り替わった経験を挙げ、保持条件との関係に懸念を示す。

## 6. [Bosch launches official heat pump APIs for local and remote access](https://developer.bosch-homecomfortgroup.com/)

**Score:** 367 | **Comments:** 195 | **Posted:** 2026-12-22 20:36 | [Post](https://news.ycombinator.com/item?id=51005157)

Boschの開発者向けページは、暖房機器の遠隔操作やローカル監視に使うAPIを案内している。非商用のクラウドAPIは読み書き可能で1日1000回、ローカルAPIはインターネット接続なしの読み取りに対応する。

### Key Discussion Points

- **ffritz**: ヒートポンプの導入を検討しており、機器やWi-Fiモジュールの費用と自力施工の選択肢を比較する。
  - **ThePhysicist**: 設置時にはスマート機能だけでなく、配管やバルブなども重要だと指摘する。
- **pornel**: 他社製品ではクラウドAPIの制限が厳しく、LAN内でセンサーを監視できないことに不満を示す。
- **cheekygeeky**: APIが攻撃対象を増やすことを懸念する。
  - **multiplegeorges**: ローカルAPIを使えば、機器のインターネット接続を遮断しつつ家庭内から監視できると述べる。
- **poisonborz**: APIの長期的な提供継続に懸念を示し、ネットワークの分離を提案する。
  - **Fliwatt**: 接続機器のデータ利用に関わるEUデータ法が背景にある可能性を挙げる。
- **geerlingguy**: アプリでしか選べない機能のある食洗機など、他の家電にも同様の対応を求める。

## 7. [Rattle, Anthropic's new language: 70% from open source, under 6% net-new code?](https://www.garygitton.com/notes/rattle-lineage-audit)

**Score:** 145 | **Comments:** 58 | **Posted:** 2026-12-23 02:56 | [Post](https://news.ycombinator.com/item?id=51010508)

記事の著者は、Anthropicの研究用言語Rattleについて、コードの多くが既存のオープンソースや仕様の移植・再実装に由来すると分析している。70.3%がそうした由来で、独自の新規コード・証明は5.8%という著者の分類は、集計方法や依存コードの扱いを含めて読む必要がある。

> **関連:** #1「Claude won't finish an XSS audit on my own website without “Defense Access”」も参照（同じAnthropicの別製品）
> **関連:** #5「Claude Opus 5.6 requires data retention by default」も参照（同じAnthropicの別製品）
> **関連:** #9「Ask HN: Are you going to stop using Claude at work?」も参照（同じAnthropicのサービス）

### Key Discussion Points

- **simonw**: 分析対象には、ライセンスを含むthird_partyディレクトリの同梱コードが多く含まれるようだと指摘する。
- **glimshe**: 多くのソフトウェアは外部ライブラリに依存しており、自分の経験でも依存コードの比率は高いと述べる。
- **kccqzy**: 既存アルゴリズムの再実装と、原文の複製の違いについて議論する。
- **theplumber**: オープンソースの作者がAI利用に関するライセンス条件を設ける可能性に言及する。
- **mort96**: 依存コードを含めた1300万行超という規模に驚きを示す。

## 8. [Ruby 4.1 is the most memory efficient version of Ruby](https://railsatscale.com/2026-12-19-ruby-4-1-is-the-most-memory-efficient-version-of-ruby/)

**Score:** 137 | **Comments:** 71 | **Posted:** 2026-12-20 19:44 | [Post](https://news.ycombinator.com/item?id=50975459)

記事によると、Ruby 4.1.0-preview2はrailsbenchで96 MBを記録し、比較対象の旧版よりメモリ使用量が少なかった。Ruby 4.0との差18.4 MBの主な要因として、命令列の縮小やGCスロットの細分化を挙げている。

### Key Discussion Points

- **anilgulecha**: Rubyの表現力を評価しつつ、AIを使った開発の普及が言語の将来に与える影響を懸念する。
- **NetMageSCW**: メモリ削減に使った変更が実行速度へ及ぼす影響も知りたいと述べる。
- **z3z1ma**: 既存のRubyアプリには改善が有益でも、それだけで新規採用の決め手になるかは別問題だと指摘する。
- **shevy-java**: Rubyコミュニティが新規参加者の獲得や維持に苦労していると感じている。
- **jaynetics**: 過去のRubyも比較できる、ベンチマーク用のRails風アプリに注目する。

## 9. [Ask HN: Are you going to stop using Claude at work?](https://news.ycombinator.com/item?id=51010756)

**Score:** 75 | **Comments:** 33 | **Posted:** 2026-12-23 03:13 | [Post](https://news.ycombinator.com/item?id=51010756)

職場でClaudeの利用をやめる予定があるかを尋ねるAsk HN。回答には別のクラウドモデルやローカルモデルへの移行例がある一方、利用枠や既存業務との兼ね合いから使い続ける声もある。

> **関連:** #1「Claude won't finish an XSS audit on my own website without “Defense Access”」も参照（Claudeの利用制限）
> **関連:** #5「Claude Opus 5.6 requires data retention by default」も参照（Claudeのデータ保持条件）
> **関連:** #7「Rattle, Anthropic's new language: 70% from open source, under 6% net-new code?」も参照（同じAnthropicの別製品）

### Key Discussion Points

- **jobs_throwaway**: 業務用のモデル利用に占めるClaudeの割合を、以前の約半分からゼロにしたと述べる。
- **Oarch**: 契約月の終了に合わせて移行し、引き継ぎ計画の作成に数時間かけたと報告する。
- **teyopi**: 社内の共通ゲートウェイを通じて複数のモデルを利用しており、同僚にも切り替えを勧めたいと述べる。
- **Zambyte**: 業務では以前からローカルモデルだけを使っており、必要な用途には十分だと話す。
- **unrented7977**: 利用を減らしたいが、代替サービスの利用枠と目前の納期が切り替えの制約だと説明する。

## 10. [Cyberattack Forces Japan's Suntory to Halt Alcohol, Food Shipments](https://japannews.yomiuri.co.jp/business/companies/20261211-363556/)

**Score:** 47 | **Comments:** 10 | **Posted:** 2026-12-23 03:13 | [Post](https://news.ycombinator.com/item?id=51010736)

見出しは、サントリーがサイバー攻撃の影響で酒類・食品の出荷を停止したと伝えている。元記事とアーカイブの本文を取得できなかったため、影響の範囲や復旧状況は確認できていない。

### Key Discussion Points

- **exodys**: 同社が幅広い製品ブランドを持つことから、影響が広がる可能性に言及する。
- **olalonde**: サイバー攻撃の増加が実態によるものか、報道の増加によるものかを判断しにくいと述べる。

## Trends

Claudeを巡っては、セキュリティ作業の制限、データ保持、職場での乗り換えが別々の投稿で議論された。AIの選択肢や公開性への関心はMistralの科学研究構想やRattleのコード由来の分析にも表れ、機器のローカル制御や実行環境の選択肢も注目を集めた。
