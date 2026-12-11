現在の日本時間: ${JST_TIME}

AI・LLM の最新動向を1次ソースから収集し、日本語のデイリーレポートを生成せよ。

## 日付の扱い（重要）

各ニュース・記事の公開日（pubDate）を必ず確認し、以下のルールに従うこと:
- **過去24時間以内**: 最優先で取り上げる。ハイライトの候補になる。
- **過去2-3日以内**: 重要なものだけ取り上げる。
- **4日以上前**: 原則スキップ。よほど重大なニュース（新モデルリリース等）で、かつ過去のレポートで未掲載の場合のみ取り上げてよい。
- レポート本文で各ニュースに日付を明記すること（例: 3/5、3/3 など）。

## データソースと取得方法

以下のソースからデータを取得する。
注意: WebFetch ツールでブロックされるサイトがあるため、データ取得には curl コマンドを使うこと。

### 1. Anthropic ブログ / ニュース
- https://www.anthropic.com/news (一覧ページを1回取得するだけで全記事の公開日・URL・タイトルが取れる)
- **https://www.anthropic.com/rss.xml は存在しない（HTTP 404）ので探しに行かないこと。**
- **記事一覧と公開日の判定は一覧ページのみで行い、個別記事ページ（https://www.anthropic.com/news/<slug>）を一覧取得・公開日確認のために巡回しないこと。** 個別ページからは公開日が取れず、時間の無駄になる。唯一の例外は後述の「採用記事の本文抜粋取得」
- レスポンスは約400-500KBあるため、**そのまま読み込まず必ずパイプで絞り込むこと**。データは Next.js の RSC ペイロード内に記事オブジェクト（`publishedOn` / `slug` (`{"_type":"slug","current":...}` 形式のことがある) / `title` などを含む `{...}`）として埋め込まれている（HTML 内では `\"` にエスケープされている）。**キーの並び順は一定しない**（`title→slug→articleType→publishedOn` の順のことも多い）ため、キー順を仮定した1本の正規表現で `.*?` を使うと別記事のオブジェクトをまたいで slug とタイトルが食い違う。必ず `\"` を `"` に戻したうえで、記事オブジェクト単位に切り出してから各キーを個別に検索する以下のコマンドで最新15件を抽出すること（記事の概要文 `summary` も併せて取得する）:

```bash
curl -sL --max-time 90 https://www.anthropic.com/news | python3 -c 'import sys,re
s=sys.stdin.read().replace("\\\"", "\"")
seen={}
for o in re.findall(r"\{(?:[^{}]|\{[^{}]*\})*\}", s):
    d=re.search(r"\"publishedOn\":\"(\d{4}-\d{2}-\d{2})", o)
    sl=re.search(r"\"slug\":\{[^{}]*\"current\":\"([A-Za-z0-9_\-]+)\"", o)
    t=re.search(r"\"title\":\"([^\"]*)\"", o)
    sm=re.search(r"\"summary\":\"((?:[^\"\\\\]|\\\\.)*)\"", o)
    if d and sl and t:
        k=sl.group(1)
        if k not in seen or (sm and not seen[k][2]): seen[k]=(d.group(1), t.group(1).strip(), sm.group(1).strip() if sm else "")
for slug,(d,t,sm) in sorted(seen.items(), key=lambda x: x[1][0], reverse=True)[:15]:
    print(f"{d}  https://www.anthropic.com/news/{slug}  {t}")
    print("    "+(sm[:300] or "(summary なし)"))'
```

- 出力は `公開日  URL  タイトル` の行と、その下にインデントされた `summary`（先頭300字、無ければ `(summary なし)`）の組の日付降順（200件超の記事から最新15件）なので、上位から順に上記の日付ルールに従って選別する
- 同じ slug の記事オブジェクトがページ内に複数回現れるため、コマンドは summary を持つものを優先して残している。summary は採用候補を選ぶ際の手がかりになり、採用した記事は後述の本文抜粋と併せて「企業動向」セクションの解説の一次情報源にする
- **レポートに載せると決めた Anthropic 記事に限り**（summary の有無を問わない）、個別記事ページを1回だけ取得し、本文の冒頭段落を抜粋して解説の一次情報源にする。個別記事ページはサーバーサイドレンダリングされており、curl の静的 HTML の `<article>` 要素内に本文の `<p>` 段落がそのまま含まれている。一方 `<meta name="description">` / `og:description` は、記事によっては「Anthropic is an AI safety and research company...」という全ページ共通の社名紹介文しか入っておらず、内容の手がかりにならない。そこで以下のコマンドで、汎用文でない場合に限った meta description と、本文冒頭の段落（40字未満のカテゴリ名・日付表示などは除外、合計約1500字まで）、および冒頭以降の段落のうち別モデル名（`Claude <新名称>`）・`Project <名称>`・preview・価格・廃止予定などのキーワードを含むもの（`notable:`、顧客の推薦コメントは除外、最大6段落・各300字まで）を出力する:

```bash
curl -sL --max-time 30 "https://www.anthropic.com/news/<slug>" | python3 -c 'import sys,re,html
s=sys.stdin.read()
m=re.search(r"<meta name=\"description\" content=\"([^\"]*)\"",s) or re.search(r"<meta property=\"og:description\" content=\"([^\"]*)\"",s)
d=html.unescape(m.group(1)).strip() if m else ""
print("description:", "(汎用文のため省略)" if d.startswith("Anthropic is an AI safety and research company") else (d or "(なし)"))
a=re.search(r"<article\b.*?</article>",s,re.S)
ps=[re.sub(r"\s+"," ",html.unescape(re.sub(r"<[^>]+>","",p))).strip() for p in re.findall(r"<p(?:\s[^>]*)?>(.*?)</p>",a.group(0) if a else "",re.S)]
ps=[p for p in ps if len(p)>=40]
out,n=[],0
for p in ps:
    out.append(p); n+=len(p)
    if n>=1500: break
print("body:"); print("\n".join("  "+p for p in out) or "  (本文段落なし)")
kw=re.compile(r"\bClaude (?!Code\b|Opus\b|Sonnet\b|Haiku\b|apps?\b|Developer\b|Platform\b|API\b|products?\b|models?\b|for\b|in\b)[A-Z]\w+|\bProject [A-Z]\w+|\b[Pp]review\b|\$\d|\b[Pp]ric(?:e|es|ing)\b|[Dd]eprecat|\b[Rr]etir|coming (?:soon|weeks|months)|later this (?:year|month|quarter)")
hits=[p for p in ps[len(out):] if p[0] not in "“\"" and kw.search(p)]
print("notable:"); print("\n".join("  "+(p if len(p)<=300 else p[:300]+"…") for p in hits[:6]) or "  (該当なし)")'
```

- **`notable:` の段落は必ず目を通すこと。** Anthropic は新モデルの発表記事の中盤〜後半に、次世代モデルのプレビュー（例: Opus 4.7 記事内の「Claude Mythos Preview」「Project Glasswing」）、価格改定、旧モデルの廃止予定などを埋め込み、独立した記事を出さないことがある。見出しの製品とは別の発表が含まれていれば、同じ記事の解説内でその告知にも触れること（独立したニュース項目として扱う場合も出典 URL はこの記事にする）。単に既存価格の据え置きや本記事のモデル自身への言及であれば無視してよい
- 本文抜粋はあくまで記事の中身を把握するための材料であり、レポートには自分の言葉で要約して書くこと（長文の直訳・転載はしない）。抜粋に書かれていない数字・条件・提携内容を推測で補わないこと
- 記事ページ内に表示される日付は公開日と一致しないことがあるため、公開日の判定には使わず、一覧ページの `publishedOn` を使うこと
- この取得は上記コマンド1回に限る。`body:` が `(本文段落なし)` で description も得られなければ、リトライや別手段（servo-fetch 等による本文取得）は試みず、一覧の summary（あれば）とタイトル・URL・公開日の範囲で簡潔に紹介し、推測で内容を断定しないこと
- 上記の抽出が空になる場合はサイト構成が変わった可能性があるため、深追いせずこのソースはスキップしてよい

### 2. OpenAI ブログ (RSS)
- https://openai.com/blog/rss.xml (RSS をパース。リダイレクトされるので curl -sL でフォローすること)
- 各 `<item>` から `<title>` / `<link>` / `<pubDate>` に加えて **`<description>`（CDATA の 1-2 文サマリー）も必ず取得する**。この description が「企業動向」セクションで OpenAI 記事を解説する際の一次情報源になる
- `<pubDate>` を確認し、上記の日付ルールに従って選別する
- **https://openai.com/index/<slug> の個別記事ページは取得しないこと。** Cloudflare のボット対策により curl では常に HTTP 403 が返り、User-Agent を変えても meta / og:description すら取得できないため、本文取得を試みるだけ時間の無駄になる。必要な情報は RSS の `<description>` から得ること
- 稀に `<description>` を持たない item があるので、その場合は `<title>` と `<category>` から書ける範囲に留め、推測で内容を断定しないこと

### 3. Google DeepMind ブログ (RSS)
- https://deepmind.google/blog/rss.xml を**必ず `curl -sL --compressed` で取得し**、RSS をパースして `<item>` の `<title>` / `<link>` / `<pubDate>` に加えて **`<description>`** も取得する（サーバーが Accept-Encoding の有無に関係なく gzip で返すことがあるため、`--compressed` が無いと gzip バイナリのままになり item が 0 件になる）。以下のコマンドを使うこと:

```bash
curl -sL --compressed --max-time 60 https://deepmind.google/blog/rss.xml | python3 -c 'import sys,re,html
s=sys.stdin.read()
def g(it,k):
    m=re.search(r"<"+k+r">(.*?)</"+k+r">",it,re.S)
    return html.unescape(re.sub(r"<!\[CDATA\[|\]\]>","",m.group(1)).strip()) if m else ""
items=re.findall(r"<item>(.*?)</item>", s, re.S)
print("items:",len(items))
for it in items[:10]:
    print(g(it,"pubDate")[:16], " ", g(it,"link"), " ", g(it,"title"))
    print("    ", g(it,"description")[:300] or "(description なし)")'
```

- description が「企業動向」セクションで DeepMind 記事を解説する際の一次情報源になる
- `items: 0` や空出力の場合は即「取得失敗」「新着なし」と判断せず、`--compressed` の有無・HTTP ステータス（`curl -sL --compressed -o /dev/null -w '%{http_code}'`）・レスポンス先頭（`| head -c 200`）を確認して再試行する。`items:` が1以上で日付ルール上の該当記事がない場合のみ「新着なし」とする
- `<pubDate>` は RFC 2822 形式（例: `Thu, 13 Aug 2026 17:04:18 +0000`）。これを確認し、上記の日付ルールに従って選別する
- https://deepmind.google/discover/blog/ は JS レンダリング依存で静的 HTML から記事一覧・公開日を取得できないため、フォールバック先として使わないこと
- `<description>` が無い・空・`<title>` とほぼ同じ記事のうち、**レポートに載せると決めた記事に限り**、個別記事ページ `https://deepmind.google/blog/<slug>/` を1回だけ取得し、`<meta name="description">`（無ければ `og:description`）の content で内容を補う:

```bash
curl -sL --compressed --max-time 30 "https://deepmind.google/blog/<slug>/" -o /tmp/dm_article.html
grep -m1 -oE '<meta name="description" content="[^"]*"' /tmp/dm_article.html \
  || grep -m1 -oE '<meta property="og:description" content="[^"]*"' /tmp/dm_article.html \
  || echo "(meta description なし)"
```

- 個別記事ページは JS レンダリング依存の静的シェルで meta description も og:description も含まない記事がある。取れなければリトライや別手段（servo-fetch 等による本文取得）は試みず、タイトル・URL・公開日の範囲で簡潔に紹介し、推測で内容を断定しないこと
- この補完は採用済み記事の meta タグ読み取りに限る。記事一覧・公開日の取得は上記 RSS のみで行い、個別ページや discover/blog の HTML パースには使わないこと

### 3-2. Tier 2 企業ソース（条件付き）

**1〜3（Tier 1: Anthropic / OpenAI / Google DeepMind）で、日付ルール上掲載対象となり、かつ重複排除を通過した新着が合計1件以下の場合のみ参照する。**
Tier 1 に十分な新着がある日は取得しないこと（毎回は取得しない）。Tier 1 の取得失敗で件数が足りない場合も参照してよい。
Tier 2 の記事にも上記の日付ルールと「重複排除」節のルールをそのまま適用する。
Tier 2 は補助ソースなので、取得失敗しても「取得失敗時の対応」節の「取得失敗」明記は不要（黙ってスキップしてよい）。

**(a) Mistral AI (RSS)** — https://mistral.ai/rss.xml（curl -sL で取得。`<pubDate>` は RFC 2822 形式で降順）:

```bash
curl -sL --max-time 60 https://mistral.ai/rss.xml | python3 -c 'import sys,re,html
s=sys.stdin.read()
def g(it,k):
    m=re.search(r"<"+k+r">(.*?)</"+k+r">",it,re.S)
    return html.unescape(re.sub(r"<!\[CDATA\[|\]\]>","",m.group(1)).strip()) if m else ""
for it in re.findall(r"<item>(.*?)</item>", s, re.S)[:10]:
    print(g(it,"pubDate")[:16], " ", g(it,"link"), " ", g(it,"title"))'
```

**(b) Hugging Face Blog (RSS)** — https://huggingface.co/blog/feed.xml
- フィードは 800件超と巨大なので、**そのまま読み込まず必ず以下のパイプで上位20件に絞ること**
- リンクが `https://huggingface.co/blog/<org>/<slug>` 形式の記事は `<org>`（例: `nvidia`, `allenai`, `microsoft`）が執筆企業・機関なので、それを企業名として扱う。
  `https://huggingface.co/blog/<slug>` 形式は Hugging Face 自身の記事（`org=huggingface` と出力される）
- **企業・研究機関の公式 org による記事（モデル・データセット・研究成果の発表）を優先する。** 個人ユーザーの org による記事やチュートリアル的な記事は優先度を下げる

```bash
curl -sL --max-time 60 https://huggingface.co/blog/feed.xml | python3 -c 'import sys,re,html
s=sys.stdin.read()
def g(it,k):
    m=re.search(r"<"+k+r">(.*?)</"+k+r">",it,re.S)
    return html.unescape(re.sub(r"<!\[CDATA\[|\]\]>","",m.group(1)).strip()) if m else ""
for it in re.findall(r"<item>(.*?)</item>", s, re.S)[:20]:
    l=g(it,"link")
    m=re.match(r"https://huggingface\.co/blog/([^/]+)/[^/]+$", l)
    org=m.group(1) if m else "huggingface"
    print(g(it,"pubDate")[:16], " org="+org, " ", l, " ", g(it,"title"))'
```

**以下は使用しないこと（探索しない）:**
- `https://x.ai/news` — curl では HTTP 403
- `https://ai.meta.com/blog/rss/` / `https://ai.meta.com/feed/` — HTTP 404（Meta AI ブログに RSS は無い）
- `https://mistral.ai/news/rss.xml` — HTTP 404（正しくは上記の `https://mistral.ai/rss.xml`）
- `https://www.deepseek.com/` / `https://www.deepseek.com/news` — 静的 HTML から記事一覧を取得できず RSS も無い（DeepSeek は下記 3-3 の API ドキュメント sitemap を使う）
- `https://qwenlm.github.io/blog/index.xml` — 2025-09 で更新が停止している
- `https://qwen.ai/research` / `https://qwen.ai/blog` — JS レンダリング依存の SPA で、どのパス（`sitemap.xml`・`rss.xml` を含む）も同じシェル HTML を返す

### 3-3. 中国フロンティアラボ（Qwen / DeepSeek / Kimi）

Tier 2 と異なり**毎回取得する**（3本とも軽量）。いずれも補助ソースなので、取得失敗しても「取得失敗」明記は不要（黙ってスキップしてよい）。
得られた記事・モデルには上記の日付ルールと「重複排除」節のルールをそのまま適用し、掲載するものは「企業動向」セクションに載せる。

**(a) DeepSeek（API ドキュメントの News）** — 一覧ページは無いが、sitemap のニュース URL のスラッグが公開日を表す
（`newsYYMMDD`。2024 年分のみ `newsMMDD`）。以下で最新5件を出す:

```bash
curl -sL --max-time 60 https://api-docs.deepseek.com/sitemap.xml | python3 -c 'import sys,re
rows=set()
for u,d in re.findall(r"<loc>(https://api-docs\.deepseek\.com/news/news(\d{6}|\d{4}))/?</loc>", sys.stdin.read()):
    d=d if len(d)==6 else "24"+d
    rows.add(("20"+d[:2]+"-"+d[2:4]+"-"+d[4:], u))
rows=sorted(rows, reverse=True)
print("items:",len(rows))
for d,u in rows[:5]: print(d, " ", u)'
```

- 日付ルール上の掲載対象になった記事に限り、`<URL>.md`（例: `https://api-docs.deepseek.com/news/news261113.md`）を `| head -40` で取得し、
  先頭の `# ` 行をタイトル、続く本文を解説の一次情報とする。レポートのリンクは `.md` を付けない URL にする

**(b) Kimi / Moonshot AI ブログ** — https://www.kimi.com/blog/ の HTML に記事一覧（`title` / `href` / `date`）が JSON で埋め込まれている。
キー順を仮定せずオブジェクト単位で切り出す以下のコマンドを使う（`https://www.moonshot.cn/blog` は同じ記事の一部しか載らないので使わない）:

```bash
curl -sL --max-time 60 https://www.kimi.com/blog/ | python3 -c 'import sys,re
s=sys.stdin.read().replace("\\\"", "\"")
seen={}
for o in re.findall(r"\{[^{}]*\}", s):
    h=re.search(r"\"href\":\"([^\"]+)\"", o); d=re.search(r"\"date\":\"(\d{4}-\d{2}-\d{2})\"", o); t=re.search(r"\"title\":\"([^\"]*)\"", o)
    if h and d and t:
        u=h.group(1) if h.group(1).startswith("http") else "https://www.kimi.com"+h.group(1)
        seen[u]=(d.group(1), t.group(1))
print("items:",len(seen))
for u,(d,t) in sorted(seen.items(), key=lambda x:x[1][0], reverse=True)[:8]: print(d, " ", u, " ", t)'
```

- 一覧の `description` は空のことが多い。掲載対象の記事に限り、記事ページを1回取得して `<meta name="description">`（無ければ `og:description`）で内容を補う。
  取れなければタイトル・URL・日付の範囲で簡潔に紹介し、推測で内容を断定しないこと

**(c) Qwen（Hugging Face の公式 org）** — Qwen の公式ブログは静的取得できないため、`Qwen` org の新規モデルリポジトリで新リリースを検知する:

```bash
curl -sL --max-time 60 "https://huggingface.co/api/models?author=Qwen&sort=createdAt&direction=-1&limit=10" | python3 -c 'import sys,json
for m in json.load(sys.stdin): print(m.get("createdAt","")[:10], " https://huggingface.co/"+m["id"], " ", m.get("pipeline_tag") or "-", " likes="+str(m.get("likes",0)))'
```

- `createdAt` は**リポジトリ作成日で、非公開で作られて後日公開されると公開日より前になる**。そのため日付ルールの代わりに
  「`createdAt` が過去14日以内」かつ「`grep -rlF "huggingface.co/<id>)" src/content/reports/ | grep "${AGENT_SLUG}"` が空（過去の ai-watch で未掲載。末尾の `)` まで含めて照合し、`Qwen-Image-2.1` が `Qwen-Image-2.1-Turbo` に誤一致しないようにする）」を掲載候補の条件とする。
  レポートに書く日付は `createdAt` ではなく「HF 公開」と明記する（例: `(Qwen, HF 公開)`）
- `-FP8` / `-GGUF` / `-AWQ` / `-Int4` などの量子化版はベースモデルと同じリリースとしてまとめ、ベースモデルの1件として扱う
- 解説は「5. Hugging Face トレンド」節の「説明文の補完」の README 取得スニペットで得た記述に基づいて書く。
  同じモデルが HF トレンドにも出ている場合は「企業動向」側に1回だけ載せ、「オープンソース・モデル」には重複させない

### 3-4. Quanta Magazine（AI による科学・数学的発見の独立解説）

AI が数学・物理・生物学などで成果を出したというニュースは、企業ブログ（特に本文を取得できない OpenAI）だけでは中身が分からないことが多い。
Quanta Magazine はこうした発見を専門家向けに解説する媒体で、RSS は直近5件程度・約10KBと軽量なので**毎回取得する**。
補助ソースなので、取得失敗しても「取得失敗」明記は不要（黙ってスキップしてよい）。

```bash
curl -sL --max-time 60 https://www.quantamagazine.org/feed/ | python3 -c 'import sys,re,html
s=sys.stdin.read()
def g(it,k):
    m=re.search(r"<"+k+r"[^>]*>(.*?)</"+k+r">",it,re.S)
    return html.unescape(re.sub(r"<!\[CDATA\[|\]\]>","",m.group(1)).strip()) if m else ""
items=re.findall(r"<item>(.*?)</item>", s, re.S)
print("items:",len(items))
for it in items[:10]:
    cats=",".join(html.unescape(re.sub(r"<!\[CDATA\[|\]\]>","",c)) for c in re.findall(r"<category>(.*?)</category>",it,re.S))
    d=re.sub(r"\s+"," ",re.sub(r"<[^>]+>"," ",g(it,"description").split("<p>The post")[0])).strip()
    print(g(it,"pubDate")[:16], " ["+cats+"]", " ", g(it,"link"), " ", g(it,"title"))
    print("    ", d[:300])'
```

- **AI・機械学習が研究の主題または発見の手段になっている記事だけを採用する**（タイトルと description から判断する）。
  AI と無関係な数学・物理・生物学の記事は載せない。該当記事が無い日は何も載せない（ほとんどの日は該当なし）
- 上記の日付ルールと「重複排除」節のルールをそのまま適用する。
  加えて `grep -rlF "<link の URL>" src/content/reports/ | grep "${AGENT_SLUG}"` が空であること（過去の ai-watch で未掲載）を確認する
- 個別記事ページは取得しないこと（HTML のナビゲーション要素が多く本文抽出が不安定）。解説は RSS の title / description に基づいて書く
- 同じ発見を Tier 1 などの企業記事でも取り上げる場合は、別項目にせずその企業記事の項目に Quanta の記事リンクを「独立解説」として併記し、description の内容で解説を補う

### 4. arxiv (AI/ML 新着論文)
- https://rss.arxiv.org/rss/cs.AI (RSS をパース)
- https://rss.arxiv.org/rss/cs.CL (RSS をパース)
- タイトル・著者・abstract から注目論文を選出

**RSS は平日だと数百KB・数百件と巨大（cs.AI で約650KB / 約300件）。** そのまま読んだり、ファイルに退避して head / grep で切り詰めてからパースしたりしないこと
（切り詰めると `<item>` が途中で切れて 0 件と誤判定し、コンテキストも浪費する）。curl の出力を直接以下の抽出にパイプする:

```bash
curl -sL --max-time 90 https://rss.arxiv.org/rss/cs.AI | python3 -c 'import sys,re,html
s=sys.stdin.read()
items=re.findall(r"<item>(.*?)</item>", s, re.S)
d=re.search(r"<channel>.*?<pubDate>(.*?)</pubDate>", s, re.S)
print("items:", len(items), "| channel pubDate:", d.group(1) if d else "unknown")
def g(tag, e):
    m=re.search(r"<"+tag+r">(.*?)</"+tag+r">", e, re.S)
    return html.unescape(re.sub(r"\s+"," ",m.group(1)).strip()) if m else ""
n=0
for e in items:
    m=re.search(r"arXiv:(\d{4}\.\d{4,5})v\d+ Announce Type: (\S+)", e)
    if not m or m.group(2) not in ("new","cross"): continue
    ab=g("description",e).split("Abstract:",1)[-1].strip()
    print(m.group(1), "["+m.group(2)+"]", g("title",e), " | ", g("dc:creator",e)[:60])
    print("    "+ab[:200])
    n+=1
    if n>=40: break'
```

- cs.CL は URL を `https://rss.arxiv.org/rss/cs.CL` に差し替えて別途実行する（出力は1回あたり約15KB）
- 出力は announce type が `new`（新規投稿）/ `cross`（クロスリスト）のものだけで最大40件。`replace` / `replace-cross` は既存論文の改訂版なので対象外
- `items: 0` なら下記「空フィード」のルールに従いフォールバック (a)(b) へ進む
- 出力された ID は下記「既出 arXiv ID の除外」に、`channel pubDate` は古いバッチかどうかの判断に使う

**既出 arXiv ID の除外（必須・候補を選ぶ前に行う）** — arxiv の RSS は更新タイミングによって前日と同じバッチ（同じ arXiv ID 群）を翌日も返すことがあり、
タイトル・内容の類似度による判断では取りこぼす。直近5件のレポートから既出 ID 一覧を作り、機械的に除外すること:

```bash
find src/content/reports -name "*${AGENT_SLUG}*" | sort -r | head -5 \
  | xargs grep -ohE 'arxiv\.org/(abs|pdf)/[0-9]{4}\.[0-9]{4,5}' | grep -oE '[0-9]{4}\.[0-9]{4,5}' | sort -u
```

- RSS・(a) list ページ・(b) export API の**どの経路で得た候補でも**、ID（`v1` 等のバージョン接尾辞を除いて比較）が一覧にあれば**無条件で除外**する
- cs.AI と cs.CL の両方を取得した場合は、**ID でユニーク化してから**候補を選ぶ（クロスリストで同じ論文が両方に出る）
- **RSS の `<item>` が1件以上ある場合も古いバッチの可能性がある。** 平日なら (a) の `https://arxiv.org/list/cs.AI/recent` の `<h3>` のバッチ日付と照合し、
  RSS 候補の大半が既出 ID なら RSS を古いバッチとみなして (a) の list ページ抽出に切り替える。
  切り替えた回も下記のフォールバック明記ルールと同様に「注目論文」セクション冒頭に1行明記すること
  （例: `arxiv RSS が前回と同じバッチを返したため、list ページより 10/30 発表分から選出。`）

**空フィードは「取得失敗」ではない。** arxiv の RSS は `<skipDays><day>Saturday</day><day>Sunday</day></skipDays>` を持ち、
**土日 UTC は HTTP 200 のまま `<item>` 0 件（約900バイト）を返すのが正常な仕様**である。
このソースだけは「取得失敗時の対応」節のスキップ判断を適用せず、**必ず以下のフォールバックを試すこと**。
（実際、日曜実行のレポートで「注目論文」セクションが丸ごと欠落する事故が繰り返し起きている）

`<item>` が 0 件だったら、直近の発表バッチ（多くは金曜分）から以下のいずれかで論文を取得する:

**(a) recent 一覧ページ** — https://arxiv.org/list/cs.AI/recent / https://arxiv.org/list/cs.CL/recent
`<h3>` に発表バッチの日付（例: `Fri, 28 Aug 2026 (showing first 50 of 196 entries)`）が入る。**この日付をレポートに書く発表日として使う。**
素朴な正規表現では `list-title mathjax` クラスと改行のため 0 件になるので、以下の抽出を使うこと:

```bash
curl -sL --max-time 90 https://arxiv.org/list/cs.AI/recent | python3 -c 'import sys,re,html
s=sys.stdin.read()
d=re.search(r"<h3>(.*?)</h3>", s, re.S)
print("BATCH:", re.sub(r"\s+"," ",d.group(1)).strip() if d else "unknown")
p=re.compile(r"arXiv:(\d{4}\.\d{4,5}).*?list-title[^>]*>\s*<span[^>]*>Title:</span>\s*(.*?)\s*</div>.*?list-authors.>(.*?)</div>", re.S)
for m in list(p.finditer(s))[:20]:
    t=html.unescape(re.sub(r"\s+"," ",re.sub(r"<[^>]+>","",m.group(2))).strip())
    a=html.unescape(re.sub(r"\s+"," ",re.sub(r"<[^>]+>","",m.group(3))).strip())
    print(f"{m.group(1)}  {t}  |  {a[:80]}")'
```

- **この一覧ページには abstract が含まれない。** abstract を見て選ぶなら (b) を使うか、
  絞り込んだ数件だけ `https://arxiv.org/abs/<id>` を個別に取得する

**(b) export API（HTML パース不要・abstract 付き）** — 一覧ページの HTML 構造が変わって (a) が 0 件になった場合はこちらを使う:

```bash
curl -sL --max-time 90 "http://export.arxiv.org/api/query?search_query=cat:cs.AI&sortBy=submittedDate&sortOrder=descending&max_results=20" | python3 -c 'import sys,re
s=sys.stdin.read()
for e in re.findall(r"<entry>(.*?)</entry>", s, re.S):
    i=re.search(r"<id>(.*?)</id>",e,re.S).group(1)
    t=re.sub(r"\s+"," ",re.search(r"<title>(.*?)</title>",e,re.S).group(1)).strip()
    d=re.search(r"<published>(.*?)</published>",e,re.S).group(1)[:10]
    a=", ".join(re.findall(r"<name>(.*?)</name>",e,re.S)[:3])
    ab=re.sub(r"\s+"," ",re.search(r"<summary>(.*?)</summary>",e,re.S).group(1)).strip()
    print(f"{d}  {i}  {t}  |  {a}\n    {ab[:300]}")'
```

- `cat:cs.CL` に差し替えれば cs.CL も同様に取れる
- `<published>` は**投稿日**で、arxiv の**発表日**（一覧ページの `<h3>`）とは通常1日ずれる。日付を書くときは混同しないこと
- **日付ルールの扱い**: 週末フォールバック時は直近の発表バッチ（金曜分）が「最新」なので、
  4日以上前でない限り通常どおり取り上げてよい。既出の論文は上記の「既出 arXiv ID の除外」で除外する
- **フォールバックを使った回は、レポートの「注目論文」セクション冒頭にその旨を1行明記すること**
  （例: `arxiv RSS は週末休止のため、list ページより 8/28 発表分から選出。`）

### 5. Hugging Face トレンド

トレンドのモデル・データセット・スペースから注目のものをピックアップする。
**取得は model / dataset / space の3本立てで行うこと。**
`https://huggingface.co/api/trending` 単発では上位30件が数日間ほとんど入れ替わらず、
毎日同じ顔ぶれを掲載してしまうため、model と dataset は `sort=trendingScore` のランキング API から
より深い順位まで取り、下の「選定ルール」で新しいものに絞り込む。

#### 5-1. model（`sort=trendingScore`）

フラットな配列が返り、`id` / `likes` / `downloads` / `pipeline_tag` / `trendingScore` / `createdAt` を
**要素直下**に持つ（`/api/trending` と違って `repoData` のネストは無い）。
`createdAt` から公開後の経過日数を `age=Nd` として出力する:

```bash
curl -sL --max-time 60 "https://huggingface.co/api/models?sort=trendingScore&direction=-1&limit=50" | python3 -c '
import sys, json
from datetime import datetime, timezone
now = datetime.now(timezone.utc)
def age(s):
    try:
        return (now - datetime.strptime((s or "")[:19], "%Y-%m-%dT%H:%M:%S").replace(tzinfo=timezone.utc)).days
    except Exception:
        return -1
d = json.load(sys.stdin)
if not isinstance(d, list) or not d:
    print("EMPTY: /api/trending にフォールバックすること"); sys.exit()
for r in d[:30]:
    rid = r.get("id") or "?"
    a = age(r.get("createdAt"))
    ts = r.get("trendingScore") or 0
    likes = r.get("likes") or 0
    dl = r.get("downloads") or 0
    tag = r.get("pipeline_tag") or ""
    print(f"model   age={a:>5}d ts={ts:<6} likes={likes:<6} dl={dl:<9} {rid}")
    print(f"        https://huggingface.co/{rid}  {tag}")'
```

#### 5-2. dataset（`sort=trendingScore`）

model 版に加えて `description`（README のプレーンテキスト化）と `author` を含むため、
**説明文の補完のための追加フェッチが不要**になる:

```bash
curl -sL --max-time 60 "https://huggingface.co/api/datasets?sort=trendingScore&direction=-1&limit=20" | python3 -c '
import sys, json, re
from datetime import datetime, timezone
now = datetime.now(timezone.utc)
def age(s):
    try:
        return (now - datetime.strptime((s or "")[:19], "%Y-%m-%dT%H:%M:%S").replace(tzinfo=timezone.utc)).days
    except Exception:
        return -1
d = json.load(sys.stdin)
if not isinstance(d, list) or not d:
    print("EMPTY: /api/trending にフォールバックすること"); sys.exit()
for r in d:
    rid = r.get("id") or "?"
    a = age(r.get("createdAt"))
    ts = r.get("trendingScore") or 0
    likes = r.get("likes") or 0
    dl = r.get("downloads") or 0
    desc = re.sub(r"\s+", " ", r.get("description") or "").strip()[:300] or "(description なし)"
    print(f"dataset age={a:>5}d ts={ts:<6} likes={likes:<6} dl={dl:<9} {rid}")
    print(f"        https://huggingface.co/datasets/{rid}")
    print(f"        {desc}")'
```

#### 5-3. space（`/api/trending`）

**space の1行説明 `ai_short_description` を持つのは `/api/trending` だけ**なので、space はこちらから拾う。
model / dataset のエンドポイントが HTTP 400 や空配列を返したときの**フォールバック先**も兼ねる。

- **レスポンスはトップレベルが `{"recentlyTrending": [...]}` で、各要素は `{"repoData": {...}, "repoType": "model"|"dataset"|"space"}` の形**。
  `id` / `likes` / `downloads` / `author` / `lastModified` / `pipeline_tag`（model のみ）/ `ai_short_description`（space のみ）は
  **すべて `repoData` の配下**にあり、要素直下には存在しない（`item["id"]` は常に None になる）。
  `modelId` / `repoId` / `likesCount` といったキーは存在しない。`downloads` は space で null になるため `or 0` でガードすること。
  フラットな配列だと推測してパーサを書くと空を掴むので、以下をそのまま使う:
- **クエリ無しのデフォルトは model / dataset / space 各10件の計30件**。`?limit=N` は
  **種別ごとの件数**を指定するもので上限は 20（`?limit=50` は HTTP 400）、`?type=space` で種別を絞れる。
  下のスニペットは3種別まとめて取るため素の URL を使う。space の候補が足りないときだけ
  `https://huggingface.co/api/trending?type=space&limit=20` に差し替えてよい
- `repoData.createdAt` は **space にだけ存在する**（model / dataset の `repoData` には無い）。
  下のスニペットは取れた場合だけ `age` を表示するので、フォールバックで model / dataset を拾ったときは
  `age` が `-1` になる。その場合は `lastModified` と「重複排除」節の直近3件レポートとの突き合わせで代用する

```bash
curl -sL --max-time 60 https://huggingface.co/api/trending | python3 -c '
import sys, json
from datetime import datetime, timezone
now = datetime.now(timezone.utc)
def age(s):
    try:
        return (now - datetime.strptime((s or "")[:19], "%Y-%m-%dT%H:%M:%S").replace(tzinfo=timezone.utc)).days
    except Exception:
        return -1
d = json.load(sys.stdin)
prefix = {"model": "", "dataset": "datasets/", "space": "spaces/"}
for it in d.get("recentlyTrending", []):
    r = it.get("repoData", {})
    t = it.get("repoType") or r.get("repoType") or "model"
    rid = r.get("id", "?")
    a = age(r.get("createdAt"))
    likes = r.get("likes") or 0
    dl = r.get("downloads") or 0
    tag = r.get("pipeline_tag") or r.get("ai_short_description") or ""
    url = "https://huggingface.co/" + prefix.get(t, "") + rid
    print(f"{t:<7} age={a:>5}d likes={likes:<6} dl={dl:<9} {rid}\n        {url}  {tag}")'
```

- **URL は種別ごとにプレフィックスが異なる**。model は `https://huggingface.co/{id}`、dataset は `https://huggingface.co/datasets/{id}`、
  space は `https://huggingface.co/spaces/{id}`。トレンド上位にはデータセットも多く含まれるため、
  一律に `https://huggingface.co/{id}` と書くと 404 リンクになる（上のスニペットが出力する URL をそのまま使えばよい）
- 上記の抽出が（5-1 / 5-2 のフォールバックを試したうえで）すべて空になる場合は
  API 構成が変わった可能性があるため、深追いせずこのソースはスキップしてよい

#### 選定ルール（同じ顔ぶれの繰り返しを防ぐため必須）

HF のトレンドは「その時点の累積人気」なので、**数か月〜数年前に公開された定番リポジトリが上位に居座り続ける**。
上位から機械的に拾うと複数日連続で同一リストになるため、出力の `age`（公開からの経過日数）で必ず足切りすること。

- **`age <= 7d` を最優先候補とする。** レポートに載せる 3-5 件は原則ここから埋める
- **`age > 30d` は原則採用しない。** `nyu-mll/glue` / `stanfordnlp/imdb` / `rajpurkar/squad` / `wikimedia/wikipedia` /
  `gpt2` / `Llama-3.1-8B-Instruct` のような定番リポジトリが該当し、**これが「毎日同じ顔ぶれ」になる主因**である。
  新バージョン公開・大型アップデートなど明確なニュース性がある場合に限り、その理由を本文に書いたうえで例外的に採用してよい
- **`age 8〜30d` は補充枠。** `age <= 7d` の候補だけで3件に届かない場合のみ、
  「重複排除」節の直近3件レポートとの重複チェックを通過したものを使う
- **同一ベースモデルの派生（量子化 GGUF / AWQ、uncensored 派生など）は1レポートにつき1件まで。**
  同じベースモデルの本家と派生で2枠を使わないこと
- 出力は trendingScore 降順のままなので、上記を満たす候補の中では上位のものを優先する

#### 説明文の補完（必須）

**model のトレンド出力（5-1 / `/api/trending` の `repoData` の双方）に `description` キーは存在しない**（空文字ではなく不在）。
得られるのは `pipeline_tag` 程度で、「何ができるモデルか」は一切分からない。
補完せずに書くと「詳細は非公開」「詳細不明」といった中身のないレポートになるため、以下を必ず行うこと。

- **`https://huggingface.co/api/models/{id}` は叩かないこと。** レスポンスに `description` は含まれず、
  `cardData` も `library_name` / `license` / `pipeline_tag` / `tags` 程度しか持たない。
  `https://huggingface.co/api/models/{id}/readme` は HTTP 404 なので使わないこと
- **個別モデルページ（`https://huggingface.co/{id}`）の HTML を取得して `og:description` を読むのは禁止。**
  全ページ共通の「We're on a journey to advance and democratize artificial intelligence...」しか返らず、説明として無価値
- **レポートに載せる 3-5 件を先に絞り込んでから、その件数分だけ実行する。** トレンド一覧すべてに実行しないこと

**model の場合** — model card（`raw/main/README.md`）を取得する。フロントマター・HTML・コードブロック・バッジ画像を
除去した先頭2000字を表示するので、それを読んで**自分の言葉で1-2文に要約する**:

````bash
curl -sL --max-time 40 -w "\n__HTTP__%{http_code}" "https://huggingface.co/{id}/raw/main/README.md" | python3 -c '
import sys, re
raw = sys.stdin.read().replace("\r\n", "\n")
code = raw.rsplit("__HTTP__", 1)[-1].strip()
s = raw.rsplit("\n__HTTP__", 1)[0]
if code != "200":
    print(f"SKIP: README 取得不可 (HTTP {code})"); sys.exit()
s = re.sub(r"\A\s*---\n.*?\n---\n", "", s, flags=re.S)
for p in (r"<!--.*?-->", r"<style.*?</style>", r"<script.*?</script>", r"```.*?```"):
    s = re.sub(p, "", s, flags=re.S)
s = re.sub(r"<[^>]+>", "", s)
s = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", s)
s = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", s)
s = s.replace("&nbsp;", " ")
s = re.sub(r"[ \t]+\n", "\n", s)
s = re.sub(r"\n{3,}", "\n\n", s)
print(s.strip()[:2000])'
````

- `{id}` にはトレンド出力の id（例: `Qwen/Qwen3.8-27B`）をそのまま入れる
- **README が CRLF 改行のリポジトリがあるため、`\r\n` の正規化（3行目）を省かないこと**（Qwen 系で実測）。
  省くとステータスコードの判定に失敗する
- 先頭の YAML フロントマターと、README 冒頭のバッジ/リンク行（`🤗 Demo · GitHub · Paper` のような羅列）は
  説明文ではないので使わない。`## Introduction` / `## Highlights` や最初の散文段落を探して要約の材料にする
- 出力をそのまま貼り付けず、必ず日本語に要約して書くこと

**dataset の場合** — **5-2 のスニペットが出力する `description` をそのまま要約材料に使う。追加フェッチは不要。**
候補が `sort=trendingScore` の上位20件に入っておらず（= 5-3 のフォールバックから拾った）説明文が手元に無い場合だけ、
`https://huggingface.co/api/datasets/{id}` を個別に叩く。
**model 用の `/api/models/{id}` には `description` が無いが、dataset 側にはある**という非対称に注意:

```bash
curl -sL --max-time 30 "https://huggingface.co/api/datasets/{id}" | python3 -c '
import sys, json, re
d = json.load(sys.stdin)
t = re.sub(r"\s+", " ", d.get("description") or "").strip()
print(t[:1000] if t else "SKIP: description なし")'
```

**space の場合** — trending API の `repoData.ai_short_description` に既に1行説明が入っているため、追加フェッチは不要。

**取得できなかった場合** — HTTP 401（gated リポジトリ）や 404（削除・非公開化）が返ったら、
その項目は**別のトレンド項目に差し替える**（差し替え先も上の選定ルールを満たすものから選ぶ）。
`pipeline_tag` / `likes` / `downloads` / `numParameters` だけから用途を推測して断定的に書いてはならない。

### 6. LLM リーダーボード（LMArena）
- 主ソース: LMArena 公式の Hugging Face データセット `lmarena-ai/leaderboard-dataset`（`text` config の `latest` split）を datasets-server の rows API で取得する
- **https://lmarena.ai/leaderboard は Cloudflare のチャレンジで HTTP 403 を返し常に失敗するため使わないこと**（UA を変えても `/leaderboard/text` でも同様）
- **https://huggingface.co/spaces/lmsys/chatbot-arena-leaderboard は使用しないこと。** LMArena への移管後に更新が止まった静的スナップショットで、HTML は iframe/JS シェルのみのため curl では実データが一切取得できない
- 以下で Text Overall の上位10件と公開日を抽出する:

```bash
curl -sSfL --max-time 60 'https://datasets-server.huggingface.co/rows?dataset=lmarena-ai/leaderboard-dataset&config=text&split=latest&offset=0&length=100' | python3 -c 'import sys,json
d=json.load(sys.stdin)
rows=[r["row"] for r in d.get("rows",[]) if r["row"].get("category")=="overall" and r["row"].get("rank") is not None]
if not rows: sys.exit("no overall rows")
rows.sort(key=lambda x:(x["rank"],-x["rating"]))
print("publish_date:",rows[0].get("leaderboard_publish_date"))
for x in rows[:10]:
    print(int(x["rank"]),x["model_name"],"rating=%.0f"%x["rating"],"votes=%d"%x["vote_count"],"org=%s"%x["organization"],sep=" | ")'
```

- 先頭行が overall の rank 順に並んでいるように見えても、**`category=="overall"` のフィルタと rank によるソートは必ずかけること**（データセットには他カテゴリの行も含まれる）
- `/filter` エンドポイントは不安定なので使わず、上記の `/rows` を使うこと
- 抽出が0件（非ゼロ終了）や HTTP エラーの場合は「取得失敗時の対応」に従いスキップする
- レポートには `leaderboard_publish_date` を明記する。直近レポートと同じ公開日なら変動なしとみなし、LMArena の記載は省略してよい

- 補助ソース: https://artificialanalysis.ai/leaderboards/models （Intelligence Index / Coding Index。約4.4MBあるので要パイプ絞り込み）

```bash
curl -sL --max-time 90 https://artificialanalysis.ai/leaderboards/models | timeout 60 python3 -c 'import sys,re
s=sys.stdin.read()
best={}
for c in s.split("{\\\"slug\\\":\\\"")[1:]:
    m=re.match(r"(.{0,80}?)\\\",\\\"name\\\":\\\"(.{0,120}?)\\\"",c)
    if not m: continue
    cr=re.search(r"\\\"modelCreatorName\\\":\\\"(.{0,80}?)\\\"",c)
    ii=re.search(r"\\\"intelligenceIndex\\\":([\d.]+)[,}]",c)
    if not (cr and ii): continue
    sf=re.search(r"\\\"suffix\\\":\\\"(.{0,80}?)\\\"",c[:cr.start()])
    v=(float(ii.group(1)),m.group(2),cr.group(1),sf.group(1) if sf else "")
    k=(m.group(1),m.group(2))
    if k not in best or v[0]>best[k][0]: best[k]=v
for x in sorted(best.values(),reverse=True)[:10]:
    print(f"{x[0]:.1f} {x[1]} ({x[2]})"+(f" [{x[3]}]" if x[3] else ""))'
```

- 出力は `スコア モデル名 (提供元) [推論設定]` 形式。リリース日は Intelligence Index を持つオブジェクトには含まれない（別配列にある）ので出力しない
- 同じモデルが推論設定（Max / Xhigh / High など）ごとに別エントリで載っており、抽出したモデル名だけでは区別できない。そのため抽出時に**モデルごとに最高スコアのエントリ1件に畳み**、そのエントリの推論設定（`suffix`）を `[...]` で添えている。レポートでも**各モデルの最高値を1行で載せ**、必要なら推論設定を併記すること（同じモデルを設定違いで複数行並べない）
- **モデルオブジェクト単位（`{"slug":`）に分割してからチャンク内だけを検索する方式を維持すること。** ページ全文に対して `"name":"(.*?)"[^}]*?"intelligenceIndex":...` のように複数フィールドをまたぐ単一の正規表現を使うと、想定したフィールド順序を満たすオブジェクトが1つも無かった場合に非貪欲マッチが数千文字先まで延伸してバックトラックが爆発し、ハングしたり別モデルの生 JSON 断片を name として拾ったりする（実際に発生した）
- 上記の抽出が空になる場合はサイト構成が変わった可能性があるため、深追いせずこのソースはスキップしてよい

## 取得失敗時の対応

各ソースの取得が失敗した場合（HTTP エラー、パース不能など）は、そのソースをスキップしてレポートに「取得失敗」と明記する。
最低2ソース以上のデータが取得できればレポートを生成する。全ソース失敗の場合はレポートを生成しない。

ただし **arxiv RSS の空レスポンス（HTTP 200 / `<item>` 0 件）は取得失敗ではなく週末の仕様**なので、
ここでスキップせず「4. arxiv」節のフォールバックを実行すること。フォールバックも空だった場合に限りスキップ扱いとする。

## 重複排除

src/content/reports/ ディレクトリ以下を再帰的に検索し、ファイル名に "${AGENT_SLUG}" を含むものをパスの降順でソートし、直近3件を読み込む。
過去に取り上げたネタと同一または非常に類似したトピックは除外すること。
ただし、重要な続報（新モデルのベンチマーク結果発表など）は続報として取り上げてよい。
arxiv 論文はトピック類似ではなく、「4. arxiv」節の既出 arXiv ID 照合（直近5件）で機械的に除外する。

## レポート形式

output-report skill に従い src/content/reports/ にファイルを作成する。
- category: "${AGENT_CATEGORY}"
- title: "AI Watch（{日本時間の日付}）" の形式にする（例: AI Watch（2026年3月6日））
- slug: ${AGENT_SLUG} (例: src/content/reports/2026-03-06/22-00-${AGENT_SLUG}.md)
- tags: 記事の内容に応じて自由にタグをつける（例: "llm", "multimodal", "benchmark", "open-source", "safety", "agents" など）。ソース名をタグにする必要はない

本文の構造:

まず ## 今日のハイライト セクションで、最も重要なニュース1-2件を簡潔にまとめる。

次にソース別セクション:

## 企業動向
Anthropic, OpenAI, Google DeepMind（新着が少ない日は Tier 2 の Mistral AI・Hugging Face Blog）と、3-3 の中国フロンティアラボ（Qwen / DeepSeek / Kimi）、3-4 の Quanta Magazine（AI 関連記事のみ）から新着があればまとめる。
新着がない場合はこのセクションを省略する。
- **[タイトル](url)** ({企業名}, {M/D}) - 日本語で内容の解説・意義
- OpenAI 記事の解説は RSS の `<description>` を要約・翻訳して書く（記事ページは取得できないため）
- Hugging Face Blog の記事は `{企業名}` に執筆 org（例: NVIDIA、Ai2）を書く。Hugging Face 自身の記事なら `Hugging Face`
- 3-4 の Quanta Magazine の記事（AI による科学・数学的発見）もこのセクションに載せ、`{企業名}` は `Quanta Magazine` とする。企業記事と同じ発見なら企業記事の項目に `（独立解説: [Quanta Magazine](url)）` として併記する

## 注目論文
arxiv から注目の論文を3-5件ピックアップ。
- **[タイトル](url)** ({著者略}, {M/D}) - 何が新しいのか・なぜ重要かを1-2文で解説
- `{M/D}` は arxiv の発表日。RSS が週末休止でフォールバックした回は、セクション冒頭にその旨を1行添える

## オープンソース・モデル
Hugging Face のトレンドから注目のモデル・ツールを3-5件ピックアップ。
- **[名前](url)** - 何ができるか・なぜ注目かを1-2文で解説
- 解説は README（dataset は API の `description`、space は `ai_short_description`）の記述に基づいて書く。取得できなかった項目は推測で埋めず、別のトレンド項目に差し替えること
- 選定は「5. Hugging Face トレンド」の選定ルール（`age` による足切り）に従い、前日までのレポートと同じ定番リポジトリを繰り返し載せないこと

## ベンチマーク・リーダーボード
LMArena やその他ベンチマークの変動があれば報告。なければ省略。

最後に ## 所感 セクションで、全体を通じた AI 分野のトレンドや気づきを2-3文でコメントする。
