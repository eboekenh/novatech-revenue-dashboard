// Recalculates the main figures from the data in the page.
// Expected values come from the data dictionary and the original QuickSight dashboards.
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const { L, A, D, M, T } = JSON.parse(html.match(/id="data">(.*?)<\/script>/s)[1]);
const sum = (rows, column) => rows.reduce((total, row) => total + row[column], 0);
const mean = values => values.reduce((total, value) => total + value, 0) / values.length;
const hours = priority => mean(T.filter(t => t[1] === L.priority.indexOf(priority) && t[4] >= 0).map(t => t[4]));

test('row counts match the source files', () => {
  assert.deepEqual([A.length, D.length, M.length, T.length], [85, 499, 2240, 3000]);
});

test('sales figures match the original dashboard', () => {
  assert.equal(D.filter(d => d[3]).length, 315);
  assert.equal(sum(D, 4), 707201);
});

test('marketing figures match the original dashboard', () => {
  const spend = sum(M, 4), revenue = sum(M, 5);
  assert.ok(Math.abs(revenue - 1127223) < 50);
  assert.equal(((revenue - spend) / spend * 100).toFixed(1), '-90.9');
  assert.equal(sum(M, 6), 609);
  const partner = M.filter(m => L.channel[m[1]] === 'Partner Referral');
  assert.equal(Math.round(sum(partner, 5) / revenue * 100), 60);
});

test('every campaign costs more than its attributed revenue', () => {
  L.campaign.forEach((_, i) => {
    const rows = M.filter(m => m[2] === i);
    assert.ok(sum(rows, 4) > sum(rows, 5));
  });
});

test('support figures match the original dashboard', () => {
  assert.equal(T.filter(t => t[4] < 0).length, 59);
  assert.equal((hours('low') - hours('critical')).toFixed(1), '2.8');
  const yieldMax = A.findIndex(a => a[1] === 'YieldMax Software');
  assert.equal(T.filter(t => t[0] === yieldMax).length, 334);
  assert.equal(sum(D.filter(d => d[0] === yieldMax), 4), 40722);
});
