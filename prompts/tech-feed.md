現在の日本時間: ${JST_TIME}

テック系RSSフィードを巡回し、開発者向けダイジェストレポートを日本語で生成せよ。

## データソースと取得方法

以下の8ソースからデータを取得する。
注意: WebFetch ツールでブロックされるサイトがあるため、データ取得には curl コマンドを使うこと。
XML/Atom のパースには Python（`re.DOTALL` を有効にした正規表現）を使うこと。
`<description>` などが複数行の CDATA で出力されるフィードがあり、単一行前提の grep/sed では中身が空になる。

全ソース共通の取得ルール（タイトルと URL の対応ずれ・取りこぼしを防ぐため）:

- **1ソースにつき1回の Bash 呼び出しに分ける**こと。複数ソースの取得・パースを1回の呼び出しに連結すると出力が数十 KB になり、Bash の出力上限で先頭数 KB のプレビューだけが表示される（persisted-output truncation）。
- パース出力に `head` / `tail` / `[:N]` などの切り詰めを**付け足してはならない**。行数で切ると末尾エントリの TITLE だけが残って URL 行が落ち、別記事の URL を誤って紐付ける事故が起きる。件数・出力量の調整は各スニペットに書かれている範囲（DESC の文字数制限など）に留める。
- 複数フィードを連結取得するスニペット（TechCrunch・Ars Technica）は、curl の標準出力をそのままパイプで渡す形を変えないこと。複数 URL に**単一の `-o` を付けてはならない**（`-o` は1つの URL にしか対応しないため、ファイルには1フィード分しか保存されず、残りは標準出力に流れて失われる）。ファイルに保存したい場合は1本ずつ個別の `-o` で取得し、`cat` で連結してからパースする。
- persisted-output truncation が起きた場合は、表示された先頭プレビューだけで判断せず、保存先として示されたファイルを Read ツールで最後まで読み直してから選別すること。
- レポートに載せる記事は、TITLE と URL が**同じエントリ（同じ行または同じ `---` 区切りブロック）の中で揃って確認できるものだけ**に限る。URL が空、または対応する URL を出力内で確認できないエントリは掲載しない。別エントリの URL や記憶・推測で補ってはならない。

### 1. はてなブックマーク テクノロジー
RSSを取得し、Python で RDF 全体をパースする:

```bash
curl -s --max-time 15 'https://b.hatena.ne.jp/hotentry/it.rss' | python3 -c "
import sys, re, html
from urllib.parse import urlsplit, urlunsplit, parse_qsl, urlencode
TRACK = {'display', 'fbclid', 'gclid'}
def norm(u):
    s = urlsplit(u)
    kept = [(k, v) for k, v in parse_qsl(s.query, keep_blank_values=True) if not k.startswith('utm_') and k not in TRACK]
    q = s.query if len(kept) == len(parse_qsl(s.query, keep_blank_values=True)) else urlencode(kept)
    return urlunsplit((s.scheme, s.netloc, s.path, q, ''))
data = sys.stdin.read()
agg = {}
for m in re.finditer(r'<item rdf:about=\"([^\"]+)\">(.*?)</item>', data, re.DOTALL):
    url = norm(html.unescape(m.group(1)))
    content = m.group(2)
    title = re.search(r'<title>(.*?)</title>', content)
    count = re.search(r'<hatena:bookmarkcount>(.*?)</hatena:bookmarkcount>', content)
    if not title:
        continue
    c = int(count.group(1)) if count and count.group(1).isdigit() else 0
    e = agg.setdefault(url, {'title': html.unescape(title.group(1)), 'count': 0, 'n': 0})
    e['count'] += c
    e['n'] += 1
for url, e in agg.items():
    print(e['count'], e['title'], url, '(merged %d)' % e['n'] if e['n'] > 1 else '')
"
```

はてブ RSS では同一記事が `?utm_source=...` や `?display=b` などの追跡パラメータ違いで別エントリとして出現し、ブックマーク数が分散するため、上記のとおり追跡パラメータ（`utm_*` / `display` / `fbclid` / `gclid`）のみを除去した URL で集約し、ブックマーク数を合算する（`(merged N)` は N 件を1件にまとめたことを示す）。
レポートの元記事リンクとはてブページ URL の組み立てには正規化後の URL を使うこと。`youtube.com/watch?v=...` や `?no=...` のように記事の特定にクエリが必要な URL があるため、クエリ全体を削除してはならない。

各エントリの title, link, bookmarkcount を全件取得すること。

はてブの「テクノロジー」カテゴリは IT 全般を広く扱うカテゴリで、家電・ガジェットのレビュー、医療・健康、税務・資格・就活、政治・行政・芸能・事件のニュース、生活 tips や SNS のバズまとめが高いブックマーク数で混入する。
ブックマーク数は話題性の指標であって技術的価値のシグナルではないため、**ブックマーク数順にそのまま採用せず、取得した全件（最大60件）から次の基準で技術記事を選ぶ**こと。

- 優先する: 実装・コード、ライブラリ／フレームワーク、インフラ・クラウド、セキュリティ、設計・アーキテクチャ、パフォーマンス、AI/LLM の開発利用、OSS・開発ツール、障害レポート／ポストモーテム、標準仕様・プロトコルなど、開発者にとって技術的知見のある記事
- 除外する: 一般消費者向けの家電・ガジェット・製品レビュー、医療・健康・脳科学、税務・控除・資格試験・就活／転職のマインド論、政治・行政・芸能・事件事故のニュース、技術的知見を伴わない生活 tips・SNS バズまとめ
- 除外する（二次転載記事）: GitHub リポジトリ・論文・海外記事・SNS 投稿など他の一次情報を要約・翻訳して紹介するだけで、独自の検証や技術的な深掘りを伴わないニュース集約サイトの転載記事。一次情報（リポジトリ・公式発表・原記事）が他ソースの候補に出ていれば、「同一レポート内の重複」ルールにより一次情報側が代表になる。はてブ枠で元記事リンクだけを一次情報 URL に差し替えて掲載してはならない（ブックマーク数・はてブページ URL と対応しなくなるため）

判断はタイトルのキーワードやドメインによる機械的な除外ではなく、タイトルから読み取れる主題で行うこと（タイトルが「〜がGitHubトレンド1位に」「〜氏：…」のように他者の成果・発言の紹介に見える候補は、採用前に記事ページを確認して二次転載かどうか判断する。特定ドメインを名指しした除外リストを作ってはならない）。
「AI で就活」のように技術用語を含んでいても主題が非技術のものは除外し、逆にハードウェアの内部構造、電池・半導体などの要素技術、開発ツールベンダーの動向のように、一見プロダクト寄りでも開発者にとって技術的知見のあるものは対象に含めてよい。
上記基準を満たす記事が3件に満たない場合は、無理に枠を埋めず件数を減らしてよい。

### 2. Zenn トレンド
次の2本を取得して結合し、URL で重複を除去してから処理する:
- https://zenn.dev/feed （RSS 2.0。常に20件固定で、ページング・件数指定は効かない）
- https://zenn.dev/api/articles?order=weekly&count=30 （週間ランキングの JSON API）

RSS だけでは1日複数回の実行で直近レポートとの重複によりほぼ枯渇する（実測で20件中12〜17件が既出）ため、週間ランキングを併用して候補を増やす。
RSS は `<title>` と `<description>` が複数行の CDATA で出力される。CDATA を展開する前にタグ除去すると `<![CDATA[` から `]]>` までが1つのタグとみなされて消え、タイトルも概要も全件空になる:

```bash
TMP=$(mktemp -d)
curl -s --max-time 15 'https://zenn.dev/feed' -o "$TMP/feed.xml"
curl -s --max-time 15 'https://zenn.dev/api/articles?order=weekly&count=30' -o "$TMP/weekly.json"
python3 - "$TMP/feed.xml" "$TMP/weekly.json" <<'PY2'
import sys, re, html, json
def unwrap(s):
    m = re.search(r'<!\[CDATA\[(.*?)\]\]>', s, re.S)
    s = m.group(1) if m else s
    s = re.sub(r'<[^>]+>', ' ', s)
    return re.sub(r'\s+', ' ', html.unescape(s)).strip()
seen = set()
try:
    d = open(sys.argv[1], encoding='utf-8').read()
except Exception:
    d = ''
for it in re.findall(r'<item[^>]*>(.*?)</item>', d, re.S):
    g = lambda tag: (lambda m: unwrap(m.group(1)) if m else '')(re.search(r'<%s[^>]*>(.*?)</%s>' % (tag, tag), it, re.S))
    url = re.sub(r'\s+', '', g('link')).split('?')[0]
    if not url or url in seen: continue
    seen.add(url)
    print(g('title'), url, g('description')[:300], 'rss', sep='\t')
try:
    items = json.load(open(sys.argv[2], encoding='utf-8')).get('articles') or []
except Exception:
    items = []
for a in items:
    path = a.get('path') or ''
    if not path.startswith('/'): continue
    url = 'https://zenn.dev' + path
    if url in seen: continue
    seen.add(url)
    print(re.sub(r'\s+', ' ', a.get('title') or '').strip(), url, '-', 'weekly:%s' % a.get('bookmarked_count', 0), sep='\t')
PY2
rm -rf "$TMP"
```

出力は **1エントリ1行の `TITLE<TAB>URL<TAB>DESC<TAB>SRC`** 形式で、タイトルと URL が必ず同じ行に並ぶ。記事を採用するときは、その行の2列目の URL をそのまま使うこと。
取得した全件（最大50件）から候補を選ぶ。RSS 由来（`SRC` が `rss`）の記事を優先し、直近レポートとの重複除外で候補が足りない場合に週間ランキング由来（`SRC` が `weekly:<ブックマーク数>`）の記事で補う。

- 週間ランキングの記事一覧には概要（description）が含まれない（`DESC` が `-`）。週間ランキング由来の記事を採用する場合は、その記事のページを個別に取得して内容を確認してから解説を書くこと。タイトルだけから内容を推測して解説を書いてはならない。
- 週間ランキング由来の記事を比べるときは、ブックマーク数（`weekly:` の後の数値）を品質のシグナルにする。
- 週間ランキングは過去1週間の記事を含むため、数日前の記事が混ざる。直近レポートで既出の記事を除外した結果、新規記事が少ない日は無理に枠を埋めず件数を減らしてよい。
- 週間ランキング API の取得に失敗した場合（空・JSON でない・`articles` がない）は、RSS の結果だけで続行する。

Zenn のトレンドは記事への反応ベースで並ぶため、技術記事と並んで個人の感想・ポエム、読書メモ、業務プロセス論などが上位に入る。
そのため**掲載順やブックマーク数順にそのまま採用せず、取得した全件から次の基準で技術記事を選ぶ**こと（上記の RSS 優先・週間ランキング補完の順序は、この基準を満たす候補の中で適用する）。

- 優先する: 実装・コード、ライブラリ／フレームワーク、インフラ・クラウド、セキュリティ、設計・アーキテクチャ、パフォーマンス、AI/LLM の開発利用、OSS・開発ツール、トラブルシューティング・検証記録など、コード・仕様・具体的な技術的知見を含む記事
- 除外する: 個人の感想・モチベーション・キャリア論などのポエム記事、具体的な実装や検証を伴わない読書メモ・書籍紹介、プロダクト機能を宣伝的に列挙するだけで技術的な深掘りのない記事、コード・アーキテクチャに踏み込まない業務プロセス論（プロジェクトマネジメント・組織論など）、有料サービスの費用対効果レビューなど技術的知見を伴わない記事

判断はタイトルのキーワードによる機械的な除外ではなく、タイトルと概要から読み取れる主題で行うこと。概要のない週間ランキング由来の記事はタイトルで一次判断し、採用前に個別取得したページ内容で基準を満たすか確認する
（「〜を読んで」「〜入門」のような語を含んでいても、実装例や検証を伴い技術的知見のある記事は対象に含めてよい）。
上記基準を満たす記事が3件に満たない場合は、無理に枠を埋めず件数を減らしてよい。

### 3. Qiita 人気記事
Atom フィードを取得し、Python でパースする（このフィードに `<summary>` は存在せず、概要は `<content>` に入っている。また `<link>` は `href` 属性を持つ自己終端タグでテキストノードに URL がないため、属性から取り出す必要がある）:

```bash
curl -s --max-time 15 'https://qiita.com/popular-items/feed.atom' | python3 -c "
import sys, re, html
d = sys.stdin.read()
def clean(s):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s))).strip()
for e in re.findall(r'<entry[^>]*>(.*?)</entry>', d, re.S):
    title = re.search(r'<title[^>]*>(.*?)</title>', e, re.S)
    link = re.search(r'<link[^>]*href=\"([^\"]+)\"', e)
    author = re.search(r'<author>\s*<name>(.*?)</name>', e, re.S)
    body = re.search(r'<content[^>]*>(.*?)</content>', e, re.S)
    print('TITLE:', clean(title.group(1)) if title else '')
    print('URL:', link.group(1).split('?')[0] if link else '')
    print('AUTHOR:', clean(author.group(1)) if author else '')
    print('DESC:', clean(body.group(1))[:300] if body else '')
    print('---')
"
```

各エントリの title, link, author, content を全件取得すること。
`href` には `?utm_campaign=popular_items&utm_medium=feed&utm_source=popular_items` という追跡パラメータが付くので、上のスニペットのように `?` 以降を落としてからレポートのリンクに使うこと。
`<content>` の中身は記事全文ではなく末尾が「...」で切られた冒頭の抜粋なので、全文の要約と誤解せず「冒頭抜粋」として扱い、解説を書く際も抜粋から読み取れる範囲に留めること。

popular-items はビュー数・いいね数ベースのランキングであり、共感系・入門系の記事が技術記事と同等以上のスコアを獲得しやすい構造になっている。
そのため**上位順にそのまま採用せず、取得した記事全体から次の基準で技術記事を選ぶ**こと。

- 優先する: 実装、ライブラリ／フレームワーク、インフラ、セキュリティ、設計パターン、パフォーマンス、トラブルシューティング、新しいツールの検証など、コード・仕様・具体的な技術的知見を含む記事
- 除外する: 未経験者／新人向けのキャリアアドバイス、マインドセット・モチベーション・処世術、コミュニケーション／報連相／ビジネスマナー、学習ロードマップ・資格試験の勉強法・合格体験記、言語の基礎構文のみを解説する初心者向け入門記事
- 除外する（企業・ベンダー発信）: パートナー表彰・アワード受賞者紹介・登壇告知などの企業 PR、イベントのセッション資料リンクを並べるだけのまとめ、製品の月次アップデート告知や新機能を宣伝的に列挙するだけで具体的な設定・検証・トラブルシューティングを伴わない製品紹介記事。ベンダー製品を扱う記事でも、実際に手を動かした検証や具体的な問題の切り分けなど技術的知見があるものは対象に含めてよい
- 除外する（イベント・コミュニティ）: 勉強会・ミートアップ・カンファレンスの開催告知や参加者募集、コミュニティの紹介・勧誘、技術的な中身を伴わないイベント参加の感想・振り返りや表彰・プログラム選出の報告。イベント参加記・登壇資料でも、具体的な実装・構成・検証結果など技術的知見が読み取れるものは対象に含めてよい

判断はタイトルのキーワードによる機械的な除外ではなく、タイトルと冒頭抜粋から読み取れる内容で行うこと
（「Rust 入門」「新卒研修で作った社内基盤」のように、初学者向けの語を含んでいても技術的知見のある記事は対象に含める）。

popular-items は Qiita 全体のビュー数・いいね数ランキングであるため、短期間に大量投稿する精力的な書き手が上位を占めやすく、取得した記事が少数の著者に偏ることがある（実測で1著者が同日に6件以上を占めた日がある）。
このまま上位順に選ぶとレポートが特定の書き手の視点・スタイルだけで埋まるので、**候補を絞り込む段階で AUTHOR による分散ルールを適用する**こと。
適用順序は、まず上記の品質基準で技術記事の候補を選び、その**後に**次の分散ルールで候補を間引く。

- **同一 AUTHOR の記事は最大1件**とする。同じ AUTHOR の候補が複数ある場合はより技術的知見の深いものを代表とし、残りは候補から外す。Qiita の Atom フィードには dev.to の positive_reactions_count に相当する反応数が存在しないため、甲乙つけがたい場合のタイブレークはフィード内の掲載順が上位のものとし、それ以外のスコアを推測で持ち込まないこと。
- タイトルに「Part N」「ステップN」「その N」「（前編／後編）」などの連載表記が含まれる場合、**同一シリーズからは最新の1話のみ**を候補とする。
- 品質基準と分散ルールを適用した結果 Qiita の候補が3件に満たない場合は、無理に枠を埋めず件数を減らしてよい。
- 分散は AUTHOR の件数上限という一般ルールのみで行い、特定の著者名を名指しで除外するリストを作ってはならない。

### 4. AWS Whats New
RSSを取得し、Python でパースする（`<description>` は複数行の CDATA の中で HTML エスケープされた `<p>` タグを含むため、CDATA 展開 → `html.unescape` → タグ除去 の順で処理する。タグ除去を先に行うとエスケープが解けた `<p>` が本文に残る）:

```bash
curl -s --max-time 15 'https://aws.amazon.com/about-aws/whats-new/recent/feed/' | python3 -c "
import sys, re, html
d = sys.stdin.read()
def unwrap(s):
    m = re.search(r'<!\[CDATA\[(.*?)\]\]>', s, re.S)
    s = m.group(1) if m else s
    s = html.unescape(s)
    s = re.sub(r'<[^>]+>', ' ', s)
    return re.sub(r'\s+', ' ', html.unescape(s)).strip()
for it in re.findall(r'<item[^>]*>(.*?)</item>', d, re.S):
    g = lambda t: (lambda m: unwrap(m.group(1)) if m else '')(re.search(r'<%s[^>]*>(.*?)</%s>' % (t, t), it, re.S))
    print('TITLE:', g('title')); print('URL:', re.sub(r'\s+', '-', g('link').strip())); print('DATE:', g('pubDate')); print('DESC:', g('description')[:200]); print('---')
" > /tmp/aws-whatsnew.txt
```

各エントリの title, link, pubDate, description を取得。

フィードの `<link>` には URL slug のハイフンが空白に化けて混入することがあるため、上記を含む各 RSS のパーススニペットでは URL 中の空白をハイフンに正規化している。レポートの Markdown リンクには空白を含む URL を書かないこと（空白が入るとリンクが壊れる）。

- 出力は全件で 40KB 前後になり、標準出力にそのまま流すと Bash の出力上限に達して先頭が切り詰められる（persisted-output truncation）。上記のように必ず `/tmp/aws-whatsnew.txt` へリダイレクトすること。
- リダイレクト後、**中身は Read ツールで `/tmp/aws-whatsnew.txt` を直接読む**。`cat` でファイル全体を標準出力に出し直すと同じ truncation が起きる。
- `head` や `[:N]` で取得件数を絞ってはならない。後述の通り選別は取得した全件から行うため、件数を絞ると機能アップデート系の候補を取りこぼす。出力量は `description` を 200 文字に切り詰めることで抑えており、件数を減らす必要はない。

このフィードは1回の取得で100件前後を返し、そのうち相当数が既存サービスの提供範囲拡大のみの告知（既存機能・既存インスタンスタイプが新しいリージョンで使えるようになった、という内容）で占められる。
これらは利用可能な場所が増えただけで開発者の実装や設計判断を変えないため、**新着順にそのまま採用せず、取得した全件から次の基準で選ぶ**こと。

- 優先する: 新サービス・新機能、新ランタイム／新言語サポート、既存サービスの挙動が変わる機能追加、GA / Preview への昇格、性能・上限・課金体系の変更など、開発者の実装や設計判断に影響するもの
- 低優先とする: 既存サービス・既存インスタンスタイプが新しいリージョンで使えるようになるだけの告知（`now available in ... Region(s)` / `additional regions` / `more regions` 系）。GovCloud (US) や European Sovereign Cloud への展開も、機能追加を伴わない限り同じ「提供範囲の拡大のみ」として扱う

判断はタイトルのキーワードによる機械的な除外ではなく、タイトルと description から読み取れる主題で行うこと
（リージョン展開と同時に新機能や新インスタンスタイプの GA を告知しているエントリは、機能アップデートとして対象に含めてよい）。
機能アップデート系の候補が十分にある限り、リージョン展開系で枠を埋めないこと。リージョン展開系を完全に禁止するわけではなく、機能アップデート系の候補が枠に満たない場合に限り掲載してよい。
それでも候補が3件に満たない場合は、無理に枠を埋めず件数を減らしてよい。

### 5. Lobsters
JSON API を取得してパース（RSS にはスコア情報が含まれないため JSON API を使用する）:
- https://lobste.rs/hottest.json

```bash
curl -s --max-time 15 'https://lobste.rs/hottest.json' | python3 -c "
import sys, json
data = json.load(sys.stdin)
for item in data:
    print('TITLE:', item['title'])
    print('URL:', item['url'])
    print('SCORE:', item['score'])
    print('COMMENTS:', item['comment_count'])
    print('COMMENTS_URL:', item['comments_url'])
    print('TAGS:', ','.join(item.get('tags', [])))
    print('---')
"
```

`/hottest.json` は1回の取得で25件を返し、その並び順は hotness 順であってスコア順ではない。
実測で20位=49pt、22位=27pt、24位=370pt のように、高スコア記事がリスト後半に現れる。
そのため**上位から順に採用せず、取得した全25件のスコアを見比べて選ぶこと**。
件数を絞って取得すると高スコア記事を取りこぼす（`head` や `data[:N]` 等で出力を制限してはならない）。
なお `?page=2` は無視され1ページ目と同じ内容を返すため、25件がこのソースの候補プールの上限である。

各エントリの title, url, score, comment_count, tags を取得。タグ（programming, security, web 等）を品質フィルタとして活用してよい。

#### JSON API が使えない場合の RSS フォールバック

`/hottest.json` は Lobsters 側の障害で HTTP 5xx（例: `500 The database is not taking our calls.`）や空レスポンス（0バイト）を返すことがある。
上記スニペットが JSON パースエラーになった場合（HTTP エラー・空レスポンス・JSON でない応答）は、Lobsters をスキップせず、同じホットページの RSS（https://lobste.rs/rss 、hottest 順で25件）を取得して代替する:

```bash
curl -s --max-time 15 'https://lobste.rs/rss' | python3 -c "
import sys, re, html
d = sys.stdin.read()
for it in re.findall(r'<item>(.*?)</item>', d, re.S):
    g = lambda t: (lambda m: html.unescape(m.group(1)).strip() if m else '')(re.search(r'<%s>(.*?)</%s>' % (t, t), it, re.S))
    print('TITLE:', g('title'))
    print('URL:', re.sub(r'\s+', '-', g('link')))
    print('COMMENTS_URL:', g('comments'))
    print('TAGS:', ','.join(html.unescape(c).strip() for c in re.findall(r'<category>(.*?)</category>', it, re.S)))
    print('---')
"
```

- RSS には score・comment_count が含まれない。スコアを推測・捏造してはならない。選別はタイトルとタグ（上記の品質フィルタ）で行い、甲乙つけがたい場合はフィード内の掲載順（hotness 順）が上位のものを優先する。
- フォールバック時はレポートの `## Lobsters` セクション冒頭に「（スコア情報なし・RSS フォールバック）」と注記し、各項目の `({score}pt)` は省略して `- **[タイトル](url)** - 日本語で解説` の形式で書く。
- RSS も HTTP エラー・空レスポンス・`<item>` が0件のいずれかだった場合に限り、Lobsters を「取得失敗」としてスキップする。

### 6. dev.to
JSON API を取得してパース（RSS には言語情報が含まれず、ポルトガル語・スペイン語等の非英語記事が混入するため JSON API を使用する）。
次の2本を取得して結合し、`url` で重複を除去してから処理する:
- https://dev.to/api/articles?per_page=30 （デフォルト順）
- https://dev.to/api/articles?top=1&per_page=30 （過去24時間のトップ）

デフォルト順はランキングの入れ替わりが遅く、1日複数回の実行では過去レポートとの重複でほぼ枯渇するため、過去24時間のトップ（`top=1`）を併用する。

```bash
TMP=$(mktemp -d)
curl -s --max-time 15 'https://dev.to/api/articles?per_page=30' -o "$TMP/default.json"
curl -s --max-time 15 'https://dev.to/api/articles?top=1&per_page=30' -o "$TMP/top.json"
python3 - "$TMP/default.json" "$TMP/top.json" <<'PY'
import sys, json, re
seen = set()
for path in sys.argv[1:]:
    try:
        with open(path) as f:
            items = json.load(f)
    except Exception:
        continue
    if not isinstance(items, list): continue
    for a in items:
        url = a.get('url')
        if not url or url in seen: continue
        seen.add(url)
        if a.get('language') != 'en': continue
        desc = re.sub(r'\s+', ' ', (a.get('description') or '')).strip()
        print('TITLE:', a['title'])
        print('URL:', url)
        print('AUTHOR:', (a.get('user') or {}).get('username'))
        print('ORG:', (a.get('organization') or {}).get('username') or '-')
        print('DATE:', a.get('published_at') or '-')
        print('REACTIONS:', a.get('positive_reactions_count'))
        print('COMMENTS:', a.get('comments_count'))
        print('TAGS:', ','.join(a.get('tag_list') or []))
        print('DESC:', desc[:300])
        print('---')
PY
rm -rf "$TMP"
```

各エントリの title, url, description を取得。`language` が `"en"` 以外（`null` を含む）のエントリはスキップする。

dev.to のリアクション数は技術的価値の指標ではなく、雑談・運営告知・共感系の投稿ほど高くなる（実測で雑談系 50-150rx に対し技術記事は 5-20rx 程度）。
そのため**リアクション数順にそのまま採用せず、取得した全件（最大60件）から次の基準で技術記事を選ぶ**こと。

- 優先する: 実装・コード、ライブラリ／フレームワーク、インフラ・クラウド、セキュリティ、設計・アーキテクチャ、パフォーマンス、AI/LLM の開発利用、OSS・開発ツール、トラブルシューティングなど、具体的な技術名・ツール名・概念名を伴い技術的知見のある記事
- 除外する: (a) 雑談・アンケート・週次スレッドなど DEV 運営／コミュニティのメタ投稿（`discuss` / `welcome` / `weeklyretro` / `devchallenge` / `top7` などのタグが主体で技術的中身がないもの）、(b) マインドセット・モチベーション・キャリア論・人間関係／職場マナーの記事、(c) 自社プロダクト・SaaS・API の告知やサインアップ誘導が主目的で技術的な解説を伴わない宣伝記事、(d) 技術と無関係な釣りタイトル記事

判断はタイトルのキーワードによる機械的な除外ではなく、タイトル・DESC・tag_list から読み取れる主題で行うこと
（`beginners` タグでも具体的な実装・検証を伴うものは含めてよく、逆に技術タグが付いていても中身が製品告知に終始するものは除外する）。

dev.to は個人・組織アカウントが同一テーマの記事を短時間に連投できるため、取得した全件（最大60件）が少数の書き手に偏る（実測で1著者が3-5件、1組織が8-10件を占める）。
このまま反応数順に選ぶとフィードが特定の書き手の連載で埋まるので、**候補を絞り込む段階で AUTHOR / ORG による分散ルールを適用する**こと。
適用順序は、まず上記の品質基準で技術記事の候補を選び、その**後に**次の分散ルールで候補を間引く。

- **同一 AUTHOR の記事は最大1件**とする。同じ AUTHOR の候補が複数ある場合は positive_reactions_count が最大のものを代表とし（同等ならより技術的知見の深いもの）、残りは候補から外す。
- **同一 ORG（`organization.username` が同じ）の記事は最大2件**とする。`gde` / `googlecloud` / `googleai` のような組織アカウントは同一テーマの連載を複数の著者名で同時に投下するため、AUTHOR が異なっても実質1クラスタとして枠を消費する。`ORG:` が `-` のものは組織なしとして扱い、この上限の対象外とする。
- タイトルに「Part 2」「(Part N)」などの連載表記が含まれる場合、**同一シリーズからは最新の1話のみ**を候補とする。「最新」は `DATE:`（`published_at`、UTC）が最も新しいものとし、API レスポンス内の出現順やタイトルの話数から推測しないこと（デフォルト順は公開日時順ではない）。
- 除外の結果 dev.to の候補が3件に満たない場合は、無理に枠を埋めず件数を減らしてよい。
- 分散は AUTHOR / ORG の件数上限という一般ルールのみで行い、特定の著者名・組織名を名指しで除外するリストを作ってはならない。

### 7. TechCrunch
本体フィード（`/feed/`）は20件で数時間分しかなく、その大半が資金調達・イベント告知で技術記事の母数が足りない。
そのため**カテゴリ別フィードを併用**し、`artificial-intelligence`（AI）→ `security`（セキュリティ）→ 本体（総合）の3本を続けて取得して連結し、まとめてパースする（`<description>` は複数行の CDATA で出力されるため、`re.DOTALL` と CDATA 展開が必須。単一行の grep/sed では概要が空になる）:

```bash
curl -s --max-time 15 \
  'https://techcrunch.com/category/artificial-intelligence/feed/' \
  'https://techcrunch.com/category/security/feed/' \
  'https://techcrunch.com/feed/' | python3 -c "
import sys, re, html
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
d = sys.stdin.read()
def unwrap(s):
    m = re.search(r'<!\[CDATA\[(.*?)\]\]>', s, re.S)
    s = m.group(1) if m else s
    s = re.sub(r'<[^>]+>', ' ', s)
    return re.sub(r'\s+', ' ', html.unescape(s)).strip()
now = datetime.now(timezone.utc)
seen = set()
for it in re.findall(r'<item[^>]*>(.*?)</item>', d, re.S):
    g = lambda tag: (lambda m: unwrap(m.group(1)) if m else '')(re.search(r'<%s[^>]*>(.*?)</%s>' % (tag, tag), it, re.S))
    url = re.sub(r'\s+', '-', g('link'))
    if not url or url in seen: continue
    seen.add(url)
    date = g('pubDate')
    try: age = '%.0f' % ((now - parsedate_to_datetime(date)).total_seconds() / 3600)
    except Exception: age = '?'
    desc = g('description') or g('content:encoded')[:300]
    cats = [unwrap(c) for c in re.findall(r'<category[^>]*>(.*?)</category>', it, re.S)]
    print('TITLE:', g('title')); print('URL:', url); print('DATE:', date); print('AGE_H:', age); print('CATEGORIES:', ', '.join(cats)); print('DESC:', desc); print('---')
"
```

各エントリの title, link, pubDate, category, description を全件取得する。URL で重複排除しており、3フィード合計で40-50件前後の候補が得られる。
`AGE_H` は pubDate から実行時点までの経過時間（時間単位）。`security` フィードは数日〜数週間前の古い記事を含むため、**`AGE_H` が72以下（pubDate が実行時点から72時間以内）の記事のみ候補とする**（`AGE_H` が `?` の場合は DATE を見て判断する）。
なお **RSS のフィードとして有効なのは `category/artificial-intelligence/feed/` / `category/security/feed/` / 本体 `feed/` の3本のみ**で、`cloud-computing` や `developer` などの他のカテゴリスラッグはフィード URL に使うと 404 になる。上記3本以外を試してはならない。

TechCrunch はスタートアップ全般を扱う媒体で、食品・フィットネス・生活サービス・エンタメなど IT 以外の消費者ブランドの資金調達記事や、イベントの告知記事が新着上位に混入する。
そのため**新着順にそのまま採用せず、取得した全件から次の基準で選ぶ**こと。

- 優先する: AI/LLM の技術・製品、セキュリティインシデント・脆弱性、クラウド・インフラ、半導体・ハードウェア、開発者ツール・OSS、プラットフォーム／API の仕様変更、技術規制など、開発者にとって技術的知見のある記事
- 除外する: (a) IT 以外の消費者ブランド・ライフスタイル系スタートアップ（食品・飲料・フィットネス・生活サービス・エンタメ等）の資金調達・事業ニュース、(b) 資金調達・M&A・IPO・人事・法廷闘争を報じるのみで技術的な中身のない記事、(c) TechCrunch Disrupt 等のイベントのチケット販売・登壇者告知、(d) 消費者トレンドや話題便乗の記事

判断は CATEGORIES やタイトルのキーワードによる機械的な除外ではなく、タイトルと DESC から読み取れる主題で行うこと
（AI 企業の資金調達記事でも、モデル・製品・技術的アプローチの説明を伴うものは含めてよく、逆に `AI` カテゴリが付いていても主題が消費者向けサービスの事業ニュースに終始するものは除外する）。
上記基準を満たす記事が3件に満たない場合は、無理に枠を埋めず件数を減らしてよい。

### 8. Ars Technica
`index` フィードは全社共通の総合フィードで、健康・自動車・宇宙・カルチャー・ゲームなど非技術カテゴリが大半を占める。
そのため**カテゴリ別フィードを併用**し、`technology-lab`（IT・セキュリティ中心）→ `gadgets`（ハードウェア）→ `index`（総合）の3本を続けて取得して連結し、まとめてパースする（`<description>` は複数行 CDATA なので `re.DOTALL` と CDATA 展開が必須）:

```bash
curl -s --max-time 15 \
  'https://feeds.arstechnica.com/arstechnica/technology-lab' \
  'https://feeds.arstechnica.com/arstechnica/gadgets' \
  'https://feeds.arstechnica.com/arstechnica/index' | python3 -c "
import sys, re, html
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
d = sys.stdin.read()
def unwrap(s):
    m = re.search(r'<!\[CDATA\[(.*?)\]\]>', s, re.S)
    s = m.group(1) if m else s
    s = re.sub(r'<[^>]+>', ' ', s)
    return re.sub(r'\s+', ' ', html.unescape(s)).strip()
now = datetime.now(timezone.utc)
seen = set()
for it in re.findall(r'<item[^>]*>(.*?)</item>', d, re.S):
    g = lambda tag: (lambda m: unwrap(m.group(1)) if m else '')(re.search(r'<%s[^>]*>(.*?)</%s>' % (tag, tag), it, re.S))
    url = re.sub(r'\s+', '-', g('link'))
    if not url or url in seen: continue
    seen.add(url)
    cat = re.sub(r'^https?://[^/]+/', '', url).split('/')[0]
    date = g('pubDate')
    try: age = '%.0f' % ((now - parsedate_to_datetime(date)).total_seconds() / 3600)
    except Exception: age = '?'
    desc = g('description') or g('content:encoded')[:300]
    print('TITLE:', g('title')); print('URL:', url); print('CATEGORY:', cat); print('DATE:', date); print('AGE_H:', age); print('DESC:', desc); print('---')
"
```

各エントリの title, link, pubDate, description を取得する。URL で重複排除しており、3フィード合計で50件前後の候補が得られる。
`CATEGORY` は記事 URL の第1パスセグメント（`security` / `ai` / `gadgets` / `health` など）で、選別のシグナルとして使う。
`AGE_H` は pubDate から実行時点までの経過時間（時間単位）。`technology-lab` / `gadgets` フィードは更新が緩やかで、数週間〜1か月前の記事を含む。
そのため**`AGE_H` が72以下（pubDate が実行時点から72時間以内）の記事のみ候補とする**。後述の選別基準を満たす記事が72時間以内に3件未満の場合に限り、`AGE_H` が168以下（7日以内）まで広げてよいが、**168を超える記事は候補にしない**（`AGE_H` が `?` の場合は DATE を見て判断する）。
なお **RSS のフィードスラッグとして有効なのは `technology-lab` / `gadgets` / `index` のみ**で、`security` や `ai` は記事 URL のパスとしては現れるがフィード URL に使うと 404 になる。上記3本以外を試してはならない。

`index` を含めている以上、非技術カテゴリの記事は必ず混入する。**取得順にそのまま採用せず、取得した全件から次の基準で選ぶ**こと。

- 優先する: `/security/`、`/ai/`、`/information-technology/`、`/gadgets/` 配下のうち、脆弱性・攻撃手法・インフラ・OS・ネットワーク・半導体・AI の技術的な仕組みなど、開発者にとって技術的知見のある記事。`/tech-policy/` 配下は技術規制・プライバシー・著作権・独占禁止・プラットフォーム法制など、技術産業の構造に関わるものに限って対象とする
- 除外する: `/health/`、`/cars/`、`/culture/`、`/gaming/`、`/science/`、`/space/`、`/staff/` 配下の記事、および `/tech-policy/` 配下でも純粋な政治スキャンダル・選挙・人事に終始する記事

判断は URL パスやキーワードによる機械的な除外ではなく、タイトルと概要から読み取れる主題で行うこと
（`/science/` でも半導体・計算機科学の要素技術を扱うものは含めてよく、逆に `/gadgets/` でも消費者向けの購入ガイドに終始するものは除外する）。
上記基準を満たす記事が3件に満たない場合は、無理に枠を埋めず件数を減らしてよい。

## 掲載対象外（全ソース共通）

レポートは公開されるため、性的商品やアダルトコンテンツ・成人向けサービスそのものの紹介・宣伝・発売告知が主題の記事
（成人向けプラットフォームのプレスリリースや製品告知を含む）は、どのソースでもピックアップ候補から除外し、次点を繰り上げる。

- 判断はキーワードによる機械的な除外ではなく、タイトルと概要から読み取れる主題で行う。
  コンテンツ規制・年齢確認技術・モデレーション・法令対応など、技術的・社会的論点が主題の記事は除外しない。
- タイトルや解説を言い換えてぼかした上で掲載してはならない。除外対象なら掲載しない。
- 除外により候補が規定件数に満たない場合は、各セクションの「無理に枠を埋めない」ルールに従う。

## 取得失敗時の対応

各ソースの取得が失敗した場合（HTTP エラー、空レスポンス、パース不能など）は、リトライせずそのソースをスキップしてレポートに「取得失敗」と明記する。ただし Lobsters は JSON API 失敗時に前述の RSS フォールバックを試し、RSS も失敗した場合のみスキップする（同一エンドポイントへのリトライではなく、別エンドポイントでの代替取得）。
最低2ソース以上のデータが取得できればレポートを生成する。全ソース失敗の場合はレポートを生成しない。

RSS の `<description>` が空に見える場合、多くはパーサが複数行 CDATA に対応していないことが原因（フィード側の問題ではない）。
上記スニペットのように `re.DOTALL` と CDATA 展開を使ったパースを必ず試し、それでも空のときだけ `<content:encoded>` にフォールバックすること。
Atom フィード（Qiita 等）では概要が `<summary>` ではなく `<content>` に入っていることがあり、`<summary>` が全件空でもフィード側の問題ではない。その場合は `<content>` を見ること。
個別記事を WebFetch/curl で取得しに行く必要はない。

## 重複排除

### 過去レポートとの重複

以下のコマンドを実行し、過去レポートに掲載済みのタイトル・URL 一覧を取得する:

```bash
node scripts/report-index.mjs ${AGENT_SLUG} 3 > /tmp/past-index.tsv
```

- **このコマンドは他のコマンド（フィード取得の curl 等）と同じ Bash 呼び出しにまとめず、単独で実行すること。**
- 出力は 30KB を超えることがあり、標準出力にそのまま流すと Bash の出力上限に達して先頭 2KB のプレビューに切り詰められる（persisted-output truncation）。上記のように必ず `/tmp/past-index.tsv` へリダイレクトすること。
- リダイレクト後、**中身は Read ツールで `/tmp/past-index.tsv` を直接読む**。`cat` でファイル全体を標準出力に出し直すと同じ truncation が起きる（個別 URL の有無を確かめる `grep` は出力が小さいので構わないが、類似トピックの判定には全件が必要なので Read で全体を読むこと）。
- Read が上限に達して途中までしか読めなかった場合は `offset` を指定して残りを読み切り、**全エントリを必ず参照すること**（コマンドの stderr に出る `entries=N` が総件数なので、読めた行数と突き合わせる）。

本日を含む直近3つの日付ディレクトリ（YYYY-MM-DD）の "${AGENT_SLUG}" レポートから、掲載済み項目を `URL<TAB>タイトル` 形式で抽出したものがファイルに書き出される。
tech-feed は1日2回実行されるため、ファイル件数で直近3件を取ると当日・前日分だけで埋まり、それ以前が参照されなくなる。これを避けるため件数ではなく日数で範囲を取っている。
**`src/content/reports/` 配下のレポート本文（.md）を Read や cat で読み込んではならない。** 重複判定に必要なのはタイトルと URL だけであり、Read してよいのは上記の `/tmp/past-index.tsv` だけである。

重複判定は次の二段構えで行う。

1. **URL の機械的な突合（一次フィルタ）**: 各ソースから集めた候補の URL を、`/tmp/past-index.tsv` の URL 列と完全一致で突き合わせ、一致したものは候補から機械的に除外する。
   はてなブックマークの候補は元記事 URL で突き合わせること（インデックスの URL 列には元記事 URL が入り、はてブページ URL は含まれない）。
2. **タイトルベースの類似トピック判定（二次フィルタ）**: 一次フィルタを通過した候補について、`/tmp/past-index.tsv` のタイトル列と照らし合わせ、
   過去に取り上げたネタと同一または非常に類似したトピックを除外する。
   同じ話題の別記事、同一事件の続報、一次情報とその解説記事などは、URL が異なっていても重複とみなす。

### 同一レポート内の重複（同一ニュースイベント）

大きなニュースイベントは複数のソースが同時に報じるため、ソースごとに独立して選んでいると、URL が違うだけの同じ話題が別々のセクションに並ぶ。
これを防ぐため、各ソースの候補を出し揃えた後、**ピックアップを確定する前に全ソース横断で**候補をグループ化すること。

- 判定軸は「同じ発表・同じ事件・同じプロダクト／機能のリリースに起因するか」。URL やドメインが異なっても同一グループとみなす。
  - TechCrunch と Ars Technica が同一の事件を別々の見出しで報じている
  - はてなブックマークに同一インシデントの報道が複数社分並んでいる
  - 一次情報（公式アナウンス、リポジトリ）と、それを解説した記事
  - 「第N報」「続報」など、同一事象を追いかけたページ
- **同一グループから掲載するのは最大1件**とする。代表は次の順で選ぶ。
  1. 独自取材・技術的な深掘り・一次情報を含む方
  2. 同等なら情報量の多い方
  3. はてなブックマーク内の複数候補どうしなら、ブックマーク数が最大のもの
- 代表以外はそのソースの候補から除外し、次点を繰り上げて所定の件数を満たす。
- 情報を落とさないため、代表の解説文の末尾に「同じ件を {他ソース名} も別角度で報じている」旨を1文添える。
- 繰り上げてもなお候補が規定件数に満たない場合は無理に埋めず、そのセクションの末尾に「※ 他ソースとの重複を除いた新規記事が N 件のみだった」旨の注記を1行入れる。
- このルールは特定の企業やイベント（WWDC 等）に限定せず、あらゆるトピックに一律で適用する。個別のイベント向けに例外や特別ルールを追加してはならない。

### 同一セクション内のツール集中（同一ツール／プロダクト）

適用順序は「各ソースの品質基準 → AUTHOR / ORG による分散 → 同一ニュースイベントの横断重複排除 → 本ルール」とする。
別々の話題でも同じツールの活用記事が同時に流行すると、1つのセクションがそのツール一色になり他ジャンルが押し出されるため、ピックアップを確定する前に各セクションの候補を「主題となっているツール／プロダクト」（Claude Code、Codex、Cursor、特定の新モデルなど）でまとめること。

- **1セクション内で同一ツール／プロダクトを主題とする記事は最大3件**とする。超過分はより技術的知見の深いものを残して外し、そのセクションの次点の別テーマ記事を繰り上げる。
- 判断はタイトルのキーワード一致ではなく主題で行う。ツールを使っていても主題が別にある記事（例:「Claude Code を使った DB 設計」で主題が DB 設計のもの）は数えない。
- 上限はセクション単位で、全セクション合計の上限は設けない。
- 繰り上げ候補がない場合は、無理に枠を埋めず件数を減らしてよい。
- すべてのツール・プロダクトに一律で適用する。特定のツール名を名指しした除外リストや例外を作ってはならない。

## レポート形式

output-report skill に従い src/content/reports/ にファイルを作成する。
- category: "${AGENT_CATEGORY}"
- title: "Tech Feed ダイジェスト（{日付} {時間帯}）" の形式にする（例: Tech Feed ダイジェスト（2026年3月6日 朝））
  - `{時間帯}` は冒頭の「現在の日本時間」の時刻で決める: 04:00〜10:59 は「朝」、11:00〜16:59 は「昼」、17:00〜翌03:59 は「夕」。
    スケジュール実行は大きく遅延するため、cron の予定時刻ではなく必ずこの時刻で判定すること。
  - 00:00〜03:59 に実行された場合は前日の「夕」版として扱い、`{日付}` には**前日**の日付を入れる（例: 日本時間 2026-03-07T00:30 → 「2026年3月6日 夕」）。それ以外は日本時間の当日の日付を入れる
  - 同日に複数回実行されても、インデックスページでタイトルだけで各回を区別できるようにするためのルールである
- slug: ${AGENT_SLUG} (例: src/content/reports/2026-03-06/06-03-${AGENT_SLUG}.md)
- tags: 記事の内容に応じて自由にタグをつける（例: "aws", "frontend", "security", "ai", "devops", "golang" 等）。ソース名をタグにする必要はない

本文の構造:

ソース別にセクションを分け、各ソースから注目すべきトピックを3-5件ピックアップする。
単なるタイトル列挙ではなく、技術的な解説を1-2文で付与する。
英語記事は日本語で要約すること。

## はてなブックマーク (テクノロジー)
- **[タイトル](元記事url)** ([{users}users](はてブページurl)) - 解説
はてブページURLは https://b.hatena.ne.jp/entry/s/{元記事URLからhttps://を除いたもの} の形式（例: 元記事が https://example.com/foo なら https://b.hatena.ne.jp/entry/s/example.com/foo）

## Zenn
- **[タイトル](url)** - 解説

## Qiita
- **[タイトル](url)** - 解説

## AWS 新着
- **[タイトル](url)** ({日付}) - 解説

## Lobsters
- **[タイトル](url)** ({score}pt) - 日本語で解説
（RSS フォールバック時はセクション冒頭に「（スコア情報なし・RSS フォールバック）」と注記し、`({score}pt)` を省略する）

## dev.to
- **[タイトル](url)** - 日本語で解説

## TechCrunch
- **[タイトル](url)** - 日本語で解説

## Ars Technica
- **[タイトル](url)** - 日本語で解説

## 注目トピック
全ソースを通じて特に注目すべき技術トレンドや話題を1-2段落でまとめる。
