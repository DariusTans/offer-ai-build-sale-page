"use client"; // Error boundary ต้องเป็น Client Component

import { useEffect } from "react";
import Link from "next/link";
import { config } from "./content";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="legal" style={{ textAlign: "center" }}>
      <h1>ขออภัย หน้านี้มีปัญหาชั่วคราว</h1>
      <p style={{ marginBottom: 32 }}>
        ลองโหลดใหม่อีกครั้ง ถ้ายังไม่ได้ ทัก LINE มาได้เลย เราช่วยดูให้ครับ
      </p>
      <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
        <button type="button" className="cta" onClick={() => retry()}>
          ลองใหม่อีกครั้ง
        </button>
        <a href={config.lineOaUrl} target="_blank" rel="noopener noreferrer" className="cta">
          ทัก LINE
        </a>
      </div>
      <p style={{ marginTop: 24 }}>
        <Link href="/">← กลับหน้าหลัก</Link>
      </p>
    </main>
  );
}
