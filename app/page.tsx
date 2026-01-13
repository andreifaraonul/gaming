import Link from "next/link";
import { FeatureCard } from "./components/FeatureCard";
import { getConfig } from "@/lib/config";

export default function Home() {
  const config = getConfig();

  return (
    <div className="hero">
      <section>
        <span className="badge">Platformă completă</span>
        <h1 style={{ fontSize: 42, marginTop: 16, marginBottom: 16 }}>
          {config.branding.name} — locul unde profilul tău arată spectaculos.
        </h1>
        <p style={{ color: "var(--muted)", fontSize: 18, lineHeight: 1.6, marginBottom: 24 }}>
          Design premium, autentificare cu e-mail sau Discord (configurabil), profiluri private, banner custom și 2FA pe
          e-mail — totul sincronizat cu MySQL.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link className="button" href="/register">
            Creează cont
          </Link>
          <Link className="button secondary" href="/blog">
            Explorează blogul
          </Link>
        </div>
      </section>
      <section className="hero-card">
        <h2 style={{ fontSize: 24, marginBottom: 12 }}>Sistem complet pentru comunitate</h2>
        <div className="grid cols-2">
          <FeatureCard
            title="Profiluri pe /username și /@username"
            description="Routing inteligent cu redirect automat pentru profilele publice sau private."
          />
          <FeatureCard
            title="Notificări cu clopoțel"
            description="Centrul tău de update-uri live, vizibil sus în dreapta."
          />
          <FeatureCard
            title="Blog media-rich"
            description="Postează text, video sau imagini, cu like, dislike și comentarii editabile."
          />
          <FeatureCard
            title="Admin panel complet"
            description="Gestionezi grade, bannere, toggle pentru register și Discord login."
          />
        </div>
      </section>
    </div>
  );
}
