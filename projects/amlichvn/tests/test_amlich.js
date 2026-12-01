'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const AmLich = require(path.join(rootDir, 'js', 'jquery.amlich.js'));
const AmLichMin = require(path.join(rootDir, 'js', 'jquery.amlich.min.js'));

function runCoreSuite(lib, label) {
  // 1. Known Tet Nguyen Dan dates in Vietnam (UTC+7)
  const knownTet = [
    [25, 1, 2020, 2020],
    [12, 2, 2021, 2021],
    [1, 2, 2022, 2022],
    [22, 1, 2023, 2023],
    [10, 2, 2024, 2024],
    [29, 1, 2025, 2025],
    [17, 2, 2026, 2026],
    [6, 2, 2027, 2027],
    [26, 1, 2028, 2028],
    [13, 2, 2029, 2029],
    [2, 2, 2030, 2030]
  ];

  for (const [sd, sm, sy, ly] of knownTet) {
    const lunar = lib.getLunarDate(sd, sm, sy);
    assert.strictEqual(lunar.day, 1, `${label}: Tet ${sy} day`);
    assert.strictEqual(lunar.month, 1, `${label}: Tet ${sy} month`);
    assert.strictEqual(lunar.year, ly, `${label}: Tet ${sy} year`);
    assert.strictEqual(lunar.leap, 0, `${label}: Tet ${sy} not leap`);

    const back = lib.getSolarDate(1, 1, ly, 0);
    assert.deepStrictEqual(back, [sd, sm, sy], `${label}: Round-trip Tet ${sy}`);
  }

  // 2. Round-trip Solar -> Lunar -> Solar for every day from 2020-01-01 to 2030-12-31
  let totalDays = 0;
  for (let y = 2020; y <= 2030; y++) {
    for (let m = 1; m <= 12; m++) {
      const monthArr = lib.getMonth(m, y);
      for (let i = 0; i < monthArr.length; i++) {
        const l = monthArr[i];
        const back = lib.getSolarDate(l.day, l.month, l.year, l.leap);
        assert.deepStrictEqual(back, [i + 1, m, y], `${label}: Round-trip failed for ${i + 1}/${m}/${y}`);
        totalDays++;
      }
    }
  }

  // 3. Leap months
  const leap2023 = lib.getLunarDate(22, 3, 2023);
  assert.strictEqual(leap2023.month, 2);
  assert.strictEqual(leap2023.leap, 1);

  const leap2025 = lib.getLunarDate(25, 7, 2025);
  assert.strictEqual(leap2025.month, 6);
  assert.strictEqual(leap2025.leap, 1);

  // 4. Out-of-old-bounds years
  const y1000 = lib.getLunarDate(1, 1, 1000);
  assert.ok(y1000.day >= 1 && y1000.day <= 30);
  const y2500 = lib.getLunarDate(1, 1, 2500);
  assert.ok(y2500.day >= 1 && y2500.day <= 30);

  // 5. Metadata helpers
  assert.strictEqual(lib.getYearCanChi(2024), 'Giáp Thìn');
  assert.strictEqual(lib.getYearCanChi(2025), 'Ất Tỵ');
  assert.strictEqual(lib.getYearCanChi(2026), 'Bính Ngọ');
  assert.strictEqual(lib.getPhatLich(15, 4, 2026), 2570);
  assert.strictEqual(lib.getPhatLich(14, 4, 2026), 2569);
  assert.ok(lib.getHolidays(2, 9, 1, 1).includes('Tết Nguyên Đán'));
  assert.ok(lib.getHolidays(2, 9, 1, 1).includes('Ngày Quốc khánh'));

  const up = lib.getUpcomingHolidays(30, 11, 2026);
  assert.ok(Array.isArray(up) && up.length >= 25 && up[0].daysLeft >= 0);

  const info = lib.buildDayInfo(lib.getLunarDate(30, 11, 2026), 30, 11, 2026);
  assert.ok(info.canChi && info.tietKhi && info.gioHoangDao);

  return totalDays;
}

const days1 = runCoreSuite(AmLich, 'jquery.amlich.js');
const days2 = runCoreSuite(AmLichMin, 'jquery.amlich.min.js');

// 6. Verify inline JS syntax in index.html
const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
assert.ok(scriptMatch && scriptMatch[1], 'index.html inline script found');
new Function(scriptMatch[1]);

console.log(`ALL TESTS PASSED! Verified ${days1} days (src) + ${days2} days (min) + index.html syntax.`);
