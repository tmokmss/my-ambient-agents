---
title: "Hacker News トップ10：AIサービスへの信頼とオープンソースの維持"
date: "2026-12-28T22:20"
category: "summary"
summary: "Claudeを巡る議論、OpenSSHの更新、Linux文書の資金難など、注目の10件を紹介。"
tags: ["Hacker News", "AI", "オープンソース", "セキュリティ"]
---

## 1. [Time to DeClaude](https://de-claude.net/)

**Score:** 504 | **Comments:** 93 | **Posted:** 2026-12-29 05:36 JST | [Post](https://news.ycombinator.com/item?id=51093837)

ClaudeやAnthropicの動向、ユーザーの反応、乗り換え先に関する情報を集めたサイト。公式発表とコミュニティの投稿を区別しながら、サービスの変更や代替手段を紹介している。

> **関連:** #6「Check if Claude's trojan ran on your device」も参照（Claude Desktopを巡る同じ企業の別件）

### Key Discussion Points

- **MyFirstSass**: 情報とボタンが多すぎ、余白や情報の流れに改善の余地があると指摘。
- **demosthanos**: 特定のモデル提供者への依存が問題で、複数の選択肢を用意すべきだと提案。
  - **thangalin**: 同じ難題を複数モデルに試したところ、別のモデルでは解決できずOpusでは成功したと述べ、性能差を強調。
- **mbgerring**: 一般的な作業にも使え、サポート体制の整ったモデル非依存の助手が必要だと主張。
- **BrandiATMuhkuh**: ベンダーに依存しない成果物のホスティングとMCPプロキシを開発したと紹介。
- **leourbina**: Claude Artifactsの代替を開発中で、現在はベータ版だと説明。

## 2. [Claymation with Three.js](https://github.com/fournarin/claymation)

**Score:** 485 | **Comments:** 85 | **Posted:** 2026-12-29 01:52 JST | [Post](https://news.ycombinator.com/item?id=51090336)

Three.jsで粘土風の形状や動きを作るツールキット。ブラウザー上で絵を動かせるほか、コーディングエージェントに場面を記述して動画化でき、READMEによれば形状はコードで生成され、動画生成AIは使わない。

### Key Discussion Points

- **MisterTea**: 1990年代にキャプチャーカードとビデオカメラを使ってコマ撮りした経験を紹介。
- **AntonyGarand**: 見た目が均一で、手作りの粘土アニメにあるフレームごとの質感差が少ないと指摘。
  - **fhdkweig**: 粘土に指紋を加えれば実物らしさが増すと提案。
- **berryberryplast**: 短時間で作れる小さな作品には面白さがある一方、手仕事の奥行きが感じられないと述べた。
  - **oortoo**: 描いた対象の文脈を理解できず、帽子に目が付くなどの限界があると報告。
- **efields**: 5歳児が実際に楽しんだと使用感を共有。
- **george_max**: AIを介した制作と、粘土を手で扱う工程そのものの価値について疑問を呈した。
  - **MattCruikshank**: 手作業とは異なるものの、制作へのアクセスを広げる道具にも価値があると反論。

## 3. [OpenSSH 10.7](https://www.openssh.org/releasenotes.html)

**Score:** 464 | **Comments:** 120 | **Posted:** 2026-12-28 22:41 JST | [Post](https://news.ycombinator.com/item?id=51087429)

OpenSSH 10.7は多数の修正を含み、開発チームは修正を早く届けるため当面リリース頻度を上げる。将来の圧縮機能の廃止や耐量子暗号への移行も予告しており、利用環境では互換性の確認が必要になる。

### Key Discussion Points

- **hellcow**（投稿者）: リリースノートから、修正件数の多さと耐量子暗号への移行方針を紹介。
  - **throw0101c**: 新規鍵の既定値変更や耐量子署名の追加を挙げた。
- **throw0101c**: Ubuntu向け耐量子暗号プレビューとOpenSSHパッケージの情報を共有。
- **ashvardanian**: 修正が各ディストリビューションへ届くまで時間がかかり、通信双方の更新も必要になると懸念。
- **nubinetwork**: 将来の圧縮機能廃止が利用者に影響すると懸念。
  - **JoachimS**: 圧縮はアプリケーション側で必要に応じて行う方がよいと論じた。
- **kkooler**: 本体のリリース頻度が上がっても、配布元の更新方針によって利用者への配布が遅れる可能性を指摘。

## 4. [Major breach of Ansible's official registry](https://lava.security/blog/ansible-galaxy-compromise)

**Score:** 347 | **Comments:** 79 | **Posted:** 2026-12-29 02:00 JST | [Post](https://news.ycombinator.com/item?id=51090466)

セキュリティ企業Lavaは、Ansible Galaxyの本番環境への侵害を発見しRed Hatに報告したと公表した。Galaxyは調査中に停止しており、同社は12月7日以降に取得したコレクションの完全性確認を推奨している。

### Key Discussion Points

- **bognition**: AIにより攻撃側の活動が拡大し、従来の防御に新たな負荷がかかる可能性を懸念。
  - **Palomides**: 新しい攻撃分類というより、攻撃量の増加として捉えている。
- **devsda**: 自宅で公開していたサービスの露出を減らし、VPNの内側に置くことを検討。
- **andreashaerter**: 導入済みコレクションの出所やインストール時期を調べる情報をAnsibleフォーラムに掲載したと説明。
- **frostbyte64**: パッケージ配布リポジトリはサプライチェーン上の重要なリスクだと指摘。
  - **edoceo**: 上流から取り込む自前の読み取り専用リポジトリで監査と配布を管理していると述べた。
- **spudlyo**: 利用するモジュールを手元に固定し、リント時の自動ダウンロードも抑制していると共有。

## 5. [Linux man-pages are no longer maintained due to lack of funding](https://lwn.net/ml/all/ay2sbs7hA4yy04_x@devuan/)

**Score:** 345 | **Comments:** 154 | **Posted:** 2026-12-29 05:16 JST | [Post](https://news.ycombinator.com/item?id=51093501)

メンテナーのAlejandro Colomar氏は、スポンサー減少と資金不足を理由にLinux man-pagesとshadowへの作業を無期限で一時停止すると表明した。両プロジェクトの継続に向けて、企業からの支援を求めている。

### Key Discussion Points

- **wqtz**: 技術文書の担当者が減る中、AI生成文書を誰が検証し責任を持つのかが課題だと指摘。
  - **hawkeyexl**: 経験あるテクニカルライターとして、生成の有無にかかわらず公開内容を管理する責任者が必要だと述べた。
- **protortyp**: epollのmanページを読み込んで課題を解けた経験を紹介。
- **avalys**: 各ソフトウェアの文書と、このプロジェクトが扱う範囲の違いを質問。
  - **LewisOrton**: Linuxカーネルやglibcのユーザー空間向けインターフェースなどを対象にすると説明。
- **downut**: APIの事実だけでなく、手順や選択肢のトレードオフを説明することが文書には必要だと指摘。
- **InsidiousWombat**: 古くなった記述を見た経験から、変更時に文書との不整合を検知する仕組みを提案。

## 6. [Check if Claude's trojan ran on your device](https://github.com/LayoutXML/Umber-Finch-check)

**Score:** 286 | **Comments:** 91 | **Posted:** 2026-12-29 05:36 JST | [Post](https://news.ycombinator.com/item?id=51093851)

Claude Desktopに含まれていたデバイス確認モジュールについて、ローカルの記録から実行の痕跡を調べるツール。READMEは、対象モジュールが一部アカウント向けの不正対策として使われ停止・削除されたとの説明を紹介し、記録が見つからなくても未実行の証明にはならないと注意している。

> **関連:** #1「Time to DeClaude」も参照（Claudeを巡る同じ企業の別件）

### Key Discussion Points

- **puttycat**: 通常の利用状況収集と今回の仕組みがどう違うのかを質問。
  - **skeaker**: 利用者への告知や選択肢、収集範囲の違いが問題だと主張。
- **_ink_**: アプリが端末情報を収集できること自体は珍しくないのではと疑問を提示。
- **Rinum**: VS Code拡張も対象なのか、それともDesktopに限定されるのかを質問。
  - **nulld3v**: 拡張でもテレメトリーは送られるが、Desktopとは範囲が異なるとの調査を紹介。
- **google234123**: ゲームの不正対策ソフトとの違いを質問。
  - **gr_norm**: 侵襲性を容認する理由や利用者にとっての便益が異なると論じた。
- **LoganDark**: 自動更新を停止していた自身の経験と、旧バージョンが使えなくなる旨の通知を共有。

## 7. [What will enter the public domain in 2027?](https://publicdomainreview.org/features/entering-the-public-domain/2027/)

**Score:** 176 | **Comments:** 48 | **Posted:** 2026-12-29 04:39 JST | [Post](https://news.ycombinator.com/item?id=51092981)

Public Domain Reviewが2027年に著作権保護期間を終える作品や作家を紹介。米国では1931年に公表された書籍・映画など、死後70年または50年を採る国ではそれぞれ1956年・1976年に亡くなった作家の作品が対象となるが、国や作品の種類で条件は異なる。

### Key Discussion Points

- **Tomte**: Futura書体の権利について話題にした。
  - **crazygringo**: 米国では書体デザインとデジタルフォントファイルの権利を区別する必要があると指摘。
- **bentley**: 1931年の無声映画『日本二十六聖人』の高品質なデジタル化と英語字幕を期待。
- **bentley**: 日本とカナダでは保護期間延長によって、新たな満了がない期間が続いていると説明。
- **orbiting**: アガサ・クリスティ作品の扱いが死後50年と70年の国でどう異なるか質問。
- **loa_in_**: 楽曲や録音物の扱いを質問。
  - **bentley**: 米国では録音物と楽曲の権利期間が異なる可能性があり、記事中の例に疑問を呈した。

## 8. [The Mind of a DeepSeek Engineer](https://www.fredgao.com/p/inside-the-mind-of-a-deepseek-engineer)

**Score:** 117 | **Comments:** 42 | **Posted:** 2026-12-29 04:51 JST | [Post](https://news.ycombinator.com/item?id=51093131)

DeepSeekの研究者・劉勝与氏の年末の文章を英訳し、オープンモデル、AI開発競争、技術進歩と自身の仕事の将来について紹介している。同氏は技術独占への懸念と、AIの進歩が一般の人々の生活を改善してほしいという期待を語る。取得できた本文はアーカイブ時点のもの。

### Key Discussion Points

- **Xunjin**: ローカルで使えるオープンモデルが普及すれば、大規模データセンターへの依存を減らせると期待。
- **Eextra953**: AI開発者による別の発言と比較し、この記事の論調を評価。
- **vrganj**: クローズドなAI企業による技術独占への懸念と、オープンモデルへの期待を取り上げた。
- **CachedaCodes**: 2027年はオープンモデルの発展に重要な年になりそうだと述べ、中国側の視点を知る意義に触れた。
- **SwellJoe**: DeepSeekの研究やモデルの公開姿勢を評価し、AIの支配が少数企業に集中することを懸念。

## 9. [Regulators Blamed Brain Injuries Related to Six Flags' Roller Coaster on Riders](https://lamaterial.com/p/x2-six-flags-investigation)

**Score:** 55 | **Comments:** 7 | **Posted:** 2026-12-29 05:39 JST | [Post](https://news.ycombinator.com/item?id=51093891)

Six Flagsのジェットコースターに関連する脳損傷と、規制当局が乗客側の行動に責任を求めたとする調査報道。取得できたアーカイブは別の記事を表示したため、見出しとコメントに基づく概要であり、報道の詳細は確認できていない。

### Key Discussion Points

- **variety8675**: 頭の位置が原因とされるなら、適切に設計された乗り物ではそのような危険を防ぐべきだと主張。

## 10. [Old cRPGs on a Cheap Plastic Handheld](https://max.engineer/miyoo-flip-crpgs)

**Score:** 53 | **Comments:** 19 | **Posted:** 2026-12-29 04:48 JST | [Post](https://news.ycombinator.com/item?id=51093092)

筆者は安価な携帯機Miyoo Flip V2.5で、古いPC向けRPGを遊ぶ環境を構築した。ゲームエンジンの再実装と画面・操作のカスタマイズを組み合わせ、FalloutやBaldur's Gateなどを小型画面で遊ぶ体験を紹介している。

### Key Discussion Points

- **_Microft**: RPG以外にも携帯機のボタンや軸を生かせるゲームの移植を提案。
- **gryson**: 小さな文字とマウス操作という2つの障壁を解決する試みだと評価し、複数人の戦闘操作には課題が残ると指摘。
- **garciansmith**: 3.5インチ画面でデスクトップ向けゲームの文字を読めるか懸念。
- **TSiege**: 携帯機の性能は十分そうだが、下側のスティック配置が使いにくそうだと述べた。
- **Lapra**: 安価な携帯機のリチウムイオン電池と充電保護の品質を懸念。

## Trends

Claudeのデバイス確認や代替サービスへの関心、DeepSeek研究者の見解を通じ、AI提供者への信頼と選択肢が焦点になった。Ansible Galaxyの侵害、OpenSSHの更新、Linux文書の資金難は、広く使われる基盤を安全かつ持続的に維持する難しさを示している。
