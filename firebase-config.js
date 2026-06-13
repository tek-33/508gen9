/**
 * ═══════════════════════════════════════════════════════════════
 * FIREBASE CONFIG — clue-system
 * ───────────────────────────────────────────────────────────────
 * วิธีใช้งาน:
 *  1. ไปที่ https://console.firebase.google.com
 *  2. สร้าง project ใหม่ (ฟรี)
 *  3. เลือก Realtime Database → สร้าง database (โหมด test)
 *  4. ไปที่ Project Settings → General → Your apps → Web app
 *  5. copy config มาใส่ด้านล่าง แทนที่ค่า YOUR_* ทุกอัน
 *  6. ใน Realtime Database Rules ตั้งค่าดังนี้:
 *     {
 *       "rules": {
 *         "messages": {
 *           ".read": true,
 *           ".write": true
 *         }
 *       }
 *     }
 * ═══════════════════════════════════════════════════════════════
 */

const FIREBASE_CONFIG = {
  apiKey:            "YOUR_API_KEY",
  authDomain:        "YOUR_PROJECT_ID.firebaseapp.com",
  databaseURL:       "https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com",
  projectId:         "YOUR_PROJECT_ID",
  storageBucket:     "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId:             "YOUR_APP_ID",
};

export default FIREBASE_CONFIG;
