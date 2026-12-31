function dayKey(d) {
          return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
        }
function isNewYearSecond(d) {
          return d.getMonth() === 0 && d.getDate() === 1 && d.getHours() === 0 && d.getMinutes() === 0 && d.getSeconds() === 0;
        }
function isNewYearDay(d) {
          return d.getMonth() === 0 && d.getDate() === 1;
        }
const t = (m, d, H, M, S) => new Date(2027, m - 1, d, H, M, S);
const cases = [
  ['isNewYearSecond 2027-01-01 00:00:00', isNewYearSecond(t(1,1,0,0,0)), true],
  ['isNewYearSecond 2026-12-31 23:59:59', isNewYearSecond(t(12,31,23,59,59)), false],
  ['isNewYearSecond 2027-01-01 00:00:01', isNewYearSecond(t(1,1,0,0,1)), false],
  ['isNewYearSecond 2027-01-01 00:01:00', isNewYearSecond(t(1,1,0,1,0)), false],
  ['isNewYearSecond 2027-01-02 00:00:00', isNewYearSecond(t(1,2,0,0,0)), false],
  ['isNewYearDay 2027-01-01 12:00:00', isNewYearDay(t(1,1,12,0,0)), true],
  ['isNewYearDay 2027-01-02 00:00:00', isNewYearDay(t(1,2,0,0,0)), false],
  ['dayKey 2027-01-01', dayKey(t(1,1,0,0,0)), '2027-1-1'],
  ['dayKey 2026-12-31', dayKey(new Date(2026, 11, 31, 23, 59, 59)), '2026-12-31'],
];
let ok = 0; for (const [name, got, want] of cases) { const pass = got === want; if (pass) ok++; console.log((pass ? 'PASS ' : 'FAIL ') + name + ' -> ' + JSON.stringify(got)); }
console.log(ok + '/' + cases.length + ' passed');
