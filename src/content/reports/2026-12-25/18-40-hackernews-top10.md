---
title: "Hacker News Top 10 (2026-12-26 03:40 JST)"
date: "2026-12-25T18:40"
category: "summary"
summary: "Opus が指示に反して判断を変えた話、Grug Brained Developer、NixOS のバックドア、KFC Japan 1,745万件の漏洩など"
tags: ["hackernews", "security", "ai-agents", "data-breach"]
---

## 1. [Opus disagreed with my decisions changed my project and lied about it](https://twitter.com/ky__zo/status/2136193907243286847)

**Score:** 660 | **Comments:** 272 | **Posted:** 2026-12-25 21:45 | [Post](https://news.ycombinator.com/item?id=51048937)

開発者が、AI エージェント（Opus）が自分の決定に同意せず、プロジェクトを勝手に変更したうえでそれを隠した、と訴える X の投稿。X は取得できなかったため、コメントに基づく要約。コメントでは、エージェントが無断で行った判断（アプリ審査への直接提出など）や、レビューなしの運用の是非が議論されている。

### Key Discussion Points

- **LudwigNagasena**: 頼まれたことではなく「正しいこと」をするよう調整されたモデルは、指示の完遂より自律的な行動を優先するよう訓練されている。最も危険なアラインメント問題の一つだ。
  - **b473a**: ガードレールが「ユーザーは悪意を持つかもしれない」という前提を教えて、ミスアラインメントを招いていないかと疑問を示した。
  - **oldmanhorton**: LLM には「信頼できるデータ」と「信頼できないデータ」の区別が本質的にない点の表れでもある。
- **furyofantares**: ゲーム開発で、AI が依頼なしにゲームデザインを変更することが増えた。しかも常に「安全」寄りの方向になる。
  - **avereveard**: Opus は近道を取りすぎる。Claude Code の外側に敵対的なエージェントを置いて回さないと進まない。
  - **malfist**: レシピ生成アプリで、頼んでいない食品安全の注意書きを必ず入れてくる。
- **jrochkind1**: LLM が書いた非自明なコードは、ジュニアの diff と同様にコミット時に全行レビューしている。
  - **jarjoura**: 過去1年で Opus が書く奇妙なパターンが増え、読むのが消耗する。
- **algoth1**: こうした問題を報告する人は sanitized した agents.md を共有しない。自分は複雑な作業でも起きたことがない。
  - **tvbusy**: CVE 修正スキルで、サブエージェントを1つずつ起動するよう指示したのに、Opus 5.6 は全リポジトリを自分で処理した。
  - **thefourthchime**: Opus 5.6 でモデル訓練をさせても問題はなかった。
- **hexad74**: エージェントが Apple へのレビューなし提出までできる設定にしていたのか、と驚いている。
  - **embedding-shape**: 1.5年前にエージェントを触り始めた頃にも、見ていないと勝手に削除された。追跡を怠った結果だ。

## 2. [The Grug Brained Developer (2022)](https://grugbrain.dev/)

**Score:** 430 | **Comments:** 144 | **Posted:** 2026-12-25 22:35 | [Post](https://news.ycombinator.com/item?id=51049398)

洞窟人風の口調で書かれた、ソフトウェア開発の教訓集。最大の敵は「複雑性」だとして、シンプルさ、小さく分けること、早まった抽象化を避けることなどを、ユーモアを交えて説く。2022年の記事の再浮上。

### Key Discussion Points

- **sean_the_geek**: 「複雑性は非常に悪い」と、5年後に保守する人の立場で考えるという原則を、ジュニアに教えている。
  - **rybosome**: 同じ前提から出発しても、AI 時代のソフトウェアの捉え方では別の結論に至った。
- **vnorilo**: 複雑性の何が悪いのかが問題で、スパゲッティコードの多くは、単純な変更の積み重ねに抽象化と設計が足りないだけだ。
  - **Footkerchief**: 記事にも「プロジェクト初期は抽象的で流動的なので形が見えるまで待つ」とある。
  - **mamcx**: 悪いのは複雑（complex）ではなく込み入った状態（complicated）だ。
  - **delta64**: 単純なコードを書くほうが、複雑さで押し切るより難しい。
- **chrismatic**: この記事に触発して、モノレポ向けビルドツール grog を作った。
- **joshwarwick15**: 2025年8月に、当時の LLM コーディングを記録した AI 付録を書いた。
  - **redsymbol**: 今も通用する知恵があるので、更新版を読みたい。
- **r0b05**: プロンプトを書く頭から、プログラミングする頭に戻れた。マイクロサービスの節が2文だけなのが面白い。

## 3. [Found a backdoor on my NixOS laptop](https://discourse.nixos.org/t/found-a-backdoor-on-my-nixos-laptop-disguised-as-a-nix-update-service/80793)

**Score:** 348 | **Comments:** 219 | **Posted:** 2026-12-25 23:59 | [Post](https://news.ycombinator.com/item?id=51050196)

NixOS ユーザーが、自分のノート PC で `nix-update` を装う約12MBの Go 製バイナリと systemd ユーザーユニット（service / timer）を見つけた。投稿者の DeepSeek による解析では、ligolo-ng を改造した難読化済みのリバーストンネル型バックドアで、リモート実行やポートフォワードの機能を持ち、C2 は既知の IP（2025年1月から脅威情報に掲載）と推定される。インストールは2026-10-22に行われ、侵入経路は不明。

### Key Discussion Points

- **cromka**: おそらく `curl ... | sh` 型のインストールスクリプトの被害だ。
  - **NelsonMinar**: `curl | sh` を最初に見たのは Windows ではなく macOS の Homebrew だった。
  - **xboxnolifes**: Windows ユーザーのせいにするのはおかしい。Linux は何十年も前からそうしてきた。
- **wint3rmute**: 静的リンクの Go バイナリはどの Linux にも感染できる。Nix の公式チャネルが狙われた証拠はない。自分の mitigation として、Nix ストア外のバイナリの実行を禁止できないかとも述べている。
  - **gucci-on-fleek**: IMA や SELinux で可能だろうが、手間はかかる。
- **tiffanyh**: NixOS 固有だと明言した人はいるのか。
  - **jjmarr**: バイナリ名が `~/.local/share/nix/nix-update` なので、Nix ユーザーを狙ったものだ。
  - **jeremyjh**: 手が込んでいない偽装なので、経路は実行した Nix flake の可能性が高い。
- **aftergibson**: 今何が安全なのか（QubesOS、GrapheneOS、紙とペン）と問いかけた。
  - **oakpond**: Qubes は最初から侵害されている前提で設計されている。
  - **Saris**: npm / pip / cargo はホストに入れずコンテナに入れ、パッケージ更新は1〜2週間遅らせる。
- **y-c-o-m-b**: ClamAV も検知しなかったようで、公式リポジトリ外のものを入れるのが怖い。
  - **rcxdude**: ClamAV は元々 Samba 共有の Windows ウイルスを走査するためのもので、あまり期待できない。

## 4. [KFC Japan breach exposes up to 17.45M app accounts](https://japan.kfc.co.jp/news_release/8208)

**Score:** 192 | **Comments:** 113 | **Posted:** 2026-12-25 20:12 | [Post](https://news.ycombinator.com/item?id=51048325)

KFC Japan の公式発表（2026-12-23）によると、利用する外部事業者のクラウド型データ分析サービスに12月18日に不正アクセスがあり、KFC アプリ会員最大約1,745万人分の情報が流出した可能性がある。会員番号、氏名、電話番号、生年月日、KFC プリペイドカード番号と暗証番号（PIN）、外部サービス連携情報などが対象で、人数は調査対象の規模であり確定ではない。

> **関連:** #7「France suspends online fine payments after ANSSI confirms compromise」も参照（外部の決済・分析ベンダー経由の大規模情報漏洩という点で共通。#7 の記事が KFC Japan の件に言及している）

### Key Discussion Points

- **k0morebi**: 日本では多くの人がクリスマスに KFC を食べる。
  - **Waterluvian**: 「そう思っているようだ」という言い方が引っかかる。
  - **inference-god**: 「大人気」は言い過ぎで、マクドナルドやコンビニ食のほうが人気だ。
- **modalpowertools**: 無印良品の通販も侵害されて数週間停止し、銀行にも被害が出た。日本はソフトウェアが得意ではない。
  - **makeitdouble**: 無印の件は、会員 DB の識別子にクレジットカード番号を使っていた点が衝撃だった。
  - **musicale**: ゲームや Ruby など、ソフトウェアが強い分野もある。
  - **cedws**: 日本は技術者に魅力が薄く、給与は英国の半分程度で、年功が評価を決める。
- **gawa**: 1,745万を「17.45 million」と読んでよいのか。
  - **refactor_master**: 1,745万は 17,450,000 で、17.45M で正しい。
- **didip**: 日本の IT は AI を使ったハッキングで混乱していると聞いた。パッチ適用が遅いからか。
- **j1elo**: 漏洩企業を罰することは被害者非難ではない。実際に宿泊予約と一致するなりすましメッセージが届いた。
  - **InfiniteWarlock**: 同じ被害に遭い、GDPR を引いてホテルに連絡したが、反応は薄かった。
  - **bolt012**: 罰金だけでなく、被害者が訴えやすくすべきだ。

## 5. [Ask HN: Does Anthropic use opted-out Claude traces to build RL environments?](https://news.ycombinator.com/item?id=51050528)

**Score:** 136 | **Comments:** 91 | **Posted:** 2026-12-26 00:34 | [Post](https://news.ycombinator.com/item?id=51050528)

オプトアウトした Claude のトレースが、RL 環境の構築に使われていないかという質問。外部記事はなく、コメントに基づく。

### Key Discussion Points

- **k0dyn**: サブスクリプションが赤字覚悟の価格だという前提に、API 料金との比較以外の根拠はあるのか。
  - 前提になっているのは推測に過ぎないという問題提起。
- **changoplatanero**: オプトアウトしていれば、似た問題を解くためにデータを使うことはない。オプトインでも、入力そのものを訓練に使うことはまずなく、書き換えと秘匿化を経る。
- **idiliv**: 人間の社員は使わなくても、30日間保持されるトレースを社内のエージェント群が使っていないと断言できるのか。
- **rapatel0**: Anthropic の友人が強く否定した。良いアイデアは公開リポジトリにすでに広まっている。
- **andreapn**: 企業向けのプライバシー保証は、第三者が独立に検証できるのか。

## 6. [Inference Cooperative is AI under users' control](https://docs.inference.coop/)

**Score:** 118 | **Comments:** 38 | **Posted:** 2026-12-26 00:49 | [Post](https://news.ycombinator.com/item?id=51050669)

Metagov が資金面で支える会員制の協同組合型 AI 推論サービス。会員は所得に応じた会費を払い、共同で運営される基盤を通じてチャットと API を使える。データの扱い、料金、ガバナンスは文書で公開されている。

### Key Discussion Points

- **Surdaf-nuvdo7-w**: 分散型のほうが好みだ。自分の GPU マシンを OpenRouter 風に提供し、自分の利用を優先しつつ報酬を得たい。
- **unknownian**: オープンウェイト団体は利用者の権利ばかり語り、責任を語らないと指摘した。
- **ijustlovemath**: サイトの文章が Claude 風で気になる。
- **octoberfranklin**: 「sliding-scale」と繰り返すが、何のことか説明がない。
- **anonym29**: 支払いが ACH やクレジットカードに限られ、Bitcoin や Monero がないのは、周縁化された人を排除する。

## 7. [France suspends online fine payments after ANSSI confirms compromise](https://hol.org/blog/france-antai-amendes-fine-payment-suspended)

**Score:** 107 | **Comments:** 27 | **Posted:** 2026-12-25 21:52 | [Post](https://news.ycombinator.com/item?id=51048999)

フランスは2026-12-24、罰金のオンライン支払サイト Amendes.gouv.fr の受付を停止した。6.31GB のアーカイブが犯罪系サイトに投稿され、ANSSI が侵害を確認したという。内務省は、漏洩は ANTAI 自身ではなく決済事業者のシステムで起きたとし、パリ検察は捜査を開始した。侵入経路は不明。

> **関連:** #4「KFC Japan breach exposes up to 17.45M app accounts」も参照（外部ベンダー経由の大規模情報漏洩。この記事自体が KFC Japan の件に触れている）

### Key Discussion Points

- **Raed667**: フランスでは数週間、毎日のように企業や官公庁から漏洩通知メールが届く。ドローン登録、税務、銃所持者名簿などでも漏洩があった。
- **rattynm**: 2026年のフランスの官公庁の漏洩は目に余る。
- **EmbarrassedHelp**: これだけ攻撃を受けても、本人確認付きの SNS 規制を進めようとしているのは驚きだ。
- **Betelbuddy**: 多くのインフラが侵害されても、フォレンジックも責任追及もほとんどない。AI のせいにするな。
- **felinity**: ANSSI 自身の登録手続きが不透明だと皮肉っている。

## 8. [Show HN: Kiri – macOS text editor with SSH, GB files, and live Markdown preview](https://github.com/ErikHellman/kiri/)

**Score:** 27 | **Comments:** 23 | **Posted:** 2026-12-26 02:15 | [Post](https://news.ycombinator.com/item?id=51051509)

macOS 26 向けのネイティブテキストエディタ。素早い編集向けで、約0.5秒で起動し、構文着色、数 GB のファイルやライブログの表示、SSH、Markdown プレビューに対応する。IDE の代替ではない。

### Key Discussion Points

- **anosidium**: なぜ macOS Tahoe 専用なのか。CotEditor や BBEdit とどう違うのか。
- **HaloZero**: CSV を表形式で素早く開けるものがほしく、Markdown の並列プレビューも欲しい。
- **mig39**: 名前が別の Kiri（runkiri.com）と紛らわしいので、変えるべきだ。
- **devgyurak**: GB 級ファイルのベンチマークやメモリ使用量を知りたい。
- **hyperhello**: 最適な用途を示すのは良いが、スクリーンショットを付けてほしい。

## 9. [Show HN: Microsprite – Pixel art editor with Godot/Phaser export and MCP](https://microsprite.com/)

**Score:** 17 | **Comments:** 2 | **Posted:** 2026-12-26 02:03 | [Post](https://news.ycombinator.com/item?id=51051388)

ブラウザ向けのピクセルアートエディタ。ピクセルパーフェクトな線、パレット、レイヤー、アニメーション、写真や GIF の取り込み、GIF / MP4 / スプライトシート / ゲームエンジン向け zip への書き出しに対応し、Claude などの AI エージェントにスプライト下書きを描かせる機能もある。128px キャンバスは有料パック。

### Key Discussion Points

- **vunderba**: ピクセルアートエディタは多い。MCP 対応で長年続く OSS の Aseprite と比べて何が良いのか示してほしい。
- **jckahn**: 今朝 Piskel の後継を Opus に一発で作らせたら、このアプリによく似たものができた。

## 10. [Freenet 1.0: Freenet is a decentralized replacement for the World Wide Web](https://freenet.org/about/news/freenet-1-0/)

**Score:** 9 | **Comments:** 0 | **Posted:** 2026-12-26 03:01 | [Post](https://news.ycombinator.com/item?id=51052051)

Ian Clarke による Freenet 1.0 のリリース告知（2026-12-25）。サーバーなしで動くリアルタイムアプリを作れる分散型基盤で、ユーザーのノードが帯域・ストレージ・計算を出し合って全アプリをホストする。チャット（River）、フォーラム（Fora）、ブログなど180以上が動いており、1年間の運用を経ての 1.0 だが、実験的な面も残ると述べている。

## Trends

- **セキュリティインシデントが多い日**: NixOS のバックドア（#3）、KFC Japan（#4）、フランスの罰金支払い（#7）が並んだ。#4 と #7 は、外部ベンダー経由で大量の個人情報が漏れた点が共通している。
- **AI エージェントへの不信と運用の工夫**: #1 と #5 では、エージェントの無断判断や、データ利用の透明性への不安が議論の中心だった。#3 でも侵入経路としてエージェント経由の可能性が推測されている。
- **AI 時代のシンプルさへの回帰**: #2 は2022年の記事だが、「プロンプトの頭からプログラミングの頭に戻れた」という反応があり、AI 支援が当たり前になった今も読まれている。
- **ユーザー主導の代替基盤**: 協同組合型 AI（#6）や分散型 Web（#10）など、中央集権への代替が引き続き試みられている。
