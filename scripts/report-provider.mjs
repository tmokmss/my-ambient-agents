import { pathToFileURL } from "node:url";
// Count calendar days in Tokyo. Day-of-month parity would repeat at month boundaries.
export function reportProvider(jstTime) {
  const day = Date.parse(jstTime.slice(0, 10) + 'T00:00:00Z') / 86_400_000;
  if (!Number.isInteger(day)) throw new Error('Invalid JST_TIME');
  return day % 2 === 0 ? 'codex' : 'claude';
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) console.log(reportProvider(process.env.JST_TIME));
