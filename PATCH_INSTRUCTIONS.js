/**
 * ═══════════════════════════════════════════════════════════════
 * HOW TO PATCH script.js — 4 จุดเท่านั้น
 * ═══════════════════════════════════════════════════════════════
 *
 * ─── PATCH 1: หัวไฟล์ script.js — เพิ่ม import ────────────────
 *
 *   เพิ่มบรรทัดนี้เป็น บรรทัดแรกสุด ของ script.js:
 *
 *   import { sendMessageToSenior } from "./messaging.js";
 *
 *
 * ─── PATCH 2: เปลี่ยน <script> tag ใน index.html ──────────────
 *
 *   เดิม:
 *     <script src="script.js"></script>
 *
 *   แก้เป็น:
 *     <script type="module" src="script.js"></script>
 *
 *   (ต้องเปลี่ยนเพราะ ES module import ต้องการ type="module")
 *
 *
 * ─── PATCH 3: แทนที่ fetch() ใน submitSeniorMessage() ─────────
 *
 *   หา try block ใน submitSeniorMessage() แล้วแทนที่:
 *
 *   ── ลบออก ─────────────────────────────────────────────────
 *   const res = await fetch('/api/messages', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify(payload)
 *   });
 *   if (!res.ok) throw new Error('Message API unavailable');
 *   await res.json();
 *   ── ลบจบ ──────────────────────────────────────────────────
 *
 *   ── ใส่แทน ────────────────────────────────────────────────
 *   await sendMessageToSenior(payload);
 *   ── ใส่จบ ─────────────────────────────────────────────────
 *
 *   ทุกบรรทัดหลังจากนั้น (mark sent, UI update, _markEmailSent)
 *   คงเดิมทั้งหมด ไม่ต้องแก้อีก
 *
 *
 * ─── PATCH 4: firebase-config.js — ใส่ค่า Firebase ────────────
 *
 *   เปิด firebase-config.js แล้วแทนที่ค่า YOUR_* ทุกอัน
 *   ด้วยค่าจริงจาก Firebase Console → Project Settings → Web App
 *
 *
 * ═══════════════════════════════════════════════════════════════
 * ตัวอย่าง submitSeniorMessage() หลัง patch (เฉพาะส่วน try):
 * ═══════════════════════════════════════════════════════════════
 */

/*
async function submitSeniorMessage() {
  const els = getLuckySignalEls();
  if (!els.messageInput || !els.messageButton || !els.messageStatus) return;

  const email = (typeof activeEmail !== 'undefined' ? activeEmail : '');
  if (email && _hasEmailSent(email)) {
    _renderAlreadySentNotice(els);
    return;
  }

  const message = els.messageInput.value.trim();
  els.messageStatus.classList.remove('is-success', 'is-error');
  if (!message) {
    els.messageStatus.textContent = 'พิมพ์ข้อความก่อนส่งนะ';
    els.messageStatus.classList.add('is-error');
    return;
  }

  els.messageButton.disabled = true;
  els.messageButton.textContent = 'SENDING...';
  els.messageStatus.textContent = 'กำลังส่งข้อความ...';

  const payload = {
    message,
    studentNumber: _currentRecordNumber || '',
    studentName: (document.getElementById('displayName')?.textContent || '').trim(),
    signalValue: _luckySignalState.lastValue,
    createdAt: new Date().toISOString()
  };

  try {
    // ── PATCHED LINE (แทนที่ fetch เดิม) ──────────────────────
    await sendMessageToSenior(payload);
    // ── จบ patch ──────────────────────────────────────────────

    if (email) _markEmailSent(email);

    els.messageInput.disabled = true;
    els.messageStatus.textContent = 'ส่งแล้ว ✅';
    els.messageStatus.classList.add('is-success');
    if (typeof _audio !== 'undefined' && _audio.success) _audio.success();

    setTimeout(() => _renderAlreadySentNotice(els), 1200);
  } catch (error) {
    els.messageButton.disabled = false;
    els.messageButton.textContent = 'SEND MESSAGE';
    els.messageStatus.textContent = 'ส่งไม่สำเร็จ กรุณาลองใหม่';
    els.messageStatus.classList.add('is-error');
    if (typeof _audio !== 'undefined' && _audio.error) _audio.error();
  }
}
*/

/**
 * ═══════════════════════════════════════════════════════════════
 * FILE STRUCTURE สุดท้าย (วาง 3 ไฟล์ใหม่ไว้ที่เดียวกับ script.js)
 * ═══════════════════════════════════════════════════════════════
 *
 *   your-project/
 *   ├── index.html          (แก้ <script> → type="module")
 *   ├── script.js           (เพิ่ม import + แทน fetch)
 *   ├── style.css
 *   ├── firebase-config.js  ← NEW (ใส่ค่า Firebase)
 *   ├── messaging.js        ← NEW (relay module)
 *   └── receiver.html       ← NEW (ฝั่งรุ่นพี่)
 *
 * receiver.html วางที่ไหนก็ได้ — เปิด URL ตรงๆ ได้เลย
 * ไม่ต้องอยู่ folder เดียวกับ index.html ก็ได้
 * (แต่ต้อง connect Firebase ด้วย config เดียวกัน)
 */
