import { getConfig } from "@/lib/config";

const stats = [
  { label: "Postări", value: 84 },
  { label: "Like-uri", value: 1280 },
  { label: "Comentarii", value: 392 },
];

export default function ProfilePage({ params }: { params: { username: string } }) {
  const config = getConfig();

  return (
    <div className="grid">
      <section className="card">
        <div style={{ display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
          <div
            style={{
              width: 120,
              height: 120,
              borderRadius: 24,
              background: "linear-gradient(135deg, #7c3aed, #22d3ee)",
              display: "grid",
              placeItems: "center",
              fontWeight: 700,
              fontSize: 32,
              color: "#0b0f1a",
            }}
          >
            {params.username.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <h1 style={{ fontSize: 30 }}>{params.username}</h1>
            <p style={{ color: "var(--muted)", marginTop: 6 }}>
              Display name editabil · Banner personalizat · Profil {config.features.privateProfilesEnabled ? "privat" : "public"}
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 12, flexWrap: "wrap" }}>
              <span className="badge">Grad: Admin</span>
              <span className="badge">2FA activ</span>
            </div>
          </div>
        </div>
      </section>
      <section className="grid cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="card">
            <strong style={{ fontSize: 24 }}>{stat.value}</strong>
            <p style={{ color: "var(--muted)" }}>{stat.label}</p>
          </div>
        ))}
      </section>
      <section className="card">
        <h2 style={{ fontSize: 22, marginBottom: 12 }}>Setări rapide</h2>
        <div className="form">
          <input className="input" type="text" placeholder="Schimbă display name" />
          <input className="input" type="text" placeholder="Link banner" />
          <button className="button" type="button">
            Actualizează profilul
          </button>
        </div>
      </section>
    </div>
  );
}
