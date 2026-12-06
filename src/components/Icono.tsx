// Iconos de trazo fino (estilo Lucide) en lugar de emojis. Recibe el emoji que antes se mostraba
// y dibuja su equivalente en SVG, con el color del texto que lo rodea.
type Props = { e?: string; className?: string }

const R = (d: string) => <path d={d} />
const C = (cx: number, cy: number, r: number) => <circle cx={cx} cy={cy} r={r} />

const ICONOS: Record<string, JSX.Element> = {
  chart: <>{R("M3 3v18h18")}{R("M18 17V9")}{R("M13 17V5")}{R("M8 17v-3")}</>,
  users: <>{R("M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2")}{C(9, 7, 4)}{R("M22 21v-2a4 4 0 0 0-3-3.87")}{R("M16 3.13a4 4 0 0 1 0 7.75")}</>,
  user: <>{R("M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2")}{C(12, 7, 4)}</>,
  file: <>{R("M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z")}{R("M14 2v6h6")}{R("M16 13H8")}{R("M16 17H8")}{R("M10 9H8")}</>,
  check: <>{C(12, 12, 10)}{R("m9 12 2 2 4-4")}</>,
  x: <>{C(12, 12, 10)}{R("m15 9-6 6")}{R("m9 9 6 6")}</>,
  eye: <>{R("M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z")}{C(12, 12, 3)}</>,
  link: <>{R("M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71")}{R("M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71")}</>,
  clock: <>{C(12, 12, 10)}{R("M12 6v6l4 2")}</>,
  megaphone: <>{R("m3 11 18-5v12L3 14v-3z")}{R("M11.6 16.8a3 3 0 1 1-5.8-1.6")}</>,
  pointer: <>{R("m3 3 7.07 16.97 2.51-7.39 7.39-2.51L3 3z")}</>,
  target: <>{C(12, 12, 10)}{C(12, 12, 6)}{C(12, 12, 2)}</>,
  money: <>{R("M12 2v20")}{R("M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6")}</>,
  image: <><rect x="3" y="3" width="18" height="18" rx="2" />{C(9, 9, 2)}{R("m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21")}</>,
  video: <><rect x="2" y="6" width="14" height="12" rx="2" />{R("m22 8-6 4 6 4V8Z")}</>,
  star: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />,
  mail: <><rect x="2" y="4" width="20" height="16" rx="2" />{R("m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7")}</>,
  phone: <><rect x="5" y="2" width="14" height="20" rx="2" />{R("M12 18h.01")}</>,
  pen: <>{R("M12 20h9")}{R("M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z")}</>,
  search: <>{C(11, 11, 8)}{R("m21 21-4.3-4.3")}</>,
  globe: <>{C(12, 12, 10)}{R("M2 12h20")}{R("M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z")}</>,
  clip: <>{R("m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48")}</>,
  message: <>{R("M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z")}</>,
  alert: <>{R("m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z")}{R("M12 9v4")}{R("M12 17h.01")}</>,
  pin: <>{R("M12 17v5")}{R("M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z")}</>,
  inbox: <>{R("M22 12h-6l-2 3h-4l-2-3H2")}{R("M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z")}</>,
  folder: <>{R("M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z")}</>,
  key: <>{C(7.5, 15.5, 5.5)}{R("m21 2-9.6 9.6")}{R("m15.5 7.5 3 3L22 7l-3-3")}</>,
  trash: <>{R("M3 6h18")}{R("M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6")}{R("M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2")}</>,
  pencil: <>{R("M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z")}</>,
  flask: <>{R("M9 3h6")}{R("M10 3v6.5L4.5 19A2 2 0 0 0 6.2 22h11.6a2 2 0 0 0 1.7-3L14 9.5V3")}</>,
  gear: <>{R("M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z")}{C(12, 12, 3)}</>,
  dot: <>{C(12, 12, 6)}</>,
  shield: <>{R("M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z")}</>,
  zap: <>{R("M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z")}</>,
  download: <>{R("M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4")}{R("m7 10 5 5 5-5")}{R("M12 15V3")}</>,
  bell: <>{R("M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9")}{R("M10.3 21a1.94 1.94 0 0 0 3.4 0")}</>,
}

// Emoji -> icono (se ignoran los selectores de variación como el de ⚙️)
const EQUIVALENTES: Record<string, string> = {
  "📊": "chart", "📈": "chart", "👥": "users", "👤": "user", "📝": "file", "📄": "file", "📋": "file", "🧾": "file",
  "✅": "check", "✔": "check", "❌": "x", "👁": "eye", "🔗": "link", "⏱": "clock", "⏰": "clock", "📣": "megaphone",
  "📢": "megaphone", "👆": "pointer", "🎯": "target", "💰": "money", "💵": "money", "🖼": "image", "🎬": "video",
  "⭐": "star", "🌟": "star", "📧": "mail", "✉": "mail", "📱": "phone", "✍": "pen", "🔍": "search", "🔎": "search",
  "🌐": "globe", "📎": "clip", "💬": "message", "⚠": "alert", "🚨": "alert", "📌": "pin", "📍": "pin", "📭": "inbox",
  "📥": "download", "📁": "folder", "📂": "folder", "🔑": "key", "🗑": "trash", "✏": "pencil", "🧪": "flask",
  "⚙": "gear", "🔴": "dot", "🟢": "dot", "🛡": "shield", "⚡": "zap", "🔔": "bell",
}

export default function Icono({ e = "", className = "w-5 h-5" }: Props) {
  const clave = EQUIVALENTES[e.replace(/️/g, "").trim()]
  if (!clave) return null
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONOS[clave]}
    </svg>
  )
}
