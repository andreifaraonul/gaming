# LunaVerse (Next.js + MySQL)

Platformă demo pentru comunități cu autentificare, profiluri și blog media-rich.

## Configurare rapidă

1. Copiază fișierul de configurare:
   ```bash
   cp .env.example .env.local
   ```
2. Rulează instalarea și pornește aplicația:
   ```bash
   npm install
   npm run dev
   ```

## Config principal

Modifică `config.json` pentru a activa sau dezactiva:
- înregistrarea
- login cu Discord
- 2FA pe e-mail
- profiluri private

## Inițializare tabele MySQL

După ce ai setat variabilele de mediu MySQL, poți crea tabelele de bază:
```bash
curl -X POST http://localhost:3000/api/setup
```
