# Ristorante Pizzeria Pipote

Sito vetrina statico in HTML, CSS e JavaScript vanilla per il Ristorante Pizzeria Pipote di Bra (CN).

## Struttura

- `index.html`: pagina principale, metadati SEO e dati strutturati `Restaurant`.
- `styles.css`: palette, layout responsive e componenti del sito.
- `script.js`: menu mobile, carosello, slideshow, video e stato di apertura.
- `assets/images/`: immagini pubblicate; le schermate originali delle recensioni sono in `assets/images/reviews/`.
- `assets/videos/`: video locale della hero.
- `assets/downloads/`: menu completo in PDF.
- `legal/`: informative privacy e cookie provvisorie.
- `404.html`, `manifest.json`, `robots.txt`, `sitemap.xml`, `.nojekyll`: file tecnici per hosting statico.

## Avvio locale

Il sito non richiede una build. Per evitare limitazioni del protocollo `file://`, avviare un server HTTP dalla root, ad esempio:

```powershell
python -m http.server 8000
```

Aprire quindi `http://localhost:8000/`.

## Pubblicazione

Il repository remoto è configurato per GitHub e i riferimenti SEO usano il percorso GitHub Pages:

`https://simatwebstudio.github.io/pipote-landing-page/`

Se viene collegato un dominio personalizzato, aggiornare prima della pubblicazione:

- `canonical`, Open Graph, Twitter e JSON-LD in `index.html`;
- URL assoluti in `robots.txt` e `sitemap.xml`;
- questo README.

## Orari e stato in tempo reale

Gli orari visualizzati sono martedì–domenica, 19:00–21:30; lunedì chiuso. La funzione `isOpen()` in `script.js` calcola lo stato nel fuso `Europe/Rome`. Ogni variazione degli orari va riportata sia nell'HTML sia in JavaScript e nei dati strutturati.

## Servizi esterni e privacy

- Google Fonts viene richiesto dai server Google.
- La posizione è mostrata con uno screenshot locale; Google Maps viene raggiunto solo tramite un link esterno cliccabile.
- Facebook e Instagram sono semplici link esterni.
- Non sono presenti form, strumenti di analytics o cookie proprietari nel codice attuale.
- L'hosting può conservare log tecnici secondo le proprie condizioni.

Le pagine in `legal/` sono bozze tecniche e devono essere approvate dal titolare prima della pubblicazione. I dati societari riportati sono: `IL MIRTILLO DI PREKA ELIFRED`, Partita IVA `04196070041`.

## Controlli prima della pubblicazione

- verificare telefono, email, indirizzo, orari e dati fiscali;
- sostituire o approvare le informative legali;
- controllare tutti i link e il PDF del menu;
- verificare pagina principale e 404 su desktop e mobile;
- aggiornare `lastmod` in `sitemap.xml` quando cambiano contenuti rilevanti.
