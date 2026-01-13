import Link from "next/link";

export default function NotFound() {
  return (
    <div className="card" style={{ textAlign: "center" }}>
      <h1 style={{ fontSize: 42, marginBottom: 12 }}>404</h1>
      <p style={{ color: "var(--muted)", marginBottom: 24 }}>
        Pagina pe care o cauți a dispărut într-un portal cosmic.
      </p>
      <Link className="button" href="/">
        Înapoi la home
      </Link>
    </div>
  );
}
