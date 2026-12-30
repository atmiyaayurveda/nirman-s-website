// Saves website inquiries and newsletter sign-ups to this Google Sheet,
// and emails you each inquiry.
// Leave NOTIFY_EMAIL empty to use the Google account that owns this script.
var NOTIFY_EMAIL = "";

function doPost(e) {
  var lock = LockService.getScriptLock();
  var d;
  try {
    lock.waitLock(10000);
    d = JSON.parse(e.postData.contents);
    if (d.type === "newsletter") {
      addRow("Newsletter", ["Received", "Email", "Role"], [d.email, d.role]);
    } else {
      addRow("Inquiries",
        ["Received", "Name", "School / Organization", "Email", "Project Type", "Budget", "Notes", "Status"],
        [d.name, d.org, d.email, d.serviceType, d.budget, d.details, "New"]);
    }
    SpreadsheetApp.flush();
  } catch (err) {
    console.error(err);
    return reply({ ok: false });
  } finally {
    lock.releaseLock();
  }

  // The row is already saved, so an email problem must not lose the inquiry.
  if (d.type !== "newsletter") {
    try {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL || Session.getEffectiveUser().getEmail(),
        replyTo: d.email,
        subject: "New website inquiry: " + d.name,
        body: "Name: " + d.name + "\nSchool / Organization: " + d.org + "\nEmail: " + d.email +
          "\nProject type: " + d.serviceType + "\nBudget: " + d.budget + "\n\nNotes:\n" + d.details
      });
    } catch (err) {
      console.error(err);
    }
  }
  return reply({ ok: true });
}

function addRow(tab, headings, values) {
  var book = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = book.getSheetByName(tab) || book.insertSheet(tab);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headings);
    sheet.setFrozenRows(1);
  }
  sheet.appendRow([new Date()].concat(values.map(safe)));
}

// Stops typed text from running as a spreadsheet formula.
function safe(v) {
  v = String(v || "");
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function reply(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
