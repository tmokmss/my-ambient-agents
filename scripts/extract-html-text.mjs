#!/usr/bin/env node
/**
 * curl で取得済みの HTML ファイルから、記事本文らしきテキストを抽出して出力するスクリプト。
 *
 * HTML を単純にタグ除去して「冒頭 N 文字」を取ると、ナビゲーション・言語切り替え・
 * 会員登録モーダルなどがページ冒頭を占めるサイトでは本文に到達できない
 * （例: developers.google.com/search/blog は本文開始が約 2,600 文字目、
 *  space.com は会員登録案内とメニューの後ろ）。
 * このスクリプトは以下の順で本文を絞り込む:
 *
 *   1. <script> / <style> / <noscript> / <svg> / <template> を除去
 *   2. <nav> / <header> / <footer> / <aside> を除去
 *   3. <article>（最初の開始タグ〜最後の終了タグ）→ <main> の順に探し、
 *      タグ除去後のテキストが 500 文字以上あればそれを本文とする
 *   4. どちらも無い／短すぎる場合は、2. の後のページ全体のテキストを使う
 *
 * Usage:
 *   node scripts/extract-html-text.mjs <file.html> [--max N]
 *
 *   --max N   出力する本文の最大文字数（既定 3000、0 で無制限）
 *
 * 出力形式:
 *   1行目: 抽出した本文の総文字数（切り詰め前）
 *   2行目: 抽出元（article | main | page）
 *   3行目以降: 本文（空白を1つに詰めたもの）の先頭 N 文字
 *
 * Exit code:
 *   0 = 正常終了（本文が短い・空の場合も 0。判定は呼び出し側で1行目の文字数を見て行う）
 *   1 = 引数エラー・ファイル読み込み失敗
 */
import { readFileSync } from "node:fs";

const MIN_BODY = 500;

function usage(msg) {
  if (msg) console.error(msg);
  console.error("Usage: node scripts/extract-html-text.mjs <file.html> [--max N]");
  process.exit(1);
}

const args = process.argv.slice(2);
let file = null;
let max = 3000;
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--max") {
    const v = Number(args[++i]);
    if (!Number.isInteger(v) || v < 0) usage("--max must be a non-negative integer");
    max = v;
  } else if (!file) {
    file = args[i];
  } else {
    usage(`unexpected argument: ${args[i]}`);
  }
}
if (!file) usage();

let html;
try {
  html = readFileSync(file, "utf8");
} catch (e) {
  usage(`cannot read ${file}: ${e.message}`);
}

// 属性値に `>` を含むタグ（onclick="... => ..." 等）でも途中で切れないよう、引用符を考慮する
const TAG = /<(?:[^>"']|"[^"]*"|'[^']*')*>/g;

// 頻出の名前付き実体参照のみ（未知のものはそのまま残す。数値参照はすべてデコードする）
const ENTITIES = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  mdash: "—", ndash: "–", hellip: "…", middot: "·", bull: "•",
  lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", laquo: "«", raquo: "»",
  copy: "©", reg: "®", trade: "™", times: "×", deg: "°", euro: "€", pound: "£", yen: "¥",
};
function decodeEntities(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === "#") {
      const code = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      try {
        return String.fromCodePoint(code);
      } catch {
        return m;
      }
    }
    return ENTITIES[e.toLowerCase()] ?? m;
  });
}

const toText = (s) => decodeEntities(s.replace(TAG, " ")).replace(/\s+/g, " ").trim();

function removeElements(s, names) {
  for (const name of names) {
    s = s.replace(new RegExp(`<${name}\\b(?:[^>"']|"[^"]*"|'[^']*')*>[\\s\\S]*?</${name}\\s*>`, "gi"), " ");
  }
  return s;
}

let s = html.replace(/<!--[\s\S]*?-->/g, " ");
s = removeElements(s, ["script", "style", "noscript", "svg", "template"]);
s = removeElements(s, ["nav", "header", "footer", "aside"]);

function extract(s, name) {
  const open = s.search(new RegExp(`<${name}\\b`, "i"));
  if (open < 0) return null;
  const closeRe = new RegExp(`</${name}\\s*>`, "gi");
  let last = -1;
  for (const m of s.matchAll(closeRe)) last = m.index;
  if (last < open) return null;
  return toText(s.slice(open, last));
}

let body = null;
let source = "page";
for (const name of ["article", "main"]) {
  const t = extract(s, name);
  if (t && t.length >= MIN_BODY) {
    body = t;
    source = name;
    break;
  }
}
if (body === null) body = toText(s);

console.log(body.length);
console.log(source);
console.log(max > 0 ? body.slice(0, max) : body);
