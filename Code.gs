/**
 * PSN Toolkit sign-up form → Google Sheet
 * 1. Create a Google Sheet (owned by the PSN account), e.g. "PSN Sign-ups".
 * 2. Extensions → Apps Script → paste this file → Save.
 * 3. Deploy → New deployment → Type: Web app
 *      Execute as: Me   ·   Who has access: Anyone
 * 4. Copy the Web app URL into js/data.js → PSN.config.signupEndpoint
 */
var HEADERS = ['Timestamp', 'Name', 'Email', 'Affiliation', 'Level', 'Interests', 'Wants from PSN', 'Comments', 'Language'];

function clean_(v, max) {
  v = String(v || '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, max || 200);
  // stop spreadsheet formula injection
  if (/^[=+\-@]/.test(v)) v = "'" + v;
  return v;
}

function doPost(e) {
  var p = (e && e.parameter) || {};
  if (p.website) return ContentService.createTextOutput('ok'); // honeypot
  if (!p.name || !p.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email)) {
    return ContentService.createTextOutput('invalid');
  }
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
    sheet.appendRow([
      new Date(),
      clean_(p.name, 100), clean_(p.email, 120), clean_(p.affiliation, 120), clean_(p.level, 60),
      clean_(p.interests, 400), clean_(p.wants, 300), clean_(p.comments, 500), clean_(p.lang, 5),
    ]);
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput('ok');
}
