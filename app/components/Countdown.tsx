"use client";

import { useEffect, useState } from "react";
import { config } from "../content";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Countdown({ center = false }: { center?: boolean }) {
  // เริ่มเป็น null เพื่อไม่ให้ค่าบน server กับ browser ไม่ตรงกัน (hydration mismatch)
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const end = new Date(config.deadlineISO).getTime();
  const split = (total: number) => [
    pad(Math.floor(total / 86400)),
    pad(Math.floor((total % 86400) / 3600)),
    pad(Math.floor((total % 3600) / 60)),
    pad(total % 60),
  ];
  const parts =
    now === null ? ["--", "--", "--", "--"] : split(Math.max(0, Math.floor((end - now) / 1000)));
  const labels = ["วัน", "ชั่วโมง", "นาที", "วินาที"];
  const ended = now !== null && now >= end;

  if (ended) {
    return <p style={{ color: "var(--warn)", fontWeight: 600 }}>หมดเวลาราคา pre-register แล้ว</p>;
  }

  return (
    <div
      className="countdown"
      role="timer"
      aria-label="เวลาที่เหลือก่อนหมดราคา pre-register"
      style={center ? { justifyContent: "center" } : undefined}
    >
      {parts.map((v, i) => (
        <div className="countdown-box" key={labels[i]}>
          <div className="mono countdown-num">{v}</div>
          <div className="countdown-label">{labels[i]}</div>
        </div>
      ))}
    </div>
  );
}
