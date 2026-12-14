import { test } from 'node:test';
import assert from 'node:assert/strict';
import { reportProvider } from './report-provider.mjs';

test('all reports on the same JST day use the same provider', () => {
  assert.equal(reportProvider('2026-12-14T00:00'), 'claude');
  assert.equal(reportProvider('2026-12-14T23:59'), 'claude');
  assert.equal(reportProvider('2026-12-15T00:00'), 'codex');
});

test('alternate across month, year and leap day boundaries', () => {
  for (const date of ['2026-01-31', '2026-02-28', '2026-12-31', '2028-02-28', '2028-02-29']) {
    const tomorrow = new Date(Date.parse(date) + 86_400_000).toISOString();
    assert.notEqual(reportProvider(date), reportProvider(tomorrow));
  }
});
