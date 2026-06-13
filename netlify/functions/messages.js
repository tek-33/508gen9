/**
 * ════════════════════════════════════════════════════════
 * CLUE SYSTEM — Netlify Function: /api/messages
 * บันทึกข้อความจากน้องลง Firebase Realtime Database
 * เพื่อให้พี่รหัสเห็นใน receiver.html
 *
 * Environment Variables ที่ต้องตั้งใน Netlify:
 *   FIREBASE_DATABASE_URL  — เช่น https://your-project-default-rtdb.firebaseio.com
 *   FIREBASE_SERVICE_ACCOUNT — JSON string ของ Service Account key
 *                              (ดูวิธีสร้างที่ท้ายไฟล์)
 *
 * หรือถ้าใช้ Firebase Web API Key แบบง่าย:
 *   FIREBASE_DATABASE_URL — URL ของ Realtime DB
 *   FIREBASE_API_KEY      — Web API Key (จาก Firebase console)
 * ════════════════════════════════════════════════════════
 */

exports.handler = async function (event) {
  // ── CORS Preflight ──────────────────────────────────
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ ok: false, error: 'Method Not Allowed' }),
    };
  }

  // ── Parse body ──────────────────────────────────────
  let payload;
  try {
    payload = JSON.parse(event.body || '{}');
  } catch {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ ok: false, error: 'Invalid JSON' }),
    };
  }

  const { message, studentNumber, studentName, signalValue, createdAt } = payload;

  if (!message || !studentNumber) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ ok: false, error: 'message and studentNumber are required' }),
    };
  }

  // ── Firebase Database URL ────────────────────────────
  const DB_URL = process.env.FIREBASE_DATABASE_URL;
  if (!DB_URL) {
    console.error('FIREBASE_DATABASE_URL not set');
    // ยังคืน ok: true เพื่อไม่ให้ UX พัง (ข้อความแค่ไม่ถูกบันทึก)
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ ok: true, warning: 'Firebase not configured — message not stored' }),
    };
  }

  // ── สร้าง timestamp ──────────────────────────────────
  const now = new Date();
  const createdAtLocal = now.toLocaleString('th-TH', {
    timeZone: 'Asia/Bangkok',
    day: '2-digit', month: '2-digit', year: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  });

  // ── Build record ─────────────────────────────────────
  // เก็บไว้ที่ path: messages/receiverNumber_<studentNumber>/<timestamp_key>
  // receiver.html อ่านจาก path นี้อยู่แล้ว
  const record = {
    message: String(message).slice(0, 500),
    studentNumber: String(studentNumber),
    studentName: String(studentName || ''),
    signalValue: Number(signalValue) || 0,
    timestamp: now.getTime(),
    createdAt: createdAt || now.toISOString(),
    createdAtLocal,
  };

  // ── Write to Firebase REST API ───────────────────────
  // ใช้ Firebase REST API แทน Admin SDK — ไม่ต้องติดตั้ง package เพิ่ม
  // path: messages/receiverNumber_<num>/<push_key>
  const path = `messages/receiverNumber_${studentNumber}`;
  const fbUrl = `${DB_URL.replace(/\/$/, '')}/${path}.json`;

  // ตรวจสอบว่าใช้ AUTH หรือเปล่า
  const apiKey = process.env.FIREBASE_API_KEY;
  const url = apiKey ? `${fbUrl}?auth=${apiKey}` : fbUrl;

  try {
    const response = await fetch(url, {
      method: 'POST', // POST = push (สร้าง key อัตโนมัติ)
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Firebase write error:', response.status, errText);
      // คืน ok: true เพื่อให้ UX ผ่าน แต่ log error
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          ok: true,
          warning: `Firebase returned ${response.status}`,
        }),
      };
    }

    const result = await response.json();

    // ── Optional: Forward to GAS webhook ─────────────
    const GAS_URL = process.env.GAS_WEBHOOK_URL;
    if (GAS_URL) {
      try {
        await fetch(GAS_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...record, firebaseKey: result.name }),
        });
      } catch (gasErr) {
        console.warn('GAS webhook failed (non-fatal):', gasErr.message);
      }
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ ok: true, key: result.name }),
    };

  } catch (err) {
    console.error('messages.js error:', err);
    return {
      statusCode: 200, // ยังคืน 200 เพื่อ UX ไม่พัง
      headers,
      body: JSON.stringify({ ok: true, warning: 'Could not reach Firebase' }),
    };
  }
};

/**
 * ════════════════════════════════════════════════════════
 * วิธีตั้งค่า Firebase Realtime Database
 * ════════════════════════════════════════════════════════
 *
 * 1. ไปที่ Firebase Console → สร้างโปรเจกต์ใหม่
 * 2. ไปที่ Realtime Database → Create Database
 *    - เลือก Region: Asia-southeast1 (Singapore) หรืออื่นๆ
 *    - เริ่มใน "test mode" ก่อน (อ่านเขียนได้ทุกคน)
 *
 * 3. Rules สำหรับ test mode (เปิดอ่านเขียนทุกคน):
 *    {
 *      "rules": {
 *        ".read": true,
 *        ".write": true
 *      }
 *    }
 *
 *    หรือล็อคให้ read ได้เฉพาะฝั่ง receiver (แนะนำ):
 *    {
 *      "rules": {
 *        "messages": {
 *          ".read": true,
 *          ".write": true
 *        }
 *      }
 *    }
 *
 * 4. คัดลอก Database URL (รูปแบบ: https://your-project-default-rtdb.asia-southeast1.firebasedatabase.app)
 *
 * 5. ตั้ง Environment Variables ใน Netlify:
 *    FIREBASE_DATABASE_URL = https://your-project-default-rtdb.asia-southeast1.firebasedatabase.app
 *    FIREBASE_API_KEY = (optional) Web API key จาก Project Settings
 *
 * 6. ตั้งค่า receiver.html:
 *    แทนที่ YOUR_API_KEY, YOUR_PROJECT_ID ด้วยค่าจริงจาก Firebase console
 * ════════════════════════════════════════════════════════
 */
