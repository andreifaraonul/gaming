import { getConfig } from "@/lib/config";

const roles = [
  { name: "Admin", description: "Acces total la platformă", color: "#f97316" },
  { name: "Owner", description: "Poate da heart la postări", color: "#22d3ee" },
  { name: "Creator", description: "Poate publica media", color: "#a78bfa" },
  { name: "Member", description: "Acces standard", color: "#94a3b8" },
];

export default function AdminPage() {
  const config = getConfig();

  return (
    <div className="grid cols-2">
      <section className="card">
        <h1 className="section-title">Admin Panel</h1>
        <p style={{ color: "var(--muted)", marginBottom: 16 }}>
          Controlează tot: register, Discord login, grade, bannere și statusuri.
        </p>
        <div className="form">
          <label className="toggle">
            <input type="checkbox" defaultChecked={config.features.registrationEnabled} />
            Înregistrare activă
          </label>
          <label className="toggle">
            <input type="checkbox" defaultChecked={config.features.discordLoginEnabled} />
            Discord login activ
          </label>
          <label className="toggle">
            <input type="checkbox" defaultChecked={config.features.email2FAEnabled} />
            2FA pe e-mail activ
          </label>
          <button className="button" type="button">
            Salvează configurarea
          </button>
        </div>
      </section>
      <section className="card">
        <h2 style={{ fontSize: 22, marginBottom: 12 }}>Grade și permisiuni</h2>
        <div className="grid">
          {roles.map((role) => (
            <div key={role.name} className="card" style={{ borderColor: role.color }}>
              <strong style={{ color: role.color }}>{role.name}</strong>
              <p style={{ color: "var(--muted)", marginTop: 6 }}>{role.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
