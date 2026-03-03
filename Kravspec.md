# Kravspecifikation - italiensk restaurangwebbplats

## 1. Projektöversikt

**Projektnamn:** Bella Notte (italiensk restaurang)

**Syfte:** Utveckla en modern, responsiv webbplats för en italiensk restaurang som möjliggör kundinformation, menyvisning, bordsbokning och hemkörningsbeställningar.

**Målgrupp:** Restaurangens kunder (både närmare och fjärmare besökare)

---

## 2. Funktionella krav

### 2.1 Välkomstsida
- **Krav:** Presentera restaurangen med attraktiv presentation
- **Innehåll:**
  - Kort presentation av restaurangen
  - Meny med öppettider
  - Hänvisning till andra sidor
  - Call-to-action knappar (boka bord, beställ mat)
  - Bildgalleri eller heroscroll med restaurangbilder

### 2.2 Meny
- **Krav:** Visa restaurangens matöversikt
- **Innehåll:**
  - Kategoriserade maträtter (förrätter, huvudrätter, desserter, drycker)
  - Beskrivning av varje rätt
  - Pris för varje rätt
  - Möjlighet att filtrera efter allergener/dieter
  - Högupplösta bilder på rätterna

### 2.3 Bordsbokning
- **Krav:** Möjliggöra online bokning av bord
- **Funktionalitet:**
  - Datumväljare för bokningsdatum
  - Tidsväljare för önskad tid
  - Väljare för antal gäster
  - Namn-, e-post- och telefonnummerfält
  - Bekräftelse av bokning
  - E-postbekräftelse skickas till kund
  - Validering av inmatad data

### 2.4 Hemkörning/Take-away
- **Krav:** Möjliggöra beställning av mat för hemkörning/take-away
- **Funktionalitet:**
  - Kundvagn för matval
  - Möjlighet att välja leveransadress eller hämtning
  - Beräkning av leveranstid
  - Totalpris med eventuell leveransavgift
  - Orderbekräftelse
  - Beställningshistorik (för registrerade användare, frivilligt)

---

## 3. Icke-funktionella krav

### 3.1 Design och användarupplevelse
- **Responsiv design:** Webbplatsen ska fungera perfekt på:
  - Mobiltelefoner (320px och uppåt)
  - Tablets (768px och uppåt)
  - Stationära datorer (1024px och uppåt)

- **Tillgänglighet:**
  - WCAG 2.1 Level AA standard
  - Alt-texter för alla bilder
  - Semantisk HTML-struktur
  - Keyboard navigation möjlig

### 3.2 Prestanda
- **Sidhastighet:** Sida ska ladda på under 3 sekunder på 4G
- **Bildoptimering:** Bilder ska vara optimerade för webben
- **Caching:** Implementera browser caching

### 3.3 Säkerhet
- **SSL/HTTPS:** Allt innehåll skyddas med HTTPS
- **Dataskydd:** GDPR-compliance för personuppgifter
- **Formulärvalidation:** Validering både på klient och server
- **CSRF-skydd:** Skydd mot cross-site request forgery

### 3.4 SEO
- **Meta-tags:** Korrekta title, description, og-tags
- **Responsive bilder:** Srcset implementerat
- **Strukturerad data:** Schema.org markup för restaurang

---

## 4. Design och visuellt koncept

### 4.1 Färgtema
- **Primär färg:** Azure (blå) - #0078D4 eller liknande
- **Sekundär färg:** Vit - #FFFFFF
- **Accent:** Mörkblå eller mörkgrå för kontrast
- **Bakgrund:** Vit eller ljusgrå

### 4.2 Typografi
- **Typsnitt:** Modern sans-serif (t.ex. Inter, Roboto, Open Sans)
- **Rubrikstypsnitt:** Samma san-serif eller elegant serif för kontrast
- **Textväl:** Minst 16px för brödtext
- **Radavstånd:** 1.5-1.6 för läsbarhet

### 4.3 Layout
- **Navigation:** Horisontell meny-bar (desktop), hamburger-meny (mobil)
- **Grid-system:** Konsistent 12-kolumns grid
- **Mellanrum:** Konsistent padding/margin enligt design system
- **Bilder:** Högkvalitativa, autentiska restaurangbilder

---

## 5. Tekniska krav

### 5.1 Teknikstack
- **Frontend:** HTML5, CSS3, JavaScript (eller ramverk som React/Vue)
- **Backend:** (Om behövligt) Node.js, Python eller PHP
- **Databas:** (Om behövligt) MySQL, PostgreSQL eller MongoDB
- **Hosting:** Molntjänst (t.ex. Netlify, Vercel, AWS, Azure)

### 5.2 Webbläsarstöd
- Chrome (senaste versioner)
- Firefox (senaste versioner)
- Safari (senaste versioner)
- Edge (senaste versioner)

### 5.3 API-integrationer (Önskat)
- E-post-tjänst för bokningsbekräftelser
- Betalnings-gateway för hemkörningsbeställningar (Stripe, PayPal)
- Google Maps för adressvisning

---

## 6. Begränsningar och antaganden

- Webbplatsen är informativ och transaktionell
- Beställningar kan proceseras manuellt eller via integrerad betalningslösning
- Bildmaterial tillhandahålls av restaurangen
- Restauranguppgifter (öppettider, telefon, adress) uppdateras manuellt av administratör

---

## 7. Acceptanskriterier

- [ ] Webbplatsen är fullt responsiv på alla enheter
- [ ] Alla sidor laddar snabbt (<3s på 4G)
- [ ] Bordsbokning fungerar utan fel
- [ ] Hemkörningsbeställning är intuitiv
- [ ] Design följer azure/vit färgtema
- [ ] Modern sans-serif typografi genomgående
- [ ] Alla formulär valideras korrekt
- [ ] GDPR-compliance säkerställd
- [ ] SEO-optimerad
- [ ] WCAG 2.1 Level AA tillgänglighet uppnådd

---

## 8. Prioritering (MoSCoW)

### MUST HAVE
- Responsiv design
- Välkomstsida
- Menyvisning
- Bordsbokning
- Azure/vit färgtema

### SHOULD HAVE
- Hemkörningsbeställning
- E-postbekräftelse
- Bildgalleri
- SEO-optimering

### COULD HAVE
- Användarkonton/Orderhistorik
- Betalning direkt på webbplatsen
- Recensioner/Omdömen
- Push-notifikationer

### WON'T HAVE
- Multi-språk support (inte i initialt release)
- Offline-funktion
- Mobilapp

---

**Senast uppdaterad:** 2026-02-04
