# Bella Notte - Italiensk Restaurang Webbplats

En modern, responsiv webbplats för restaurangen Bella Notte.

## 📁 Projektstruktur

```
webbsite/
├── src/
│   ├── index.html              # Startsida (Välkomstsida)
│   ├── pages/
│   │   ├── meny.html           # Menyöversikt
│   │   ├── bokning.html        # Bordsbokning
│   │   └── hemkorning.html     # Hemkörning & Take-away
│   ├── css/
│   │   ├── style.css           # Huvudsakliga stilar
│   │   └── responsive.css      # Responsiva designstilar
│   ├── js/
│   │   ├── main.js             # Globala JavaScript-funktioner
│   │   ├── menu-filter.js      # Menyfiltreringsfunktionalitet
│   │   ├── booking.js          # Bokningsformulär-logik
│   │   └── cart.js             # Kundvagn-logik
│   └── assets/
│       ├── images/             # Bildresurser
│       └── fonts/              # Typsnitt (om behövligt)
├── Kravspec.md                 # Kravspecifikation
├── Mindmap.txt                 # Ursprunglig projektöversikt
└── README.md                   # Denna fil
```

## 🎨 Design Specifikation

### Färgtema
- **Primär färg:** Azure (#0078D4)
- **Sekundär färg:** Vit (#FFFFFF)
- **Accent:** Mörkblå (#1E3A5F)
- **Text:** Mörk grå (#333333)

### Typografi
- **Typsnitt:** Modern sans-serif (Roboto, Inter, osv.)
- **Grundstorlek:** 16px
- **Radavstånd:** 1.6

### Responsivitet
- **Mobile:** 320px och uppåt
- **Tablet:** 768px och uppåt
- **Desktop:** 1024px och uppåt

## 📄 Sidor

### 1. **Välkomstsida (index.html)**
- Presentation av restaurangen
- Heroscroll/Hero-banner
- Kort presentationstext
- Info-kort (öppettider, adress, kontakt)
- Bildgalleri
- CTA-knappar

### 2. **Meny (pages/meny.html)**
- Kategoriserad menyöversikt (förrätter, huvudrätter, desserter, drycker)
- Filtreringsmöjlighet
- Prisvisning
- Bildvisning för varje rätt
- Allergen-information

### 3. **Bordsbokning (pages/bokning.html)**
- Bokningsformulär
- Datumväljare
- Tidsväljare
- Gästrantal-väljare
- Personlig information (namn, e-post, telefon)
- Bekräftelsedialogruta
- Bokningsinformation

### 4. **Hemkörning & Take-Away (pages/hemkorning.html)**
- Menyöversikt med add-to-cart funktionalitet
- Kundvagn med realtidsuppdateringar
- Orderformulär
- Leveransalternativ (hemkörning/hämtning)
- Prisberäkning med leveransavgift
- Orderbekräftelse

## 🔧 Tekniker Använd

- **HTML5** - Semantisk markup
- **CSS3** - Responsiv design, flexbox, grid
- **Vanilla JavaScript** - Interaktivitet utan beroenden
- **LocalStorage** - Enkel datapersistens för kundvagn och bokningar

## 🚀 Hur Starta

1. **Klona eller ladda ned projektet**
2. **Öppna `src/index.html` i en webbläsare**
3. Navigera genom webbplatsen med hjälp av navigationmenyn

### Utvecklingsserver (Rekommenderat)
Använd en lokal server för att undvika CORS-problem:

```bash
# Med Python 3
python -m http.server 8000

# Med Node.js (live-server)
npx live-server

# Öppna sedan http://localhost:8000/src/
```

## 📋 Features

✅ **Fullt Responsiv Design**
- Optimerad för mobil, tablet och desktop
- Hamburger-meny för mobila enheter

✅ **Interaktiv Meny**
- Filtrera rätter efter kategori
- Högkvalitativa bilder

✅ **Bordsbokning**
- Datumväljare med minimumvärde (idag)
- Tidsväljare
- Bekräftelsedialogruta
- Validering av alla fält

✅ **Kundvagn & Beställning**
- Lägg till/ta bort items
- Automatisk prisberäkning
- Leveransavgift för hemkörning
- Orderbekräftelse

✅ **Modern Design**
- Azure/vit färgtema
- Clean och intuitiv layout
- Smooth transitions och animationer

✅ **Tillgänglighet**
- WCAG 2.1 kompatibel struktur
- Semantisk HTML
- Keyboard navigerbar

## 🔐 Säkerhet & GDPR

- Formulärvalidation på klient-sida
- LocalStorage för lokal datapersistens (ingen serveröverföring i denna demo)
- SSL/HTTPS rekommenderas vid produktion
- GDPR-compliance checkbox på bokningsformulär

## 📧 Kontakt-information

**Bella Notte**
- Telefon: 08-123 45 67
- E-post: info@bellanotte.se
- Adress: Restauranggatan 42, 123 45 Stad

## 📝 Licens

Detta projekt är skapat för utbildningsändamål.

## 🎯 Framtida Förbättringar

- Backend-integration för bokningar och beställningar
- Email-bekräftelse system
- Betalnings-gateway (Stripe/PayPal)
- Admin-panel för menyhantering
- Användarregistrering och orderhistorik
- Multi-språk support
- Google Maps integrering
- Recensioner/Ratings

---

**Skapad:** 2026-02-04  
**Senast uppdaterad:** 2026-02-04
