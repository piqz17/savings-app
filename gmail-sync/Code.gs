/**
 * Savings app – Gmail bridge for BPI and BDO transaction alerts.
 *
 * Runs inside your own Google account. When the Savings app asks (with your secret key),
 * it searches your Gmail for BPI / BDO alert emails, picks out the amount, merchant and date,
 * and returns them as JSON. It never changes, sends or deletes email, and stores nothing.
 *
 * Setup: see gmail-sync/README.md
 */

// 1. Change this to a long random phrase. You will type the same phrase into the app.
const SECRET = 'CHANGE-ME';

// Email domains to read. Gmail's from: also matches subdomains (e.g. alerts.bdo.com.ph).
const SENDERS = ['bpi.com.ph', 'bdo.com.ph'];

// Emails with these words in the subject are never transactions.
const SKIP = /one[- ]?time (pin|password)|\bOTP\b|enrol|statement|promo|raffle|newsletter|log[- ]?in|sign[- ]?in|password|reminder|due date|amount due|survey|advisory|update your/i;
// A transaction email mentions at least one of these.
const TXN = /transaction|purchase|payment|paid|transfer|sent|received|credited|debited|deducted|withdraw|deposit|charged|spent|cash ?in|instapay|pesonet|bills? ?pay/i;
// These make it income instead of an expense.
const INCOME = /\b(received|credited|deposited|incoming|cash ?in|refund(ed)?|reversal|reversed)\b/i;

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (SECRET === 'CHANGE-ME') return out_({ error: 'Set SECRET in the Apps Script first.' });
  if (p.key !== SECRET) return out_({ error: 'Wrong secret key.' });
  const days = Math.max(1, Math.min(365, parseInt(p.days, 10) || 30));
  const query = '(' + SENDERS.map(s => 'from:' + s).join(' OR ') + ') newer_than:' + days + 'd';
  const tz = Session.getScriptTimeZone();
  const tx = [];
  GmailApp.search(query, 0, 300).forEach(thread =>
    thread.getMessages().forEach(m => {
      const t = parse_(m.getId(), m.getFrom(), m.getSubject(), m.getPlainBody(), m.getDate(), tz);
      if (t) tx.push(t);
    }));
  return out_({ tx: tx });
}

function parse_(id, from, subject, body, date, tz) {
  subject = subject || '';
  const flat = (body || '').replace(/\s+/g, ' ');
  const text = subject + ' ' + flat;
  if (SKIP.test(subject) || !TXN.test(text)) return null;

  const am = text.match(/(?:PHP|Php|php|₱)\s?([\d,]+(?:\.\d{1,2})?)/);
  if (!am) return null;
  const amt = parseFloat(am[1].replace(/,/g, ''));
  if (!(amt > 0)) return null;

  const f = (from || '').toLowerCase();
  const bank = f.indexOf('bdo') >= 0 ? 'BDO' : f.indexOf('bpi') >= 0 ? 'BPI' : 'Bank';

  let merchant = '';
  const re = /\b(?:at|to|from|merchant|payee|biller|recipient)\s*:?\s+([A-Za-z0-9][A-Za-z0-9 &'.*\-\/]{1,40}?)(?=\s+(?:on|with|for|using|via|amounting|in the amount|has|was|is|ref|reference)\b|[.,;:]|\s{2}|$)/gi;
  let m;
  while ((m = re.exec(flat))) {
    const c = m[1].trim();
    if (!/^(your|you|the|this|our|account|acct|card|php|bpi|bdo|a |an )/i.test(c) && !/^\d+$/.test(c)) { merchant = c; break; }
  }

  return {
    id: id,
    bank: bank,
    date: tz ? Utilities.formatDate(date, tz, 'yyyy-MM-dd') : date,
    amt: Math.round(amt * 100) / 100,
    type: INCOME.test(text) ? 'income' : 'expense',
    desc: (merchant || subject).slice(0, 60)
  };
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// Run this once from the editor to grant Gmail access and preview what would be imported.
function testRun() {
  const res = JSON.parse(doGet({ parameter: { key: SECRET, days: '30' } }).getContent());
  Logger.log(JSON.stringify(res, null, 2));
}
