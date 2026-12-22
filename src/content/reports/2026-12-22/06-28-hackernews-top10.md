---
title: "Hacker News トップ10 (2026-12-22 15:28 JST)"
date: "2026-12-22T06:28"
category: "summary"
summary: "Opus 5.6 の研究系セーフガード強化への反発が上位を席巻。DeepSeek/Kimi など安価なオープンモデルや Pi Roam も話題"
tags: ["hackernews", "ai", "anthropic", "open-models"]
---

## 1. ["I can't give you that tokenizer"](https://claude.ai/share/0d902ed2-54a7-4197-9558-4317fb8ca8b1)

**Score:** 1576 | **Comments:** 474 | **Posted:** 2026-12-22 08:34 | [Post](https://news.ycombinator.com/item?id=50999227)

Claude との共有会話で、トークナイザ作成の依頼が Anthropic の新しい研究系セーフガードにより拒否されたことを示す投稿。共有ページは JS 描画で本文を取得できなかったため、コメントから推測した要約。Anthropic は次の Opus から LLM の事前学習データ、トークナイザ、アーキテクチャ、オプティマイザ、スケーリングに関する作業をブロックすると発表済みとのこと。

> **関連:** #2「Opus 5.6 and Sonnet 5.6」も参照（同一製品・同一セーフガードの話題）
> **関連:** #8「Anthropic and Opus 5.6 safeguards block researching your own family tree」も参照（同一セーフガードの誤検知事例）
> **関連:** #10「Claude won't finish an XSS audit on my own website without "Defense Access"」も参照（同一セーフガードの誤検知事例）

### Key Discussion Points

- **dantillberg**: 倫理論は置いても、ソフトウェア開発者には信頼できる道具が必要で、こうした突然の制限は信頼性を損なうと指摘。
  - **mrheosuper**: 「3モデル・2ベンダー・うち1つはオープンモデル」の3-2-1 構成を常に用意すべきと提案。
  - **thefourthchime**: モデル学習の作業が増えており ANT のモデルはもう使えない。代わりに Astra や Neon を使うとのこと。
- **keybrd-intrrpt**: 「次の Opus から事前学習データ、トークナイザ、アーキテクチャ、オプティマイザ、スケーリングの作業をブロックする」という Anthropic の公式文言（2026-12-18 公開）を引用。
  - **troymc**: 「オプティマイザ」の定義が曖昧で、シンプレックス法のような線形計画も該当しうるのではと疑問を呈した。
- **cschmidt**: トークナイゼーション研究者の立場から、BPE 以降に大きな改善はなく「大きな compute multiplier」とは言い難いと述べる。例外は非公開で BPE ではない Claude のトークナイザだという。
  - **anon373839**: 「compute multiplier」は造語で、CS では単に「最適化」と呼ばれるものだと批判。
- **iotage**: 業務ソフトの要件管理で、ユーザーと Claude の会話記録を保存する処理まで拒否されるようになり、影響は ML 分野に限らないと報告。
  - **thenewnewguy**: 記録の保存にモデル呼び出しは不要で、直接ダンプすればよいのではと指摘。
- **mastazi**: 自社インフラへの攻撃手法の説明を Codex と Claude の両方に断られた一方、攻撃者はオープンウェイトモデルを自由に使っており非対称だと述べる。
  - **varenc**: 自分のインフラでも悪用された具体的な手口の説明は拒否されるが、修正・対処は手伝ってくれたと補足。

## 2. [Opus 5.6 and Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)

**Score:** 1110 | **Comments:** 1246 | **Posted:** 2026-12-22 04:36 | [Post](https://news.ycombinator.com/item?id=50995718)

Anthropic が Opus 5.6 と Sonnet 5.6 を発表。価格は据え置きで、視覚・空間認識が大きく向上し、シミュレーション、可視化、フロントエンド、3D モデル生成が強化された。Sonnet 5.6 は Free プランの新デフォルトになり、年末年始は利用上限が最大2倍になる。一方、リスクの高い領域には強力なセーフガードが導入されている。

> **関連:** #1「"I can't give you that tokenizer"」も参照（同一製品のセーフガードによる拒否事例）
> **関連:** #7「Claude 5.6 Sonnet and Opus, provided Anthropic will let them work for you」も参照（同一モデルのレビュー記事）

### Key Discussion Points

- **Xcelerate**: Opus 5.6 に数学の問題を2件（busy beaver の停止性、Shannon エントロピーと Kolmogorov 複雑性）投げたが、どちらもすぐに拒否されたと報告。
  - **olladecarne**: 庭の設計や育てる木の相談が生物研究として検出されたと報告。
  - **deepsquirrelnet**: 音声認識モデルの学習中に `[frontier_llm]` で即拒否され、乗り換えを決めたという。
- **m_a_g**: 「偽陽性を許容しても悪用リスクは避ける」という Anthropic の方針をあえて擁護する立場。
  - **Eji1700**: 自由な利用という主張にはやや的外れなものもあり、方針自体は理解できるとの意見。
  - **Chance-Device**: 隠された危険な知識は結局いずれ発見されるので、秘匿に頼る安全策は限界があると反論。
- **kiwipodptak**: タンパク質折りたたみの ML 研究ではガードレールにほぼ当たらなかったが、「何かがおかしい」と感じた経験を共有。
  - **randomaccountpe**: ヒューリスティックなアルゴリズム探索でも、答えを出そうとすらしない場面が半分ほどあったと同意。
- **anotherpaul**: 数週間前から生物学分野でのトリガーが増えたのは今回のリリース準備だったと推測。Sonnet でも拒否されるようになったとのこと。
  - **gwd**: セキュリティ強化の仕事で CVP（認定プログラム）アクセスを申請したところ、ほぼ即座に承認されたと報告。
- **virtualritz**: Opus 5.5 の月額200ユーロのプランから、設計・レビューを Astra 6.3、実装を DeepSeek Flash 4.1 に切り替えたと報告。
  - **Rodmine**: Astra も DeepSeek Flash に置き換えればさらに良い結果になると助言。

## 3. [Pi Roam](https://pi.dev/roam)

**Score:** 770 | **Comments:** 218 | **Posted:** 2026-12-22 02:05 | [Post](https://news.ycombinator.com/item?id=50993391)

Pi（エージェントハーネス）の作者らによる Pi Roam（アルファ版）は、Pi CLI の柔軟性をデスクトップとブラウザへ広げるものだ。コーディングアプリを標準搭載し、共有カレンダーや子どもと作るゲームなど、複数人で使うエージェントアプリを構築できる。共有状態、権限（Viewer〜Admin）、エージェントハーネスをプリミティブとして提供する。

### Key Discussion Points

- **crumpled**: 少人数の組織で AI ワークフローを多用しているが、開発速度が速く、同じコードベースでの協業が難しいと悩みを共有。
  - **yoz**: まさに Pi Roam が解こうとする問題で、分散・永続・マルチユーザーのアプリ用プリミティブを備えると回答。
  - **hgoel**: あらゆる流行を追うと、デスクトップのカスタマイズ沼のように実作業が進まなくなると警鐘を鳴らす。
- **hidelooktropic**: ページを読んでも何のツールか分からず、キーボードやマウスを操作するものかと質問。
  - **the_mitsuhiko**（Earendil の Armin と名乗る）: 自分用に作り変えられる個人向けエージェントハーネス UI で、最初はコーディングエージェントとして始まると説明。
  - **cobolcomesback**: Claude デスクトップアプリに対する Pi のような位置づけに見えるが、LP は分かりにくいと感想。
- **saagarjha**: Mac アプリではなく Pi 側の API や インターフェースとして提供してほしかったと要望。
  - **badlogic**: 従来の Pi では不可能で、既存拡張を壊さないために Pi Roam は白紙から作ったと回答。
- **orangeisthe**: Pi は好きだが、何が新しいのか説明が足りないと指摘。
  - **mcrk**: ありあわせで公開する、バイブコーディングの副作用ではと批判。
- **yoz**: Roam は単なる Pi のデスクトップクライアントではなく、永続的なマルチユーザーアプリの実行基盤だと評価。

## 4. [Upload your agent logs to accelerate open-source LLM research](https://commontraces.org/)

**Score:** 626 | **Comments:** 234 | **Posted:** 2026-12-22 09:09 | [Post](https://news.ycombinator.com/item?id=50996047)

commontraces は、実際のコーディングエージェントのセッションログを CC0（パブリックドメイン）で集め、誰でも無料で使える形で公開する取り組み。クローズドなラボが自社製品から大量の実セッションを得ているのに対し、オープンソース側にはほぼ無いというギャップを埋めるのが狙い。アップロード用 CLI は鍵や個人情報をローカルで墨消しし、匿名投稿もできる。

### Key Discussion Points

- **woctordho**: 暗号化された思考トレースも全て保存すべきだと主張。解読できなくても長さが RL の信号になるという。
  - **mathisfun123**: 今日でも復号できる方法があるという主張に対し、具体的な方法を示せと反論。
- **jrflo**: 閉じたモデルは本物の推論トレースをもう見せず、蒸留で効くのはトークン単位の生出力だと指摘。
  - **stygiansonic**: 複数ターンで本物の推論ブロックは暗号化されて送られ、サーバー側で復号される仕組みだと補足。
  - **segmondy**: 失敗から回復する長期の複数ステップのデータは、他モデルの学習に非常に有用だと述べる。
- **gekoxyz**: ユーザーデータの大半は価値が低く、価値があるものは機微な情報の可能性が高いという二重の問題を指摘。
  - **AuthAuth**: 質問の傾向からモデルの弱点を評価して追加学習できるので、無価値ではないと反論。
  - **andoando**: 実際に書き出してみると、無関係な話題の混入やファイル名の漏洩があり、プライバシーが最大の問題だと報告。
- **lxe**: 推論最適化の現場では誰もが同じ手順を繰り返しており、要約だけのトレースからも手法を導出できると述べる。
  - **josephg**: 調査後にレポートを書かせ、他のエージェントに引き継ぐと文脈負荷を減らせると共有。
- **joeyagreco**: 「Anthropic に全用途を許す義務はない」という意見に対し、Chrome が競合サイトの読み込みを拒否したら許されるのかと反問。
  - **adventured**: 状況は同一ではなく、市場で独占的な地位にある事業者ほど責任が重いと述べる。

## 5. [Kimi K3.2 Flash](https://www.kimi.ai/blog/kimi-k3-2-flash)

**Score:** 396 | **Comments:** 91 | **Posted:** 2026-12-22 11:10 | [Post](https://news.ycombinator.com/item?id=51000756)

Moonshot の Kimi が、速度とコスト効率を重視した初の Flash モデルを発表した。1M コンテキストと画像・動画入力に対応し、コーディングや推論、エージェント用途で強いとしている。ただし K3.1 Pro より難しいタスクでは劣り、他のフロンティアモデルとの差も残ると自認している。API とオープンウェイトは数週間以内に公開予定で、Huawei Ascend などの国産チップ向けにも最適化されている。

> **関連:** #6「DeepSeek prices may be causing Anthropic to influence government regulations」も参照（安価なオープンモデルと Anthropic の関係を論じる話題）

### Key Discussion Points

- **_aavaa_**: DeepSeek の2倍超の価格でキャッシュ書き込み課金もあり、性能はほぼ同等以下。自分のハードで動かせないなら選ぶ理由が分からないと疑問。
  - **abalashov**: ベンチマークは信じすぎないでほしく、Opus 級の仕事では Kimi を使い高い料金も払っているという個人的体験を共有。
  - **akutlay**: ベンチマーク上はほぼ常に V4.1 Flash を上回っており、実使用に基づく判断ではないだろうと反論。
- **coffeefirst**: Kagi Assistant で Kimi 2.5 が良かったのに消えてしまった。小型モデルへの回帰を歓迎すると述べる。
  - **treetalker**: Kagi は新版が出ると非 SOTA モデルを外してしまう点が不満。
- **haolez**: 記事にサイズが書かれていないと指摘。
  - **segmondy**: DeepSeek と同程度の性能帯なので、合計約500GB（VRAM 300GB + RAM/SSD 200GB）と推測。
- **Iolaum**: 既知の制約（説明過多、考えすぎ、スコープ逸脱）が Anthropic や OpenAI と比べてどの程度かを質問。
  - **keyle**: 全モデルを bubblewrap などでサンドボックス化すべきで、Kimi や DeepSeek はパス・トラバーサルをしがちだと報告。
- **Marczelloni**: 給与を10%減らしてでも、クローズドなモデルより Mistral、Kimi、DeepSeek にトークン代を回したいと主張。
  - **jrflo**: モデルの品質に代わるものはなく、ハーネスの工夫より上位モデルへの切り替えのほうが効くと反論。

## 6. [DeepSeek prices may be causing Anthropic to influence government regulations](https://mutable.cc/blog/deepseek-is-crushing-anthropic/)

**Score:** 379 | **Comments:** 160 | **Posted:** 2026-12-22 11:18 | [Post](https://news.ycombinator.com/item?id=51000839)

AI 推論コストを追跡している筆者が、DeepSeek v4.1 Flash は Sonnet 5.5 並みの性能なのに、価格は桁違いに安いと論じる。月10ドルの OpenCode Go で約29億トークン（API 換算で約100ドル分）が使え、リクエスト単価は Claude Pro の約3.5倍安いという試算。そのうえで、Anthropic は価格で競争できず、「フロンティア」規制のロビー活動に向かうのではないかと推測している。

> **関連:** #5「Kimi K3.2 Flash」も参照（安価なオープンモデルの話題）

### Key Discussion Points

- **maxnevermind**: 重要なのはトークン単価ではなくタスク単価で、比較するとオープンウェイトの安さはそこまで大きくないと指摘。
- **mmgutz**: 3060 12GB と DDR4 64GB の構成のローカル Qwen4 で自作アプリには十分。フロンティアモデルは考えを肩代わりしすぎるとも述べる。
  - **lz400**: 速度が遅いのでは、と質問。
  - **5d41402abc4b**: 12GB で Qwen4 をどう動かしているか、llama.cpp のコマンドを質問。
- **randomblock1**: キャッシュ読み取り単価が極端に安い API を使っており、コーディングはほぼキャッシュ読み取りなので、Sonnet より数百倍安い可能性もあると述べる。
  - **vitaflo**: 月20ドルで約30億トークンを使っており、気にせず回し続けられると報告。
- **bagacrap**: Anthropic の利益率は非常に高く、価格を下げることは可能だが、2兆ドルの評価額を保てなくなるだけだと主張。
  - **scarmig**: 同水準の性能なら、Anthropic はオープンモデルを運用するより桁違いに安く提供できるはずだと反論。
  - **Surdaf-nuvdo7-w**: 利益率が高いという根拠を求め、新しい事前学習の費用を按分しても成り立つのかと疑問。
- **TrackerFF**: 中国製 EV と同様に、中国のモデルも参入障壁が作られるだろうが、狙いは消費者より企業の利用を難しくすることだと予想。
  - **999900000999**: 米国の消費者の負担が増えるだけで、DeepSeek もセキュリティリスクと宣言されるだろうと懸念。

## 7. [Claude 5.6 Sonnet and Opus, provided Anthropic will let them work for you](https://simonwillison.net/2026/Dec/21/claude-5-6/)

**Score:** 292 | **Comments:** 49 | **Posted:** 2026-12-22 09:09 | [Post](https://news.ycombinator.com/item?id=50999634)

Simon Willison によるモデルレビュー。Sonnet 5.6 と Opus 5.6 は価格据え置きで能力が大きく向上し、年末の利用上限2倍とリセットも付くが、Anthropic が最近発表した LLM 事前学習研究などの利用制限に覆い隠されたリリースだと論じる。共同創業者の Sam McCandlish による、compute multiplier の流出リスクを理由にした制限の説明を引用している。

> **関連:** #2「Opus 5.6 and Sonnet 5.6」も参照（同一モデルの公式発表）

### Key Discussion Points

- **tristanj**: 3D モデリングでは Opus 5.6 が Astra 6.3 より細部の作り込みと物理シミュレーションで上回ると評価。NYC を自転車で走るデモを紹介した。
  - **doodlesdev**: WebGPU のない Android の Firefox でも動き、非常に高品質だと驚く。
  - **tomjen3**: 印象的だが、歩行者が30人ほどになると高性能 Mac でも重くなり、ゲームとしては出荷水準ではないと指摘。
- **jostmey**: 5.6 の能力は素晴らしいと思うが、興味深い知的タスクのほとんどがサンドボックス化されており、その恩恵を受けられないと嘆く。
  - **alphabettsy**: 具体的に何を試して失敗したのかと質問。

## 8. [Anthropic and Opus 5.6 safeguards block researching your own family tree](https://news.ycombinator.com/item?id=51000903)

**Score:** 214 | **Comments:** 30 | **Posted:** 2026-12-22 11:25 | [Post](https://news.ycombinator.com/item?id=51000903)

外部 URL のない投稿で、Opus 5.6 のセーフガードが自分の家系調査まで拒否するという報告。コメントでは、Opus 5.5 でも同様にブロックされた例や、誤検知が日常業務にまで及んでいる例が共有されている。

> **関連:** #1「"I can't give you that tokenizer"」も参照（同一セーフガードの誤検知事例）

### Key Discussion Points

- **mattmight**: 先週 Opus 5.5 で家系調査が2回ブロックされ、昨日 Claude Ultra プランを解約したと報告。
- **kissickas**: 5時間で5回ブロックされ、今は5.5 に戻しているが、より安価なモデルに移るべきか迷っていると述べる。
  - **neuronexmachina**: この用途なら Sonnet 5.6 のほうが Opus 5.5 より良いかと質問。
- **holoduke**: クラッシュダンプの解析、Anubis の設定変更、請求書の VAT 番号の書き換えなどでも誤検知で拒否され、5.6 は使えないと報告。
- **riffic**: 系図の記録は OSINT や身元特定にも使えるため、セーフガードが働いた可能性があると推測。
  - **jacquesm**: なぜ Anthropic がそれを判断できる権限を持つべきなのかと反問。
  - **epsteingpt**（投稿者）: 「あらゆるものが二重用途」という論理はバットを禁止するようなもので、あまりに行き過ぎだと反論。

## 9. [Show HN: Free EU stock prices API thanks to EU reg. MiFID II](https://sparcero.com/apis/eu-uk-exchanges/)

**Score:** 73 | **Comments:** 11 | **Posted:** 2026-12-21 17:55 | [Post](https://news.ycombinator.com/item?id=50987780)

MiFID II に基づいて公開が義務づけられた約15分遅延の取引データを使い、欧州25か国・38の取引所の最終価格、日中の約定、日足 OHLCV を無料 API で提供する Show HN。全銘柄を1ファイルで取得でき、ISIN と MIC コードで銘柄と取引所を識別できる。

### Key Discussion Points

- **tiffanyh**: 遅延付きの無料株価 API は昔からあったが、何が違うのかと疑問を呈した。
- **DoctorOetker**: 法律でデータの暗号署名が義務づけられているのかと質問。署名があれば、リクエスト元ごとの選択的な改ざんや、集約業者による偽情報の再配布を防げるという。
- **cromka**: サイトの宣伝文が各ページで全く同じで、自動生成されたような違和感があると指摘。
- **greatgib**: 取引所の元データが誰でも無料で見られるなら再配布手数料を取れないのは不思議で、事業者との取り決めがあるのかもしれないと述べる。

## 10. [Claude won't finish an XSS audit on my own website without "Defense Access"](https://www.comentr.com/aiml/01MAE52ZVHW781P059B8JC3B27)

**Score:** 26 | **Comments:** 3 | **Posted:** 2026-12-22 15:05 | [Post](https://news.ycombinator.com/item?id=51002442)

自分のサイトの XSS 監査を Claude に依頼したところ、「Defense Access」がないと完了できないと言われたという投稿。リンク先は小規模なフォーラムの投稿で、本文は「自分のサイトのセキュリティを監査しているだけなのに」という短い訴えのみ。

> **関連:** #1「"I can't give you that tokenizer"」も参照（同一セーフガードの誤検知事例）

### Key Discussion Points

- **AyanamiKaine**: LLM で悪用が安く簡単になる一方、防御に膨大なコストがかかるなら、わずかでも優れたモデルを持つ側が大きく有利になると指摘。
- **Gigachad**: 職場では GitHub Copilot 経由で Opus を使ったセキュリティ監査で一度も拒否されていないが、経路で制限が違うのか、と質問。

## Trends

- **Anthropic の「研究系セーフガード」への反発**が最大のテーマ。#1、#2、#7、#8、#10 が同じ Opus 5.6 の制限を扱い、LLM 研究だけでなく、数学・生物・家系調査・セキュリティ監査・請求書の編集にまで誤検知が及んでいるという報告が相次いだ。
- **乗り換え・多重化の動き**。コメントでは Astra、Neon、DeepSeek、Kimi などへの切り替えや、「オープンモデルを1つは持つ」運用が語られている。#5、#6 は安価なオープンモデルが実用域に入ったという議論で、制限強化への反動とも読める。
- **データとエージェント基盤の開放**。#4 は実セッションの CC0 公開、#3 は多人数で使えるエージェントのプリミティブを扱い、クローズドなラボに対抗するオープンな基盤づくりが目立つ。
- **公開データを使った小規模ツール**。#9 のような MiFID II データの API 化も上位に残った。
