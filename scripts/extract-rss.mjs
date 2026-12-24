#!/usr/bin/env node
/**
 * 取得済み RSS / RDF / Atom ファイルから、レポート作成に必要なフィールドだけを
 * コンパクトな一覧として出力するスクリプト。
 *
 * 大容量フィード（BBC Persian・Ynet・Dawn など 30KB〜400KB）の生 XML をそのままコンテキストに
 * 展開するとツール出力上限を超え、ソースごとにアドホックなパース処理を書く羽目になる。
 * その場で書いたパーサは item の属性・CDATA・二重エスケープ・RFC822/ISO8601 の判別などで
 * 不具合を起こしやすい（例: `'T' in pubDate` で ISO 判定し、`GMT` 表記を誤判定して日付が欠落）。
 * このスクリプトで抽出処理を共通化する。
 *
 * Usage:
 *   node scripts/extract-rss.mjs [rss-dir|file.xml ...] [--hours N] [--max N] [--desc N]
 *
 *   rss-dir     既定は /tmp/rss。ディレクトリ内の *.xml / *.rss / *.rdf / *.atom を処理する（ファイル名 = ソース名）
 *   --hours N   JST 換算した公開時刻が現在から N 時間以内の item のみ出力（既定 72、0 で無制限）。
 *               日付が取れない item は除外せず `??` として出力する
 *   --max N     1ソースあたりの最大出力件数（新しい順。既定 15、0 で無制限）
 *   --desc N    description をタグ除去後に先頭 N 文字へ切り詰める（既定 120、0 で出力しない）
 *
 * 出力形式（1 item = 2行。title と link は同じ行に出力し、link は切り詰めない）:
 *   ## <ソース名>  items=<全件数> shown=<出力件数> latest=<最新 item の JST M/D HH:MM>
 *   - [M/D HH:MM JST] <title> | <link>
 *       <description 先頭 N 文字>
 *
 *   公開時刻が実行時刻より FUTURE_TOLERANCE_MIN 分以上先の item は `[M/D HH:MM JST 未来日時?]` と注記する。
 *   Jerusalem Post のように `GMT` と表記しつつ現地時刻（+2/+3h）を入れているとみられるソースがあり、
 *   換算後の時刻・暦日はずれている可能性がある。
 *
 *   最後に「## SUMMARY」として、ソースごとの item 数・最新日時と、
 *   item 0 件（パース不能・取得失敗）／24時間以内の item なし（新着なし）のソース一覧を出力する。
 *
 * Exit code:
 *   0 = 1件以上のフィードを処理できた
 *   2 = 引数不正、または処理対象ファイルが無い／すべて空
 */

import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, basename, extname } from "node:path";

function usage(msg) {
  if (msg) console.error(`error: ${msg}`);
  console.error("usage: node scripts/extract-rss.mjs [rss-dir|file.xml ...] [--hours N] [--max N] [--desc N]");
  process.exit(2);
}

const opts = { hours: 72, max: 15, desc: 120 };
const inputs = [];
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  const m = a.match(/^--(hours|max|desc)(?:=(.*))?$/);
  if (m) {
    const v = m[2] ?? argv[++i];
    if (v === undefined || !/^\d+$/.test(v)) usage(`--${m[1]} requires a non-negative integer`);
    opts[m[1]] = Number(v);
  } else if (a.startsWith("--")) {
    usage(`unknown option: ${a}`);
  } else {
    inputs.push(a);
  }
}
if (inputs.length === 0) inputs.push("/tmp/rss");

const FEED_EXT = /\.(xml|rss|rdf|atom)$/i;
const files = [];
for (const p of inputs) {
  if (!existsSync(p)) usage(`not found: ${p}`);
  if (statSync(p).isDirectory()) {
    for (const f of readdirSync(p).sort()) if (FEED_EXT.test(f)) files.push(join(p, f));
  } else {
    files.push(p);
  }
}
if (files.length === 0) {
  console.error(`error: no feed files (*.xml) in ${inputs.join(", ")}`);
  console.error("RSS を取得し直してから、同じ Bash 呼び出しの中でこのスクリプトを実行すること。");
  process.exit(2);
}

const NAMED = {
  quot: '"', apos: "'", nbsp: " ", lt: "<", gt: ">", amp: "&",
  lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", laquo: "«", raquo: "»",
  ndash: "–", mdash: "—", hellip: "…", bull: "•", middot: "·",
};

function decodeOnce(s) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => safeCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => safeCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => NAMED[n.toLowerCase()] ?? m);
}

function safeCodePoint(n) {
  try {
    return String.fromCodePoint(n);
  } catch {
    return "";
  }
}

/** CDATA を外し、エンティティをデコードする。LBCI 等の二重エスケープ（&amp;#39;）に備えて2回まで。 */
function cleanText(s) {
  let v = s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1");
  for (let i = 0; i < 2 && /&(#x?[0-9a-f]+|[a-z]+);/i.test(v); i++) v = decodeOnce(v);
  return v;
}

/** URL 用。エンティティは1回だけデコードする（RFI のパーセントエンコード等は書き換えない）。 */
function cleanUrl(s) {
  return decodeOnce(s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")).trim();
}

/** HTML タグを除去して空白を詰める（Ynet の画像マークアップ等）。 */
function plain(s) {
  return cleanText(s)
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tag(body, names) {
  for (const n of names) {
    const re = new RegExp(`<${n}(?:\\s[^>]*)?>([\\s\\S]*?)</${n}>`, "i");
    const m = body.match(re);
    if (m && m[1].trim()) return m[1];
  }
  return "";
}

function itemLink(attrs, body) {
  const l = tag(body, ["link"]);
  if (l && /^https?:\/\//i.test(cleanUrl(l))) return cleanUrl(l);
  // Atom: <link href="..." rel="alternate"/>
  for (const m of body.matchAll(/<link\s([^>]*?)\/?>/gi)) {
    const rel = m[1].match(/\brel\s*=\s*["']([^"']+)["']/);
    const href = m[1].match(/\bhref\s*=\s*["']([^"']+)["']/);
    if (href && (!rel || rel[1] === "alternate")) return cleanUrl(href[1]);
  }
  // RSS 1.0 (RDF): <item rdf:about="URL">
  const about = attrs.match(/rdf:about\s*=\s*["']([^"']+)["']/);
  if (about) return cleanUrl(about[1]);
  const g = tag(body, ["guid", "id"]);
  if (g && /^https?:\/\//i.test(cleanUrl(g))) return cleanUrl(g);
  return "";
}

/** RFC822（`+0300` / `GMT` / `EST` 等）と ISO8601（`2026-11-06T20:23:00Z`）の両方を Date に変換する。 */
function parseDate(raw) {
  const s = plain(raw);
  if (!s) return null;
  let t = Date.parse(s);
  if (Number.isNaN(t)) {
    // 曜日表記の揺れ・余分なカンマ等を落として再試行（例: "Thu,05 Nov 2026 ..."）
    const m = s.match(/(\d{1,2})\s+([A-Za-z]{3})[a-z]*\.?\s+(\d{4})\s+(\d{1,2}:\d{2}(?::\d{2})?)\s*([A-Za-z]+|[+-]\d{2}:?\d{2})?/);
    if (m) t = Date.parse(`${m[1]} ${m[2]} ${m[3]} ${m[4]} ${m[5] || "GMT"}`);
  }
  return Number.isNaN(t) ? null : new Date(t);
}

const jstFmt = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Tokyo",
  month: "numeric",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
function jst(d) {
  if (!d) return "??";
  const p = Object.fromEntries(jstFmt.formatToParts(d).map((x) => [x.type, x.value]));
  return `${p.month}/${p.day} ${p.hour}:${p.minute}`;
}

const now = Date.now();
const summary = [];
/** 時計ずれ・配信遅延を許容する幅。これを超えて未来の公開時刻はソース側のタイムゾーン誤表記とみなす。 */
const FUTURE_TOLERANCE_MIN = 10;
const isFuture = (d) => !!d && d.getTime() - now > FUTURE_TOLERANCE_MIN * 60e3;
const FUTURE_MARK = " 未来日時?";

for (const file of files) {
  const name = basename(file, extname(file));
  const size = statSync(file).size;
  if (size === 0) {
    summary.push({ name, total: 0, latest: null, size });
    continue;
  }
  const xml = readFileSync(file, "utf8");
  const items = [];
  // <item xmlns:...="..."> / <item rdf:about="..."> のような属性付きも許容し、<items> 等には誤マッチしない
  const itemRe = /<(item|entry)(\s[^>]*)?>([\s\S]*?)<\/\1>/g;
  for (const m of xml.matchAll(itemRe)) {
    const attrs = m[2] || "";
    const body = m[3];
    const date = parseDate(tag(body, ["pubDate", "dc:date", "published", "updated", "a10:updated"]));
    items.push({
      title: plain(tag(body, ["title"])),
      link: itemLink(attrs, body),
      date,
      desc: opts.desc > 0 ? plain(tag(body, ["description", "summary", "content:encoded", "content"])) : "",
    });
  }
  const dated = items.filter((x) => x.date);
  const latest = dated.length ? new Date(Math.max(...dated.map((x) => x.date.getTime()))) : null;
  const future = dated.filter((x) => isFuture(x.date)).length;
  summary.push({ name, total: items.length, latest, size, future });

  let shown = items.filter((x) => !x.date || opts.hours === 0 || now - x.date.getTime() <= opts.hours * 3600e3);
  shown.sort((a, b) => (b.date?.getTime() ?? -Infinity) - (a.date?.getTime() ?? -Infinity));
  if (opts.max > 0) shown = shown.slice(0, opts.max);

  console.log(`## ${name}  items=${items.length} shown=${shown.length} latest=${jst(latest)}${isFuture(latest) ? FUTURE_MARK : ""}`);
  for (const x of shown) {
    console.log(`- [${jst(x.date)} JST${isFuture(x.date) ? FUTURE_MARK : ""}] ${x.title || "(no title)"} | ${x.link || "(no link)"}`);
    if (opts.desc > 0 && x.desc) {
      const d = [...x.desc];
      console.log(`    ${d.length > opts.desc ? d.slice(0, opts.desc).join("") + "…" : x.desc}`);
    }
  }
  console.log("");
}

console.log("## SUMMARY");
console.log(`now=${jst(new Date(now))} JST  filter: hours=${opts.hours || "all"} max=${opts.max || "all"} desc=${opts.desc}`);
for (const s of summary) console.log(`  ${s.name}: items=${s.total} latest=${jst(s.latest)} size=${s.size}`);
const empty = summary.filter((s) => s.total === 0).map((s) => s.name);
const stale = summary
  .filter((s) => s.total > 0 && s.latest && now - s.latest.getTime() > 24 * 3600e3)
  .map((s) => `${s.name}(latest ${jst(s.latest)})`);
const futureSrc = summary.filter((s) => s.future > 0).map((s) => `${s.name}(${s.future}件)`);
const undated = summary.filter((s) => s.total > 0 && !s.latest).map((s) => s.name);
if (empty.length) console.log(`item 0 件（取得失敗またはパース不能）: ${empty.join(", ")}`);
if (stale.length) console.log(`24時間以内の item なし（新着なし候補）: ${stale.join(", ")}`);
if (futureSrc.length)
  console.log(`実行時刻より未来の公開時刻を含むソース（タイムゾーン誤表記の疑い）: ${futureSrc.join(", ")}`);
if (undated.length) console.log(`日付を取得できなかったソース: ${undated.join(", ")}`);

if (summary.every((s) => s.total === 0)) {
  console.error("error: no items could be parsed from any feed file");
  process.exit(2);
}
