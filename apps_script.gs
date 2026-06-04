const SPREADSHEET_ID = "1ewXDtG2mJ5-VclBOE8-7cOtkk3PFvFqJ_VDSvnbjLxU";
const SHEET_NAME = "TrainingLog";
const DEBUG_SHEET_NAME = "DebugLog";

const HEADERS = [
  "date",
  "session",
  "condition",
  "session_note",
  "exercise",
  "part",
  "set_no",
  "target_reps",
  "rest_minutes",
  "weight_kg",
  "reps",
  "rir",
  "note",
  "source_image",
  "created_at"
];

function doPost(e) {
  const contents = getPostContents_(e);
  logDebug_("doPost called", contents || "no postData");
  if (!contents) {
    logDebug_("doPost skipped", "No postData. Direct Apps Script run is OK.");
    return json_({
      ok: true,
      appended: 0,
      message: "doPost is ready. Deploy as a web app and call it from Training Ledger."
    });
  }

  return json_(appendRowsFromContents_(contents));
}

function doGet(e) {
  const contents = getPostContents_(e);
  if (contents) {
    try {
      return jsonOrJsonp_(appendRowsFromContents_(contents), e && e.parameter && e.parameter.callback);
    } catch (error) {
      logDebug_("jsonp append failed", error && error.stack ? error.stack : error);
      return jsonOrJsonp_({ ok: false, message: String(error) }, e && e.parameter && e.parameter.callback);
    }
  }

  const sheet = getLogSheet_();
  const values = sheet.getDataRange().getValues();
  return jsonOrJsonp_({ ok: true, rows: values.length > 1 ? values.slice(1) : [] }, e && e.parameter && e.parameter.callback);
}

function appendRowsFromContents_(contents) {
  const body = JSON.parse(contents || "{}");
  const rows = Array.isArray(body.rows) ? body.rows : [];
  if (!rows.length) {
    logDebug_("doPost skipped", "rows is empty");
    return { ok: true, appended: 0 };
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  const now = new Date();
  try {
    const sheet = getLogSheet_();
    const values = rows.map((row) => [
      row.date || "",
      row.session || "",
      row.condition || "",
      row.sessionNote || "",
      row.exercise || "",
      row.part || "",
      row.setNo || "",
      row.targetReps || "",
      row.restMinutes || "",
      row.weightKg === 0 ? 0 : row.weightKg || "",
      row.reps === 0 ? 0 : row.reps || "",
      row.rir === 0 ? 0 : row.rir || "",
      row.note || "",
      row.sourceImage || "",
      now
    ]);

    sheet.getRange(sheet.getLastRow() + 1, 1, values.length, HEADERS.length).setValues(values);
    SpreadsheetApp.flush();
    logDebug_("rows appended", `${values.length} rows to ${SHEET_NAME}`);
    return { ok: true, appended: values.length, spreadsheetId: SPREADSHEET_ID, sheetName: SHEET_NAME };
  } catch (error) {
    logDebug_("append failed", error && error.stack ? error.stack : error);
    throw error;
  } finally {
    lock.releaseLock();
  }
}

function setupTrainingLedger() {
  getLogSheet_();
  getDebugSheet_();
  logDebug_("setup complete", `Spreadsheet ${SPREADSHEET_ID}, sheet ${SHEET_NAME}`);
  return json_({ ok: true, spreadsheetId: SPREADSHEET_ID, sheetName: SHEET_NAME, debugSheetName: DEBUG_SHEET_NAME });
}

function testAppendSample() {
  return doPost({
    postData: {
      contents: JSON.stringify({
        rows: [
          {
            date: "2026-06-04",
            session: "TEST",
            condition: "普通",
            sessionNote: "Apps Script手動テスト",
            exercise: "テスト種目",
            part: "テスト",
            setNo: 1,
            targetReps: "7-9",
            restMinutes: "3",
            weightKg: 10,
            reps: 8,
            rir: 2,
            note: "テスト行",
            sourceImage: ""
          }
        ]
      })
    }
  });
}

function getPostContents_(e) {
  if (e && e.parameter && e.parameter.payload) return e.parameter.payload;
  if (e && e.postData && e.postData.contents) {
    const contents = e.postData.contents;
    if (contents.indexOf("payload=") === 0) {
      return decodeURIComponent(contents.replace(/^payload=/, "").replace(/\+/g, " "));
    }
    return contents;
  }
  return "";
}

function getLogSheet_() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(SHEET_NAME);
  const firstRow = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  const hasHeaders = HEADERS.every((header, index) => firstRow[index] === header);
  if (!hasHeaders) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function logDebug_(event, detail) {
  const sheet = getDebugSheet_();
  sheet.appendRow([new Date(), event, String(detail || "").slice(0, 1000)]);
}

function getDebugSheet_() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = spreadsheet.getSheetByName(DEBUG_SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(DEBUG_SHEET_NAME);
    sheet.getRange(1, 1, 1, 3).setValues([["created_at", "event", "detail"]]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function json_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function jsonOrJsonp_(payload, callback) {
  if (!callback) return json_(payload);
  const safeCallback = String(callback).replace(/[^\w.$]/g, "");
  return ContentService
    .createTextOutput(`${safeCallback}(${JSON.stringify(payload)});`)
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}
