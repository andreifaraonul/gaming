import Link from "next/link";
import { getConfig } from "@/lib/config";

const notifications = [
  {
    id: "1",
    title: "Noul tău comentariu a primit heart",
    time: "acum 2 min",
  },
  {
    id: "2",
    title: "Ai fost aprobat pentru gradul Creator",
    time: "astăzi",
  },
  {
    id: "3",
    title: "Update: modul privat este activ",
    time: "ieri",
  },
];

export function Header() {
  const config = getConfig();

  return (
    <header className="header">
      <div className="header-inner container">
        <div>
          <Link href="/" style={{ fontWeight: 700, fontSize: 18 }}>
            {config.branding.name}
          </Link>
          <div style={{ fontSize: 12, color: "var(--muted)" }}>{config.branding.tagline}</div>
        </div>
        <nav className="nav-links">
          <Link href="/blog">Blog</Link>
          <Link href="/settings">Setări</Link>
          <Link href="/admin">Admin</Link>
        </nav>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <div className="notification-pill">
            <span>Notificări</span>
            <strong className="notification-count">{notifications.length}</strong>
          </div>
          <Link className="button secondary" href="/login">
            Login
          </Link>
        </div>
      </div>
      <div
        className="container"
        style={{
          padding: "0 24px 18px",
          display: "grid",
          gap: 12,
        }}
      >
        <div className="card" style={{ padding: 18 }}>
          <strong>Clopoțel live</strong>
          <div style={{ display: "grid", gap: 8, marginTop: 12 }}>
            {notifications.map((item) => (
              <div key={item.id} style={{ display: "flex", justifyContent: "space-between" }}>
                <span>{item.title}</span>
                <span style={{ color: "var(--muted)", fontSize: 12 }}>{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
