import Link from "next/link";
import { getConfig } from "@/lib/config";

export default function LoginPage() {
  const config = getConfig();

  return (
    <div className="grid cols-2">
      <section className="card">
        <h1 style={{ fontSize: 28, marginBottom: 12 }}>Bine ai revenit</h1>
        <p style={{ color: "var(--muted)", marginBottom: 24 }}>
          Accesează contul tău și gestionează-ți profilul, notificările și preferințele 2FA.
        </p>
        <form className="form">
          <input className="input" type="email" placeholder="Email" />
          <input className="input" type="password" placeholder="Parolă" />
          <button className="button" type="button">
            Conectare
          </button>
          {!config.features.discordLoginEnabled && (
            <div className="card" style={{ background: "rgba(148, 163, 184, 0.1)" }}>
              Login cu Discord este dezactivat de administrator.
            </div>
          )}
          {config.features.discordLoginEnabled && (
            <button className="button secondary" type="button">
              Login cu Discord
            </button>
          )}
        </form>
      </section>
      <section className="card">
        <h2 style={{ fontSize: 22, marginBottom: 12 }}>Ai nevoie de cont?</h2>
        <p style={{ color: "var(--muted)", marginBottom: 18 }}>
          Conturile noi sunt controlate de configurare, cu toggle pentru activare/dezactivare.
        </p>
        <Link className="button secondary" href="/register">
          Creează cont
        </Link>
      </section>
    </div>
  );
}
