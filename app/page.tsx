import Image from "next/image";
import Link from "next/link";
import Countdown from "./components/Countdown";
import PaymentModal from "./components/PaymentModal";
import LineButton from "./components/LineButton";
import { ReportSample, TestingEras, VsTdd } from "./components/TestFirstSections";
import { config, course, faqs, images, instructorGallery, phases, symptoms, terminalLines, textReviews, videoReviews } from "./content";

function CheckIcon() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--warn)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: 3 }}>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M8 12l3 3 5-6" />
    </svg>
  );
}

function AccentCheck() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: 4 }}>
      <path d="M5 12.5l4.5 4.5L19 7" />
    </svg>
  );
}

const heroPoints = [
  "AI เขียนเทสต์และทดสอบตัวเองทุกครั้งที่แก้ แก้ตรงนี้แล้วไม่ไปพังตรงอื่น",
  "เห็นผลเป็นภาษาคน อะไรผ่าน อะไรพัง พร้อมภาพหน้าจอเป็นหลักฐาน",
  "ก่อนส่งมอบ ให้ AI เปิดเบราว์เซอร์ลองใช้แอปแบบลูกค้าจริงตั้งแต่ต้นจนจบ",
];

const formatChip = { fontSize: 15, padding: "6px 12px", border: "1px solid var(--border)", borderRadius: 999, color: "var(--text-2)" } as const;

const passBadge ={ color: "var(--accent-ink)", background: "var(--accent)", padding: "1px 6px", borderRadius: 4, fontWeight: 600 } as const;

export default function Page() {
  return (
    <main>
      {/* HERO */}
      <section className="section" style={{ paddingTop: 72, borderBottom: "1px solid var(--line)" }}>
        <div className="container" style={{ display: "flex", flexWrap: "wrap", gap: 56, alignItems: "center" }}>
          <div className="stack" style={{ flex: "1 1 480px", minWidth: 0, gap: 22 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <span className="mono pill pill-accent">PRE-REGISTER</span>
              <span className="mono pill">คอร์สเปิดเรียน {course.startDate}</span>
              <span className="pill">คอร์สวิดีโอออนไลน์</span>
            </div>
            <p style={{ fontSize: 18, color: "var(--warn)", fontWeight: 600 }}>เลิกน้ำลายยืดกับ AI</p>
            <h1 className="h1">วิธีทดสอบแอปที่สร้างด้วย AI<br />ให้บั๊กไม่หลุดไปถึงลูกค้า</h1>
            <p className="lead" style={{ fontSize: 19, maxWidth: 560 }}>
              ให้ AI ทดสอบงานตัวเองทุกครั้งที่แก้ และ<b style={{ color: "var(--text)" }}>เห็นหลักฐานชัดว่าทุกอย่างทำงานจริง</b>
            </p>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10, maxWidth: 560 }}>
              {heroPoints.map((t) => (
                <li key={t} style={{ display: "flex", gap: 10 }}>
                  <AccentCheck />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <span style={formatChip}>▶ วิดีโออัด ดูซ้ำได้ เรียนตอนไหนก็ได้</span>
              <span style={{ ...formatChip, borderColor: "#06c755", color: "#7fe3a6" }}>💬 ติดตรงไหน ทัก LINE OA ถามได้</span>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 14, flexWrap: "wrap", marginTop: 6 }}>
              <span style={{ fontSize: 40, fontWeight: 700, color: "var(--accent)" }}>฿{course.prePrice}</span>
              <span style={{ fontSize: 20, color: "var(--faint)", textDecoration: "line-through" }}>฿{course.fullPrice}</span>
              <span style={{ fontSize: 15, color: "var(--muted)" }}>ประหยัด {course.saving} บาท · ราคานี้ถึง 31 ธ.ค. เท่านั้น</span>
            </div>
            <Countdown />
            <a href="#join" className="cta" style={{ alignSelf: "flex-start" }}>
              สมัครเรียน {course.prePrice} บาท + รับ Health Check Kit ทันที
            </a>
            <p style={{ fontSize: 15, color: "var(--muted)" }}>จ่ายวันนี้ ได้ Health Check Kit ไปตรวจแอปที่คุณสร้างได้เลย ไม่ต้องรอคอร์สเปิด</p>
          </div>

          <div style={{ flex: "1 1 420px", minWidth: 0 }}>
            <div role="img" aria-label="ตัวอย่างผล test ที่ AI รันผ่านทั้งหมด พร้อมส่งมอบ" style={{ background: "#0a0d11", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden", boxShadow: "0 30px 60px rgba(0,0,0,.45)" }}>
              <div style={{ display: "flex", gap: 8, padding: "14px 16px", borderBottom: "1px solid #1e252f" }}>
                {[0, 1, 2].map((i) => <span key={i} style={{ width: 12, height: 12, borderRadius: "50%", background: "#3a4250" }} />)}
                <span className="mono" style={{ marginLeft: 8, fontSize: 12, color: "var(--faint)" }}>my-app — test suite</span>
              </div>
              <div className="mono" style={{ padding: "22px 22px 26px", fontSize: 14, lineHeight: 2, color: "var(--text-2)" }}>
                <div style={{ color: "var(--faint)" }}>$ run test-suite --all</div>
                {terminalLines.map((l) => (
                  <div key={l}><span style={passBadge}>PASS</span> {l}</div>
                ))}
                <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px dashed var(--border)", color: "var(--text)" }}>
                  Tests: <span style={{ color: "var(--accent)" }}>42 passed</span>, 0 failed
                </div>
                <div style={{ color: "var(--accent)", fontWeight: 600 }}>MVP ready to ship</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SYMPTOMS */}
      <section className="section">
        <div className="narrow stack" style={{ gap: 28 }}>
          <h2 className="h2">คุณกำลัง “น้ำลายยืด” อยู่หรือเปล่า?</h2>
          <p className="lead">ทำแอปด้วย AI ไปได้ 80% แล้ววนแก้บั๊กอยู่ที่เดิม ถ้าคุณเจอแบบนี้ คุณไม่ได้เป็นคนเดียว</p>
          <div className="grid grid-380" style={{ gap: 14 }}>
            {symptoms.map((s) => (
              <div key={s} className="card" style={{ display: "flex", gap: 14, alignItems: "flex-start", padding: "18px 20px", borderRadius: 12 }}>
                <CheckIcon />
                <span>{s}</span>
              </div>
            ))}
          </div>
          <p style={{ padding: "18px 22px", border: "1px solid #5a4416", background: "#1c170c", borderRadius: 12, color: "var(--warn-soft)" }}>
            ติ๊กได้ตั้งแต่ 2 ข้อขึ้นไป = อาการน้ำลายยืด และส่วนใหญ่จบที่ต้องจ่ายเงินจ้าง developer มาตามแก้
          </p>
        </div>
      </section>

      <TestingEras />
      <VsTdd />
      <ReportSample />

      {/* CURRICULUM */}
      <section className="section">
        <div className="container stack" style={{ gap: 32 }}>
          <div className="stack" style={{ gap: 10, maxWidth: 760 }}>
            <span className="mono eyebrow">TEST-FIRST AI BUILD</span>
            <h2 className="h2">4 ช่วง ตั้งแต่วางแผนจนส่งมอบ</h2>
            <p className="lead">แต่ละช่วงแก้อาการน้ำลายยืดหนึ่งอย่าง โดยมีการทดสอบด้วย AI เป็นแกนกลาง</p>
          </div>
          <div className="grid grid-480">
            {phases.map((p) => (
              <div key={p.no} className="card stack" style={{ gap: 16, padding: 28 }}>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <span className="mono badge">{p.no}</span>
                  <h3 style={{ fontSize: 22 }}>{p.title}</h3>
                </div>
                <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6, color: "#d3d9e0" }}>
                  {p.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
                <div style={{ marginTop: "auto", paddingTop: 14, borderTop: "1px dashed #2f3846", fontSize: 15, color: "var(--muted)" }}>
                  อาการที่หายไป: <span style={{ color: "var(--warn-soft)" }}>“{p.fix}”</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUE STACK */}
      <section className="section section-alt">
        <div className="narrow stack" style={{ gap: 24 }}>
          <h2 className="h2">สิ่งที่คุณจะได้ทั้งหมด</h2>
          <div className="stack" style={{ border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden" }}>
            <div style={{ padding: "22px 24px", background: "var(--surface)", borderBottom: "1px solid var(--border)" }}>
              <div style={{ fontWeight: 600, fontSize: 19 }}>คอร์สวิดีโอ 4 ช่วง 11 บทเรียน</div>
              <div style={{ color: "var(--muted)", fontSize: 15 }}>วิดีโออัดล่วงหน้า (ไม่ใช่ไลฟ์สด) เรียนได้ตามเวลาของคุณ ดูซ้ำได้</div>
            </div>
            <div style={{ padding: "22px 24px", background: "var(--surface)", borderBottom: "1px solid var(--border)" }}>
              <div style={{ fontWeight: 600, fontSize: 19 }}>ถามผู้สอนได้ทาง LINE OA</div>
              <div style={{ color: "var(--muted)", fontSize: 15 }}>เรียนแล้วติดตรงไหน ส่งข้อความหรือแคปหน้าจอมาถามได้ ไม่ต้องติดอยู่คนเดียว</div>
            </div>
            <div style={{ padding: "22px 24px", background: "var(--surface)", borderBottom: "1px solid var(--border)" }}>
              <div style={{ fontWeight: 600, fontSize: 19 }}>เครื่องมือ AI Agent สร้างและรัน Test Case อัตโนมัติ</div>
              <div style={{ color: "var(--muted)", fontSize: 15 }}>พร้อมหน้ารายงานผลภาษาคน ใช้ต่อได้กับทุกโปรเจกต์ของคุณ</div>
            </div>
            <div style={{ display: "flex", gap: 16, padding: "22px 24px", background: "#132019", flexWrap: "wrap", alignItems: "center" }}>
              <span className="mono badge" style={{ fontSize: 12 }}>โบนัส pre-register</span>
              <div style={{ flex: "1 1 300px" }}>
                <div style={{ fontWeight: 600, fontSize: 19 }}>Health Check Kit — ได้ทันทีหลังจ่าย</div>
                <div style={{ color: "#a9c9b8", fontSize: 15 }}>เอาไปตรวจเว็บหรือระบบที่คุณสร้างไว้ได้เลย ไม่ต้องรอคอร์สเปิด</div>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 14, flexWrap: "wrap" }}>
            <span style={{ color: "var(--muted)" }}>ราคาเต็ม</span>
            <span style={{ fontSize: 22, color: "var(--faint)", textDecoration: "line-through" }}>฿{course.fullPrice}</span>
            <span style={{ color: "var(--muted)" }}>จองวันนี้</span>
            <span style={{ fontSize: 36, fontWeight: 700, color: "var(--accent)" }}>฿{course.prePrice}</span>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section">
        <div className="container stack" style={{ gap: 32 }}>
          <div className="stack" style={{ gap: 10, maxWidth: 760 }}>
            <span className="mono eyebrow">เรียนยังไง</span>
            <h2 className="h2">เรียนผ่านวิดีโอ ติดตรงไหนทักถามได้</h2>
            <p className="lead">คอร์สนี้ไม่ใช่คลาสสด ไม่ต้องว่างตรงเวลา เปิดวิดีโอเรียนตอนไหนก็ได้ แต่ไม่ต้องเรียนคนเดียว เพราะมี LINE OA ไว้ให้ถาม</p>
          </div>
          <ol className="grid grid-300" style={{ margin: 0, padding: 0, listStyle: "none" }}>
            {[
              { t: "จ่ายวันนี้ ได้ Kit ทันที", d: "รับ Health Check Kit ไปตรวจแอปที่คุณสร้างไว้ได้เลย ไม่ต้องรอคอร์สเปิด" },
              { t: `${course.startDate} เปิดวิดีโอให้เรียน`, d: "วิดีโออัดล่วงหน้า เรียนตามเวลาของคุณ หยุด ย้อน ดูซ้ำได้" },
              { t: "ติดตรงไหน ทัก LINE OA", d: "พิมพ์คำถามหรือแคปหน้าจอ error ส่งมา ผู้สอนช่วยดูให้" },
            ].map((s, i) => (
              <li key={s.t} className="card stack" style={{ padding: 26, gap: 10 }}>
                <span className="mono badge" style={{ alignSelf: "flex-start" }}>0{i + 1}</span>
                <h3 style={{ fontSize: 20 }}>{s.t}</h3>
                <p className="lead" style={{ fontSize: 16 }}>{s.d}</p>
              </li>
            ))}
          </ol>
          <a href={config.lineOaUrl} target="_blank" rel="noopener noreferrer" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: 10, padding: "12px 20px", borderRadius: 999, background: "#06c755", color: "#fff", fontWeight: 600, textDecoration: "none" }}>
            💬 ทัก LINE OA ถามก่อนสมัครได้เลย
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-alt">
        <div className="container stack" style={{ gap: 28 }}>
          <h2 className="h2">คำถามที่หลายคนสงสัย</h2>
          <div className="grid grid-300">
            {faqs.map((f) => (
              <div key={f.q} className="card stack" style={{ padding: 26, gap: 10 }}>
                <h3 style={{ fontSize: 19 }}>{f.q}</h3>
                <p className="lead" style={{ fontSize: 16 }}>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOR WHO */}
      <section className="section">
        <div className="container grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))" }}>
          <div className="stack" style={{ padding: 28, border: "1px solid #2d5a45", background: "#121c17", borderRadius: 16, gap: 12 }}>
            <h3 style={{ fontSize: 22, color: "var(--accent)" }}>เหมาะกับคุณ ถ้า…</h3>
            <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 8 }}>
              <li>เป็น builder ที่สร้างแอปหรือระบบด้วย AI และตั้งใจส่งถึงมือลูกค้าแบบจริงจัง</li>
              <li>อยากได้ best practice การใช้ AI Agent สร้างระบบอย่างเป็นขั้นตอน</li>
            </ul>
          </div>
          <div className="card stack" style={{ padding: 28, gap: 12 }}>
            <h3 style={{ fontSize: 22, color: "var(--text-2)" }}>ไม่เหมาะ ถ้า…</h3>
            <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 8, color: "var(--text-2)" }}>
              <li>อยากได้แค่เทคนิค prompt สั้น ๆ</li>
              <li>ยังไม่เคยลองสร้างอะไรด้วย AI เลย</li>
            </ul>
          </div>
        </div>
      </section>

      {/* INSTRUCTOR */}
      <section className="section section-alt">
        <div className="container" style={{ display: "flex", flexWrap: "wrap", gap: 48, alignItems: "center" }}>
          <div style={{ flex: "1 1 380px", minWidth: 0, aspectRatio: "4 / 3", position: "relative" }}>
            {images.award ? (
              <Image src={images.award} alt="ภาพตอนรับรางวัล Super AI Engineer" fill sizes="(max-width: 900px) 100vw, 540px" style={{ objectFit: "cover", borderRadius: 16 }} />
            ) : (
              <div className="placeholder" style={{ height: "100%" }}>[ภาพตอนรับรางวัล Super AI Engineer]</div>
            )}
          </div>
          <div className="stack" style={{ flex: "1 1 480px", minWidth: 0, gap: 16 }}>
            <span className="mono eyebrow">ผู้สอน</span>
            <h2 className="h2">{course.instructor}</h2>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                <b key="a">แชมป์ Super AI Engineer อันดับ 1 ของประเทศไทย</b>,
                "Software Engineer ประสบการณ์ 10 ปี ส่งมอบแอปและระบบให้ลูกค้ามาแล้วมากมาย",
                "รับปรึกษาและพัฒนา AI ให้ธุรกิจ พร้อมทีม dev ของตัวเอง",
              ].map((t, i) => (
                <li key={i} style={{ display: "flex", gap: 12 }}>
                  <span style={{ color: "var(--accent)", fontWeight: 700 }}>0{i + 1}</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid" style={{ width: "100%", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: 16 }}>
            {instructorGallery.map((g) => (
              <div key={g.src} style={{ position: "relative", aspectRatio: "16 / 10", borderRadius: 16, overflow: "hidden" }}>
                <Image src={g.src} alt={g.alt} fill sizes="(max-width: 700px) 100vw, 540px" style={{ objectFit: "cover", objectPosition: g.position }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="section">
        <div className="container stack" style={{ gap: 32 }}>
          <div className="stack" style={{ gap: 8 }}>
            <span className="mono eyebrow">รีวิว</span>
            <h2 className="h2">เสียงจากผู้เรียน</h2>
            <p style={{ margin: 0, color: "var(--text-2)" }}>คำตอบจริงจากแบบประเมินหลังจบคลาส AI ที่ผ่านมา</p>
          </div>

          {videoReviews.some(Boolean) && (
            <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: 16 }}>
              {videoReviews.filter((s): s is string => !!s).map((src) => (
                <video key={src} src={src} controls playsInline preload="metadata" style={{ width: "100%", aspectRatio: "9 / 16", maxHeight: 420, objectFit: "cover", borderRadius: 14, background: "#000" }} />
              ))}
            </div>
          )}

          <div style={{ display: "flex", flexWrap: "wrap", gap: 32, alignItems: "flex-start" }}>
            {/* ข้อความรีวิว เรียงแบบ masonry */}
            <div style={{ flex: "999 1 420px", minWidth: 0, columnWidth: 260, columnGap: 16 }}>
              {textReviews.map((r, i) => (
                <figure key={i} className="card stack" style={{ margin: "0 0 16px", padding: 22, gap: 12, borderRadius: 14, breakInside: "avoid" }}>
                  <div aria-label="5 ดาว" style={{ color: "#ff6b35", letterSpacing: 2, fontSize: 14 }}>★★★★★</div>
                  <blockquote style={{ margin: 0, fontWeight: 500, fontSize: i === 0 ? 19 : 16, lineHeight: 1.6 }}>“{r.text}”</blockquote>
                  <figcaption style={{ fontSize: 13, color: "var(--muted)" }}>— {r.by}</figcaption>
                </figure>
              ))}
            </div>

            {/* หลักฐาน: ภาพจากแบบประเมินจริง */}
            <figure className="card stack" style={{ flex: "1 1 300px", maxWidth: 380, margin: "0 auto", padding: 12, gap: 10 }}>
              <a href="/reviews/review.jpg" target="_blank" rel="noopener" style={{ display: "block", borderRadius: 10, overflow: "hidden" }}>
                <Image src="/reviews/review.jpg" alt="ภาพหน้าจอคำตอบแบบประเมิน Google Form จากผู้เข้าอบรม" width={488} height={774} sizes="(max-width: 700px) 100vw, 380px" style={{ width: "100%", height: "auto", display: "block" }} />
              </a>
              <figcaption style={{ fontSize: 13, color: "var(--muted)", textAlign: "center" }}>ภาพจริงจากแบบประเมิน Google Form · แตะเพื่อดูภาพเต็ม</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* JOIN */}
      <section id="join" className="section" style={{ background: "#0f1a15", borderTop: "1px solid #2d5a45" }}>
        <div className="stack" style={{ maxWidth: 1000, margin: "0 auto", gap: 32, alignItems: "center", textAlign: "center" }}>
          <h2 className="h2" style={{ fontSize: 36 }}>สมัครเรียน ราคา pre-register ฿{course.prePrice}</h2>
          <p style={{ color: "#a9c9b8" }}>ราคาเต็ม ฿{course.fullPrice} · ราคานี้หมดเที่ยงคืนวันที่ 31 ธ.ค. วันเดียวกับที่คอร์สเปิด</p>
          <p style={{ fontSize: 18, fontWeight: 600 }}>ถูกกว่าจ้าง dev มาตามแก้บั๊กรอบเดียว และใช้ซ้ำได้กับทุกแอปที่คุณสร้างต่อจากนี้</p>
          <Countdown center />
          <ol style={{ maxWidth: 560, margin: 0, paddingLeft: 22, display: "flex", flexDirection: "column", gap: 14, fontSize: 18, textAlign: "left" }}>
            <li><b>กดปุ่มชำระเงิน</b> ด้านล่าง</li>
            <li><b>ในฟอร์มมี QR PromptPay</b> สแกนโอน {course.prePrice} บาท แล้วแนบสลิป</li>
            <li><b>รับ Health Check Kit ทางอีเมล</b> ภายใน {course.kitDelivery} และรับลิงก์เข้าเรียนวันที่ {course.startDate}</li>
          </ol>
          <PaymentModal />
        </div>
      </section>

      <footer style={{ padding: "32px 24px 96px", borderTop: "1px solid var(--line)", fontSize: 14, color: "var(--muted)" }}>
        <div className="container" style={{ display: "flex", flexWrap: "wrap", gap: 20, justifyContent: "space-between" }}>
          <span>© 2026 {course.brand}</span>
          <nav aria-label="ข้อมูลทางกฎหมาย" style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            <Link href="/privacy" style={{ color: "var(--muted)" }}>นโยบายความเป็นส่วนตัว</Link>
            <Link href="/terms" style={{ color: "var(--muted)" }}>เงื่อนไขการใช้งาน</Link>
            <Link href="/privacy#cookies" style={{ color: "var(--muted)" }}>การใช้คุกกี้</Link>
          </nav>
        </div>
      </footer>

      <LineButton />
    </main>
  );
}
