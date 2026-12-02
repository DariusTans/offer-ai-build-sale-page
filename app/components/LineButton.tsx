import { config } from "../content";

export default function LineButton() {
  return (
    <a href={config.lineOaUrl} target="_blank" rel="noopener noreferrer" className="line-fab" aria-label="สอบถามข้อสงสัยทาง LINE OA">
      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5c0 4.1-4 7.5-9 7.5-1 0-2-.1-2.9-.4L5 20.5l1.2-3.6C4.2 15.5 3 13.6 3 11.5 3 7.4 7 4 12 4s9 3.4 9 7.5z" />
        <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" />
      </svg>
      <span>มีคำถาม? ทัก LINE</span>
    </a>
  );
}
