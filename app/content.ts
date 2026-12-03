// ==== แก้ข้อมูลหลักของหน้าได้ที่ไฟล์นี้ไฟล์เดียว ====

export const config = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  googleFormUrl: process.env.NEXT_PUBLIC_GOOGLE_FORM_URL ?? "https://forms.gle/VcP7ZkiA7XCfSPaq5",
  lineOaUrl: process.env.NEXT_PUBLIC_LINE_OA_URL ?? "https://lin.ee/YOUR-LINE-OA",
  deadlineISO: process.env.NEXT_PUBLIC_PREREG_DEADLINE ?? "2026-12-31T23:59:59+07:00",
};

export const course = {
  name: "AI Builder: Test-First",
  brand: "phonratich.ai",
  instructor: "พรระติชัย ไวโรจนะพุทธะ",
  startDate: "31 ธ.ค. 2026",
  fullPrice: "3,300",
  prePrice: "1,500",
  saving: "1,800",
  totalHours: "[X ชั่วโมง]",
  kitDelivery: "1-2 ชม.",
};

// ใส่ไฟล์ใน /public แล้วเปลี่ยนค่าเป็น path (null = แสดงกรอบ placeholder)
export const images: { award: string | null } = {
  award: "/reviews/profile1-BwQD8HGw.jpg",
};

// ภาพประกอบใต้ส่วนผู้สอน (ตอนสอน / ภาพหมู่ผู้เรียน)
export const instructorGallery = [
  { src: "/reviews/profile2-BaDyWjFj.jpg", alt: "ผู้สอนกำลังบรรยายในคลาส", position: "center 35%" },
  { src: "/reviews/profile3-DZOGK6br.jpg", alt: "ภาพหมู่ผู้เข้าอบรมคลาส AI", position: "center 68%" },
];

// คลิปรีวิว: ใส่ไฟล์ใน /public/reviews แล้วใส่ path เช่น "/reviews/review-1.mp4"
export const videoReviews: (string | null)[] = [null, null, null];

// ข้อความจากแบบประเมิน Google Form (public/reviews/review.jpg) — 1 การ์ด = 1 คำตอบ
const pastStudent = "ผู้เข้าอบรมคอร์สที่ผ่านมา";
export const textReviews = [
  { text: "วิทยากร วัตถุประสงค์การสอนที่ชัดเจน ตามรายละเอียด ไม่เร็ว ไม่ช้าจนเกินไปครับ", by: pastStudent },
  { text: "ได้รับความรู้เน้นๆ สามารถนำไปใช้งานได้จริง มีประโยชน์มากๆ", by: pastStudent },
  { text: "สามารถอธิบาย และเทคนิคการใช้งาน AI ได้อย่างดี", by: pastStudent },
  { text: "ได้เข้าใจ RAG มากขึ้น สามารถสร้าง workflow automation โดยใช้ n8n ได้", by: pastStudent },
  { text: "วิทยากร แนะนำและแก้ไขปัญหาได้ดีมาก", by: pastStudent },
  { text: "ประทับใจ workshop ในการเรียนครั้งนี้", by: pastStudent },
  { text: "ให้ความรู้แบบไม่กั๊ก", by: pastStudent },
  { text: "ทำตามได้ ประยุกต์ใช้ได้", by: pastStudent },
  { text: "ดูเหมือนจะเอาไปใช้ได้จริง", by: pastStudent },
];

export const symptoms = [
  "วางแผนไม่ถูก ไม่รู้จะเลือก stack ไหน",
  "บั๊กเยอะจนเอาไปใช้งานจริงไม่ได้",
  "ให้ AI แก้จุดหนึ่ง แต่อีกจุดพัง",
  "AI บอกว่า “แก้แล้วครับ” แต่บั๊กเดิมยังอยู่",
  "AI หลอน พูดไม่รู้เรื่อง วนอยู่ที่เดิม",
  "ไม่แน่ใจว่าระบบปลอดภัยไหม ถ้าโดนเจาะจะเสียหายแค่ไหน",
];

export const phases = [
  {
    no: "01",
    title: "วางแผนก่อนให้ AI ลงมือ",
    items: ["วิเคราะห์โจทย์และระบบที่ต้องการสร้าง", "เลือก tech stack ที่เหมาะกับงาน", "ตั้งค่า AI Agent Coding Skill"],
    fix: "ไม่รู้จะเริ่มตรงไหน เลือก stack ไหนดี",
  },
  {
    no: "02",
    title: "วางรั้วให้ AI",
    items: ["Guard Rails + Rules ที่ไม่ให้ AI ทำสิ่งที่ไม่ควรทำ", "กันไม่ให้ AI แก้โค้ดนอกขอบเขตงาน"],
    fix: "AI หลอน มั่ว แก้ไปทั่วจนโค้ดพัง",
  },
  {
    no: "03",
    title: "ให้ AI ทดสอบตัวเองอย่างเป็นระบบ",
    items: [
      "เขียน “ผลที่ควรได้” เป็นภาษาคน แล้วล็อกไม่ให้ AI แก้",
      "ใช้เครื่องมือสร้างและรัน Test Case อัตโนมัติ",
      "อ่านรายงานผลทดสอบ ว่าอะไรผ่าน อะไรพัง พร้อมภาพหลักฐาน",
      "แก้บั๊กตาม test โดยไม่กระทบส่วนอื่น",
    ],
    fix: "AI บอกแก้แล้ว แต่ยังพัง / แก้ตรงนี้ พังตรงนั้น",
  },
  {
    no: "04",
    title: "เช็กก่อนส่งมอบ",
    items: [
      "ให้ AI เปิดเบราว์เซอร์ลองใช้แอปแบบลูกค้าจริงทุก journey",
      "ทดสอบ security เบื้องต้น",
      "เช็กความพร้อมของ MVP ก่อนส่งลูกค้า",
      "ใช้เครื่องมือ monitor แอปหลังขึ้นใช้งานจริง",
    ],
    fix: "ไม่แน่ใจว่าปลอดภัยไหม ถ้าโดนเจาะจะเสียหายแค่ไหน",
  },
];

export const faqs = [
  {
    q: "เป็นคลาสสด หรือวิดีโอ?",
    a: "เป็นวิดีโออัดล่วงหน้า ไม่ใช่ไลฟ์สด ไม่ต้องว่างตรงเวลา เปิดเรียนตอนไหนก็ได้ หยุด ย้อน ดูซ้ำได้",
  },
  {
    q: "เรียนแล้วติด ถามใครได้?",
    a: "ทัก LINE OA ได้เลย พิมพ์คำถามหรือแคปหน้าจอ error ส่งมา ผู้สอนช่วยดูให้ ไม่ต้องติดอยู่คนเดียว",
  },
  {
    q: "ไม่ได้เป็น developer จะตามทันไหม?",
    a: "ทันครับ คอร์สทำมาสำหรับ builder ที่ใช้ AI สร้างแอป ไม่ต้องเขียนโค้ดเองเป็น ขอแค่เคยลองสร้างอะไรด้วย AI มาก่อน",
  },
  {
    q: "ใช้กับ AI ตัวไหนได้บ้าง?",
    a: "ในคลาสสอนด้วย Claude Code เป็นหลัก แต่หลักการ skill และเครื่องมือใช้ได้กับ AI Coding Agent ทุกตัว",
  },
  {
    q: "ต่างจากใช้ Superpowers หรือ skill อื่นยังไง?",
    a: "เครื่องมือเหล่านั้นดีมากสำหรับ dev คอร์สนี้ใช้แกนเดียวกัน แต่เพิ่มชั้นที่ทำให้คนที่ไม่ได้เป็น dev ตรวจหลักฐานได้เอง และเห็นภาพรวมของทั้งแอปในหน้าเดียว",
  },
  {
    q: "จ่ายแล้วได้อะไร เมื่อไหร่?",
    a: `ได้ Health Check Kit ทันที และเข้าเรียนคอร์สได้วันที่ ${"31 ธ.ค. 2026"} เป็นวิดีโออัด เรียนตามเวลาของคุณ ติดตรงไหนทัก LINE OA ถามได้`,
  },
];

export const terminalLines = [
  "auth › สมัครและล็อกอิน",
  "order › สร้างออเดอร์ + จ่ายเงิน",
  "journey › ลูกค้าใหม่ จบ 1 รอบ",
  "security › กัน SQL injection",
  "security › ซ่อน API key",
  "regression › แก้บั๊ก #12 ไม่กระทบส่วนอื่น",
];
