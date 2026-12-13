# Sprint by Roberto Spirlì – sito web

Istruzioni di progetto per Claude Code. Leggile tutte prima di scrivere codice.

## Il cliente in breve

Roberto Spirlì, progettista meccanico con oltre 20 anni di esperienza, avvia un'attività propria: progetta e realizza componenti meccanici su misura, anche in stampa 3D. Lavora con tutta Italia, a distanza, spedendo i pezzi.

- **Servizi (solo questi, sono confermati):** ricambi fuori produzione o difficili da reperire; prototipi funzionali; attrezzature, dime, supporti e utensili; piccole serie; progettazione o modifica di componenti.
- **Servizio complementare (confermato da Roberto, dicembre 2026):** accompagnamento alla stampa 3D per chi vuole introdurla nella propria attività (fattibilità, progetto o adattamento del componente, primi prototipi, scelta di tecnologia, macchina e materiali). È un'estensione dell'offerta, non il centro del brand: niente "scuola" o "corsi", niente consulenza per vendere stampanti. Sta in /servizi#accompagnamento, non nella lista principale della Home.
- **Posizionamento (documento di Roberto):** Sprint progetta e realizza soluzioni meccaniche su misura. La stampa 3D è uno degli strumenti. La competenza progettuale è il valore.
- **Nome:** SP di Spirlì + PRINT; richiama anche rapidità, concretezza ed efficienza.
- **Da NON mettere nel sito finché Roberto non conferma:** scansione 3D, lavorazioni CNC tramite partner, ritiro o consegna di persona, consegna del solo file CAD.
- **Clienti:** aziende, uffici tecnici, manutentori, automazione, artigiani, studi tecnici. In secondo piano privati con esigenze concrete.
- **Il cliente può partire da:** un problema, il pezzo rotto o un campione, un disegno o uno schizzo, un file 3D.
- **Differenza:** prima si progetta, poi si stampa. Il valore è la soluzione tecnica, non la macchina.
- **Payoff:** "Dal problema al pezzo." — sempre con il punto finale.

## Obiettivo del sito

Un solo compito: trasformare chi ha un pezzo che manca, si rompe o va inventato in una **richiesta di preventivo con foto, misure e uso del pezzo**. Ogni pagina porta al form "Richiedi un preventivo". Niente preventivatore automatico.

## Riferimento visivo

`riferimenti/homepage-animata.html` è la homepage approvata (direzione "B2 · Viola in movimento", fatta in Claude Design). Aprila nel browser: layout, testi, colori e animazioni vanno riprodotti fedelmente. È un riferimento, non codice di produzione: va riscritto in componenti puliti, accessibili e veloci.

`riferimenti/Brand_Book_Sprint.pdf` è il manuale del marchio. Le regole sotto ne sono la sintesi.

## Brand: regole che non si toccano

**Colori**

| Nome | HEX | Uso |
|---|---|---|
| Viola Sprint | #4A24B0 | colore principale |
| Giallo segnale | #F2B300 | accento, CTA su fondo scuro |
| Grafite | #1E1F21 | testi, fondi scuri neutri |
| Carta | #F5F2EB | fondo chiaro caldo |
| Lavanda | #EDE9FA | fondo chiaro di marca |
| Viola notte | #2B1470 | fondi scuri, titoli |
| Acciaio | #5F6368 | testi secondari su chiaro |
| Testo su chiaro | #4A4560 | corpo testo |
| Testo morbido su scuro | #C9C0EE / #DCD5F5 | testi secondari su viola |

- Mai testo giallo su fondo chiaro. Mai viola su grafite o su viola notte (contrasto 1,5–1,7).
- Bottoni e link: contrasto almeno 4,5:1 (WCAG 2.2 AA).
- Le luci "LED" usano solo viola, lavanda e giallo. Niente neon, niente gradienti decorativi fuori palette, niente effetti metallici.

**Tipografia:** Archivo Black per i titoli, Inter (400, 600, 700) per i testi. Fallback Arial Black / Arial. Font self-hosted (non dal CDN di Google, anche per il GDPR).

**Logo:** in `assets/logo/`.
- `logo_*` = logo con la firma "by Roberto Spirlì": solo sopra i 600 px di larghezza.
- `logo_sf_*` = logo senza firma: header, footer e ovunque sia più piccolo di 600 px. Accanto va scritto "Roberto Spirlì" come testo.
- Versioni: `positivo` (fondi chiari), `negativo` (fondo viola), `violanotte` (fondo viola notte), `grafite` (fondo grafite).
- `monogramma_positivo.svg` e `monogramma_bianco.svg`: favicon, icona app, avatar. Mai accanto al logo sulla stessa superficie.
- Non deformare, ruotare, ricolorare o aggiungere ombre al logo.

**Tono di voce:** dare del **Lei**, frasi brevi, numeri e unità di misura veri, niente superlativi ("leader", "innovativo", "a 360°"), niente "passione" o "creatività" generiche. Onesto sui limiti.

**Mai inventare dati.** Tutto ciò che nei testi è tra parentesi quadre (`[tempo]`, `[dimensione massima]`, `[telefono]`, P.IVA…) resta un segnaposto evidente finché Roberto non lo fornisce. Niente recensioni, numeri, clienti o casi studio inventati.

## Pagine

| Pagina | URL | Note |
|---|---|---|
| Home | / | come il riferimento |
| Servizi | /servizi | una pagina, 5 sezioni con ancore: #ricambi, #prototipi, #attrezzature, #piccole-serie, #progettazione. Schema per sezione: problema con le parole del cliente, cosa fa Roberto, da cosa può partire, cosa riceve, un limite onesto, CTA al form con il servizio preselezionato |
| Chi è Roberto | /roberto-spirli | foto vera, 20+ anni, perché ha avviato Sprint, i 4 valori con la prova, il significato del nome |
| Richiedi un preventivo | /preventivo | form in 4 passaggi (sotto) |
| FAQ | /domande-frequenti | domande in fondo a questo file; dati strutturati FAQPage |
| Riservatezza dei file | /riservatezza | uso e conservazione dei file, NDA scaricabile (PDF segnaposto) |
| Grazie | /grazie | conferma, cosa succede ora, WhatsApp per altre foto; `noindex` |
| Privacy policy | /privacy | testo legale fornito da un professionista o da un servizio tipo iubenda: crea la pagina con un segnaposto, non scrivere il testo legale |
| Cookie policy | /cookie | come sopra |
| Note legali | /note-legali | ragione sociale, P.IVA, sede, contatti (segnaposto) |
| 404 | – | link a Home e al preventivo |

Menu: Servizi · Come lavoro (ancora in Home) · Chi è Roberto · FAQ · pulsante "Richiedi un preventivo" sempre visibile, anche su mobile. Footer: tutte le pagine, contatti, link legali, "Gestisci i cookie".

## Il form "Richiedi un preventivo"

Quattro passaggi con barra di avanzamento. Le quattro card "Da dove parte?" della Home aprono il form già sul passaggio giusto con `/preventivo?da=problema|pezzo|disegno|file`. Le CTA delle sezioni servizi passano `?servizio=ricambi` ecc.

1. **Da dove parte** (obbligatorio, un clic): Ho solo un problema · Ho il pezzo o un campione · Ho un disegno o uno schizzo · Ho già un file 3D.
2. **Il pezzo:** descrizione del problema (obbligatoria); a cosa serve e dove lavora (carico, temperatura, olio, esterno); quantità: 1 · 2–10 · 11–50 · oltre 50 (obbligatoria); entro quando serve (facoltativo).
3. **Foto e file** (facoltativo): caricamento multiplo con trascinamento; JPG, PNG, HEIC, PDF, DXF, DWG, STEP/STP, STL, 3MF, IGES, ZIP. Testo guida: "Foto da più lati, con un metro o un calibro accanto". Campo per link WeTransfer/Drive per file grandi.
4. **Contatti:** nome e cognome, email (obbligatori); azienda, telefono (facoltativi); come preferisce essere ricontattato (email, telefono, WhatsApp); casella "Vorrei firmare un accordo di riservatezza prima di inviare i file".

- Consenso privacy: casella obbligatoria, **non pre-spuntata**, con link a /privacy. Nessun consenso marketing.
- Accanto al pulsante di invio: risposta entro [tempo]; file riservati, usati solo per questo preventivo; preventivo gratuito e senza impegno.
- Dopo l'invio: redirect a /grazie ed email di conferma con riepilogo.
- Validazione chiara e accessibile, errori accanto al campo, nessun dato perso se si torna indietro di un passaggio.
- **Il backend del form va scelto con Simone prima di implementarlo** (vedi "Domande aperte"): limiti di dimensione dei file, costi e conservazione dei dati dipendono dal servizio.

Sempre visibili, come scorciatoie: pulsante WhatsApp "Mandi una foto del pezzo" (`https://wa.me/39…`, numero segnaposto) e telefono cliccabile.

## Animazioni

Il sito deve sembrare progettato da un designer UX/UI senior: fluido, sempre in movimento, ma leggero. Riproduci quelle del riferimento:

- **Hero:** pavimento a quadretti in prospettiva che scorre verso chi guarda; tre luci LED sfocate che si muovono lentamente; una linea luminosa che attraversa lo schermo; titolo che entra riga per riga; pulsante principale che pulsa.
- **Cubo 3D** del logo (tetto giallo, facce viola a strisce bianche che salgono come strati di stampa) che ruota, con l'ugello sopra e la quota che si disegna. Le facce hanno `backface-visibility: hidden`: senza, in Chrome una faccia posteriore passa davanti al tetto.
- **Due nastri** sotto l'hero che scorrono in direzioni opposte (servizi su giallo, garanzie su grafite).
- **Card "Da dove parte?"** con bordo LED che gira (conic-gradient + `@property`), icone che fluttuano, sollevamento all'hover.
- **Disegno tecnico** della staffa che si traccia e si cancella in loop (stroke-dashoffset), crocino giallo che ruota.
- **Servizi:** scritta "Servizi" gigante solo contorno che scorre dietro la lista; righe che si riempiono da sinistra all'hover.
- **Come lavoro:** ugello che percorre la linea e la riempie di giallo; passaggi 1-2-3 che si accendono in sequenza.
- **Ingresso delle sezioni allo scroll**, cornice LED sul ritratto di Roberto, etichette che fluttuano, bande oblique a 30° che scorrono nel footer.

Regole tecniche:
- Anima solo `transform` e `opacity` (e `background-position` dove serve). Niente librerie pesanti: CSS prima di tutto; JavaScript solo dove serve (IntersectionObserver).
- **Metti in pausa le animazioni fuori schermo** (`animation-play-state: paused` con IntersectionObserver) per non consumare CPU e batteria.
- Le animazioni di ingresso allo scroll usano `animation-timeline: view()` con fallback IntersectionObserver per i browser che non lo supportano. Il contenuto deve essere visibile anche senza JavaScript.
- `prefers-reduced-motion: reduce` = tutto fermo. Obbligatorio.
- Su mobile riduci: niente cubo 3D a piena dimensione se rallenta, meno luci, nastri più lenti.
- Titolo hero: deve stare su 2 righe da desktop ("Dal problema / al pezzo.") — nel riferimento a 1440 px va su 3: usa una `clamp()` più adatta.

## Tecnica

- **Stack consigliato:** sito statico (Astro, oppure HTML/CSS/JS senza framework se Simone preferisce), componenti riutilizzabili per header, footer, card, sezioni, form. Proponi lo stack a Simone prima di partire.
- **Hosting:** budget contenuto e niente costi ricorrenti inutili (richiesta del cliente). Valuta un hosting statico che gestisca anche il form con allegati, oppure un servizio form esterno. Simone conosce GitHub Pages, ma GitHub Pages da solo non riceve form.
- **Performance:** immagini AVIF/WebP con dimensioni esplicite, lazy loading, font self-hosted con `font-display: swap`, CSS critico. Obiettivo: Lighthouse sopra 90 in tutte le categorie su mobile.
- **Accessibilità:** WCAG 2.2 AA, focus visibile, navigazione da tastiera, `aria-label` sui pulsanti solo icona, testo alternativo sulle immagini, SVG decorativi `aria-hidden`.
- **Responsive:** da 360 px a 1920 px. Le griglie diventano una colonna sotto i 960 px.

## SEO

| Pagina | Title |
|---|---|
| Home | Componenti meccanici su misura e stampa 3D \| Sprint by Roberto Spirlì |
| Servizi #ricambi | Ricambi fuori produzione progettati e stampati in 3D \| Sprint |
| Servizi #prototipi | Prototipi funzionali e prototipazione rapida \| Sprint |
| Servizi #progettazione | Progettazione meccanica su misura, dal problema al pezzo \| Sprint |
| Chi è Roberto | Roberto Spirlì, progettista meccanico da oltre 20 anni \| Sprint |
| Preventivo | Richieda un preventivo: foto, disegno o file \| Sprint |

- Un solo H1 per pagina; meta description scritte a mano; URL in italiano senza accenti.
- Dati strutturati JSON-LD: `ProfessionalService` (nome, area servita Italia, contatti segnaposto) e `FAQPage`.
- `sitemap.xml`, `robots.txt`, canonical, Open Graph con un'immagine 1200×630 nei colori del brand.
- Keyword con più ricerche (Semrush, dic. 2026): prototipazione rapida (590/mese), progettazione meccanica (390), stampa 3d torino (320, solo se la sede in provincia di Torino è confermata), preventivo stampa 3d (320), studio di progettazione meccanica (260). Le keyword sui ricambi hanno pochi volumi ma clienti molto motivati.
- Nessuna pagina città in serie.

## Misurazione e GDPR

- Strumento di statistica da scegliere con Simone: Google Analytics 4 (richiede banner di consenso) oppure uno strumento senza cookie.
- Eventi: clic su "Richiedi un preventivo" (con posizione), scelta del percorso al passaggio 1, abbandono per passaggio del form, invio completato, clic su WhatsApp, clic sul telefono, download NDA.
- Banner cookie solo se servono cookie non tecnici: "Accetta" e "Rifiuta" con lo stesso peso, niente pre-spunte, link "Gestisci i cookie" nel footer. Nessuno script di terze parti prima del consenso.

## FAQ (testi base)

- Il pezzo stampato sarà resistente quanto l'originale? → Valuto carico e temperatura prima e scelgo il materiale. Se non basta, lo scrivo nel preventivo.
- Come sceglie il materiale? → [da Roberto]
- Non ho il disegno: si può fare lo stesso? → Sì: dal pezzo, da foto con le misure o anche solo dal problema.
- Il mio file è realizzabile? → Lo controllo prima di stampare: geometria, materiale, uso.
- Quanto costa e in quanto tempo arriva? → [fasce indicative da Roberto]
- Fa anche un solo pezzo? → Sì, il pezzo singolo è il lavoro più frequente.
- Lavora con tutta Italia? → Sì: file e foto online, pezzo con spedizione tracciata.
- I miei disegni restano riservati? → Sì, usati solo per il suo pezzo. NDA su richiesta.
- Il file CAD resta mio? → [da confermare con Roberto]
- Si può copiare un ricambio fuori produzione? → [testo da far controllare a un legale: niente marchi, niente componenti di sicurezza]
- Quando la stampa 3D non è la soluzione giusta? → Quando carico, temperatura o normative lo escludono: glielo dico prima del preventivo.

## Domande aperte (chiedile a Simone, non deciderle da solo)

1. Stack (Astro o HTML puro) e hosting.
2. Servizio per il form con allegati e limite di dimensione dei file.
3. Strumento di statistica.
4. Dominio (prima scelta `sprintspirli.it`, da verificare) ed email su dominio proprio.
5. Dati di Roberto: tempo di risposta, limiti tecnici, materiali, fasce di prezzo, sede, P.IVA, telefono, foto, primi casi studio.

## Come lavorare

- Parti dalla Home, fedele al riferimento, poi il form, poi le altre pagine.
- Mostra il risultato nel browser e fai controllare a Simone ogni pagina prima di passare alla successiva.
- Commit piccoli e descritti in italiano. Non pubblicare online senza conferma di Simone.
