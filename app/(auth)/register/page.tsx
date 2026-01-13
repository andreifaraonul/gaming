import Link from "next/link";
import { getConfig } from "@/lib/config";

export default function RegisterPage() {
  const config = getConfig();
  const disabled = !config.features.registrationEnabled;

  return (
    <div className="grid cols-2">
      <section className="card">
        <h1 style={{ fontSize: 28, marginBottom: 12 }}>Creare cont</h1>
        {disabled && (
          <div className="card" style={{ background: "rgba(248, 113, 113, 0.1)", marginBottom: 18 }}>
            Înregistrarea este dezactivată de administrator. Revino mai târziu.
          </div>
        )}
        <form className="form">
          <input className="input" type="text" placeholder="Display name" disabled={disabled} />
          <input className="input" type="text" placeholder="Username" disabled={disabled} />
          <input className="input" type="email" placeholder="Email" disabled={disabled} />
          <input className="input" type="password" placeholder="Parolă" disabled={disabled} />
          <label className="toggle">
            <input type="checkbox" disabled={disabled} />
            Activare profil privat (opțional)
          </label>
          <button className="button" type="button" disabled={disabled}>
            Creează cont
          </button>
          <button className="button secondary" type="button" disabled={disabled}>
            Conectare cu Discord
          </button>
        </form>
      </section>
      <section className="card">
        <h2 style={{ fontSize: 22, marginBottom: 12 }}>Siguranță 2FA</h2>
        <p style={{ color: "var(--muted)", marginBottom: 18 }}>
          Activează verificarea pe e-mail prin SMTP. Codurile se trimit automat la fiecare login nou.
        </p>
        <Link className="button secondary" href="/settings">
          Configurează setările
        </Link>
      </section>
    </div>
  );
}
