# Petros Services

Professionele website voor **Petros Services** — Transport & Schoonmaak in Nederland.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- TailwindCSS 4

## Aan de slag

### Vereisten

- Node.js 18+ (LTS aanbevolen)
- npm

### Installatie

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in je browser.

### Productie build

```bash
npm run build
npm start
```

### Contactformulier (SMTP)

Het contactformulier verstuurt e-mails via SMTP met Nodemailer. Maak een
`.env.local` bestand (kopie van `.env.example`) en vul de SMTP-gegevens in.

## Projectstructuur

```
petros/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── contact/
│   ├── privacy/
│   └── voorwaarden/
├── components/
└── public/
```

## Diensten

1. **Transport** — koeriers, goederenvervoer en verhuizingen
2. **Schoonmaak** — kantoren, opleveringen en specialistische reiniging

## Aanpassen vóór productie

Zoek en vervang in de code:
- E-mail: `info@petros-services.nl` → echte adres
- Telefoon: `06-00000000` → echte nummer
- KvK / BTW: lege placeholders invullen
- Domein: `https://petros-services.nl` in `app/layout.tsx`

## Licentie

Alle rechten voorbehouden — Petros Services.
