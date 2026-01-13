import type { Metadata } from "next";
import "./globals.css";
import { Header } from "./components/Header";

export const metadata: Metadata = {
  title: "LunaVerse",
  description: "Platformă socială premium cu blog, profiluri și control total.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro">
      <body>
        <Header />
        <main className="container">{children}</main>
        <footer className="footer">Construit pentru comunități care vor control, stil și securitate.</footer>
      </body>
    </html>
  );
}
