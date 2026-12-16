/**
 * Tenderfoot fitness log — Google Sheets backend.
 *
 * Paste this into Extensions → Apps Script of a Google Sheet (file "Code.gs"),
 * add an HTML file named "Index" containing index.html, then Deploy → New deployment
 * → Web app (Execute as: Me, Who has access: Anyone).
 *
 * The "Data" tab holds one row per scout (the app reads and writes it — don't edit it by hand).
 * The "Scouts" tab is a read-only summary that is rebuilt after every change.
 */

const DATA = 'Data';
const SUMMARY = 'Scouts';

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Tenderfoot fitness log')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function dataSheet_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(DATA);
  if (!sh) {
    sh = ss.insertSheet(DATA);
    sh.appendRow(['id', 'json', 'updated']);
    sh.setFrozenRows(1);
  }
  return sh;
}

/** Returns {id: jsonString} for every scout. */
function getAll() {
  const rows = dataSheet_().getDataRange().getValues().slice(1);
  const out = {};
  rows.forEach(r => { if (r[0]) out[String(r[0])] = String(r[1]); });
  return out;
}

function saveScout(id, json) {
  if (!/^[a-z0-9]+$/.test(id)) throw new Error('bad id');
  JSON.parse(json); // reject anything that isn't JSON
  withLock_(() => {
    const sh = dataSheet_();
    const row = findRow_(sh, id);
    const vals = [[id, json, new Date()]];
    if (row) sh.getRange(row, 1, 1, 3).setValues(vals);
    else sh.getRange(sh.getLastRow() + 1, 1, 1, 3).setValues(vals);
    writeSummary_();
  });
  return true;
}

function deleteScout(id) {
  withLock_(() => {
    const sh = dataSheet_();
    const row = findRow_(sh, id);
    if (row) sh.deleteRow(row);
    writeSummary_();
  });
  return true;
}

function findRow_(sh, id) {
  const ids = sh.getRange(1, 1, Math.max(sh.getLastRow(), 1), 1).getValues();
  for (let i = 1; i < ids.length; i++) if (String(ids[i][0]) === id) return i + 1;
  return 0;
}

function withLock_(fn) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try { fn(); } finally { lock.releaseLock(); }
}

const ACTS = [['pu', 'Push-ups'], ['su', 'Sit-ups/curl-ups'], ['sr', 'Sit-and-reach (in)'], ['mi', '1-mile time']];

function writeSummary_() {
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName(SUMMARY) || ss.insertSheet(SUMMARY, 0);
  const head = ['Scout', '6a date']
    .concat(ACTS.map(a => '6a ' + a[1]))
    .concat(['6b days logged'], ACTS.map(a => '6b plan: ' + a[1]))
    .concat(['6c date'], ACTS.map(a => '6c ' + a[1]));
  const all = getAll();
  const rows = Object.keys(all).map(id => {
    let s; try { s = JSON.parse(all[id]); } catch (e) { return null; }
    const a = s.a || {}, c = s.c || {}, plan = s.plan || {}, log = s.log || {};
    const days = Object.keys(log).filter(d => Object.keys(log[d]).some(k => log[d][k])).length;
    return [s.name || '', a.date || '']
      .concat(ACTS.map(x => fmt_(x[0], a[x[0]])))
      .concat([days], ACTS.map(x => plan[x[0]] || ''))
      .concat([c.date || ''], ACTS.map(x => fmt_(x[0], c[x[0]])));
  }).filter(Boolean).sort((x, y) => String(x[0]).localeCompare(String(y[0])));
  sh.clearContents();
  sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold');
  if (rows.length) sh.getRange(2, 1, rows.length, head.length).setNumberFormat('@').setValues(rows);
  sh.setFrozenRows(1);
}

function fmt_(k, v) {
  if (v === null || v === undefined || v === '') return '';
  if (k === 'mi') return Math.floor(v / 60) + ':' + ('0' + Math.round(v % 60)).slice(-2);
  return String(v);
}
