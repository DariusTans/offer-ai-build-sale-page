import Link from "next/link";
import { course } from "../content";

export const metadata = { title: `นโยบายความเป็นส่วนตัว — ${course.name}` };

// TODO: ให้ผู้เชี่ยวชาญด้านกฎหมาย/PDPA ตรวจทานก่อนใช้งานจริง
export default function Privacy() {
  return (
    <main className="legal">
      <Link href="/">← กลับหน้าหลัก</Link>
      <h1 style={{ marginTop: 24 }}>นโยบายความเป็นส่วนตัว</h1>
      <p>[ร่าง — แก้ไขให้ตรงกับการใช้งานจริงของ {course.brand}]</p>
      <h2>ข้อมูลที่เราเก็บ</h2>
      <p>ชื่อ อีเมล เบอร์โทรศัพท์ และหลักฐานการโอนเงิน ที่คุณกรอกผ่าน Google Form เพื่อยืนยันการจองคอร์ส</p>
      <h2>วัตถุประสงค์</h2>
      <p>ใช้เพื่อยืนยันการชำระเงิน ส่ง Health Check Kit และรายละเอียดการเข้าเรียน และติดต่อเรื่องคอร์สเท่านั้น</p>
      <h2>การติดต่อ</h2>
      <p>[อีเมลหรือ LINE OA สำหรับติดต่อเรื่องข้อมูลส่วนบุคคล]</p>
      <h2 id="cookies">การใช้คุกกี้</h2>
      <p>[ระบุว่าใช้คุกกี้หรือเครื่องมือวิเคราะห์อะไรบ้าง เช่น Vercel Analytics, Meta Pixel ถ้ามี]</p>
    </main>
  );
}
