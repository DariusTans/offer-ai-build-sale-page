"use client";

import { useEffect, useState } from "react";
import { config, course } from "../content";

export default function PaymentModal() {
  const [open, setOpen] = useState(false);
  const [ack, setAck] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button type="button" className="cta" style={{ padding: "18px 32px" }} onClick={() => setOpen(true)}>
        ชำระเงิน ฿{course.prePrice} + รับ Health Check Kit
      </button>

      {open && (
        <div className="modal-backdrop" onClick={() => setOpen(false)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ack-title"
            onClick={(e) => e.stopPropagation()}
            style={{ textAlign: "left" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
              <h2 id="ack-title" style={{ fontSize: 26, lineHeight: 1.35 }}>ขอบคุณที่สมัครเรียนครับ</h2>
              <button type="button" className="icon-btn" aria-label="ปิด" onClick={() => setOpen(false)}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <p className="lead">ก่อนไปชำระเงิน ขอแจ้งรายละเอียดสำคัญตามนี้</p>
            <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 10 }}>
              <li>ใน Google Form มี <b>QR PromptPay</b> ให้สแกนโอน {course.prePrice} บาท แล้วแนบสลิปในฟอร์ม</li>
              <li>คอร์สจะ<b style={{ color: "var(--accent)" }}>เปิดให้เรียนวันที่ {course.startDate}</b></li>
              <li>รายละเอียดการเข้าเรียนจะ<b>ส่งให้ทางอีเมล</b>ที่คุณกรอกใน Google Form</li>
              <li>Health Check Kit ส่งให้ทางอีเมลภายใน {course.kitDelivery} หลังตรวจสลิป</li>
            </ul>
            <label style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: 16, background: "#0f1a15", border: "1px solid #2d5a45", borderRadius: 12, cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={ack}
                onChange={(e) => setAck(e.target.checked)}
                style={{ width: 22, height: 22, margin: "2px 0 0", accentColor: "var(--accent)", flex: "none" }}
              />
              <span>รับทราบแล้ว คอร์สเปิดเรียน {course.startDate} และจะรอรายละเอียดทางอีเมล</span>
            </label>
            {ack ? (
              <a href={config.googleFormUrl} target="_blank" rel="noopener noreferrer" className="cta" style={{ textAlign: "center", fontSize: 18 }}>
                ไปหน้าชำระเงิน (Google Form)
              </a>
            ) : (
              <button type="button" className="cta" disabled style={{ fontSize: 18 }}>
                ติ๊ก “รับทราบแล้ว” ก่อนไปชำระเงิน
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
