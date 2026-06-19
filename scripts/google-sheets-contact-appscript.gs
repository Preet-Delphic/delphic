/**
 * Delphic — CONTACT form handler (separate Google Sheet)
 *
 * SETUP
 * 1. Create a new Google Sheet for Contact submissions
 * 2. Row 1 headers:
 *    Timestamp | Name | Company | Email | Phone | Message
 * 3. Extensions → Apps Script → paste this file → Save
 * 4. Run handleRequest once from editor (select it → Run) and approve permissions
 * 5. Deploy → New deployment → Web app
 *    - Execute as: Me
 *    - Who has access: Anyone   ← must be Anyone, not "Only myself"
 * 6. Copy the NEW Web App URL into .env.local:
 *    VITE_GOOGLE_SHEETS_CONTACT_URL=https://script.google.com/macros/s/.../exec
 * 7. Test in incognito: open the URL — you should see JSON, NOT a Google login page
 */

function doPost(e) {
  return handleRequest(e);
}

function doGet(e) {
  if (e && e.parameter && e.parameter.name) {
    return handleRequest(e);
  }
  return jsonResponse({ success: true, message: 'Delphic contact form endpoint is running.' });
}

function handleRequest(e) {
  try {
    var payload = parsePayload(e);
    if (!payload) {
      return jsonResponse({ success: false, message: 'No data received.' });
    }

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];

    sheet.appendRow([
      new Date(),
      sanitize(payload.name),
      sanitize(payload.company),
      sanitize(payload.email),
      sanitize(payload.phone),
      sanitize(payload.message),
    ]);

    return jsonResponse({
      success: true,
      message: 'Thank you! Your message has been sent successfully.',
    });
  } catch (error) {
    return jsonResponse({
      success: false,
      message: error && error.message ? error.message : 'Server error.',
    });
  }
}

function parsePayload(e) {
  if (e.parameter && Object.keys(e.parameter).length > 0) {
    return e.parameter;
  }

  if (e.postData && e.postData.contents) {
    var type = e.postData.type || '';
    if (type.indexOf('application/json') !== -1 || type.indexOf('text/plain') !== -1) {
      return JSON.parse(e.postData.contents);
    }
  }

  return null;
}

function sanitize(value) {
  return value ? String(value).trim() : '';
}

function jsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
