import Link from "next/link";
import { course } from "../content";

export const metadata = { title: `เงื่อนไขการใช้งาน — ${course.name}` };

// TODO: ให้ผู้เชี่ยวชาญด้านกฎหมายตรวจทานก่อนใช้งานจริง
export default function Terms() {
  return (
    <main className="legal">
      <Link href="/">← กลับหน้าหลัก</Link>
      <h1 style={{ marginTop: 24 }}>เงื่อนไขการใช้งาน</h1>
      <p>[ร่าง — แก้ไขให้ตรงกับเงื่อนไขจริงของ {course.brand}]</p>
      <h2>การจองและการชำระเงิน</h2>
      <p>ราคา pre-register {course.prePrice} บาท ใช้ได้ถึงวันที่ 31 ธ.ค. 2026 เวลา 23:59 น. คอร์สเปิดให้เรียนวันที่ {course.startDate}</p>
      <h2>การคืนเงิน</h2>
      <p>[ระบุนโยบายการคืนเงิน]</p>
      <h2>ลิขสิทธิ์เนื้อหา</h2>
      <p>[ระบุสิทธิ์การใช้งานเนื้อหาคอร์สและเครื่องมือ]</p>
    </main>
  );
}
