import { getConfig } from "@/lib/config";

export default function SettingsPage() {
  const config = getConfig();

  return (
    <div className="grid cols-2">
      <section className="card">
        <h1 className="section-title">Setări utilizator</h1>
        <form className="form">
          <input className="input" type="text" placeholder="Display name" />
          <input className="input" type="text" placeholder="Banner URL" />
          <label className="toggle">
            <input type="checkbox" defaultChecked={config.features.privateProfilesEnabled} />
            Profil privat
          </label>
          <label className="toggle">
            <input type="checkbox" defaultChecked={config.features.email2FAEnabled} />
            Activează 2FA pe e-mail
          </label>
          <button className="button" type="button">
            Salvează modificările
          </button>
        </form>
      </section>
      <section className="card">
        <h2 style={{ fontSize: 22, marginBottom: 12 }}>Preferințe notificări</h2>
        <div className="form">
          <label className="toggle">
            <input type="checkbox" defaultChecked />
            Like & dislike la postări
          </label>
          <label className="toggle">
            <input type="checkbox" defaultChecked />
            Comentarii noi sau editate
          </label>
          <label className="toggle">
            <input type="checkbox" defaultChecked />
            Heart de la owner
          </label>
          <button className="button secondary" type="button">
            Actualizează alertele
          </button>
        </div>
      </section>
    </div>
  );
}
