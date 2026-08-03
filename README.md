# Ristorante Pizzeria Pipote

Sito vetrina statico in HTML, CSS e JavaScript vanilla per il Ristorante Pizzeria Pipote di Bra (CN).

## Struttura

- `index.html`: pagina principale, metadati SEO e dati strutturati `Restaurant`.
- `styles.css`: palette, layout responsive e componenti del sito.
- `script.js`: menu mobile, carosello, slideshow, video e stato di apertura.
- `assets/images/`: immagini pubblicate; le schermate originali delle recensioni sono in `assets/images/reviews/`.
- `assets/icons/` e `favicon.ico`: favicon, icona Apple Touch e icone PWA derivate dal logo Pipote.
- `assets/fonts/`: font variabili WOFF2 Fraunces e Inter, con relative licenze OFL.
- `assets/videos/`: video locale della hero.
- `assets/downloads/`: menu completo in PDF.
- `legal/`: privacy policy italiana e inglese, più informativa cookie tecnica.
- `404.html`, `manifest.json`, `robots.txt`, `sitemap.xml`, `.nojekyll`: file tecnici per hosting statico.

## Avvio locale

Il sito non richiede una build. Per evitare limitazioni del protocollo `file://`, avviare un server HTTP dalla root, ad esempio:

```powershell
python -m http.server 8000
```

Aprire quindi `http://localhost:8000/`.

## Pubblicazione

Il sito è predisposto per il dominio personalizzato:

`https://pizzeriapipote.it/`

Se il dominio viene modificato in futuro, aggiornare:

- `canonical`, Open Graph, Twitter e JSON-LD in `index.html`;
- URL assoluti in `robots.txt` e `sitemap.xml`;
- questo README.

Il file `CNAME` configura il dominio personalizzato per GitHub Pages.

## Orari e stato in tempo reale

Gli orari visualizzati sono martedì–domenica, 19:00–23:30; lunedì chiuso. La funzione `isOpen()` in `script.js` calcola lo stato nel fuso `Europe/Rome`. Ogni variazione degli orari va riportata sia nell'HTML sia in JavaScript e nei dati strutturati.

## Servizi esterni e privacy

- Fraunces e Inter sono serviti localmente e non generano richieste verso Google Fonts.
- La posizione è mostrata con uno screenshot locale; Google Maps viene raggiunto solo tramite un link esterno cliccabile.
- Facebook e Instagram sono semplici link esterni.
- Non sono presenti form, strumenti di analytics o cookie proprietari nel codice attuale.
- L'hosting può conservare log tecnici secondo le proprie condizioni.

Le privacy policy italiana e inglese descrivono la configurazione tecnica corrente del sito. Ogni nuova integrazione, strumento di tracciamento o modifica dell'hosting richiede una revisione delle informative. I dati societari riportati sono: `IL MIRTILLO DI PREKA ELIFRED`, Partita IVA `04196070041`.

## Controlli prima della pubblicazione

- verificare telefono, email, indirizzo, orari e dati fiscali;
- sottoporre le informative legali all'approvazione del titolare o del consulente incaricato;
- controllare tutti i link e il PDF del menu;
- verificare pagina principale e 404 su desktop e mobile;
- aggiornare `lastmod` in `sitemap.xml` quando cambiano contenuti rilevanti.
