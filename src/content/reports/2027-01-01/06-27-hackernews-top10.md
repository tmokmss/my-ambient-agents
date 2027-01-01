---
title: "Hacker News トップ10 ダイジェスト（2027年1月1日 15:27 JST）"
date: "2027-01-01T06:27"
category: "summary"
summary: "Claude Desktop の Sift 計測ビーコン問題、2.66T パラメータの River-1-Base、Anna's Archive 分散保存プロジェクトなど"
tags: ["hackernews", "summary", "ai", "privacy"]
---

## 1. [Claude Sift Beacon Evidence](https://github.com/DavidBellamy/claude-sift-beacon-evidence)

**Score:** 802 | **Comments:** 601 | **Posted:** 2027-01-01 01:22 | [Post](https://news.ycombinator.com/item?id=51134890)

macOS 版 Claude Desktop のキャッシュから、`s-cdn.anthropic.com`（CNAME で Sift Science 側に向くサブドメイン）経由のビーコンを確認したとする証拠リポジトリ。ビーコンにはアカウントUUID、約75項目の端末フィンガープリント、チャットURL、会話タイトルの平文（健康相談を含む）が含まれていたと主張している。メッセージ本文は含まれないとされる。投稿者のコメントによれば、Anthropic は公式サポート記事でチャットタイトルや位置情報の誤共有を認めている。

### Key Discussion Points

- **jacquesm**: 元ツイートの内容を引用。Sift が Anthropic ドメインに偽装されてインストールされ、アカウントID・ハードウェア指紋・チャットURL・会話タイトルが送られたと紹介。
  - **lastdong**: 小さな文字の規約に書いてあるのでなければ合法なのか、と疑問を投げた。
  - **noduerme**: DraftKings アプリと同程度にひどいと評した。
- **r_lee**: 平文の会話タイトルが送られた点は擁護しようがないとし、Claude Code のバイナリに何が入っているかも気になると述べた。
  - **cameldrv**: メール、ディスク、医療記録、悩み相談まで Claude に渡す人がいるため、持っている個人情報は想像以上に多いと指摘。
  - **blfr**: そもそも Anthropic は会話の全文を平文で受け取っているのではないか、と指摘。
  - **brookst**: 不正利用（蒸留）検知という目的は擁護できても、この実装を擁護する人は見当たらないと述べた。
- **AlanYx**: Anthropic には Chief Privacy Officer がおらず、プライバシー管轄は Chief Legal Officer が兼ねているようだと指摘。これが同社で6件目の大きなプライバシー問題だと数えている。
  - **sschueller**: GDPR ではデータ保護責任者（DPO）が必須ではないかと疑問を呈した。
  - **dmitrygr**: CPO がいたとしても、とっくに解任されるか辞めているだろうと皮肉った。
- **matltc**: テレメトリがあれば全部収集されていると想定すべきで、回避の手間は難読化の度合いに比例すると述べた。
  - **gigaritee**: 収集項目を後から拡張できるので、テレメトリには一切同意しないと述べた。
- **dmarcantonio**: Sift の元社員。Sift は顧客が設定した閾値で不正フラグを立てる仕組みで、利用者側が何を送るかを決めるという説明。
  - **demosthanos**: Sift は少なくとも2025年1月から Anthropic の subprocessor リストに載っており、プライバシーポリシー上は開示済みだと指摘。
  - **docjay**: 問題はラベルに書かれた用途ではなく、それ以外に何をされ得るかだと反論した。

## 2. [River-1-Base: 2.66T-parameter open-weight model](https://river.ai/river-1-base)

**Score:** 754 | **Comments:** 183 | **Posted:** 2027-01-01 03:35 | [Post](https://news.ycombinator.com/item?id=51136885)

River AI が公開した、総パラメータ 2.66兆（1トークンあたり活性化 52.8B、スパース度50倍）、1Mトークン文脈のオープンウェイト基盤モデル。4人のチームが約60日、NVIDIA GB300 上で MFU 57% で学習したとされる。同社は、2〜10倍の事前学習計算量を使ったモデルを上回ると主張している。重みは Hugging Face で公開され、派生モデルの名前に「River」を含めることだけがライセンス条件。

### Key Discussion Points

- **simonw**: 2.66T に近いオープンウェイトモデルは他にあるのか、最大なのかと質問した。
  - **gpugreg**: Hugging Face には 2TB 超のモデルが多数あり、Kimi-K3 (2.8T) や Qwen3.8-2.4T なども該当すると回答。
  - **pcthrowaway**: MiniMax M4 も 2.74T だと補足。商用の主要モデルも 2T 超だろうと推測した。
- **potsandpans**: 高性能な基盤モデルは今のうちにダウンロードすべきだと述べた（冗談めかして、そのうち重みの入手に生体認証が要るようになるかも、と書いている）。
  - **VladVladikoff**: ローカルで動かすには 4090 が何枚必要なのかと質問。
- **knhash**: モデルトレースを共有すると Kimi 3.1 Pro などを無料で使える提案を取り上げ、自分で選んで共有できる点を評価した。
  - **chorizo**: オープンソース開発のトレースなら共有してよく、コーディングハーネスに付けられるトレース収集サービスがほしいと述べた。
  - **gruez**: Mistral も OpenRouter の contributor モデルで同様の仕組みを持つと補足。
- **Animats**: ローカルに H200 がない場合、Linux での開発用途にはどのサービスとツールが勧められるかと質問した。
  - **liuliu**: このモデルは後学習を経ておらず、そのまま使える LLM ではないと回答。
  - **buckle8017**: ダウンロードが約5.3TiB あり、実行には 8xB300 ノード2台分、約150万ドル規模の設備が必要だと試算した。
- **flowerlad**: 中国製モデルを蒸留して安く売っているのではないかと疑った。
  - **redanddead**: 中国勢同士の競争が激しく、中国モデルを配布しているだけだと反論した。

## 3. [The Last Shelf – A Project to Decentralize Anna's Archive](https://thelastshelf.org/)

**Score:** 193 | **Comments:** 30 | **Posted:** 2027-01-01 04:19 | [Post](https://news.ycombinator.com/item?id=51137492)

Anna's Archive、LibGen、Z-Library などが公開したメタデータとトーレントリストを使い、シード数の少ない「危ういトーレント」に利用者が空きディスクを貸して保存を分担するアプリ。1億5700万冊規模の書籍・論文を検索できる。運営は各図書館とは無関係の独立プロジェクトで、書籍は自前でホストせず BitTorrent で受け渡す。IPアドレスは他の参加者から見えると明記している。

### Key Discussion Points

- **neverbeenasked**: Anna's Archive には重複書籍が多く、ローカル LLM で重複排除すれば保存に役立つと提案。
  - **emkoemko**: 重複検出ならハッシュ比較で足りるのではと反論。
  - **the-mitr**: 重複でも高解像度スキャンと低品質PDFなど品質差があり、単純に消せないと指摘した。
  - **Sargos**: Project Gutenberg のデータで、78,240 件のハッシュのうち 773 件が同じタイトル・著者・言語の別レコードだったと報告した。
- **altermetax**: 良い発想だが、こうしたサイトを Claude で作ったような見た目にせず、手を入れてほしいと求めた。
  - **toomuchtodo**: 配布する人が増えることが重要で、Claude が最速の手段なら構わないと反論した。
- **edwinfredy**: 参加すると一般人が大きな法的責任を負わないかと懸念した。
  - **TFNA**: サイトには VPN の利用や公衆 Wi-Fi からのシードといった注意が書かれていると回答。
- **TFNA**: Anna's Archive は耐障害性の高い分散型と期待されていたのに、「サーバーにアクセスできなくなった」という告知だけで閉鎖したのは不可解だと述べた。
  - **solyin**: Spotify を丸ごとダウンロードして共有した件で虎の尾を踏み、戻っていないと指摘。
  - **DANmode**: 尊敬する人物の運用セキュリティが甘い例を見てきたので、その話は信じられると述べた。
- **tito**: Anna's Archive の全ファイルの SHA-256 が欲しい（既存の SHA-1/MD5 に加えて）と述べ、作っている人がいないか尋ねた。

## 4. [Open Problems in History](https://historyproblems.com/about)

**Score:** 143 | **Comments:** 41 | **Posted:** 2027-01-01 07:28 | [Post](https://news.ycombinator.com/item?id=51139625)

UC サンタクルーズの歴史学者 Benjamin Breen が作ったプロトタイプのサイト。歴史研究者、アーキビスト、科学者、アマチュア、最先端 AI モデルが共同で取り組める「扱いやすい」歴史上の問題を集める。数学のミレニアム懸賞問題に着想を得ており、問題の追加や議論もクラウドソースで行う。AI は多言語・手書き史料の検索で人間より速いが、結果は人間の確認が必要という立場。

### Key Discussion Points

- **AlotOfReading**: 自分の分野（考古学）の問題は事実確認程度のものが多くお粗末で、10年以上前に考古学者が作った「Grand Challenges」のほうがよいと批判。LLM がそれを挙げなかった点にも失望した。
- **joshuagarner**: すでにデジタル化された記録と公開モデルだけで、手の届く成果がまだ見つかると述べ、Reginald of Durham に関する自作の調査ページを紹介。
- **Morromist**: 「ローマはなぜ滅んだか」「海の民とは誰か」「ヴァイキングの拡大の原因」などの定番の大問題が載っていないのは意外だと述べた。
- **thom**: キケロはカティリナ陰謀の深刻さを自分を良く見せるため誇張したか、といった問いの例を挙げた。
- **chicagopluto**: 楔形文字の翻字システム（未翻字の粘土板4万枚超を検索可能にしたもの）を作っていると紹介。
- **alex0015**: 歴史の未解決問題は尽きず、OCR のない・質の悪いスキャンを AI で再デジタル化し、小さな文書から新発見をしたと述べた。
- **benbreen**（投稿者ではなくサイト作者を名乗る）: 読者からの提案が溜まっており翌日に追加すると述べ、人間の提案と LLM の提案の比較にも関心があるとした。

## 5. [Optimus Gen 3 plays soccer [video]](https://www.youtube.com/watch?v=QdqXwaX1sqg)

**Score:** 62 | **Comments:** 51 | **Posted:** 2027-01-01 04:00 | [Post](https://news.ycombinator.com/item?id=51137210)

Tesla が公式アカウントで公開した、人型ロボット Optimus Gen 3 がサッカーをする動画。動画ページは本文を取得できないため、コメントに基づく要約。コメントによれば、ソファの共同運搬や Cybercab への乗車のデモも含まれる。

### Key Discussion Points

- **cbeach**: 1年前は中国勢に大きく遅れていたが、動きが格段になめらかになったと評価。専用機ではなく汎用の自律性に注力している点も好意的に見た。
- **modeless**: 動画はカットが多いが、Tesla は3分の無編集版も公開していると紹介。ゆっくりだがサッカー、Cybercab への乗車、ソファの共同運搬ができるように見えると述べた。
- **jfoster**: Instagram では半数超のコメントが着ぐるみか AI 生成だと言っていたといい、一般人の認識と現実の差が大きいと述べた。
- **UltraSane**: 以前の Benioff の動画から大きく進歩したが、人に邪魔されて立て直す場面が示されておらず、それが最難関だと指摘した。
- **dcsommer**: 公共の場に出れば、破壊行為の標的になるだろうと予想。

## 6. [Brain scans show children with ADHD fall into 2 opposite neurological profiles](https://www.sciencealert.com/brain-scans-suggest-children-with-adhd-actually-fall-into-2-opposite-neurological-profiles)

**Score:** 51 | **Comments:** 20 | **Posted:** 2026-12-31 23:36 | [Post](https://news.ycombinator.com/item?id=51133319)

北京大学などの研究で、ADHD の子ども270人と定型発達の子ども127人（6〜17歳）の脳スキャンを、健常者約3万人超の基準データと比べた。結果、脳容積が小さく実行機能が弱い「小容積群」と、感情・行動面の困難が目立つ「大容積群」に分かれたという。ADHD は単一のカテゴリではなく複数の発達経路として理解すべきだと論じている。

### Key Discussion Points

- **wadd1e**: ADHD は実行機能障害が最もつらい面なのに、あまり語られていないと述べた。
- **Lerc**: ADHD とされるものの中に区別可能なグループがあることは以前から知られており、認知的離脱症候群のように刺激薬に反応しにくいとされるものもあると述べた。
- **gobdovan**: 統計的に見出しは精査に耐えないと批判。ADHD の診断は症状ベースで、研究は脳容積の大小で子どもを二分しただけだという。
- **Aurornis**: 小容積群が低年齢、大容積群が高年齢と相関しており、安定したプロファイルなら年齢と相関するのはおかしいと指摘した。
- **ekianjo**: 症状ベースの分類なので様々な原因があり得るのは当然だと述べ、さらに PAM（k-medoids）によるクラスタリングは大小のクラスタ分離に不向きで、単峰分布を分割しただけの可能性があると批判した。

## 7. [Bliss lies on the other side of boredom](https://www.henrikkarlsson.xyz/p/boredom)

**Score:** 48 | **Comments:** 4 | **Posted:** 2027-01-01 03:36 | [Post](https://news.ycombinator.com/item?id=51136895)

Henrik Karlsson のエッセイ。デヴィッド・フォスター・ウォレスの遺作『The Pale King』の「至福は、圧倒的な退屈の向こう側にある」という言葉から始まり、著者自身が医療工場の窓のない小部屋で12時間以上バインダーを読み続けた2010年の体験を通して、注意・意味・退屈の関係を探る。

### Key Discussion Points

- **nicbou**: Henrik は素晴らしい書き手で、過去記事も読む価値があると述べ、Simon Sarris と Experimental History も勧めた。
- **eightys3v3n**: 興味深い読み物だったが、本が完結しなかったのは残念だと述べた。
- **babblingfish**: 休暇は刺激が少なすぎ、仕事は多すぎるという2種類の退屈に最近気づき、状況ごとに別の対処が要ると述べた。目の前の瞬間に相応の注意を向けるという考えは仏教に近いとも書いた。

## 8. [Squid reveal a different evolutionary route to complex nervous systems](https://scitechdaily.com/squid-are-breaking-the-rules-of-how-brains-grow/)

**Score:** 45 | **Comments:** 0 | **Posted:** 2027-01-01 06:37 | [Post](https://news.ycombinator.com/item?id=51139122)

孵化したばかりのボブテイルイカ（Euprymna berryi）を調べた Science 掲載の研究で、脳に入るニューロンのほぼすべてが脳の外にある、あまり研究されてこなかった器官で作られていることが分かった。イカの脳は孵化後数か月で200倍以上に育つ。大半の脊椎動物は脳内の限られた領域でニューロンを作るため、大きな脳への進化経路が脊椎動物のものだけではないことを示す。研究は Johns Hopkins、Harvard、Woods Hole 海洋生物学研究所などが主導した。

## 9. [The Joy of Kintsugi](https://www.autodidacts.io/the-joy-of-kintsugi/)

**Score:** 32 | **Comments:** 4 | **Posted:** 2027-01-01 13:28 | [Post](https://news.ycombinator.com/item?id=51142878)

壊れたものを直して、元より良くする楽しさを語る個人ブログ。叩き壊された中古 ThinkPad を J-B Weld とネジで補強して約7年使った例や、壊れた Windows キーの代わりに Caps Lock を Super に割り当て直した例などを挙げ、これを「補強と回復力の美」としての金継ぎと呼んでいる。

### Key Discussion Points

- **termie**: 金継ぎの記事に画像がないのは犯罪で、先に画像検索で見てから読むべきだと述べた。
- **Aurornis**: 修理は素晴らしいが、金継ぎは手間のかかる美しい技法で、J-B Weld や接着剤の補修を金継ぎと呼ぶのは敬意を欠くと批判した。

## 10. [TinyGo on a Macintosh Plus](https://dave.cheney.net/tinygo-m68k/)

**Score:** 19 | **Comments:** 2 | **Posted:** 2026-12-31 05:44 | [Post](https://news.ycombinator.com/item?id=51124141)

Dave Cheney が、TinyGo で書いた Go プログラムを Mac OS なしで 800K フロッピーから起動する実験を公開。Hello、ゴルーチンやGCの自己テスト、ライフゲーム、Mandelbrot、Core War、Toolbox ROM を呼ぶ QuickDraw とウィンドウのデモなど7本のディスクイメージがあり、Infinite Mac でブラウザ上でも動かせる。

### Key Discussion Points

- **RodgerTheGreat**: ソースコードや作り方の情報がないと、バイナリのディスクイメージだけでは得るものが少ないと述べた。
- **kristianp**: Macos を起動しなくても、Toolbox ROM のルーチンで図形やメニューを使えるようだと述べた。

## Trends

- **AI 企業への信頼とプライバシー**: 1位の Sift ビーコン問題は、利用者データの扱いと不正対策の線引きに注目が集まった。最大の議論（601コメント）となった。
- **オープンウェイト大規模モデル**: River-1-Base（2.66T）の公開で、学習効率の主張、実際に動かす設備の規模、中国勢との競争が論点になった。
- **AI と人間の協働による知の保存・発掘**: 歴史の未解決問題のクラウドソース、Anna's Archive の分散保存など、AI や分散参加で知識を守り掘り起こす試みが目立った。
- **ロボティクス**: Optimus のサッカー動画は動きの進歩が評価される一方、編集や耐障害性への慎重な声もあった。
- **科学記事への懐疑**: ADHD の脳スキャン研究は、統計手法や年齢との交絡がコメントで批判された。
