import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Thai, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { config, course } from "./content";

const thai = IBM_Plex_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-thai",
  display: "swap",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const title = `${course.name} | วิธีทดสอบแอปที่สร้างด้วย AI ให้บั๊กไม่หลุดไปถึงลูกค้า`;
const description =
  "เลิกน้ำลายยืดกับ AI: ให้ AI ทดสอบงานตัวเองทุกครั้งที่แก้ และเห็นหลักฐานชัดว่าทุกอย่างทำงานจริง ราคา pre-register 1,500 บาท";

export const metadata: Metadata = {
  metadataBase: new URL(config.siteUrl),
  title,
  description,
  openGraph: { title, description, type: "website", locale: "th_TH" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#0e1116" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={`${thai.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
