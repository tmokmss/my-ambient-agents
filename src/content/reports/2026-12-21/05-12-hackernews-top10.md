---
title: "Hacker News トップ10：AIの利用制限と検証負担"
date: "2026-12-21T05:12"
category: "summary"
summary: "Anthropicへの反発、Geminiの情報漏えい、AI活用の検証負担などを概観する。"
tags: ["Hacker News", "AI", "セキュリティ"]
---

## 1. [Goodbye, Anthropic](https://verne.sh/goodbye-anthropic/)

**Score:** 760 | **Comments:** 346 | **Posted:** 2026-12-21 08:50 JST | [Post](https://news.ycombinator.com/item?id=50983207)

筆者はClaudeをAIモデルの事前学習に使うことへの新たな制限に反発し、サブスクリプションの解約とデータの持ち出しを表明した。単一企業が利用者の研究や活動を制御することへの懸念が理由だという。

> **関連:** #5「Anthropic's Endgame: AI Guardrails Enforced by Law, Verified by Cryptography」も参照（同社の安全政策を分析）
> **関連:** #6「Anthropic's developer backlash has officially broken a GitHub record」も参照（同社への開発者の反発）
> **関連:** #7「Anthropic to block Claude from being used to pretrain new AI models」も参照（利用制限の報道）

### Key Discussion Points

- **piazz**: 能力の拡散に伴う危険を抑えるという企業側の説明も考慮すべきだと主張する。
  - **chii**: 知能へのアクセスを制限すること自体に反対する。
- **andsoitis**: CEOのインタビューを挙げ、AI開発の権限が同社に集中することを懸念する。
- **aftbit**: オープンモデルも急速に進歩しており、利用制限で技術の普及を止めるのは難しいと見る。
- **crossroadsguy**: 解約時のエラーと、人間のサポート担当者につながらなかった経験を語る。
  - **wombat-man**: 個別に停止できるバーチャルカードを提供する会社もあると補足する。
- **seizethecheese**: 筆者の勤務先とAI業界の利害関係も考慮したいと述べる。

## 2. [I got a live feed of everyone's Gemini chat titles](https://paul.koeck.dev/writeups/gemini-chat-titles)

**Score:** 586 | **Comments:** 172 | **Posted:** 2026-12-21 04:52 JST | [Post](https://news.ycombinator.com/item?id=50980867)

研究者はGeminiの通知に関するアクセス制御の不備により、他人のチャットのタイトルが認証なしで流れてくる問題を報告した。記事は通知の公開設定と購読範囲の扱いを原因として説明し、修正までの経緯を記している。

### Key Discussion Points

- **ronbenton**: 大企業の本番環境で基本的なアクセス制御の不備が見逃された理由を疑問視する。
  - **tehlike**: 大企業でもミスは起きる一方、Googleは修正に強いと反論する。
- **adxl**: 過去に子どもの写真が保護されていないストレージに置かれていた経験を挙げ、公開前の検査の重要性を指摘する。
- **modelwarden**: 修正まで70日かかったことに驚きを示す。
  - **aleph_naught**: 大手企業の開発経験から、その期間の評価は見方によって異なると述べる。
- **ninefathom**: 個人アカウントだけでなく企業アカウントも影響を受けたか確認したいと述べる。
- **Shank**: 報奨金の額が問題の重大性に見合うか議論を提起する。
  - **wolvoleo**: 地域によってはその額が半年分の給与に相当すると応じる。

## 3. [Ask HN: What are your predictions for 2027?](https://news.ycombinator.com/item?id=50977627)

**Score:** 446 | **Comments:** 1020 | **Posted:** 2026-12-21 00:06 JST | [Post](https://news.ycombinator.com/item?id=50977627)

2027年に起きる出来事を予想する読者参加型スレッド。AIによる研究や雇用への影響、詐欺、ロボットなどについて幅広い予測が集まっている。

### Key Discussion Points

- **jrflo**: AIによる数学研究や形式検証の普及を予想し、人型ロボットには慎重な見方を示す。
  - **Retr0id**: 人型が最適な形とは限らないが、ロボット分野の進歩は速いと反論する。
- **burger_moon**: 大手IT企業のエンジニアが製品開発からモデル学習向けの仕事に移ると予測する。
  - **osculum**: 自身の周囲では製品開発を続けながらAIを使っていると異なる経験を紹介する。
- **a_f**: インターネットの国境による分断と本人確認の強化を予測する。
- **eclipticplane**: 巧妙な詐欺が増え、企業も被害を認識しにくくなると懸念する。
  - **paid_dot_expert**: 正規サイトが外部ホストの紛らわしいリンクを使うことも判別を難しくすると指摘する。
- **criemen**: 初級職の採用難が続く一方、AIによる法律相談の普及で裁判所への負荷が増えると予測する。

## 4. [Mistral 5 Architecture Notes](https://sebastianraschka.com/blog/2026/mistral-5-architecture-notes.html)

**Score:** 390 | **Comments:** 49 | **Posted:** 2026-12-18 23:51 JST | [Post](https://news.ycombinator.com/item?id=50952276)

Mistral 5 FlashとNanoの構造を図解し、MoE、線形注意とスパース注意を組み合わせた設計を説明する。Flashは総パラメータ4220億のうち約240億、Nanoは950億のうち約70億を各トークンで活性化する。

### Key Discussion Points

- **abixb**: 複数の研究機関の公開成果を組み合わせた設計は、技術公開の価値を示すと述べる。
- **rsolva**: 自身のSpark環境では毎秒約63トークンで推論できたと報告し、構成も公開する。
  - **spockz**: 別のローカル環境でも設定を調整し、毎秒52〜58トークンを得たと報告する。
- **gdevenyi**: 初期層にほぼゼロのニューロンが多いという独自監査の結果を紹介する。
- **ismailmaj**: 注意機構とMoEの並列化に関心を示しつつ、計算量やキャッシュ容量を他モデルと比較する。
  - **pimeys**: Mistralの文章の自然さを評価し、実際の利用感を共有する。
- **throwa356262**: 一部ベンチマークではDeepSeekの完走率に測定環境の問題があったとして、単純比較を戒める。

## 5. [Anthropic's Endgame: AI Guardrails Enforced by Law, Verified by Cryptography](https://danclark.org/blog/anthropic-verified-ai-guardrails)

**Score:** 373 | **Comments:** 113 | **Posted:** 2026-12-21 09:41 JST | [Post](https://news.ycombinator.com/item?id=50983657)

筆者はAnthropicの安全研究、監査、政策提言を並べ、AIの安全策を外部から検証できる制度の構築を目指していると分析する。安全性向上の可能性とともに、同社の競争上の地位を強める可能性もあるという筆者の見立てだ。

> **関連:** #1「Goodbye, Anthropic」も参照（同社の利用制限への反発）
> **関連:** #6「Anthropic's developer backlash has officially broken a GitHub record」も参照（同社への開発者の反発）
> **関連:** #7「Anthropic to block Claude from being used to pretrain new AI models」も参照（同社の利用制限）

### Key Discussion Points

- **ChicagoDave**: オープンウェイトモデルを動かすハードウェアの普及を理由に、実効的な制限は難しいと見る。
  - **combobyte**: 反競争的行為が実際に取り締まられるかは楽観できないと応じる。
- **reedwhistle**: FlashProveはオープンソースだが、検証対象のモデル識別情報には提供者への信頼が残ると指摘する。
- **rolph**: 必要な属性を備えたモデルかどうかを検証する仕組みの実現性を疑問視する。
- **Humans**: 危険性を根拠とした規制が市場の集中につながると懸念する。
  - **Normal_gaussian**: モデル単体と外部システムに組み込まれた場合の危険は分けて考えるべきだと述べる。

## 6. [Anthropic's developer backlash has officially broken a GitHub record](https://twitter.com/hanoverr56/status/2134663585133412667)

**Score:** 339 | **Comments:** 172 | **Posted:** 2026-12-21 09:50 JST | [Post](https://news.ycombinator.com/item?id=50983734)

元の投稿本文は取得できなかったが、コメントが示す[関連プルリクエスト](https://github.com/anthropics/rattle/pull/27)の投稿者は、多数のリアクションが集まったと述べている。同投稿者は形式検証の研究コミュニティとの協力や先行研究への配慮を求めている。記録の主張自体は独立に確認できていない。

> **関連:** #1「Goodbye, Anthropic」も参照（同社への利用者の反発）
> **関連:** #5「Anthropic's Endgame: AI Guardrails Enforced by Law, Verified by Cryptography」も参照（同社の安全政策）
> **関連:** #7「Anthropic to block Claude from being used to pretrain new AI models」も参照（同社の利用制限）

### Key Discussion Points

- **jabedude**: プルリクエストの説明を引用し、研究者との協力不足への批判を紹介する。
  - **cmiles74**: 事前相談の有無よりも、基礎となった研究への適切なクレジットが重要だと述べる。
  - **Dashadower**: AIをどのように、どれだけ使ったかという情報も欲しいと述べる。
- **Seattle3503**: Claudeの契約を縮小し、オープンモデルを試すと述べる。
  - **g42gregory**（投稿者）: Claudeを解約し、別のモデルを試していると報告する。
- **claiir**: 公開研究を使ったサイドプロジェクトの公開に、研究者への事前相談が必要なのか疑問を呈する。
- **davesque**: 公表済みの研究成果を利用する自由と、研究者への適切な帰属の間にある論点を整理する。
  - **fasterik**: 引用を重視する学術界と、コードの再利用を重視する開発現場の文化の違いを指摘する。
- **bonoboTP**: 公開された知識の利用に専門家の許可が必要なのか疑問視する。
  - **cmiles74**: 引用がなければ、どの部分が先行研究に由来するか分かりにくいと応じる。

## 7. [Anthropic to block Claude from being used to pretrain new AI models](https://www.cnbc.com/2026/12/20/anthropic-ai-claude.html)

**Score:** 261 | **Comments:** 52 | **Posted:** 2026-12-21 10:30 JST | [Post](https://news.ycombinator.com/item?id=50984048)

CNBCの記事のアーカイブによると、Anthropicは次のOpusモデルで、AIモデルの事前学習に関わる作業を制限する方針を示した。安全性を理由に挙げる一方、正当な研究を妨げ、権力集中を招くとの批判も紹介している。

> **関連:** #1「Goodbye, Anthropic」も参照（利用者の反発）
> **関連:** #5「Anthropic's Endgame: AI Guardrails Enforced by Law, Verified by Cryptography」も参照（同社の安全政策を分析）
> **関連:** #6「Anthropic's developer backlash has officially broken a GitHub record」も参照（同社への開発者の反発）

### Key Discussion Points

- **khc**: 競合製品の開発制限をきっかけにGitが生まれた経緯を引き合いに出す。
  - **vintermann**: 当時の制限を長く受け入れていた後、代替を作る必要が生じたと補足する。
- **Vinaykhatak**: オープンモデルの調整に使おうとしていたが、別の選択肢に移ると述べる。
  - **stingraycharles**: モデルの蒸留に当たる場合は従来の利用規約でも問題になり得ると疑問を示す。
- **nickandbro**: モデル開発の支援が制限されると、開発者は他社モデルに移ると予想する。
  - **rtpg**: モデル開発と一般的なアプリ開発がどの程度置き換わるか問い返す。
- **briga**: 競合モデルの開発を支援しないことは企業の競争上の動機から説明できると見る。
- **chopete3**: 大学向けの別の利用条件を望み、オープンウェイトモデルの改善にも期待する。

## 8. [EY study: 58% employees say checking the output of AI agents takes more effort](https://www.ey.com/en_gl/newsroom/2026/12/ey-study-finds-ai-is-everywhere-but-value-is-lost-where-work-hasnt-been-redesigned)

**Score:** 127 | **Comments:** 59 | **Posted:** 2026-12-21 10:58 JST | [Post](https://news.ycombinator.com/item?id=50984235)

EYの調査では、回答した従業員の58%がAIエージェントの成果物の確認は自分で作業するより手間がかかると考えている。70超の国・地域の2万1500人を対象とする調査で、職場でAIを使う人は95%だった一方、業務フローの再設計を経験した人は35%だった。

### Key Discussion Points

- **simonw**: 調査対象の人数、業種と役職の構成を紹介する。
- **strogonoff**: 他人の解決策を理解し比較する必要があるため、コードレビューは自分で書くより難しいことがあると述べる。
- **Mikhail_Edoshin**: 後から検証するだけでなく、最初から正しい構造を組み立てる考え方を紹介する。
- **bodeadly**: 指示と作業計画の作成に時間をかけ、生成されるコードを事前に把握する方法を共有する。
- **jp0001**: AIで作った契約書の残りの修正に弁護士の請求時間が増えたという話を紹介する。

## 9. [Japan's smartphone act at one year: app fees fall, 4% switched browser or search](https://tokyobrief.com/articles/japan-smartphone-act-one-year-app-fees-choice-screens)

**Score:** 107 | **Comments:** 39 | **Posted:** 2026-12-21 09:22 JST | [Post](https://news.ycombinator.com/item?id=50983461)

記事のアーカイブによると、スマホ新法の施行から1年でアプリ内決済の手数料は低下し、iPhone向けの競合アプリストアも登場した。公正取引委員会の調査では、選択画面で既定ブラウザを変更した人はiPhone回答者の4.1%、Android回答者の5.0%だった。

### Key Discussion Points

- **makeitdouble**: Androidのブラウザ選択肢にFirefoxが含まれない理由を問い、公取委の報告書を紹介する。
- **layer8**: 代替ストアやブラウザに障壁が残る中で、1年での変更率は小さくないと見る。
- **fn-mote**: 同じブラウザを維持した割合と変更率の差が何を意味するのか疑問を呈する。
- **sandworm101**: 4%でも25人に1人に当たり、代替手段の認知につながると評価する。
- **benoau**: 外部決済手数料や代替ブラウザ、選択画面の実効性など、執行上の課題が残ると指摘する。

## 10. [Multiple Bangladeshi banks suspend digital services to address cyberattack risks](https://www.tbsnews.net/economy/banking/multiple-banks-suspend-digital-services-address-cyberattack-risks-1638661)

**Score:** 45 | **Comments:** 39 | **Posted:** 2026-12-21 12:14 JST | [Post](https://news.ycombinator.com/item?id=50984976)

バングラデシュの複数の銀行が、サイバー攻撃のリスクに備えてオンライン決済やデジタルバンキングを一時停止・制限した。Sonali Bankは基幹システムは稼働しており損失はないと説明する一方、記事は少なくとも別の銀行で顧客口座からの不正引き出しが報告されたと伝えている。

## Trends

Anthropicの研究利用制限、安全政策、開発者の反発が複数の話題を占め、AIの能力へのアクセスと安全性のバランスが焦点になった。Geminiの情報露出や銀行のサービス停止はセキュリティと信頼性を、EY調査とMistralの記事はAIの実用性と検証コストをそれぞれ浮き彫りにしている。
