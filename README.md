# AI Builder: Test-First — Sale Page

Next.js (App Router) + TypeScript, ไม่มี dependency เพิ่มนอกจาก Next/React — พร้อม deploy บน Vercel

## เริ่มใช้งานบนเครื่อง

```bash
npm install
cp .env.example .env.local   # Windows PowerShell: copy .env.example .env.local
npm run dev                  # เปิด http://localhost:3000
```

เช็กก่อน deploy:

```bash
npm run typecheck
npm run build
```

## แก้ข้อมูลในหน้า

| อยากแก้ | ไปที่ |
|---|---|
| ข้อความ ราคา ชื่อผู้สอน ชื่อแบรนด์ หลักสูตร FAQ รีวิว | `app/content.ts` |
| ลิงก์ Google Form / LINE OA / เส้นตาย countdown | `.env.local` (และ Environment Variables บน Vercel) |
| QR PromptPay, รูปรับรางวัล | วางไฟล์ใน `public/` แล้วใส่ path ใน `images` ใน `app/content.ts` |
| คลิปรีวิว | วางไฟล์ใน `public/reviews/` แล้วใส่ path ใน `videoReviews` |
| สี ฟอนต์ ระยะห่าง | `app/globals.css` (ตัวแปรใน `:root`) |
| นโยบายความเป็นส่วนตัว / เงื่อนไข | `app/privacy/page.tsx`, `app/terms/page.tsx` |

> คลิปรีวิวขนาดใหญ่: แนะนำอัปขึ้น YouTube Shorts / Vercel Blob แล้วใช้ลิงก์แทน เพื่อให้ repo เล็กและหน้าโหลดเร็ว

## Deploy ขึ้น Vercel

1. Push โปรเจกต์ขึ้น GitHub
2. ที่ vercel.com → **Add New… → Project** → เลือก repo (Framework จะตรวจเจอเป็น Next.js อัตโนมัติ)
3. ใส่ **Environment Variables** ตาม `.env.example`
   - `NEXT_PUBLIC_SITE_URL` = โดเมนจริง (ใช้สร้าง Open Graph URL)
   - `NEXT_PUBLIC_GOOGLE_FORM_URL`, `NEXT_PUBLIC_LINE_OA_URL`
   - `NEXT_PUBLIC_PREREG_DEADLINE` = `2026-12-31T23:59:59+07:00`
4. Deploy → ผูกโดเมนที่ **Settings → Domains**

หรือใช้ CLI: `npx vercel` แล้ว `npx vercel --prod`

> ค่า `NEXT_PUBLIC_*` ถูกฝังตอน build — แก้ค่าบน Vercel แล้วต้อง **Redeploy** ถึงจะมีผล

## โครงสร้าง

```
app/
  layout.tsx            ฟอนต์ (IBM Plex Sans Thai/Mono), metadata, OG
  page.tsx              หน้า sale page
  content.ts            ข้อมูลทั้งหมดของหน้า
  globals.css           สีและสไตล์
  components/
    Countdown.tsx       นับถอยหลังถึงเส้นตาย (client)
    PaymentModal.tsx    ป๊อปอัปติ๊กรับทราบก่อนไป Google Form (client)
    LineButton.tsx      ปุ่ม LINE มุมขวาล่าง
  privacy/ terms/       หน้ากฎหมาย (ร่าง)
public/                 รูป QR, รูปรางวัล, คลิปรีวิว
```

## หมายเหตุ

- Countdown นับตามนาฬิกาเครื่องผู้ชม (เส้นตายฝั่ง timezone ถูกต้องเสมอเพราะระบุ `+07:00`)
- เวอร์ชัน Next.js ตั้งไว้ `^16.4` — อัปเป็นล่าสุดได้ด้วย `npm i next@latest react@latest react-dom@latest`
