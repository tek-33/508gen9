// Google Apps Script — วางโค้ดนี้ทั้งหมดใน script.google.com
// แล้ว Deploy เป็น Web App (Execute as: Me, Access: Anyone)

const SHEET_ID = '12BYnt9qRIVZU1rIrR1asAkmQmMiTBafgGKqm0qWoowI';
const SHEET_NAME = 'Sheet1';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);

    // สร้าง header ถ้ายังไม่มี
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['เวลา (ไทย)', 'เลขที่น้อง', 'ชื่อน้อง', 'Signal', 'ข้อความ']);
      sheet.getRange(1, 1, 1, 5).setFontWeight('bold');
    }

    sheet.appendRow([
      data.createdAtLocal || new Date().toLocaleString('th-TH', { timeZone: 'Asia/Bangkok' }),
      data.studentNumber || '',
      data.studentName || '',
      data.signalValue || '',
      data.message || '',
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
