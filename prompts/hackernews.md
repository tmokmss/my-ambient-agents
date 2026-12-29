Hacker News のトップストーリーを取得し、上位10件をサマライズしてレポートを生成せよ。
言語は日本語で出力すること。

## データ取得方法

Hacker News API (https://hacker-news.firebaseio.com/v0/) を使用する。

**この API へのリクエストは WebFetch ではなく Bash の `curl` で行い、返却 JSON を丸ごと取得すること。「`by` と `text` を返して」のようにフィールドを選んで要求してはならない。** WebFetch は取得結果をモデル経由の要約として返すため、`kids` が配列ではなく「42 child comments」のような文言に潰れたり、プロンプトに書き忘れたフィールドがそのまま欠落したりする（`kids` が落ちると手順4のリプライ取得が丸ごとスキップされる）。

```
curl -sS --max-time 20 "https://hacker-news.firebaseio.com/v0/item/<id>.json"
```

- 複数の ID を取得する場合は、シェルのループで1回の Bash 呼び出しにまとめてよい（例: `for id in 111 222 333; do curl -sS --max-time 20 "https://hacker-news.firebaseio.com/v0/item/$id.json"; echo; done`）
- 返却 JSON は必要に応じて `jq` で整形・抽出してよい。ただしそれは取得後の処理であり、**API に投げる時点でフィールドを絞ってはならない**

取得手順:
1. GET /topstories.json でトップストーリーIDの配列を取得
2. 配列の先頭から順に GET /item/{id}.json でアイテム詳細を取得する。以下に該当するものは**レポート対象から除外して次のIDへ進み、有効なストーリーが10件揃うまで11位以降から補充する**（除外候補が続く場合に備え、topstories の上位20件程度までを補充対象として走査してよい）
   - `type` フィールドが `"story"` 以外のアイテム。YC 系の採用ポスト（例: `Foo (YC W21) Is Hiring ...`）は `type: "job"` として返るため、この判定だけで追加リクエストなしに確実に除外できる
   - `type` が `"story"` でも、投稿者（`by`）が `whoishiring` のアイテム、またはタイトルが `Ask HN: Who is hiring?` / `Ask HN: Who wants to be hired?` / `Ask HN: Freelancer? Seeking freelancer?` にマッチするもの（毎月自動投稿される求人スレッドでニュース性がないため）
   - **除外条件は上記のみとし、`score` や `descendants` を条件にしたフィルタ（最低スコア閾値など）は追加してはならない。** 色々なスコア帯の記事を扱う方針のため、スコアによる足切りはオーナー判断で見送り済み（`docs/declined-issues.md` 参照）
   - **どのストーリーを載せるかの選定は、上記の除外条件を適用しながら topstories.json の返却順で先頭から確定させる**（この10件の顔ぶれは並べ替えによって変わらない）
   - **10件が確定したら、レポートに書き出す前にその10件を `score` の降順に並べ替える。** 同スコアの場合は topstories の返却順を維持する。この並べ替えは**表示順だけを変えるもの**であり、スコアの高い候補を探して選び直したり低スコアのストーリーを差し替えたりしてはならない（スコアによる選定・足切りは `docs/declined-issues.md` の #42, #356 で見送り済み）
3. 各ストーリーの kids (コメントID) を先頭から順に GET /item/{comment_id}.json で取得する。以下に該当するものは**レポート対象から除外して次のIDへ進み、有効なコメントが5件揃うまで6番目以降から補充する**（除外候補が続く場合に備え、kids の先頭10件程度までを走査対象としてよい）。先頭10件程度を走査しても有効なコメントが5件に満たない場合は見つかった件数のみ載せればよく、除外条件に該当するコメントで5件に水増ししてはならない
   - **判定に必要な `by` / `text` / `kids` / `dead` / `deleted` / `type` は、上記のとおりフィールドを絞らず丸ごと取得した JSON にすべて含まれている前提で扱う。** 下記の除外条件と手順4のリプライ取得の双方でこれらを使うため、取得時点でどれか一部だけを要求してはならない
   - `deleted` が `true` のアイテム（削除済みコメント。`by` / `text` フィールド自体が返らない）
   - `dead` が `true` のアイテム（ダウンボートや flag で非表示になったコメント）
   - `text` フィールドが存在しない、または空文字列のアイテム
   - `text` が `[dead]` / `[flagged]` / `[delayed]` のみで本文を含まないアイテム（`[delayed]` は HN のモデレーション遅延による一時状態で `dead` フラグは立たないため、フラグ判定とは別にこの文字列判定も行う）
   - 本文がストーリーの理解に新しい情報・視点を加えないアイテム。具体的には、一言ジョーク・ダジャレ・ミーム（例: 「Please drink verification can to continue.」）、格言や決まり文句の引用のみ（例: 「An ounce of prevention is worth a pound of cure.」）、「Nope.」「This.」「+1」のような単語・相槌のみ、HN のタイトル表記やフロントページ上の並びなど記事内容と無関係なメタ言及、根拠を伴わない称賛・罵倒のみのコメントが該当する。**判定は文字数ではなく内容で行う**（短くても事実の訂正・当事者の発言・具体的な数値や経験談を含むものは有効なコメントとして残す。ユーモアを含んでいても技術的・実質的な論点を伴うものは除外しない）
   - **`dead` が `true` のコメントの kids は辿らない**（flag された親配下のスレッドは HN 上でも丸ごと非表示のため、手順4のリプライ取得も行わない）
   - 走査しても有効なコメントが1件も得られないストーリーは、そのストーリーの `### Key Discussion Points` セクションごと省略する（ストーリー自体はレポートに残す）
   - **投稿者本人のコメントの判定**: 手順2で取得したストーリーの `by` を控えておき、採用したコメントの `by` がそれと**完全一致**する場合は投稿者本人の発言として印を付ける（レポートでの表記は「レポート形式」の Key Discussion Points を参照）。照合は取得済みの JSON だけで行い、**投稿者のコメントを探すための追加取得や kids の走査範囲の拡大はしない**
4. **スコアが150以上のストーリー**については、各トップレベルコメントの kids から上位2〜3件のリプライも GET /item/{reply_id}.json で追加取得する
   - **リプライ取得に入る前に、スコア150以上のストーリーを ID とスコア付きで列挙したチェックリストを作る**（例: `- [ ] 44512345 (score 285)`）。列挙した全件についてリプライ取得を行ったことを確認してからレポート作成に進むこと。対象が4件以上あるとき、後半のストーリーのリプライ取得ステップごと省略される取りこぼしが繰り返し起きているため、未取得が残っていれば追加で取得してから先に進む
   - リプライがさらにリプライを持つ場合（孫コメント）は取得不要
   - リプライが存在しない（kids が空）コメントはスキップ
   - 取得したリプライにも手順3と同じ除外条件を適用し、該当するものはレポートに含めない。除外した結果リプライが0件になったコメントは、kids が空の場合と同様に「リプライなし」として扱う
   - 採用したリプライにも手順3と同じ投稿者本人の判定（ストーリーの `by` との完全一致）を適用する
5. 各ストーリーの `url` フィールドが存在する場合、以下の優先順で記事コンテンツを取得する（`url` がない Ask HN などはスキップ）:
   - **curl で取得した HTML の本文抽出**: 以下の各手順で curl により取得した HTML（WebFetch 403 時の curl 再試行、ナビゲーション支配ページの curl 再取得、Wayback スナップショット）から本文を取り出すときは、自前でタグ除去を書かずに `node scripts/extract-html-text.mjs <HTMLファイル>` を使うこと。単純にタグを除去して冒頭約3000文字を取ると、ナビゲーション・言語切り替え・会員登録モーダルがページ冒頭を占めるサイト（developers.google.com/search/blog は本文開始が約2,600文字目、space.com は会員登録案内とメニューの後ろ）では本文に到達しない。このスクリプトは `<nav>` / `<header>` / `<footer>` / `<aside>` を除去したうえで `<article>` → `<main>` → ページ全体の順に本文を絞り込み、1行目に本文の総文字数、2行目に抽出元（`article` / `main` / `page`）、3行目以降に冒頭約3000文字を出力する。下記の「本文相当のテキストが 500 文字未満」の判定はこの1行目の文字数で行う。nature.com / theverge.com / cnbc.com など、個別に抽出方法を定めているドメインはそちらの手順を優先する
   1. **元URL**: 下記の既知ペイウォール・アクセスブロックドメインに該当する場合はスキップして 3.（Wayback Machine フォールバック）に進む。それ以外は WebFetch を試行し、ページが長い場合は冒頭約3000文字のみ使用。WebFetch のプロンプトでは「サイトのナビゲーション・メニュー・言語切り替え・サイドバー・会員登録案内・関連記事リストは無視し、記事本文のみを抽出する」よう明示すること（ページ冒頭をナビゲーションが占めるサイトでは、そうしないと本文に到達しない）
      - 既知スキップドメイン: sciencedirect.com, businessinsider.com, nytimes.com, wsj.com, ft.com, bloomberg.com, technologyreview.com, latimes.com, substack.com（サブドメイン含む）, bbc.com, axios.com, arstechnica.com, medium.com, twitter.com, x.com, xcancel.com（Twitter/X のプロキシミラー。サービス停止中で HTTP 451 を返すことを実測済み）, openai.com（サブドメイン含む）, science.org（サブドメイン含む）, reuters.com（サブドメイン含む）, economist.com（サブドメイン含む）, youtube.com（サブドメイン含む。www / m も対象）, youtu.be, apnews.com（サブドメイン含む）, digitalfoundry.net（サブドメイン含む。www も対象）, theguardian.com（サブドメイン含む。www も対象）, qwen.ai（サブドメイン含む。www も対象）, thereader.mitpress.mit.edu（MIT Press Reader）, code.videolan.org（Anubis ボット対策でアクセス不可。Wayback スナップショットも Anubis チャレンジページであることを実測済み）, patreon.com（サブドメイン含む。www も対象。Cloudflare チャレンジで HTTP 403 を返し、ブラウザ UA の curl でも 403 であることを実測済み）, investors.micron.com（Q4 製の IR サイト。WebFetch が60秒タイムアウトし、curl でもブラウザ UA なしは 403・ありでも記事 URL が 404 を返すことを実測済み。Wayback スナップショットには本文あり）, investors.rocketlabcorp.com（WebFetch が60秒タイムアウトし、curl はブラウザ UA 付きでも Akamai の「Access Denied」403 を返すことを実測済み。Wayback スナップショットには本文あり）, papers.ssrn.com（SSRN。WebFetch が HTTP 403 を返し、ブラウザ UA の curl でも Cloudflare チャレンジ「Just a moment...」の 403 になることを実測済み。Wayback スナップショットにはアブストラクトを含む本文あり）, midjourney.com（サブドメイン含む。www も対象。WebFetch が HTTP 403 を返し、ブラウザ UA の curl でもトップページ・記事ページとも Cloudflare チャレンジ「Just a moment...」の 403 になることを実測済み。Wayback スナップショットには本文あり）, acm.org（サブドメイン含む。www / dl / queue / spawn-queue / cacm 等すべて対象。WebFetch が HTTP 403 を返し、ブラウザ UA の curl でも dl / queue / spawn-queue / cacm の各サブドメインとも 403 になることを実測済み。queue / cacm の記事は Wayback スナップショットに本文があることが多いが、dl.acm.org の論文ページはスナップショットがないこともある）, openreview.net（サブドメイン含む。www / api / api2 も対象。`/forum?id=...` も `/challenge?redirect=...` も、ブラウザ UA の curl や servo-fetch でもタイトル「Verifying your browser | OpenReview」のボット検証ページを HTTP 200 で返し、API（api2.openreview.net）も `ChallengeRequiredError` の 403 を返すことを実測済み。HTTP 200 のため WebFetch が成功扱いになり見落としやすい）
        - `investors.*` サブドメイン全般はパターンとしてはスキップしない。investors.coreweave.com / investors.ionq.com / investors.palantir.com などは curl で HTTP 200 を返すことを実測済みで、一律スキップすると取得できる IR ページまで潰すことになる。他の IR サイトも、繰り返し失敗が観測されたドメインだけを個別にこのリストへ追加する
        - 既知スキップドメインでスキップした場合も、3. の Wayback Machine フォールバックは必ず一度試すこと。ただしペイウォール記事やボット保護のかかったサイトはスナップショットが存在しない（arstechnica.com / reuters.com の記事 URL などで実測済み）か、スナップショット自体がペイウォール状態のことがあるため**ベストエフォート**扱いとし、取得できなければ 4. に進む
        - **例外: youtube.com / youtu.be はこの Wayback フォールバックも行わない。** 他の既知スキップドメインと異なり**2.（JS レンダリング後の再取得）も 3.（Wayback Machine フォールバック）も実行せず**、直ちに 4.（代替URLフォールバック）に進み、そこでも本文が得られなければ 5.（コメントベース要約）で要約する。動画ページはそもそも要約に使える本文テキストを持たず（`<title>` が空で定型の meta description しか返らない）、Wayback のスナップショットは status 200 で存在するもののタグ除去後の本文が約270文字（動画タイトルとフッターナビのみ）しかなく、上記「本文相当のテキストが 500 文字未満」の失敗判定に必ず該当するためである（実測済み）
        - **例外: qwen.ai も youtube.com / youtu.be と同様に、2.（JS レンダリング後の再取得）も 3.（Wayback Machine フォールバック）も実行せず**、直ちに 4.（代替URLフォールバック）に進み、そこでも本文が得られなければ 5.（コメントベース要約）で要約する。`qwen.ai/blog?id=...` 等のページはクライアントサイド描画で WebFetch はタイトル「Qwen」しか返さず、servo-fetch は `-t 20` でもタイムアウトし、Wayback のスナップショットも本文が「Qwen」のみであるためである（実測済み）
      - **元URL のパス（クエリ文字列・フラグメントを除く）が `.pdf` で終わる場合（大文字小文字を問わない）は WebFetch を試行しない。** PDF は HTTP 200 / `Content-Type: application/pdf` で正常に返るため下記の 4xx/5xx 失敗分岐に乗らず、それでいて WebFetch は圧縮ストリーム（FlateDecode / ASCII85 等）のまま返すため本文を抽出できない。usenix.org / gwern.net / web.mit.edu / github.com などドメインを問わず発生する
        - この場合は既知スキップドメインと異なり、**2.（JS レンダリング後の再取得）も 3.（Wayback Machine フォールバック）も実行しない**。サーバーは正しく PDF を返しているだけなので JS レンダリングしても得られるものはなく、Wayback のスナップショットも同じ PDF だからである。直ちに 4.（代替URLフォールバック）に進み、そこでも本文が得られなければ 5.（コメントベース要約）で要約する
        - **例外: arXiv は先に URL を正規化する。** 元URL が `arxiv.org/pdf/<id>`（末尾に `v<N>` や `.pdf` が付く形を含む）の場合は `arxiv.org/abs/<id>` に書き換えたうえで、通常どおり WebFetch 以降のフロー（2. / 3. を含む）を実行する。`arxiv.org/abs/` は HTML を HTTP 200 で返すため、アブストラクトを要約の材料にできる（`arxiv.org/pdf/` は `application/pdf`）
      - **元URL が `openai.com/index/<slug>` の場合**は、3. に進む前に `curl -sL https://openai.com/blog/rss.xml` を取得し、`<link>` が該当 slug に一致する `<item>` の `<description>`（1-2文のサマリー）を要約の一次情報として使い、取得できたらそれを採用して 3. 以降は行わない。該当 item が見つからなければ通常どおり 3. に進む
      - **元URL のパス（クエリ文字列・フラグメントを除く）が `/@<ユーザー名>/<数字のみのID>` 形式の場合は、ドメインを問わず Mastodon/fediverse の投稿ページとみなし、WebFetch を試行しない。** 例: `grapheneos.social/@GrapheneOS/117057099753905023`, `mathstodon.xyz/@mjd/115096720350507897`, `beige.party/@intransitivelie/117057396732763183`
        - 代わりに公開 REST API を curl で叩き、返却 JSON の `content` フィールド（HTML）からタグを除去したテキストを要約の一次情報として使う。認証は不要で、投稿本文が完全な形で返る（grapheneos.social / mathstodon.xyz / beige.party で実測済み）
          ```
          curl -sS --max-time 30 "https://<ホスト名>/api/v1/statuses/<数字ID>"
          ```
        - `spoiler_text` が空文字列でない場合は CW（内容警告）として要約に併記してよい
        - HTTP 200 かつ `content` が非空なら**取得成功**として扱い、2.（JS レンダリング後の再取得）と 3.（Wayback Machine フォールバック）はスキップして要約に進む。**Mastodon の投稿は短文であることが多いため、下記の「本文相当のテキストが 500 文字未満」という失敗判定はこの分岐には適用しない**
        - HTTP 404 / `{"error": ...}` 形式の JSON（削除済み投稿など）/ `content` が空、のいずれかの場合は、`.pdf` と同様に **2. も 3. も実行せず**直ちに 4.（代替URLフォールバック）に進み、そこでも本文が得られなければ 5.（コメントベース要約）で要約する。Mastodon の投稿ページはクライアントサイド描画のため、servo-fetch で JS レンダリングしてもインスタンスの About ページしか得られず、Wayback のスナップショットも "To use the Mastodon web application, please enable JavaScript" しか含まないことを実測済みだからである
        - インスタンスは多数存在し列挙では追随できないため、**この判定は既知スキップドメインリストではなく上記の URL パターンで行う**（リスト自体には追加しない）
      - **元URL が discuss.grapheneos.org のスレッドの場合は、WebFetch を試行せず Flarum の公開 API を curl で叩く。** 対象はホストが `discuss.grapheneos.org` で、パス（クエリ文字列・フラグメントを除く）が `/d/<数字ID>`、`/d/<数字ID>-<slug>`、またはその後ろに `/<投稿番号>` が付く形の URL。Flarum 製フォーラムのため HTML は `<noscript>` 内にしか本文がなく、WebFetch は冒頭の「Something went wrong while trying to load the full version of this site」で失敗扱いになる（繰り返し観測済み）
        ```
        curl -sS -g --max-time 20 -H 'Accept: application/json' -w "%{http_code}\n" -o /tmp/flarum_post.json "https://discuss.grapheneos.org/api/posts?filter[discussion]=<数字ID>&filter[number]=<投稿番号>"
        ```
        - `<投稿番号>` は URL 末尾の投稿番号、なければ `1`（スレッドの最初の投稿）。`[` `]` を curl の glob として解釈させないため **`-g` は必須**。認証は不要
        - 本文は `.data[0].attributes.contentHtml` からタグを除去したテキストの冒頭約3000文字を使い、スレッドタイトルは `included` 内の `type` が `discussions` の要素の `attributes.title` で確認できる。`/api/discussions/<数字ID>` の `included` に含まれる posts は先頭が最初の投稿とは限らないため使わないこと
        - 指定した投稿が「スレッド固定」などのイベント投稿で `contentHtml` を持たない場合は、`<投稿番号>` を `1` にして一度だけ取り直す
        - HTTP 200 かつ `contentHtml` が非空なら**取得成功**として扱い、2.（JS レンダリング後の再取得）と 3.（Wayback Machine フォールバック）はスキップして要約に進む。**フォーラム投稿は短いこともあるため、下記の「本文相当のテキストが 500 文字未満」という失敗判定はこの分岐には適用しない**
        - 上記を満たさない場合（HTTP 200 以外、タイムアウト、`data` が空配列、`contentHtml` が空）は失敗として扱い、**2.（servo-fetch）は実行せず**直ちに 3.（Wayback Machine フォールバック）に進み、以降は通常どおり 4. → 5. の順で処理する
        - discuss.grapheneos.org は既知スキップドメインリストには追加しない（上記 API で取得できるため）
      - **元URL が GitHub リポジトリのトップページ相当の場合は、WebFetch より先に README の原文を curl で取得する。** 対象はホストが `github.com`（`www.` を含む）で、パス（クエリ文字列・フラグメントを除く）が `/<owner>/<repo>`、またはその後ろに `/` や `/tree/<branch>` が付くだけの形（`#readme` 等のフラグメント付きも含む）。WebFetch はリポジトリページのナビゲーション・ファイル一覧などに埋もれて README 本文が十分に反映されないため
        - `/pull/`・`/issues/`・`/blob/`・`/releases/`・`/discussions/` 等のサブページや、`.pdf` で終わるパスは対象外とし、従来どおりのフローで処理する
        - まず GitHub API で README を取得する（ファイル名やデフォルトブランチは API 側が解決する）。失敗した場合（HTTP 200 以外、または本文が空）は raw.githubusercontent.com を試す
          ```
          curl -sS --max-time 30 -H "Accept: application/vnd.github.raw" "https://api.github.com/repos/<owner>/<repo>/readme"
          curl -sSL --max-time 30 "https://raw.githubusercontent.com/<owner>/<repo>/HEAD/README.md"
          ```
        - HTTP 200 かつ本文が空でなければ**取得成功**として扱い、冒頭約3000文字を要約の材料に使って 2.（JS レンダリング後の再取得）と 3.（Wayback Machine フォールバック）はスキップする。**README は短いこともあるため、下記の「本文相当のテキストが 500 文字未満」という失敗判定はこの分岐には適用しない**
        - どちらも失敗した場合（リポジトリ削除・非公開等）は、通常どおり元URL への WebFetch 以降のフローで処理する
        - gh CLI はワークフロー上で認証されていないため使わないこと
      - **元URL が crates.io のクレートページの場合は、WebFetch を試行せず crates.io の JSON API を curl で叩く。** 対象はホストが `crates.io`（`www.` を含む）で、パスが `/crates/<name>` または `/crates/<name>/<version>`（後ろに `/` 等が付くものも含む）の URL。クレートページはクライアントサイド描画のため、WebFetch はページタイトル「crates.io: Rust Package Registry」しか返さない（実測済み）
        - crates.io API は **User-Agent ヘッダーがないと HTTP 403 を返す**ため、必ず `-A` を付けること（実測済み）。まずクレート情報を取得し、`crate.description` / `crate.repository` / `crate.homepage` と、URL にバージョンがなければ `crate.default_version` を控える。続けて README（HTML）を取得し、本文は `node scripts/extract-html-text.mjs` で取り出す。README のエンドポイントはバージョン指定が必須（`/crates/<name>/readme` は HTTP 400 になる）
          ```
          curl -sS --max-time 20 -A "my-ambient-agents (hackernews-top10)" "https://crates.io/api/v1/crates/<name>" | jq '.crate | {name, description, repository, homepage, default_version}'
          curl -sSL --max-time 20 -A "my-ambient-agents (hackernews-top10)" -w "%{http_code}\n" -o /tmp/crate_readme.html "https://crates.io/api/v1/crates/<name>/<version>/readme"
          node scripts/extract-html-text.mjs /tmp/crate_readme.html
          ```
        - README が HTTP 200 で本文が空でなければ、`description` と README 冒頭約3000文字を要約の材料にして**取得成功**として扱い、2.（JS レンダリング後の再取得）と 3.（Wayback Machine フォールバック）はスキップする。**README は短いこともあるため、下記の「本文相当のテキストが 500 文字未満」という失敗判定はこの分岐には適用しない**
        - README が取得できない・空の場合で、`repository` が GitHub リポジトリの URL なら、上記「GitHub リポジトリのトップページ相当」の手順で README を取得する。それも失敗し `description` だけが得られた場合は、それを補助材料として 4.（代替URLフォールバック）→ 5.（コメントベース要約）に進む
        - クレート情報の取得自体が失敗した場合（HTTP 404 = クレート不存在、その他 200 以外、タイムアウト）は、2.（servo-fetch）も 3.（Wayback Machine フォールバック）も実行せず、直ちに 4. → 5. の順で処理する。Wayback のスナップショットもクライアントサイド描画前の HTML で、本文はタイトル「crates.io: Rust Package Registry」のみであることを実測済み
        - crates.io は既知スキップドメインリストには追加しない（上記 API で取得できるため）
      - **元URL が nvd.nist.gov の CVE 詳細ページの場合は、WebFetch も servo-fetch も試行せず NVD の公開 JSON API を curl で叩く。** 対象はホストが `nvd.nist.gov`（`www.` を含む）で、パスが `/vuln/detail/<CVE ID>` の URL（CVE ID は大文字小文字を問わないが、API には `CVE-YYYY-NNNN` の大文字形式で渡す）。CVE 詳細ページは本文を非同期に描画するため WebFetch / curl はタイトル「NVD - Home」程度しか返さず、servo-fetch でもヘッダー・ナビゲーションしか得られず、Wayback のスナップショットも同じ空シェルで、curl はブラウザ以外からは Cloudflare の 403 になることもある（いずれも実測済み）。一方 API は API キーなしで HTTP 200 の JSON を返す（実測済み）
        - **元URL が cve.org の CVE レコードページの場合も同じ分岐で処理する。** 対象はホストが `cve.org`（`www.` を含む）で、パスが `/CVERecord`、クエリに `id=<CVE ID>` を持つ URL（CVE ID はクエリ値から取り出す）。cve.org はクライアントサイド描画の SPA で、WebFetch / curl は空の `<div id="app">` とタイトル「Common vulnerabilities and Exposures (CVE)」しか返さない（実測済み）。下記の NVD API → CVE.org API の順で取得する
        ```
        curl -sS --max-time 30 -A "my-ambient-agents (hackernews-top10)" "https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=<CVE ID>" | jq '.vulnerabilities[0].cve | {id, published, vulnStatus, description: ([.descriptions[]? | select(.lang=="en") | .value][0]), cvss: [.metrics[]?[]? | {source, score: .cvssData.baseScore, severity: .cvssData.baseSeverity, vector: .cvssData.vectorString}], cisaExploitAdd, cisaVulnerabilityName, weaknesses: [.weaknesses[]?.description[]?.value], references: [.references[:10][]?.url]}'
        ```
        - `description` が空でなければ**取得成功**として扱い、説明文・CVSS スコア・CISA KEV 掲載有無（`cisaExploitAdd` が非 null なら掲載済み）・CWE を要約の材料にして、2.（JS レンダリング後の再取得）と 3.（Wayback Machine フォールバック）はスキップする。**CVE の説明文は短いため、下記の「本文相当のテキストが 500 文字未満」という失敗判定はこの分岐には適用しない**。`references` にベンダーのアドバイザリやリリースノートがあれば、4.（代替URLフォールバック）の候補として本文の補強に使ってよい
        - NVD API が HTTP 200 以外・タイムアウト・`totalResults` が 0（公開直後で NVD 未登録の CVE など）の場合は、CVE.org の API で CVE レコードを取得する。HTTP 200 で `description` が空でなければ上記と同様に取得成功として扱い、`affected`（影響製品・バージョン）と `cwe` も要約の材料にする。存在しない CVE ID では HTTP 404 が返る（実測済み）
          ```
          curl -sS --max-time 30 -A "my-ambient-agents (hackernews-top10)" "https://cveawg.mitre.org/api/cve/<CVE ID>" | jq '{title: .containers.cna.title, description: ([.containers.cna.descriptions[]? | select(.lang | startswith("en")) | .value][0]), affected: [.containers.cna.affected[]? | {vendor, product, versions: [.versions[]? | {version, lessThan, lessThanOrEqual, status}]}][:10], cwe: [.containers.cna.problemTypes[]?.descriptions[]? | (.cweId // .description)], references: [.containers.cna.references[:10][]?.url]}'
          ```
        - どちらでも説明文が得られなかった場合は、2.（servo-fetch）も 3.（Wayback Machine フォールバック）も実行せず、直ちに 4. → 5. の順で処理する
        - nvd.nist.gov / cve.org は既知スキップドメインリストには追加しない（上記 API で取得できるため）
      - **元URL が nature.com の記事ページの場合は、WebFetch を試行せず cookie を保持する curl で取得する。** 対象はホストが `nature.com` またはそのサブドメイン（`www.` を含む）で、パスが `/articles/` で始まる URL。nature.com は初回アクセス時に `idp.nature.com/authorize?response_type=cookie...` へ 303 リダイレクトするが、これは cookie 発行のためであり、cookie を保持して追従すれば元記事に戻って HTTP 200 で本文 HTML が返る（`d41586-...` のニュース記事、`s41586-...` の論文記事の両方で実測済み）。WebFetch は cookie を保持しないため、この 303 を「認証必須」と誤認して失敗する
        ```
        curl -sSL --max-time 30 -c /tmp/nature_cookies.txt -b /tmp/nature_cookies.txt -w "%{http_code}\n" "<元URL>" -o /tmp/nature.html
        ```
        - 取得した HTML から `<script>` / `<style>` 要素とタグを除去し、`og:description`（`<meta property="og:description" content="...">`）、論文なら Abstract 節（`id="Abs1-content"` 等）、ニュース記事ならリード段落を要約の材料にする（冒頭約3000文字）。本文の大部分はサブスクリプション限定のため、アブストラクト／リードに基づく要約である旨を注記してよい
        - HTTP 200 かつ `og:description` または Abstract が空でなければ**取得成功**として扱い、2.（JS レンダリング後の再取得）と 3.（Wayback Machine フォールバック）はスキップして要約に進む。**ニュース記事は無料部分が短いため、下記の「本文相当のテキストが 500 文字未満」という失敗判定はこの分岐には適用しない**
        - 上記を満たさない場合（HTTP 200 以外、タイムアウト、`og:description` と Abstract がともに空）は失敗として扱い、**2.（servo-fetch）は実行せず**直ちに 3.（Wayback Machine フォールバック）に進み、以降は通常どおり 4. → 5. の順で処理する
        - nature.com は既知スキップドメインリストには追加しない（上記 curl で取得できるため）
      - **元URL が theverge.com / newyorker.com / wired.com / newscientist.com の記事の場合は、WebFetch を試行せず curl で取得する。** 対象はホストが `theverge.com` / `newyorker.com` / `wired.com` / `newscientist.com` またはそれらのサブドメイン（`www.` を含む）の URL。いずれも WebFetch がツールレベルでブロックしている（`Claude Code is unable to fetch from ...`）が、curl なら HTTP 200 で記事 HTML が返り、JSON-LD（`<script type="application/ld+json">`）の `articleBody` に記事全文が含まれる（4ドメインとも実測済み）
        - **このドメイン群では curl に `-A`（ブラウザの User-Agent）を付けないこと。** newscientist.com はブラウザ UA 付きの curl には HTTP 406 を返し、UA なし（curl 既定）なら HTTP 200 で `articleBody` 入りの HTML を返す（実測済み）
        ```
        curl -sSL --max-time 30 -w "%{http_code}\n" "<元URL>" -o /tmp/jsonld_article.html
        ```
        - 本文は JSON-LD の `articleBody` を JSON としてデコードして取り出し、冒頭約3000文字を要約の材料にする。`articleBody` が空のときは `og:description` を補助的に使う。抽出は次のコマンドで行う（1行目に文字数、2行目以降に本文を出力する）
        ```
        python3 -I -c '
        import json, re, html
        s = open("/tmp/jsonld_article.html", encoding="utf-8", errors="replace").read()
        body = ""
        def walk(o):
            global body
            if isinstance(o, dict):
                if not body and isinstance(o.get("articleBody"), str): body = o["articleBody"]
                for v in o.values(): walk(v)
            elif isinstance(o, list):
                for v in o: walk(v)
        for m in re.finditer(r"<script[^>]*type=\"application/ld\+json\"[^>]*>(.*?)</script>", s, re.S):
            try: walk(json.loads(m.group(1)))
            except Exception: pass
        if not body:
            m = re.search(r"<meta[^>]+property=\"og:description\"[^>]+content=\"([^\"]*)\"", s)
            body = "(og:description) " + html.unescape(m.group(1)) if m else ""
        print(len(body)); print(body[:3000])
        '
        ```
        - HTTP 200 かつ `articleBody` が空でなければ**取得成功**として扱い、2.（JS レンダリング後の再取得）と 3.（Wayback Machine フォールバック）はスキップして要約に進む
        - 上記を満たさない場合（HTTP 200 以外、タイムアウト、`articleBody` が空）は失敗として扱い、**2.（servo-fetch）は実行せず**直ちに 3.（Wayback Machine フォールバック）に進み、以降は通常どおり 4. → 5. の順で処理する。`og:description` しか得られなかった場合は、Wayback 等でも本文が得られなかったときの補助材料として使ってよい
        - theverge.com / newyorker.com / wired.com / newscientist.com は既知スキップドメインリストには追加しない（上記 curl で取得できるため。スキップして Wayback に回すと見出しとリード程度しか得られない）
      - **元URL が cnbc.com の記事の場合は、WebFetch を試行せずブラウザの User-Agent を付けた curl で取得する。** 対象はホストが `cnbc.com` またはそのサブドメイン（`www.` を含む）の URL。cnbc.com は WebFetch や User-Agent なしの curl には HTTP 403 を返すが、ブラウザの User-Agent を付けた curl なら HTTP 200 で記事 HTML が返る（実測済み）
        ```
        UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
        curl -sSL --max-time 30 -A "$UA" -w "%{http_code}\n" "<元URL>" -o /tmp/cnbc_article.html
        ```
        - cnbc.com の JSON-LD には `articleBody` が含まれないため、上記 theverge.com / newyorker.com / wired.com / newscientist.com 用の抽出スクリプトは使えない。本文は `data-module="ArticleBody"` 以降の `<p>` 要素から取り出し、冒頭約3000文字を要約の材料にする。段落が得られないときは `og:description` を補助的に使う。抽出は次のコマンドで行う（1行目に文字数、2行目以降に本文を出力する）
        ```
        python3 -I -c '
        import re, html
        s = open("/tmp/cnbc_article.html", encoding="utf-8", errors="replace").read()
        i = s.find("data-module=\"ArticleBody\""); seg = s[i:] if i >= 0 else ""
        ps = [html.unescape(re.sub(r"<[^>]+>", "", p)).strip() for p in re.findall(r"<p[^>]*>(.*?)</p>", seg, re.S)]
        body = "\n".join(p for p in ps if len(p) > 40)
        if not body:
            m = re.search(r"<meta[^>]+property=\"og:description\"[^>]+content=\"([^\"]*)\"", s)
            body = "(og:description) " + html.unescape(m.group(1)) if m else ""
        print(len(body)); print(body[:3000])
        '
        ```
        - HTTP 200 かつ本文（`og:description` ではなく段落から得たもの）が空でなければ**取得成功**として扱い、2.（JS レンダリング後の再取得）と 3.（Wayback Machine フォールバック）はスキップして要約に進む
        - 上記を満たさない場合（HTTP 200 以外、タイムアウト、本文が空）は失敗として扱い、**2.（servo-fetch）は実行せず**直ちに 3.（Wayback Machine フォールバック）に進み、以降は通常どおり 4. → 5. の順で処理する。`og:description` しか得られなかった場合は、Wayback 等でも本文が得られなかったときの補助材料として使ってよい
        - cnbc.com は既知スキップドメインリストには追加しない（上記 curl で取得できるため）
      - **元URL が cnn.com の記事の場合は、WebFetch を試行せず curl で取得する。** 対象はホストが `cnn.com` またはそのサブドメイン（`www.` / `edition.` 等を含む）の URL。cnn.com は WebFetch には HTTP 451（Unavailable For Legal Reasons）を返すが、curl なら User-Agent の有無にかかわらず HTTP 200 で記事本文入りの HTML が返る（通常記事・live-news ページとも実測済み）
        ```
        curl -sSL --max-time 30 -w "%{http_code}\n" "<元URL>" -o /tmp/cnn_article.html
        node scripts/extract-html-text.mjs /tmp/cnn_article.html
        ```
        - 本文抽出は手順5冒頭の「curl で取得した HTML の本文抽出」と同じく `scripts/extract-html-text.mjs` を使う（1行目が本文の文字数）。CNN の記事は `<article>` 内に本文があるため、2行目は通常 `article` になる
        - HTTP 200 で本文相当のテキストが 500 文字以上あれば**取得成功**として扱い、2.（JS レンダリング後の再取得）と 3.（Wayback Machine フォールバック）はスキップして冒頭約3000文字を要約の材料にする
        - それ以外（HTTP 200 以外、タイムアウト、500 文字未満）は失敗として扱い、**2.（servo-fetch）は実行せず**直ちに 3.（Wayback Machine フォールバック）に進み、以降は通常どおり 4. → 5. の順で処理する
        - cnn.com は既知スキップドメインリストには追加しない（上記 curl で取得できるため。スキップして Wayback に回すと広告 UI とナビゲーションが大半でタイトル程度しか得られないことを実測済み）
      - **元URL が gatesnotes.com の記事の場合は、WebFetch も curl も試行せず、最初から servo-fetch skill に従い `--format text` で取得する。** 対象はホストが `gatesnotes.com` またはそのサブドメイン（`www.` を含む）の URL。gatesnotes.com は WebFetch と User-Agent なしの curl には HTTP 403 を返し、ブラウザ UA の curl でも HTTP 200 で本文のない Next.js の空シェル（約2KB）しか返さない。Wayback のスナップショットも同じ空シェルで、servo-fetch のデフォルト（markdown）でもタイトルとリードしか得られない。一方 servo-fetch の `--format text` なら記事本文全体が得られる（いずれも複数記事で実測済み）
        ```
        npx --yes servo-fetch@0.14.2 "<元URL>" --settle 6000 -t 40 --format text > /tmp/gatesnotes.txt
        ```
        - 出力の冒頭はサイトのメニュー、末尾には無限スクロールで読み込まれた別記事が続く。**最初の「By Bill Gates published on ...」の行の直後から、次の「published on」の行の手前までが対象記事の本文**なので、その範囲の冒頭約3000文字を要約の材料に使う（2つ目以降の記事の内容を混ぜないこと）
        - 対象範囲の本文が 500 文字以上あれば**取得成功**として扱い、2. と 3.（Wayback Machine フォールバック）はスキップして要約に進む
        - それ以外（タイムアウト、500 文字未満）は失敗として扱い、3.（Wayback Machine フォールバック）も空シェルしか得られないため実行せず、直ちに 4. → 5. の順で処理する
        - gatesnotes.com は既知スキップドメインリストには追加しない（上記 servo-fetch で取得できるため。スキップして Wayback に回しても空シェルしか得られない）
      - **HTTP 4xx / 5xx（402, 403, 404, 406, 429, 451 等すべて）/ paywall / 認証必須 / タイムアウト / SSL・TLS 接続エラー等で明示的に失敗した場合**は 3.（Wayback Machine フォールバック）に進む（WebFetch の 403 と、WebFetch のツールレベルブロック `Claude Code is unable to fetch from ...` だけは、下記の curl 再試行を1回挟んでから進む）
        - ステータスコードが明示的に返った時点で「取得失敗」と確定させ、同じ URL へのリトライや別ツール（curl / servo-fetch）での再取得は行わず、直ちに 3. に進むこと（429 のようなレートリミットも、待機・リトライせずフォールバックする）。**例外は次の「WebFetch が HTTP 403 を返した場合の curl 再試行」と、後述の「WebFetch がツールレベルでブロックされた場合の curl 再試行」の2つだけ**
        - **例外: WebFetch が HTTP 403 を返した場合に限り、3. に進む前にブラウザの User-Agent を付けた curl で同じ URL を1回だけ再取得する。** WebFetch 固有のリクエストだけを弾くサイトがあり、その場合は curl なら HTTP 200 で本文が返る（0xcc.io・nobelprize.org で実測済み）。対象は WebFetch の 403 のみで、403 以外のステータス・タイムアウト・TLS エラーや、上の個別手順の中で curl を使った結果の 403 には適用しない。待機やリトライの繰り返しはしない
          ```
          UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
          curl -sSL --max-time 30 -A "$UA" -w "%{http_code}\n" "<元URL>" -o /tmp/retry403.html
          node scripts/extract-html-text.mjs /tmp/retry403.html
          ```
          - 本文抽出には手順5冒頭の「curl で取得した HTML の本文抽出」に従い `scripts/extract-html-text.mjs` を使う（1行目が本文の文字数）
          - HTTP 200 で、本文相当のテキストが 500 文字以上あり、下記の「ボット検証ページ」「取得内容不一致」のどちらにも当たらなければ**取得成功**として扱う。2.（JS レンダリング後の再取得）と 3.（Wayback Machine フォールバック）はスキップし、冒頭約3000文字を要約の材料にする
          - それ以外（HTTP 200 以外、タイムアウト、500 文字未満、ボット検証ページ、内容不一致）はすべて失敗として扱い、**2.（servo-fetch）は実行せず**直ちに 3.（Wayback Machine フォールバック）に進む。以降は通常どおり 4. → 5. の順で処理する
          - この再試行で取得できたドメインは既知スキップドメインリストに追加しない。curl でも 403 になるドメインであっても、追加するのは繰り返し観測された場合だけにする（既存の方針どおり）
        - **WebFetch が `Claude Code is unable to fetch from <ドメイン>` で即失敗した場合（ツールレベルのドメインブロック）は、ドメインを問わず 3. に進む前に curl で同じ URL を1回だけ再取得する。** これはサーバーの応答ではなく WebFetch 側がドメイン単位で拒否しているだけなので、curl ならサーバーは通常どおり本文を返すことが多い（rockpapershotgun.com・nypost.com で、User-Agent なしの curl が HTTP 200 で記事本文入りの HTML を返すことを実測済み）。ブロック対象のドメインは増え続けており列挙では追随できないため、**この判定はエラーメッセージで行い、該当ドメインを既知スキップドメインリストに追加しない**（スキップすると curl で取れる本文の取得経路を潰すことになる）
          ```
          curl -sSL --max-time 30 -w "%{http_code}\n" "<元URL>" -o /tmp/toolblock.html
          node scripts/extract-html-text.mjs /tmp/toolblock.html
          ```
          - 上記の theverge.com / newscientist.com 等と同じ理由で、**この再試行では `-A`（ブラウザの User-Agent）を付けない**
          - 判定は上記「WebFetch が HTTP 403 を返した場合の curl 再試行」と同じ: HTTP 200 で、本文相当のテキストが 500 文字以上あり、ボット検証ページ・取得内容不一致のどちらにも当たらなければ**取得成功**として扱い、2. と 3. はスキップして冒頭約3000文字を要約の材料にする。それ以外はすべて失敗として扱い、**2.（servo-fetch）は実行せず**直ちに 3.（Wayback Machine フォールバック）に進む
          - 上記の個別手順ですでに curl で取得するドメイン（theverge.com 等）や、web.archive.org / archive.org（3. で curl を使う）、および下記の試行禁止ドメインにはこの再試行を適用しない
        - **SSL/TLS 接続エラーも同様に「取得失敗」として直ちに 3. に進む。** 具体的には `self signed certificate` / `unable to verify the first certificate` / `ERR_TLS_CERT_ALTNAME_INVALID` / `Hostname/IP does not match certificate's altnames` / `certificate has expired` / `WRONG_VERSION_NUMBER` / `unknown certificate verification error` などのメッセージで現れる。TLS ハンドシェイクの段階で接続が終了しておりサーバー本文は一切得られないため、同じ URL へのリトライや curl / servo-fetch での再取得をしても結果は変わらない
          - **証明書検証を無効化する回避策（`curl -k` / `--insecure` / `NODE_TLS_REJECT_UNAUTHORIZED=0` 等）は使用禁止。** 検証を切って取得を試みてはならない。証明書が壊れているサイトの本文は 3. 以降のフォールバックで代替する
      - **HTTP 200 で返っても、以下に該当する場合は「取得失敗」として扱い 2. に進む**（SPA がクライアントサイドで本文を描画するため、サーバーが返す HTML が空のシェルのみというケース。取得が「成功」扱いになるので見落としやすい。ただし直後の「ボット検証ページ」に該当する場合はそちらが優先され、2. には進まない）
        - レスポンスがページタイトルや meta description のみで本文が含まれない
        - 本文相当のテキストが 500 文字未満
        - 「Loading」「JavaScript required」「Enable JavaScript」等しか含まれない
      - **HTTP 200 で十分な長さがあっても、WebFetch の結果がサイトのナビゲーション・メニュー・過去記事リスト・会員登録案内などだけで、記事本文が含まれていない場合は「ナビゲーション支配ページ」として扱う。** 本文がページ冒頭の大量のナビゲーションより後ろにあり、WebFetch が本文に到達できていないケースで、サーバーは本文入りの HTML を返している（developers.google.com/search/blog、space.com で観測）
        - この場合は 2. に進む前に、ブラウザの User-Agent を付けた curl で同じ URL を1回だけ取得し、手順5冒頭の `scripts/extract-html-text.mjs` で本文を抽出する（コマンドは上記「WebFetch が HTTP 403 を返した場合の curl 再試行」と同じで、出力先を `/tmp/navpage.html` にする）
        - HTTP 200 で、本文相当のテキストが 500 文字以上あり、その内容がストーリータイトルの記事本文である（ナビゲーションやボット検証ページではない）と判断できれば**取得成功**として扱い、2. と 3. はスキップして要約に進む
        - それ以外は「HTTP 200 だが実質的なコンテンツなし」と同じ扱いで 2.（JS レンダリング後の再取得）に進み、以降は通常どおり 3. → 4. → 5. の順で処理する
        - このケースのドメインは既知スキップドメインリストに追加しない（スキップすると本文の取得経路を潰すことになる）
      - **HTTP 200 でも以下のいずれかのボット検証ページだった場合は「ボット検証」による取得失敗として扱い、上記の 2. ではなく直ちに 3.（Wayback Machine フォールバック）に進む**（servo-fetch でも検証は突破できない。上記「実質的なコンテンツなし」の判定より優先する）
        - Anubis: タイトル「Making sure you're not a bot!」、「Protected by Anubis」や Anubis / Techaro の表記を含む
        - Cloudflare チャレンジ: 「Just a moment...」「Attention Required」「Checking your browser」「Enable JavaScript and cookies to continue」を含む
        - 汎用の検証ページ: 「One moment, please...」「Please wait while your request is being verified」「Verifying you are human」「Verifying your browser」を含む
        - これらはドメインではなくボット対策ソフトウェア／サービス単位の対策のため、判定は内容で行う。既知スキップドメインリストへの追加は繰り返し観測されたドメインに限る
      - **WebFetch がリダイレクト先として `https://www.google.com/sorry/...`（Google の CAPTCHA ページ。blogspot.com 等で発生）を返した場合も「ボット検証」による取得失敗として扱い、リダイレクト先は追わずに直ちに 3.（Wayback Machine フォールバック）に進む**
      - **HTTP 200 で本文が十分な長さ（500 文字以上）あっても、その内容がストーリータイトルと明らかに別の話題だった場合は「取得内容不一致」による取得失敗として扱い、2.（servo-fetch）は実行せず直ちに 3.（Wayback Machine フォールバック）に進み、以降は通常どおり 4. → 5. の順で処理する**（例: タイトルはピクセルフォントやマイコンの話なのに、本文が食品偽装や水質に関する文書だった）
        - サーバー自体が別の内容を返しているため JS レンダリングしても正しい本文は得られないが、Wayback のスナップショットには正しい本文が残っている可能性がある
        - **不一致の内容は要約に一切使ってはならない**（誤った要約を書くくらいなら 5. のコメントベース要約にする）
        - 判定は意味的に行う。HN のタイトルは比喩・ユーモア・固有名詞のみであることが多いため、**本文にタイトルのキーワードが含まれないことだけでは不一致と判定しない**。本文の主題がタイトルと明らかに無関係な場合に限って適用する
        - 上記「ボット検証ページ」「実質的なコンテンツなし（500 文字未満等）」に該当する場合はそちらの判定を優先する
        - 診断ツールやステータスページなど、アクセス時点の「現在の状態」を返すページの内容差異はこの判定の対象外とする
   2. **JS レンダリング後の再取得**: 1. が上記の「HTTP 200 だが実質的なコンテンツなし」に該当した場合のみ、**servo-fetch skill** に従ってページを再取得する。本文が取得できたらそれを使い、失敗したら 3.（Wayback Machine フォールバック）に進む
      - HTTP 4xx / 5xx（403, 404, 429, 451 等）/ ボット検証 / 取得内容不一致 / ペイウォール / SSL・TLS 接続エラーで失敗したケースは、そもそもサーバーが本文を返していないため JS レンダリングしても内容は得られない（TLS 失敗は「HTTP 200 だが実質的なコンテンツなし」にも該当しないので、そもそも 2. の対象外である）。**この場合 servo-fetch は実行せず、直ちに 3.（Wayback Machine フォールバック）に進む**
   3. **Wayback Machine フォールバック（curl 経由）**: 元URL が HTTP 4xx / 5xx / ボット検証 / 取得内容不一致 / ペイウォール / 認証必須 / タイムアウト / SSL・TLS 証明書エラーで失敗した場合、元URL が既知スキップドメインでスキップされた場合（**youtube.com / youtu.be / qwen.ai は 1. に記載の例外で、この手順は実行せず 4. に進む**）、および 2. の JS レンダリングでも本文が得られなかった場合に実行する
      - スナップショットの取得先は `web.archive.org` であり、その正規証明書で TLS 接続する。**元サイトの証明書エラーはここでは再現しないため、SSL/TLS エラーで失敗したときこそ 5.（コメントベース要約）に飛ばさず必ずこの手順を試すこと**
      - **WebFetch は使わず、必ず `curl` を使うこと。** `web.archive.org` / `archive.org` は WebFetch がツールレベルでブロックされている（`Claude Code is unable to fetch from ...`）が、curl からは正常にアクセスできる
      - a. スナップショットの有無を確認する
        ```
        curl -sS --max-time 30 "https://archive.org/wayback/available?url=<元URL>"
        ```
        - レスポンス JSON の `archived_snapshots.closest` が存在し、かつ `status` が `"200"` の場合のみ、その `timestamp`（例: `20260814104128`）を採用する
        - `archived_snapshots` が空オブジェクト `{}` の場合、または `status` が `"200"` 以外の場合はスナップショットなしとして 4. に進む
      - b. スナップショット本文を取得する
        ```
        curl -sSL --max-time 60 "https://web.archive.org/web/<timestamp>if_/<元URL>" -o /tmp/wayback.html
        ```
        - 取得した HTML は手順5冒頭の `node scripts/extract-html-text.mjs /tmp/wayback.html` で本文を抽出し、その冒頭約3000文字を要約の材料として使う（スナップショットもナビゲーションや会員登録モーダルが冒頭を占めることがあるため、単純なタグ除去は使わない）
      - **`<timestamp>` 直後の `if_` サフィックスは必須**（Wayback のバナーや注入 JS を除いた、アーカイブ時点の原本 HTML が返る）。`https://web.archive.org/web/latest/<元URL>` は Wayback のトップページにリダイレクトされ、`https://web.archive.org/web/2/<元URL>` は Cloudflare のブロックページのスナップショットに解決されることがあるため、**どちらの形式も使ってはならない**
      - 取得結果が Cloudflare の「Attention Required」「Just a moment...」「Enable JavaScript and cookies to continue」や Anubis のチャレンジページ（「Making sure you're not a bot!」等）などのブロックページを保存したものだった場合、または 1. と同じ基準（本文相当のテキストが 500 文字未満、タイトルのみ 等）で実質的なコンテンツがないと判断される場合は、**失敗扱いとして 4. に進む**
      - 本文が取得できた場合は、それが**アーカイブ時点のスナップショット**であり最新の内容と異なる可能性がある点に注意して要約する
   4. **代替URLフォールバック**: **ストーリー自身の `text` フィールド**と取得済みコメント（トップレベル＋リプライ）の `text` フィールドから、記事本文を読める代替URL（一次情報、著者の公式ブログ、論文のアブストラクトページ、プレスリリース、GitHub リポジトリなど）を抽出して WebFetch を試みる。HN ではペイウォール記事に有志が一次ソースをコメントすることが多いため有効
      - **試行順は「ストーリーの `text` に含まれる URL」→「コメント由来の候補」とする。** HN で `url` と `text` が併用されている場合、投稿者自身が元記事のブロックを回避できる一次情報（公式ブログ、`xunroll.com` などのスレッド展開サービス、`web.archive.org` スナップショット等）を `text` に添えていることが多く、コメント由来の候補より確度が高いため
      - **`text` 中の `news.ycombinator.com/item?id=...`（関連スレッドへの参照。実測で頻出）は記事本文ではないため候補から除外する**
      - **以下の制約は、抽出元がストーリーの `text` でもコメントでも同じように適用する**
      - **試行禁止ドメイン**: 以下のドメインは WebFetch がツールレベルでブロックしており（`Claude Code is unable to fetch from ...`）、curl での代替手段も確認できていないため **試行してはならない**: `archive.is` / `archive.ph` / `archive.today` / `archive.md` / `archive.li` / `archive.fo` / `12ft.io` / `freedium.cfd`
        - コメントやストーリー本文にこれらの URL が含まれていても無視すること。他に候補がなければ試行せず直ちに 5. のコメントベース要約に進む
      - **`web.archive.org` / `archive.org` は WebFetch 経由のみ禁止**（ツールレベルでブロックされているため）。これらへのアクセスは 3. と同じ curl 手順で行うこと。ストーリーやコメントの `text` 中に `https://web.archive.org/web/<timestamp>/<url>` 形式の URL があった場合は、`<timestamp>` の直後に `if_` を挿入した URL を `curl -sSL --max-time 60` で取得する
      - 1. の既知スキップドメインに該当する URL も同様に対象外とする
      - **パスが `.pdf` で終わる代替URL も 1. と同じ理由（WebFetch がテキストを抽出できない）で対象外とする。** ただし `arxiv.org/pdf/<id>` は 1. と同様に `arxiv.org/abs/<id>` に書き換えれば試行してよい
      - **代替URL のパスが `/@<ユーザー名>/<数字のみのID>` 形式（Mastodon/fediverse の投稿）だった場合は、WebFetch ではなく 1. と同じ `https://<ホスト名>/api/v1/statuses/<数字ID>` の curl 手順で本文を取得する**
      - **代替URL が GitHub リポジトリのトップページ相当の URL だった場合も、WebFetch ではなく 1. と同じ README 取得手順（GitHub API → raw.githubusercontent.com の curl）で本文を取得する**
      - **代替URL が theverge.com（サブドメイン含む）だった場合も、WebFetch ではなく 1. と同じ curl ＋ JSON-LD `articleBody` 抽出手順で本文を取得する**
      - **URL は `<a href="...">` の `href` 属性値から抽出し、リンクの表示テキストは使わない。** HN は長い URL の表示テキストを末尾 `...` で省略する（例: 表示テキスト `https://www.nytimes.com/2026/09/26/science/motel-science-dis...` に対し、`href` には `.../motel-science-discovery.html?unlocked_article_code=...` の完全な URL が入っている。実測済み）ため、表示テキストやタグ除去後のテキストから拾うと URL が壊れる。`<a>` タグを伴わない生の URL 文字列のみ、テキストからの正規表現抽出で補う
      - URL抽出時は HTML エンティティをデコードする（例: `&#x2F;` → `/`、`&amp;` → `&`）
      - 複数ヒットした場合は最初に成功したものを採用する
      - 代替URL が SSL/TLS 証明書エラーで失敗した場合も、証明書検証を無効化して再試行することはせず、次の候補 URL に進む（候補が尽きたら 5. に進む）
      - 代替URL の取得結果も 1. と同じ基準で判定し、「HTTP 200 だが実質的なコンテンツなし」なら servo-fetch skill での再取得を試みてよい
   5. **コメントベース要約**: 元URL・Wayback スナップショット・代替URL のいずれも取得できない場合は、コメント本文から記事内容を推測して要約する

## レポート形式

output-report skill に従い src/content/reports/ にファイルを作成する。
- category: "${AGENT_CATEGORY}"
- slug: ${AGENT_SLUG} (例: src/content/reports/2026-03-06/10-00-${AGENT_SLUG}.md)

本文は以下の構造で書く:

各ストーリーについて（**「データ取得方法」手順2でスコア降順に並べ替えた後の順序**で記載する）:

- 見出しの番号 1〜10 は、**並べ替え後の配列に対して先頭から機械的に振り直す**（1 = 最高スコア、10 = 最低スコア）。topstories API 上の順位は番号として使わない
- 書き出す前に次を検証する: 10件の HN item ID がすべて異なること（同じストーリーを二重に書いていない）、番号が 1 から 10 まで重複・欠番なく並んでいること、**Score** の値が上から下へ単調に減少（同値は可）していること、`> **関連:**` 注記がある場合はそれが指す番号が 1〜10 の範囲内で、相手側のストーリーにも対応する注記があること

## 1. [Story Title](url)

**Score:** {score} | **Comments:** {descendants} | **Posted:** {posted} | [Post](https://news.ycombinator.com/item?id={id})

{ストーリーの内容を2-3文で要約。記事コンテンツが取得できた場合はその内容を優先し、取得できなかった場合はコメントから推測して要約する}

> **関連:** #{N}「{相手ストーリーのタイトル}」も参照（{関係を一言で: 同一イベントの別報道／同一企業・製品の別件 等}）

### Key Discussion Points

- **{commenter}**: {コメントの要約}
  - **{reply_commenter}**: {リプライの要約}（スコア150以上のストーリーのみ、リプライがある場合）
- **{commenter}**: {コメントの要約}

`{posted}` はストーリー item の `time` フィールド（UNIX 秒、HN への投稿時刻）を **JST の `YYYY-MM-DD HH:MM`** に変換した値とする（例: `jq -r '(.time + 32400) | strftime("%Y-%m-%d %H:%M")'`）。数日前に投稿されたストーリーがトップ10に残っている場合や再投稿の場合に、読者が鮮度を判断できるようにするためのもの。`time` は記事自体の公開日ではないため、記事の公開日を推測して書き換えたり、投稿日の新旧でストーリーを除外・並べ替えしたりしてはならない（選定と並び順は「データ取得方法」手順2のとおり）。タイトルに `(2022)` のような年表記がある古い記事の再投稿であることが本文・コメントから明らかな場合は、要約の中でその旨に触れてよい。

ここに載せるのは「データ取得方法」手順3・4の除外条件を通過した有効なコメント・リプライのみとする。**`[dead]` / `[flagged]` / `[delayed]` などのプレースホルダしか本文がないコメントや、削除済みコメントを要約・引用してはならない**（「非表示コメント」等の注記を付けて載せることも不可）。同様に、手順3の「新しい情報・視点を加えない」条件に該当する一言ジョーク・ミーム・格言引用のみ・相槌のみ・メタ言及のコメントやリプライも、要約して載せてはならない。有効なコメントが1件も無いストーリーは `### Key Discussion Points` セクションごと省略する。

コメント・リプライの `by` がストーリーの `by` と完全一致した場合（「データ取得方法」手順3・4の投稿者本人の判定）は、`- **{commenter}**（投稿者）: {コメントの要約}` のように名前の直後に「（投稿者）」を付ける。表記は「（投稿者）」に統一し、「作者」「著者」「開発者」等の言い換えはしない（ストーリーの `by` は HN への投稿者であり、記事の筆者とは限らないため）。コメント本文で「I'm the author」等と本人が筆者・開発者であることを名乗っている場合に限り「（投稿者・記事の筆者）」のように補ってよい。**`by` が一致しないコメントを、文面からの推測で投稿者・筆者扱いしてはならない。**

`> **関連:**` 行は任意で、該当する場合のみ要約の直後に置く（該当しなければ何も書かない）:

- トップ10内で**同じイベント・同じ企業/製品・同じ人物の発言や行動**を扱うストーリーが2件以上あるとき、該当する全ストーリーに**相互に**付ける（3件以上なら相手ごとに1行ずつ）。判断材料はタイトル・取得した記事本文・コメントとし、**ドメインが同じだけ（github.com 等）では関連としない**
- `#{N}` は上記で振り直した**並べ替え後の最終番号**を使う
- 関連があっても、ストーリーの除外・統合・折りたたみはしない。トップ10の選定と並び順は「データ取得方法」手順2のとおり（`docs/declined-issues.md` の #42, #356, #541 参照）

最後に ## Trends セクションを設け、トップ10に共通するテーマや傾向を簡潔にまとめる。関連グループがある場合はここでまとめて触れてよい。
