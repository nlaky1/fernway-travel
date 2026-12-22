function doPost(e) {
  try {
    var raw = e.postData.contents;
    if (raw.length > 20000) return out_({ ok: false, error: 'too large' });
    var data = JSON.parse(raw);
    var secret = PropertiesService.getScriptProperties().getProperty('WEBHOOK_SECRET');
    if (!secret || data.secret !== secret) return out_({ ok: false, error: 'unauthorized' });
    if (data.kind === 'list') return out_(list_(data.which));
    if (data.kind === 'setStatus') return out_(setStatus_(data));
    if (data.kind === 'payment') return out_(payment_(data));
    if (data.kind !== 'registration' && data.kind !== 'contact') return out_({ ok: false, error: 'unknown kind' });
    Object.keys(data).forEach(function (k) { if (k !== 'secret') data[k] = clean_(data[k]); });
    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      var ss = SpreadsheetApp.getActiveSpreadsheet();
      var url = ss.getUrl();
      if (data.kind === 'registration') {
        ss.getSheetByName('Registrations').appendRow([
          data.createdAt || new Date().toISOString(), data.id || '', tripName_(ss, data.destination), data.fullName || '',
          data.phone || '', data.email || '', data.city || '', data.travelType || '',
          data.emergencyContactName || '', data.emergencyContactPhone || '', data.dietaryOrNotes || '',
          data.agreedSafetyCharter ? 'Yes' : 'No', data.source || '', 'Pending', '', '', '', 'No', ''
        ]);
        alert_('New Fernway registration: ' + (data.destination || '') + ' — ' + (data.fullName || ''),
          'Name: ' + data.fullName + '\nTrip: ' + data.destination + '\nWhatsApp: ' + data.phone + '\nEmail: ' + data.email +
          '\nCity: ' + data.city + '\nTravelling as: ' + data.travelType +
          (data.medicalCondition ? '\nMedical condition: ' + data.medicalCondition : '') +
          '\nReg ID: ' + data.id + '\n\nNext step: send her the UPI payment QR on WhatsApp. When she pays, the website asks for her UPI transaction ID and you get a second email.\n\nAdmin: https://www.fernway.in/admin\nSheet: ' + url);
        guest_(data.email, 'We got your registration \u2014 ' + tripName_(ss, data.destination),
          'Hi ' + String(data.fullName || '').replace(/^'/, '') + ',\n\nThank you for registering for ' + tripName_(ss, data.destination) + ' with Fernway.\n\n' +
          'Your registration ID: ' + data.id + '\n\nWhat happens next:\n1. Pay using the Fernway UPI QR (shown on the website, or Pallavi will send it on WhatsApp).\n' +
          '2. Share your UPI transaction ID (UTR) on the website or on WhatsApp.\n3. We check the payment and confirm your seat by email and WhatsApp.');
      } else if (data.kind === 'contact') {
        ss.getSheetByName('Enquiries').appendRow([
          data.createdAt || new Date().toISOString(), data.id || '', data.name || '', data.email || '', data.phone || '',
          data.subject || '', data.destinationInterest || '', data.message || '', data.source || '', 'New'
        ]);
        alert_('New Fernway enquiry',
          'Name: ' + data.name + '\nEmail: ' + data.email + '\nPhone: ' + data.phone + '\nSubject: ' + data.subject +
          '\nTrip interest: ' + data.destinationInterest + '\nMessage: ' + data.message + '\n\nSheet: ' + url);
      } else {
        return out_({ ok: false, error: 'unknown kind' });
      }
    } finally {
      lock.releaseLock();
    }
    return out_({ ok: true });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  }
}

function clean_(v) {
  if (typeof v === 'boolean') return v;
  if (v === null || v === undefined) return '';
  v = String(v).trim().substring(0, 1000);
  if (/^[=+\-@\t\r]/.test(v)) v = "'" + v;
  return v;
}

function alert_(subject, body) {
  var to = PropertiesService.getScriptProperties().getProperty('ALERT_EMAILS');
  to = to && to.trim() ? to.trim() : Session.getEffectiveUser().getEmail();
  // clean_() prefixes ' to values starting with + = - @ (sheet formula guard); not needed in email
  body = body.replace(/(^|\n)([^:\n]+: )'/g, '$1$2');
  MailApp.sendEmail(to, subject, body);
}

// Email to the traveller (only if she gave one). Never blocks the main flow.
function guest_(to, subject, body) {
  to = String(to || '').replace(/^'/, '').trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) return;
  try {
    var reply = (PropertiesService.getScriptProperties().getProperty('ALERT_EMAILS') || '').split(',')[0].trim();
    var opts = { name: 'Fernway' };
    if (reply) opts.replyTo = reply;
    MailApp.sendEmail(to, subject, body + '\n\nQuestions? WhatsApp us on +91 79999 19170.\n\nWarmly,\nPallavi Vyas\nFernway \u2014 women-only group trips\nhttps://www.fernway.in', opts);
  } catch (err) { console.error('guest mail failed: ' + err); }
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// ---- Admin portal (fernway.in/admin) ----
var TABS_ = {
  registrations: { sheet: 'Registrations', idCol: 'Reg ID', statusCol: 'Payment status',
    statuses: ['Pending', 'Paid \u2013 to verify', 'Confirmed', 'Cancelled', 'Refunded'] },
  contacts: { sheet: 'Enquiries', idCol: 'ID', statusCol: 'Status',
    statuses: ['New', 'Replied', 'Converted', 'Closed'] }
};

// Rows as {header: displayed value}, plus _row (sheet row number). Empty rows skipped.
function list_(which) {
  var t = TABS_.hasOwnProperty(which) ? TABS_[which] : null;
  if (!t) return { ok: false, error: 'unknown list' };
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var values = ss.getSheetByName(t.sheet).getDataRange().getDisplayValues();
  var head = values[0], rows = [];
  for (var i = 1; i < values.length; i++) {
    if (values[i].join('').trim() === '') continue;
    var o = { _row: i + 1 };
    for (var j = 0; j < head.length; j++) if (head[j]) o[head[j]] = values[i][j];
    rows.push(o);
  }
  return { ok: true, rows: rows, sheetUrl: ss.getUrl() };
}

// Sets the status cell of the row whose ID cell equals data.id exactly.
function setStatus_(data) {
  var t = TABS_.hasOwnProperty(data.which) ? TABS_[data.which] : null;
  if (!t) return { ok: false, error: 'unknown list' };
  if (t.statuses.indexOf(data.status) === -1) return { ok: false, error: 'bad status' };
  if (typeof data.id !== 'string' || !data.id) return { ok: false, error: 'bad id' };
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(t.sheet);
    var values = sh.getDataRange().getDisplayValues();
    var idIdx = values[0].indexOf(t.idCol), stIdx = values[0].indexOf(t.statusCol);
    if (idIdx === -1 || stIdx === -1) return { ok: false, error: 'columns missing' };
    for (var i = 1; i < values.length; i++) {
      if (values[i][idIdx] === data.id) {
        var prev = values[i][stIdx];
        sh.getRange(i + 1, stIdx + 1).setValue(data.status);
        if (data.which === 'registrations' && data.status === 'Confirmed' && prev !== 'Confirmed') {
          var h = values[0], r = values[i];
          var trip = r[h.indexOf('Trip')];
          guest_(r[h.indexOf('Email')], 'Your seat is confirmed \u2014 ' + trip,
            'Hi ' + String(r[h.indexOf('Full name')]).replace(/^'/, '') + ',\n\nGreat news: your seat for ' + trip + ' is confirmed. Registration ID: ' + data.id + '.\n\n' +
            'We will add you to the trip WhatsApp group and share the itinerary, packing list and pickup details before departure.');
        }
        return { ok: true };
      }
    }
    return { ok: false, error: 'not found' };
  } finally {
    lock.releaseLock();
  }
}

// "Pachmarhi, Madhya Pradesh (7 – 9 Jan 2027)" -> "Pachmarhi" (Trip Summary column A), else unchanged.
function tripName_(ss, dest) {
  dest = dest || '';
  var sum = ss.getSheetByName('Trip Summary');
  if (!sum) return dest;
  var names = sum.getRange(2, 1, Math.max(sum.getLastRow() - 1, 1), 1).getDisplayValues();
  for (var i = 0; i < names.length; i++) {
    var n = String(names[i][0]).trim();
    if (n && dest.indexOf(n) === 0) return n;
  }
  return dest;
}

// Traveller reported a UPI payment on the website: Pending -> "Paid – to verify", record UTR + date, alert.
function payment_(data) {
  var id = String(data.id || ''), ref = String(data.upiRef || '');
  if (!/^FERN-REG-\d{6}-[A-Z0-9]{4}$/.test(id) || !/^[A-Za-z0-9]{6,30}$/.test(ref)) return { ok: false, error: 'bad input' };
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName('Registrations');
    var values = sh.getDataRange().getDisplayValues(), h = values[0];
    var c = function (name) { return h.indexOf(name); };
    var idI = c('Reg ID'), stI = c('Payment status'), dtI = c('Payment date'), refI = c('UPI ref / screenshot');
    if (idI < 0 || stI < 0 || dtI < 0 || refI < 0) return { ok: false, error: 'columns missing' };
    for (var i = 1; i < values.length; i++) {
      if (values[i][idI] !== id) continue;
      if (values[i][stI] !== 'Pending') return { ok: true, unchanged: true };
      var row = i + 1;
      sh.getRange(row, stI + 1).setValue('Paid \u2013 to verify');
      sh.getRange(row, dtI + 1).setValue(Utilities.formatDate(new Date(), 'Asia/Kolkata', 'd MMM yyyy, HH:mm'));
      sh.getRange(row, refI + 1).setValue("'" + ref);
      var r = values[i];
      alert_('Payment reported: ' + r[c('Trip')] + ' \u2014 ' + r[c('Full name')],
        'A traveller says she has paid. Check your bank/UPI app for this transaction, then set the status to Confirmed in the admin portal or the sheet.\n\n' +
        'Name: ' + r[c('Full name')] + '\nTrip: ' + r[c('Trip')] + '\nWhatsApp: ' + r[c('WhatsApp')] +
        '\nUPI transaction ID (UTR): ' + ref + '\nReg ID: ' + id +
        '\n\nAdmin: https://www.fernway.in/admin\nSheet: ' + ss.getUrl());
      guest_(r[c('Email')], 'Payment details received \u2014 ' + r[c('Trip')],
        'Hi ' + String(r[c('Full name')]).replace(/^'/, '') + ',\n\nWe have received your payment details for ' + r[c('Trip')] + '.\n\n' +
        'UPI transaction ID: ' + ref + '\nRegistration ID: ' + id + '\n\nWe will check it and confirm your seat shortly.');
      return { ok: true };
    }
    return { ok: false, error: 'not found' };
  } finally {
    lock.releaseLock();
  }
}
