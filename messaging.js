/**
 * ═══════════════════════════════════════════════════════════════
 * messaging.js — Firebase Realtime Database relay
 * ───────────────────────────────────────────────────────────────
 * วิธีเชื่อมกับ script.js:
 *  แทนที่ fetch('/api/messages', ...) ด้วย sendMessageToSenior(payload)
 *  (ดูหัวข้อ "HOW TO PATCH script.js" ด้านล่าง)
 * ═══════════════════════════════════════════════════════════════
 */

import { initializeApp }          from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, push } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
import FIREBASE_CONFIG             from "./firebase-config.js";

// ── init (lazy — only once) ────────────────────────────────────
let _db = null;
function _getDb() {
  if (!_db) {
    const app = initializeApp(FIREBASE_CONFIG, "clue-messaging");
    _db = getDatabase(app);
  }
  return _db;
}

/**
 * sendMessageToSenior(payload)
 * ─────────────────────────────
 * ส่งข้อความจากรุ่นน้องขึ้น Firebase
 * payload shape เหมือนเดิมกับที่ script.js ส่ง /api/messages:
 *   { message, studentNumber, studentName, signalValue, createdAt }
 *
 * return: Promise<void>  — resolve = ส่งสำเร็จ, reject = error
 */
export async function sendMessageToSenior(payload) {
  const db   = _getDb();
  const node = ref(db, "messages");
  await push(node, {
    ...payload,
    sentAt: new Date().toISOString(),   // timestamp server-side fallback
    read:   false,                       // receiver.html จะ mark true เมื่ออ่านแล้ว
  });
}

/* ═══════════════════════════════════════════════════════════════
   HOW TO PATCH script.js (อธิบาย 4 จุดที่ต้องแก้)
   ─────────────────────────────────────────────────────────────
   1. เพิ่ม import ที่หัวไฟล์ script.js (หรือใน <script type="module">):
      import { sendMessageToSenior } from "./messaging.js";

   2. หาฟังก์ชัน submitSeniorMessage() แล้วแทนที่บล็อก try-catch:

      // ──── ลบออก (เดิม) ────
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('Message API unavailable');
      await res.json();
      // ──── ลบจบ ────

      // ──── ใส่แทน ────
      await sendMessageToSenior(payload);
      // ──── ใส่จบ ────

   3. ทุกอย่างอื่นหลัง await (mark sent, UI update) คงเดิม ไม่ต้องแก้

   4. เปลี่ยน <script src="script.js"> → <script type="module" src="script.js">
      (จำเป็นเพราะ ES module import ต้องการ type="module")
   ═══════════════════════════════════════════════════════════════ */
