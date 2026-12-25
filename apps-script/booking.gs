/**
 * Mentorship booking form → email, for itnesh.com/contact.
 *
 * Paste this whole file into a new project at https://script.google.com,
 * then deploy it as a web app (see apps-script/README.md). The website posts
 * each request here, and this script emails it to OWNER_EMAIL.
 * Nothing here is secret: it only ever emails that one address.
 */

const SITE_NAME = 'itnesh.com';
const OWNER_EMAIL = 'itneshkumar@gmail.com'; // where booking requests are sent
const LIMITS = { name: 100, email: 200, phone: 20, topic: 3000, date: 80, slot: 80, notes: 3000 };

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // Hidden "botcheck" field: real visitors never tick it, so silently accept and drop.
    if (data.botcheck) return reply_(true);

    const v = {};
    Object.keys(LIMITS).forEach(key => {
      v[key] = String(data[key] || '').trim().slice(0, LIMITS[key]);
    });

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email);
    if (!v.name || !emailOk || !v.phone || !v.topic || !v.date || !v.slot) {
      return reply_(false, 'Missing or invalid fields.');
    }

    const body = [
      `Name: ${v.name}`,
      `Email: ${v.email}`,
      `Phone: ${v.phone}`,
      'Session: 1:1 Mentorship',
      '',
      'What they would like help with:',
      v.topic,
      '',
      `Preferred date: ${v.date}`,
      `Preferred time: ${v.slot}`,
      v.notes ? `\nAnything else:\n${v.notes}` : '',
      '',
      `Sent from the booking form on ${SITE_NAME}. Reply to this email to answer ${v.name} directly.`,
    ].join('\n');

    MailApp.sendEmail({
      to: OWNER_EMAIL,
      replyTo: v.email,
      name: `${SITE_NAME} booking form`,
      subject: `Mentorship session request — ${v.name} — ${v.date}`,
      body: body,
    });

    return reply_(true);
  } catch (err) {
    console.error(err);
    return reply_(false, 'Server error: ' + (err && err.message ? err.message : err));
  }
}

// Run this once from the editor (pick "testEmail" in the toolbar, then Run).
// It asks Google for permission to send email and sends you a test message.
function testEmail() {
  MailApp.sendEmail(OWNER_EMAIL, 'Test from booking form', 'If you can read this, email sending works.');
  console.log('Sent. Emails left today: ' + MailApp.getRemainingDailyQuota());
}

// Opening the web app link in a browser shows this, so you can check it is live.
function doGet() {
  return reply_(true, 'Booking form endpoint is running.');
}

function reply_(success, message) {
  return ContentService
    .createTextOutput(JSON.stringify({ success: success, message: message || '' }))
    .setMimeType(ContentService.MimeType.JSON);
}
