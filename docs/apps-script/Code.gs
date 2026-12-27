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
        guest_(data.email, 'Registration received \u2014 ' + tripName_(ss, data.destination) + ' | Fernway', {
          title: 'Your registration is received',
          name: data.fullName,
          intro: 'Thank you for choosing Fernway. Your registration has been received, and the next steps to secure your seat are below.',
          rows: [['Registration ID', data.id], ['Trip', data.destination], ['Travelling as', data.travelType]],
          stepsTitle: 'What happens next',
          steps: ['Pay using the Fernway UPI QR shown on the website (Pallavi can also share it on WhatsApp).',
                  'Enter your UPI transaction ID (UTR) on the website, or send it to us on WhatsApp.',
                  'We verify your payment and confirm your seat by email.'],
          outro: 'Please keep your registration ID handy for any communication with us.'
        });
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
// m = { title, name, intro, rows: [[label, value]], stepsTitle, steps: [], outro }. Sends HTML + plain-text fallback.
function guest_(to, subject, m) {
  to = String(to || '').replace(/^'/, '').trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) return;
  try {
    var reply = (PropertiesService.getScriptProperties().getProperty('ALERT_EMAILS') || '').split(',')[0].trim();
    var opts = { name: 'Fernway', htmlBody: mailHtml_(m) };
    if (reply) opts.replyTo = reply;
    MailApp.sendEmail(to, subject, mailText_(m), opts);
  } catch (err) { console.error('guest mail failed: ' + err); }
}

function unq_(v) { return String(v == null ? '' : v).replace(/^'/, '').trim(); }
function esc_(v) {
  return unq_(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function first_(name) { return unq_(name).split(/\s+/)[0] || 'there'; }

function mailText_(m) {
  var t = 'Dear ' + first_(m.name) + ',\n\n' + m.intro + '\n\n';
  (m.rows || []).forEach(function (r) { if (unq_(r[1])) t += r[0] + ': ' + unq_(r[1]) + '\n'; });
  if (m.steps && m.steps.length) {
    t += '\n' + m.stepsTitle + ':\n';
    m.steps.forEach(function (s, i) { t += (i + 1) + '. ' + s + '\n'; });
  }
  return t + '\n' + m.outro + '\n\nFor any questions, WhatsApp us on +91 79999 19170 or simply reply to this email.\n\n' +
    'Warm regards,\nPallavi Vyas\nFounder, Fernway\nWomen-only group trips from Bhopal\nhttps://www.fernway.in';
}

function mailHtml_(m) {
  var G = '#10281F', Au = '#B8894A', C = '#FAF7F2', serif = "Georgia,'Times New Roman',serif", sans = 'Arial,Helvetica,sans-serif';
  var rows = (m.rows || []).filter(function (r) { return unq_(r[1]); }).map(function (r, i) {
    return '<tr><td style="padding:12px 16px;font:13px ' + sans + ';color:#6b6b6b;border-top:' + (i ? '1px solid #eee5d8' : '0') + ';width:42%">' + esc_(r[0]) +
      '</td><td style="padding:12px 16px;font:bold 14px ' + sans + ';color:' + G + ';border-top:' + (i ? '1px solid #eee5d8' : '0') + '">' + esc_(r[1]) + '</td></tr>';
  }).join('');
  var steps = (m.steps || []).map(function (s, i) {
    return '<tr><td valign="top" style="padding:0 12px 14px 0;width:28px"><div style="width:26px;height:26px;border-radius:13px;background:' + Au +
      ';color:#fff;font:bold 13px/26px ' + sans + ';text-align:center">' + (i + 1) + '</div></td><td style="padding:3px 0 14px;font:15px/1.5 ' + sans + ';color:#333">' + esc_(s) + '</td></tr>';
  }).join('');
  return '<!DOCTYPE html><html><body style="margin:0;padding:0;background:' + C + '">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:' + C + '"><tr><td align="center" style="padding:28px 12px">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #eee5d8;border-radius:12px;overflow:hidden">' +
    '<tr><td align="center" style="padding:26px 24px 18px;border-bottom:3px solid ' + Au + '"><a href="https://www.fernway.in"><img src="https://www.fernway.in/brand/fernway_logo_full_color.png" width="120" alt="Fernway" style="display:block;border:0;width:120px;height:auto"></a></td></tr>' +
    '<tr><td style="padding:32px 36px 8px">' +
    '<h1 style="margin:0 0 18px;font:normal 28px/1.25 ' + serif + ';color:' + G + '">' + esc_(m.title) + '</h1>' +
    '<p style="margin:0 0 14px;font:15px/1.6 ' + sans + ';color:#333">Dear ' + esc_(first_(m.name)) + ',</p>' +
    '<p style="margin:0 0 22px;font:15px/1.6 ' + sans + ';color:#333">' + esc_(m.intro) + '</p>' +
    (rows ? '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:' + C + ';border:1px solid #eee5d8;border-radius:8px;margin:0 0 26px">' + rows + '</table>' : '') +
    (steps ? '<p style="margin:0 0 14px;font:bold 12px ' + sans + ';letter-spacing:1.5px;text-transform:uppercase;color:' + Au + '">' + esc_(m.stepsTitle) + '</p>' +
      '<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 10px">' + steps + '</table>' : '') +
    '<p style="margin:0 0 26px;font:15px/1.6 ' + sans + ';color:#333">' + esc_(m.outro) + '</p>' +
    '<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 30px"><tr><td style="background:' + G + ';border-radius:6px">' +
    '<a href="https://wa.me/917999919170" style="display:inline-block;padding:13px 26px;font:bold 14px ' + sans + ';color:#ffffff;text-decoration:none">Chat with us on WhatsApp</a></td></tr></table>' +
    '<p style="margin:0 0 4px;font:15px/1.6 ' + sans + ';color:#333">Warm regards,</p>' +
    '<p style="margin:0;font:normal 19px ' + serif + ';color:' + G + '">Pallavi Vyas</p>' +
    '<p style="margin:2px 0 30px;font:13px ' + sans + ';color:#6b6b6b">Founder, Fernway</p>' +
    '</td></tr>' +
    '<tr><td align="center" style="background:' + G + ';padding:20px 24px;font:12px/1.7 ' + sans + ';color:#d9cfbf">' +
    'Fernway &middot; Women-only group trips from Bhopal<br>' +
    '<a href="https://www.fernway.in" style="color:' + Au + ';text-decoration:none">www.fernway.in</a> &nbsp;&middot;&nbsp; +91 79999 19170<br>' +
    '<span style="color:#9fb0a6">You are receiving this because you registered for a Fernway trip.</span></td></tr>' +
    '</table></td></tr></table></body></html>';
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
          guest_(r[h.indexOf('Email')], 'Seat confirmed \u2014 ' + trip + ' | Fernway', {
            title: 'Your seat is confirmed',
            name: r[h.indexOf('Full name')],
            intro: 'We are delighted to confirm your seat. Your payment has been verified and your place on the trip is secured.',
            rows: [['Registration ID', data.id], ['Trip', trip], ['Status', 'Confirmed']],
            stepsTitle: 'Before departure',
            steps: ['We will add you to the trip WhatsApp group.',
                    'You will receive the detailed itinerary, packing list and pickup details.',
                    'Your trip leader will be in touch a few days before departure.'],
            outro: 'We look forward to travelling with you.'
          });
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
      guest_(r[c('Email')], 'Payment details received \u2014 ' + r[c('Trip')] + ' | Fernway', {
        title: 'Payment details received',
        name: r[c('Full name')],
        intro: 'Thank you. We have received your payment details and our team is verifying the transaction.',
        rows: [['Registration ID', id], ['Trip', r[c('Trip')]], ['UPI transaction ID', ref], ['Status', 'Verification in progress']],
        stepsTitle: 'What happens next',
        steps: ['We match your UPI transaction with our bank records.',
                'Once verified, you will receive a seat confirmation email.'],
        outro: 'No further action is needed from you right now.'
      });
      return { ok: true };
    }
    return { ok: false, error: 'not found' };
  } finally {
    lock.releaseLock();
  }
}
