import Link from "next/link";
import { config } from "./content";

export const metadata = { title: "ไม่พบหน้านี้" };

export default function NotFound() {
  return (
    <main className="legal" style={{ textAlign: "center" }}>
      <p className="mono" style={{ color: "var(--accent)", fontSize: 48, fontWeight: 600 }}>404</p>
      <h1>ไม่พบหน้าที่คุณหา</h1>
      <p style={{ marginBottom: 32 }}>ลิงก์อาจพิมพ์ผิดหรือหน้านี้ถูกย้ายไปแล้ว</p>
      <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
        <Link href="/" className="cta">
          กลับหน้าหลัก
        </Link>
        <a href={config.lineOaUrl} target="_blank" rel="noopener noreferrer" className="cta">
          ทัก LINE
        </a>
      </div>
    </main>
  );
}
