// Section ใหม่: 3 ยุคของการทดสอบ, ต่างจาก TDD ยังไง, ตัวอย่างรายงาน
// ใช้ token สีเดิมของหน้า (globals.css) + สีสถานะ --fail / --skip สำหรับ mockup รายงาน

const eras = [
  {
    tag: "ก่อนมี AI",
    title: "คนเขียนเทสต์ คนตรวจเอง",
    body: "dev เขียนเทสต์เอง QA กดทดสอบเอง ได้ผลแต่ช้าและแพง",
  },
  {
    tag: "ยุค AI Agent",
    title: "AI ตรวจ AI",
    body: "เครื่องมืออย่าง Superpowers เปลี่ยนเกมไปเลย AI เขียนเทสต์ก่อนเขียนโค้ด ห้ามบอกว่าเสร็จจนกว่าจะรันให้เห็นจริง และมี AI อีกตัวคอยตรวจ",
    note: "ได้ผลดีมาก ถ้าคุณเป็น dev เพราะหลักฐานเป็นข้อความที่ dev อ่านออก กระจายอยู่ในแชท และไม่มีที่ไหนบอกภาพรวมว่าแอปพร้อมหรือยัง",
  },
];

export function TestingEras() {
  return (
    <section className="section section-alt">
      <div className="container stack" style={{ gap: 32 }}>
        <div className="stack" style={{ gap: 10, maxWidth: 760 }}>
          <span className="mono eyebrow">TESTING ที่เปลี่ยนไป</span>
          <h2 className="h2">การทดสอบซอฟต์แวร์ เปลี่ยนไปแล้ว 3 ครั้ง</h2>
        </div>
        <ol className="grid grid-300" style={{ margin: 0, padding: 0, listStyle: "none" }}>
          {eras.map((e) => (
            <li key={e.tag} className="card stack" style={{ padding: 26, gap: 12 }}>
              <span className="pill" style={{ alignSelf: "flex-start" }}>{e.tag}</span>
              <h3 style={{ fontSize: 21 }}>{e.title}</h3>
              <p className="lead" style={{ fontSize: 16 }}>{e.body}</p>
              {e.note && (
                <p style={{ marginTop: "auto", paddingTop: 12, borderTop: "1px dashed #2f3846", fontSize: 15, color: "var(--warn-soft)" }}>{e.note}</p>
              )}
            </li>
          ))}
          <li className="card stack" style={{ padding: 26, gap: 12, borderColor: "var(--accent)", background: "#121c17" }}>
            <span className="pill pill-accent" style={{ alignSelf: "flex-start" }}>Test-First AI Build</span>
            <h3 style={{ fontSize: 21 }}>AI ตรวจ AI แล้วคุณตัดสินจากหลักฐาน</h3>
            <p className="lead" style={{ fontSize: 16 }}>ใช้แกนเดียวกับยุค AI Agent แล้วเพิ่มชั้นที่ทำให้คุณตรวจได้เองด้วย</p>
            <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6, fontSize: 16 }}>
              <li>คุณกำหนดเองว่าแอปต้องทำอะไรได้ เป็นภาษาธรรมดา และ AI แก้ไม่ได้</li>
              <li>ทุก journey ของแอปมีสถานะให้เห็นในหน้าเดียว</li>
              <li>ก่อนส่งมอบ AI เปิดเบราว์เซอร์ลองใช้แอปแบบลูกค้าจริง พร้อมภาพทุกขั้น</li>
            </ul>
          </li>
        </ol>
        <p style={{ textAlign: "center", fontSize: 28, fontWeight: 700, lineHeight: 1.4, padding: "24px 16px", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
          AI ทดสอบ · เครื่องเก็บหลักฐาน · <span style={{ color: "var(--accent)" }}>คุณตัดสิน</span>
        </p>
      </div>
    </section>
  );
}

const gaps = [
  {
    title: "AI เป็นคนกำหนดเองว่า “ผ่าน” แปลว่าอะไร",
    problem: "ถ้า AI เขียนทั้งโค้ดและเทสต์ มันก็ตรวจข้อสอบที่ตัวเองออก เข้าใจโจทย์ผิดตรงไหน เทสต์ก็ผิดตามไปด้วย",
    fix: "คุณเป็นคนกำหนดว่าแอปต้องทำอะไรได้ เป็นภาษาธรรมดา แล้วระบบจะล็อกไว้ AI แก้ไม่ได้",
  },
  {
    title: "AI แก้เทสต์ให้ผ่านได้ โดยที่คุณไม่รู้ตัว",
    problem: "เวลาเทสต์ไม่ผ่าน AI บางครั้งเลือกไปแก้ตัวเทสต์แทนการแก้บั๊ก แล้วก็บอกว่า “ผ่านหมดแล้วครับ”",
    fix: "ระบบบล็อกไม่ให้ AI แตะเทสต์ที่ล็อกไว้ ถ้ามันพยายามแก้ คุณจะเห็นคำเตือนทันที",
  },
  {
    title: "ผลเทสต์ผ่าน ไม่ได้แปลว่าลูกค้าใช้แอปได้",
    problem: "TDD ส่วนใหญ่ทดสอบโค้ดทีละชิ้น ทุกชิ้นผ่านหมด แต่ลูกค้ากดจ่ายเงินแล้วหน้าค้างก็ยังเกิดได้ และผลที่ออกมาเป็นข้อความที่ dev เท่านั้นที่อ่านออก",
    fix: "ก่อนส่งมอบ AI เปิดเบราว์เซอร์ลองใช้แอปแบบลูกค้าจริงตั้งแต่ต้นจนจบ แล้วรายงานเป็นภาษาคน พร้อมภาพหน้าจอทุกขั้น",
  },
];

const compareRows: [string, string, string, string][] = [
  ["ใครกำหนดว่า “ผ่าน” คืออะไร", "AI", "คนที่เขียนเทสต์เป็น", "คุณ เป็นภาษาธรรมดา"],
  ["AI แก้เทสต์ให้ตัวเองผ่านได้ไหม", "ได้", "ได้", "ไม่ได้ ระบบบล็อก"],
  ["ทดสอบแบบลูกค้าใช้จริงไหม", "ส่วนใหญ่ไม่", "ส่วนใหญ่ไม่", "ทุกครั้งก่อนส่งมอบ"],
  ["ผลออกมาเป็นอะไร", "ข้อความสำหรับ dev", "ข้อความสำหรับ dev", "รายงานภาษาคน + ภาพหน้าจอ"],
  ["ต้องอ่านโค้ดเป็นไหม", "ต้อง", "ต้อง", "ไม่ต้อง"],
];

const th = { padding: "14px 16px", textAlign: "left", fontSize: 15, borderBottom: "1px solid var(--border)" } as const;
const td = { padding: "14px 16px", fontSize: 15, borderBottom: "1px solid var(--line)", verticalAlign: "top" } as const;
const hl = { background: "#121c17", color: "var(--accent)", fontWeight: 600 } as const;

export function VsTdd() {
  return (
    <section className="section">
      <div className="container stack" style={{ gap: 32 }}>
        <div className="stack" style={{ gap: 12, maxWidth: 760 }}>
          <h2 className="h2">ต่างจากการเขียนเทสต์ทั่วไป หรือ TDD ยังไง?</h2>
          <p className="lead">TDD ดีครับ และเป็นส่วนหนึ่งในคอร์สนี้ แต่มันถูกออกแบบมาให้ dev ใช้ เวลาเอามาใช้กับ AI โดยที่คุณอ่านโค้ดไม่เป็น จะเจอช่องโหว่ 3 จุด</p>
        </div>
        <div className="grid grid-300">
          {gaps.map((g) => (
            <div key={g.title} className="card stack" style={{ padding: 26, gap: 12 }}>
              <h3 style={{ fontSize: 20 }}>{g.title}</h3>
              <p className="lead" style={{ fontSize: 16 }}>{g.problem}</p>
              <p style={{ marginTop: "auto", paddingTop: 12, borderTop: "1px dashed #2f3846", fontSize: 16, color: "var(--accent)" }}>
                <b>ในคอร์สนี้:</b> {g.fix}
              </p>
            </div>
          ))}
        </div>

        <div style={{ overflowX: "auto", border: "1px solid var(--border)", borderRadius: 16, background: "var(--surface)" }}>
          <table style={{ width: "100%", minWidth: 640, borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={th}><span className="sr-only">หัวข้อเปรียบเทียบ</span></th>
                <th scope="col" style={{ ...th, color: "var(--muted)" }}>เขียนเทสต์ทีหลัง</th>
                <th scope="col" style={{ ...th, color: "var(--muted)" }}>TDD</th>
                <th scope="col" style={{ ...th, ...hl }}>Test-First AI Build</th>
              </tr>
            </thead>
            <tbody>
              {compareRows.map(([q, a, b, c]) => (
                <tr key={q}>
                  <th scope="row" style={{ ...td, textAlign: "left", fontWeight: 600 }}>{q}</th>
                  <td style={{ ...td, color: "var(--text-2)" }}>{a}</td>
                  <td style={{ ...td, color: "var(--text-2)" }}>{b}</td>
                  <td style={{ ...td, ...hl }}>{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p style={{ padding: "20px 24px", border: "1px solid #2d5a45", background: "#0f1a15", borderRadius: 12, fontSize: 18, fontWeight: 600 }}>
          TDD คือวิธีให้ AI ทดสอบตัวเอง ส่วน Test-First AI Build คือระบบที่ทำให้<span style={{ color: "var(--accent)" }}>คุณตรวจได้ว่า AI ไม่ได้โกหก</span>
        </p>
      </div>
    </section>
  );
}

/* ---------- ตัวอย่างรายงาน (mockup เป็น HTML/CSS ทั้งหมด) ---------- */

function Callout({ n }: { n: string }) {
  return <span className="callout" aria-hidden="true">{n}</span>;
}

function Shot({ label = "ภาพ" }: { label?: string }) {
  return <span className="rp-shot">📷 {label}</span>;
}

type Step = { ok: "pass" | "fail" | "skip"; text: string };
const steps: Step[] = [
  { ok: "pass", text: "1. เปิดหน้าแรก" },
  { ok: "pass", text: "2. สมัครด้วยอีเมล" },
  { ok: "pass", text: "3. ใส่ขนม 2 ชิ้นลงตะกร้า" },
  { ok: "fail", text: "4. กดจ่ายเงิน" },
  { ok: "skip", text: "5. ได้อีเมลยืนยัน" },
];
const icon = { pass: "✓", fail: "✗", skip: "⏸" };

export function ReportSample() {
  return (
    <section className="section section-alt">
      <div className="container stack" style={{ gap: 32 }}>
        <div className="stack" style={{ gap: 10, maxWidth: 760 }}>
          <h2 className="h2">หน้าตาหลักฐานที่คุณจะได้เห็น</h2>
          <p className="lead">ตัวอย่างรายงานของร้านขนมออนไลน์ หลังให้ AI ลองใช้แอปก่อนส่งมอบ</p>
        </div>

        <div className="card rp" aria-label="ตัวอย่างรายงานผลทดสอบ">
          <span className="rp-sample">ตัวอย่าง</span>

          {/* 1. หัว */}
          <div className="stack" style={{ gap: 4, paddingRight: 84 }}>
            <h3 style={{ fontSize: 22 }}>ผลทดสอบ: ร้านขนมออนไลน์</h3>
            <p style={{ fontSize: 14, color: "var(--muted)" }}>ทดสอบล่าสุด 3 ธ.ค. 14:20 · AI ลองใช้แอปครบ 5 journey · ใช้เวลา 6 นาที</p>
          </div>

          {/* 2. คำตัดสิน */}
          <div className="rp-box rp-box-fail">
            <Callout n="1" />
            <div style={{ fontWeight: 700, fontSize: 19, color: "var(--fail)" }}>ยังไม่ควรเปิดให้ลูกค้าใช้</div>
            <div>ลูกค้าจ่ายเงินไม่ได้ ส่วนอื่นพร้อมแล้ว</div>
          </div>

          {/* 3. ตัวเลข */}
          <div className="rp-stats">
            {[
              ["Journey ที่ผ่าน", "4 / 5", "var(--warn)"],
              ["ภาพหลักฐาน", "31", "var(--text)"],
              ["ส่วนอื่นที่แก้แล้วไม่พัง", "38 / 38", "var(--accent)"],
            ].map(([l, v, c]) => (
              <div key={l} className="rp-stat">
                <div style={{ fontSize: 13, color: "var(--muted)" }}>{l}</div>
                <div className="mono" style={{ fontSize: 26, fontWeight: 700, color: c }}>{v}</div>
              </div>
            ))}
          </div>

          {/* 4. journey ที่ไม่ผ่าน */}
          <div className="rp-journey">
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "space-between", alignItems: "center" }}>
              <b>ลูกค้าใหม่ สมัคร → ใส่ตะกร้า → จ่ายเงิน</b>
              <span className="rp-tag rp-tag-fail">ไม่ผ่าน · สำคัญมาก</span>
            </div>
            <ol className="rp-steps">
              {steps.map((s) => (
                <li key={s.text} className={`rp-step rp-step-${s.ok}`}>
                  <span className="rp-ico" aria-label={s.ok === "pass" ? "ผ่าน" : s.ok === "fail" ? "ไม่ผ่าน" : "ไม่ได้ทดสอบ"}>{icon[s.ok]}</span>
                  <div className="stack" style={{ gap: 6, flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
                      <span>{s.text}</span>
                      {s.ok === "skip" && <span style={{ fontSize: 14 }}>(ไม่ได้ทดสอบ เพราะขั้น 4 ไม่ผ่าน)</span>}
                      {s.ok === "pass" && <Shot />}
                      {s.ok === "fail" && <Callout n="2" />}
                    </div>
                    {s.ok === "fail" && (
                      <div className="stack" style={{ gap: 4, fontSize: 15 }}>
                        <div><b>ควรเห็น:</b> หน้ายืนยันพร้อมเลขออเดอร์</div>
                        <div><b>เห็นจริง:</b> หน้าหมุนค้าง 30 วินาที แล้วขึ้นข้อความ error</div>
                        <div><Shot label="ภาพตอนพัง" /></div>
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
            <p style={{ fontSize: 15 }}><b>ลูกค้าจะเจอ:</b> จ่ายเงินไม่ได้ ร้านจะไม่ได้ออเดอร์เลย</p>
            <div aria-hidden="true" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {["คัดลอกไปให้ AI แก้", "ดูวิดีโอ", "รายละเอียดสำหรับ dev"].map((b) => (
                <span key={b} className="rp-btn">{b}</span>
              ))}
            </div>
          </div>

          {/* 5. คำเตือน */}
          <div className="rp-box rp-box-warn">
            <Callout n="3" />
            <div style={{ fontWeight: 700, color: "var(--warn)" }}>AI พยายามเปลี่ยน “ผลที่ควรได้” ของการจ่ายเงิน ระบบบล็อกไว้แล้ว</div>
            <div>AI ขอเปลี่ยนจาก “ได้หน้ายืนยัน” เป็น “ได้หน้ารอ” ต้องให้คุณตัดสินก่อน</div>
          </div>

          {/* 6. journey ที่ผ่าน */}
          <ul className="rp-passlist">
            <li><span className="rp-dot" /> ลูกค้าเก่า ล็อกอินแล้วดูประวัติการสั่ง — <span style={{ color: "var(--accent)" }}>ผ่าน</span></li>
            <li><span className="rp-dot" /> ลูกค้าคนหนึ่งดูออเดอร์ของคนอื่นไม่ได้ — <span style={{ color: "var(--accent)" }}>ผ่าน</span></li>
            <li><span className="rp-dot" /> อีก 2 journey ผ่านครบ</li>
          </ul>
        </div>

        <ol className="grid grid-300" style={{ margin: 0, padding: 0, listStyle: "none" }}>
          {[
            ["1", "อ่านบรรทัดเดียว ก็รู้ว่าส่งงานได้หรือยัง"],
            ["2", "เห็นว่าพังตรงขั้นไหน ควรเห็นอะไร แต่เห็นอะไรจริง"],
            ["3", "AI พยายามโกงเทสต์เมื่อไหร่ คุณเห็นทันที"],
          ].map(([n, t]) => (
            <li key={n} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <span className="callout" style={{ position: "static", flex: "none" }} aria-hidden="true">{n}</span>
              <span>{t}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
