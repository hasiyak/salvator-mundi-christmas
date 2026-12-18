/**
 * Salvator Mundi — Google Sheets + Email RSVP Webhook (Google Apps Script)
 *
 * Setup (takes ~60 seconds):
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Paste this script and replace YOUR_EMAIL_HERE with your organizer email.
 * 3. Click Deploy -> New deployment -> Web app:
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 4. Copy the generated Web App URL (https://script.google.com/macros/s/.../exec)
 *    and set NEXT_PUBLIC_RSVP_ENDPOINT in your local .env.local and hosting provider
 *    (Vercel / Netlify Environment Variables). Never commit real emails or URLs to Git.
 */

const ORGANIZER_EMAIL = "YOUR_EMAIL_HERE";
const SEND_GUEST_CONFIRMATION = true;

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Auto-create formatted header row if sheet is empty
    if (sheet.getLastRow() === 0) {
      const headers = [
        "Timestamp",
        "Pass Code",
        "Full Name",
        "Email Address",
        "Guests",
        "Prayer / Carol Note",
        "Event",
      ];
      sheet.appendRow(headers);
      const headerRange = sheet.getRange(1, 1, 1, headers.length);
      headerRange.setFontWeight("bold");
      headerRange.setBackground("#0b1f3f");
      headerRange.setFontColor("#fce7b2");
      sheet.setFrozenRows(1);
    }

    const timestamp =
      data.submittedAtLocal ||
      Utilities.formatDate(new Date(), "Asia/Colombo", "dd MMM yyyy, hh:mm a");

    sheet.appendRow([
      timestamp,
      data.passCode || "",
      data.name || "",
      data.email || "",
      data.guests || "1",
      data.note || "",
      data.event || "Salvator Mundi — Monday, 21 December 2026 · 6:30 PM · Dharmaloka Hall, University of Kelaniya",
    ]);

    // 1. Send formatted HTML notification email to organizer
    if (ORGANIZER_EMAIL && ORGANIZER_EMAIL.indexOf("@") > -1) {
      const subject = "New RSVP: " + (data.name || "Guest") + " (" + (data.guests || "1") + " Guests) — " + (data.passCode || "Salvator Mundi");
      const htmlBody =
        '<div style="font-family:Georgia,serif;background:#07142b;color:#eef7fb;padding:28px;border-radius:12px;max-width:560px;margin:0 auto;border:1px solid #355078;">' +
        '<p style="color:#fce7b2;letter-spacing:3px;font-size:11px;text-transform:uppercase;margin:0;">Salvator Mundi · Royal Guest Registry</p>' +
        '<h2 style="color:#ffffff;margin:8px 0 18px 0;font-weight:normal;">New Seat Reservation Confirmed</h2>' +
        '<table style="width:100%;border-collapse:collapse;font-size:15px;">' +
        '<tr><td style="padding:8px 0;color:#a8bacd;width:140px;">Pass Code</td><td style="padding:8px 0;color:#fce7b2;font-weight:bold;">' + escapeHtml_(data.passCode) + '</td></tr>' +
        '<tr><td style="padding:8px 0;color:#a8bacd;">Guest Name</td><td style="padding:8px 0;color:#ffffff;">' + escapeHtml_(data.name) + '</td></tr>' +
        '<tr><td style="padding:8px 0;color:#a8bacd;">Email</td><td style="padding:8px 0;color:#dceaf6;">' + escapeHtml_(data.email) + '</td></tr>' +
        '<tr><td style="padding:8px 0;color:#a8bacd;">Guests</td><td style="padding:8px 0;color:#ffffff;">' + escapeHtml_(data.guests) + '</td></tr>' +
        '<tr><td style="padding:8px 0;color:#a8bacd;">Note / Carol</td><td style="padding:8px 0;color:#eef7fb;">' + escapeHtml_(data.note || "—") + '</td></tr>' +
        '<tr><td style="padding:8px 0;color:#a8bacd;">Submitted</td><td style="padding:8px 0;color:#a8bacd;">' + escapeHtml_(timestamp) + '</td></tr>' +
        '</table>' +
        '<hr style="border:none;border-top:1px solid #233c63;margin:20px 0;" />' +
        '<p style="font-size:12px;color:#a8bacd;margin:0;">Event: Monday, 21 December 2026 · 6:30 PM · Dharmaloka Hall, University of Kelaniya</p>' +
        '</div>';

      MailApp.sendEmail({
        to: ORGANIZER_EMAIL,
        subject: subject,
        htmlBody: htmlBody,
      });
    }

    // 2. Optional confirmation pass email to the guest
    if (SEND_GUEST_CONFIRMATION && data.email && data.email.indexOf("@") > -1) {
      const guestHtml =
        '<div style="font-family:Georgia,serif;background:#07142b;color:#eef7fb;padding:28px;border-radius:12px;max-width:560px;margin:0 auto;border:1px solid #fce7b2;text-align:center;">' +
        '<p style="color:#fce7b2;letter-spacing:3px;font-size:11px;text-transform:uppercase;margin:0;">Salvator Mundi · Annual Christmas Carol Service</p>' +
        '<h2 style="color:#ffffff;margin:10px 0 6px 0;font-weight:normal;">Your Royal Invitation Pass</h2>' +
        '<p style="color:#fce7b2;font-size:14px;letter-spacing:2px;margin:12px 0;">ADMIT ' + escapeHtml_(data.guests || "1") + ' · ' + escapeHtml_(data.passCode) + '</p>' +
        '<p style="font-size:22px;color:#ffffff;margin:8px 0;">' + escapeHtml_(data.name) + '</p>' +
        '<hr style="border:none;border-top:1px solid #2b456d;margin:18px auto;width:70%;" />' +
        '<p style="font-size:14px;color:#eef7fb;margin:4px 0;">Monday, 21 December 2026 · 6:30 PM</p>' +
        '<p style="font-size:13px;color:#a8bacd;font-style:italic;margin:4px 0;">Dharmaloka Hall · University of Kelaniya</p>' +
        '<p style="font-size:12px;color:#a8bacd;margin-top:18px;">We look forward to celebrating this holy evening with you!</p>' +
        '</div>';

      MailApp.sendEmail({
        to: data.email,
        subject: "Your Royal Invitation Pass (" + (data.passCode || "Salvator Mundi") + ") — 21 Dec 2026",
        htmlBody: guestHtml,
      });
    }

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, passCode: data.passCode || "" })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function escapeHtml_(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
