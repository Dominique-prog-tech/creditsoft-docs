// ── DE INSTELLINGEN VAN CREDITSOFT ───────────────────────────────────────────────────────────────────────
//
// Alles wat in de tooling naar CréditSoft zelf wijst: de poort, de proefgegevens, waar de geheimen staan,
// waar de repo staat, welke klant er gekozen wordt. Nimble en CleanOps krijgen hun eigen versie van dit
// bestand naast dezelfde machinerie.
//
// Geknipt uit aansturing.mjs op 06/09/2026, ongewijzigd.

// ── Waar de app draait en hoe de tooling erin komt ───────────────────────────────────────────────────────
export const PAKKET = {
  naam:    'CreditSoft',
  // Een ronde uit een afgeschermde kopie (eigen databank, eigen poort) of uit een worktree: CS_BASIS en CS_REPO winnen. Zonder CS_REPO
  // droeg de uitslag de sha van de hoofdmap, ook als de app uit een worktree draaide (29/09 en 27/12/2026).
  basis:   process.env.CS_BASIS ?? 'http://localhost:5345',
  repo:    process.env.CS_REPO ?? '/Users/dominique/projects/adm-creditsoft',
  // ⚠️ HET WACHTWOORD KOMT UIT USER-SECRETS, NIET UIT appsettings.Development.json. Die twee liepen op
  // 28/08/2026 uiteen, en user-secrets WINT bij het draaien van de app. De oudere scripts in deze map
  // (beelden-agenda.mjs, beelden-online-afspraken.mjs) lezen nog appsettings en melden zich dan als een
  // time-out op "waiting for locator('table')" — dat is geen trage pagina maar een mislukte aanmelding.
  // Nooit printen; enkel invullen.
  secrets: `${process.env.HOME}/.microsoft/usersecrets/511bd113-63f8-48dc-8980-fa97f73c7fe6/secrets.json`,
  cfg:     '/Users/dominique/projects/adm-creditsoft/src/Host/CreditSoft.Host.Web/appsettings.Development.json',
  // ⚠️ GEEN KALE 'demo' MEER (09/11/2026). meldAan (adm-appkit/tools/schermmachinerie) zoekt de rij met `hasText`, en dat is
  // een DEELREEKS: zodra er lokaal een omgeving `adm-demo…` bestaat (punt 27), staat die alfabetisch vóór `demo` en koos
  // de beeldronde haar — inactief, dus elk beeld toonde "Kies eerst een klant". De NAAM van de omgeving is uniek en is een gewone
  // tekst, zoals vroegere rondes gebruikten. (Een RegExp op de code werkte los, maar vond na de wissel aanbrenger → beheerder
  // binnen de ronde geen rij meer; niet verklaard.) Het gat zelf zit in de gedeelde tooling: adm-creditsoft/docs/fundering-meldingen.md, FUND-CS-001.
  tenant:  'Demo (testpartij)',
  // de zijlade-teksten van dit pakket — raakt.mjs leest hier welke schermen een helptekst dragen
  help:    '/Users/dominique/projects/adm-creditsoft/src/Host/CreditSoft.Host.Web/Help/CreditSoftHelpProvider.cs',
};

export const BASIS = PAKKET.basis;

// levert beelden op die "Nog geen taken" tonen waar er eerst iets stond.
export const ID = {
  dossier:  '00038c40-df6b-4992-83e4-13847c7a0a59',
  // dossier dát een commissieschema draagt — het vorige had er geen, en dan is er niets te tonen.
  // ⚠️ Een dossier met een ACTIEF schema. Hier stond ooit een dossier waarvan het schema op "Nog niet
  // actief" staat, en dan verschijnen de knoppen Herberekenen en Stopzetten niet — terwijl het bijschrift ze
  // wél belooft. Een schema in de verkeerde toestand toont niet de helft van het scherm.
  // ⚠️ DEMO-1089 en niet meer DEMO-1654 (31/08/2026). Reden: de generator vult sinds vandaag het JOURNAAL
  // van de eerste dossiers mét een actief commissieschema, en DEMO-1654 valt daarbuiten. Op DEMO-1654 stond
  // "Nog geen taken" terwijl beeld en film beloven dat een dossier zijn taken, notities, gesprekken en
  // mailverkeer bij elkaar draagt. De documentatie wijst dus naar data die de generator GARANDEERT, niet
  // omgekeerd. DEMO-1089 draagt: actief schema, 2 taken, 1 notitie, 2 gesprekken, 2 mails, 2 aanvragers, én
  // gevraagde documenten in ALLE DRIE de toestanden (Gevraagd / Ontvangen / In orde). Dat laatste is de
  // reden dat het DEMO-1001 niet werd: daar stond niets op "Ontvangen", en de filmscène die belooft dat je
  // "per stuk volgt of het aangeleverd is en of het al beoordeeld werd" viel op haar eigen controle.
  //
  // ⚠️ En de oude opmerking hier — "het enige met een ACTIEF schema" — was gewoon onwaar: 1832 dossiers
  // dragen er een, honderden daarvan een actief. Gemeten, niet aangenomen.
  dossierMetSchema: '903a2553-1e1d-4a9d-baab-f456bd96145c',
  // DEMO-2098 (23/11/2026) — het klantenportaal zoals "Bekijk als klant" het toont: zes gevraagde stukken in de vier toestanden die
  // een klant ziet (drie in orde, één ontvangen met een bestand, één gevraagd, één afgekeurd met de reden "Onleesbaar", niet door een
  // aanbrenger, want die weigering ziet de klant niet). Gekozen met een query op tenant_demo; valt om na een her-seed.
  dossierKlantportaal: '56d41dcf-40fc-4c46-bf99-320e3a5156f3',
  // DEMO-4885 — twee aanvragers met vijf SOORTEN leningen en lasten: huur die wegvalt, alimentatie, een
  // kredietopening, een lening op afbetaling en een overgenomen hypothecair krediet bij een niet-partnerbank;
  // Sam Cools draagt een eindejaarspremie PER JAAR. Gekozen met een query op tenant_demo (02/10/2026), ná de
  // knop "Aanvragersregels aanvullen". Valt om na een her-seed: de regels hangen aan het aanvragersnummer.
  dossierLasten: 'f2bfe95b-9020-4a33-9a17-fc1418c4a2cb',
  // DEMO-1020 (kv4, 02/10/2026) — één GEREALISEERD hypothecair contract met "Variabel 5/5/5" en een eerste
  // herziening (23/04/2031), akte 23/04/2026: vóór de vaste klok van 1 september, dus het voorstel staat er.
  // Niet DEMO-1118: daar staat het variabele contract op "Zonder gevolg", en een herziening op een krediet dat
  // niet doorging toont het verkeerde geval. Gekozen met een query op tenant_demo, ná de knop "Opvolging kredieten
  // aanvullen"; valt om na een her-seed (de variabiliteit hangt aan het contractnummer).
  dossierOpvolging: 'bc566763-9860-48e3-b8a3-f464904a9810',
  // C3 (09/11/2026): het dossier van C-1562-1, een 1/1/1-contract met voorbije herzieningen; cap, floor en begin-index uit de demostap
  // "Herziening in de demo" (AanvullenHerzieningAsync). Gekozen met een query op tenant_demo.
  dossierHerziening: 'c5b80752-69e5-46dd-a553-40dc39dfa695',
  // g6 (29/11/2026): DEMO-2580, één contract C-1581-1 (VAST, € 223.000 aan 4,49 %, akte 24/06/2026: vóór de vaste klok van 1 september).
  // Aan de demo-marktrente een herfinancieringskans (netto ± € 43.000 op 01/09). Bewust een vast contract: het gewone geval.
  // ⚠️ De eerste ronde van 29/11 faalde hier, en terecht: het blok stond in het contractvenster binnen de herzieningsvelden en
  //    verscheen dus enkel bij een VARIABEL contract. Hersteld in de app; dit recept is de proef dat het bij een vast contract staat.
  dossierHerfinanciering: '3f3ababd-e624-4a49-a76c-3875142295ec',
  // DEMO-1387 (F7 laag 3, 07/11/2026) — een lopende aankoop (Kredietaanbod getekend, nog geen akte) met kredietdoel Aankoop,
  // aankoopprijs 298.000, gevraagd krediet 238.000 en enige eigen woning ja. Zonder compromis of akte rekent de raming met
  // vandaag, dus met de vaste klok van de ronde (01/09/2026). Gekozen met een query na de knop "Opvolging, aflossingstabel,
  // raming, …"; valt om na een her-seed (de fiche en enige eigen woning hangen aan het dossiernummer).
  dossierRaming: 'a780b72b-2d6d-48be-8c35-64c131c58dad',
  // DEMO-1768 (kv5, 02/10/2026) — drie panden: twee met een eigenaar (elk een andere aanvrager) en één Samen, huur
  // bij twee, een saldo bij één. Zo toont de lijst elk geval en draagt de somregel drie bedragen. Gekozen met een
  // query na "Opvolging en patrimonium aanvullen"; valt om na een her-seed (het patrimonium hangt aan het nummer).
  dossierPatrimonium: '65fcb9bd-0a60-404a-a6dd-d9275361241e',
  // mak16: DEMO-1000 — Guy Buelens leverde het offertestuk al aan bij zijn relatiefiche (td5 'Journaal vullen').
  dossierAangeleverd: '1b174033-5caa-4f1f-981d-b336a78009f4',
  // mak3: DEMO-1002 — uitnodiging per mail, één herinnering verstuurd, de volgende gepland (td5 'Journaal vullen').
  dossierHerinnering: '52e3e3a9-b6f4-4f20-9696-a56070b01f64',
  // DEMO-1045 (k1b, 02/10/2026) — status Krediet geweigerd met de reden "Bank: quotiteit te hoog". Een dossier zónder
  // afsluitende status toont het veld niet, dus een lopend dossier bewijst niets. Gekozen met een query na "Opvolging,
  // patrimonium en redenen van afvallen aanvullen"; valt om na een her-seed (de reden hangt aan het nummer).
  dossierAfgevallen: '141a60e1-654d-413a-bfae-c70eae530b2f',
  // De dossierkop (06/11/2026): een LOPEND dossier met een verstreken uiterste datum (opschortende voorwaarden 17/08) en
  // documenten die nog niet in orde zijn, op de klok van de ronde (01/09/2026). ID.dossier staat in een afsluitende fase,
  // en daar toont de kop terecht geen termijnen.
  // ⚠️ 09/11/2026: hier stond DEMO-4294 (1edb1b88…). Sinds de demofix "het dossier volgt zijn contract" (DEMO-3587) staat dat in Afgewerkt,
  // en een afgewerkt dossier toont geen verstreken termijn of open documenten meer. Nu DEMO-1377: lopend, termijn 27/07/2026 verstreken,
  // 3 gevraagde documenten niet in orde (query op tenant_demo).
  dossierKop: 'b7f0e58b-6b6b-4f7f-89ce-caf3afcf59cf',
  // DEMO-1004 (w2, 20/10/2026) — advies met drie aanbiedingen: het aanbevolen contract (226.000, 240 maanden, 3,58 %), een
  // alternatief bij een andere bank met een hogere rente en een met een kortere looptijd; de klant volgt het advies. Gekozen
  // met een query na de knop "Opvolging, patrimonium, advies en redenen van afvallen aanvullen"; valt om na een her-seed.
  dossierAdvies: '02b9011d-19dc-4b40-9d9d-08314975c8d6',
  // DEMO-4995 — hetzelfde geval bij een FRANSTALIGE klant: het advies staat in zijn taal, dus het Franse beeld toont dit
  // dossier en niet DEMO-1004 (zie adviesInDeTaalVanHetBeeld in beelden.mjs). Zelfde query, a.needs like 'Famille%', én
  // dezelfde status als DEMO-1004 — DEMO-1148 stond op "Crédit sans suite" en toonde een reden van afvallen die het
  // Nederlandse beeld niet heeft.
  dossierAdviesFr: 'dd594988-6490-4498-92d0-1e755a042d1e',
  // 1.246.2 (27/11/2026) — de precontractuele documenten. Twee sjablonen van tenant_demo (de id's zijn willekeurig, gezaaid op 26/11:
  // ze vallen om na een her-seed) en de demotoestand uit adm-creditsoft dev/beeldronde/precontractueel-demo.sql: de voorstelling met
  // een versie 2 van Lotte Cools, de analyse SSV met een versie 2 van haar op het OUDE model (dus de gele melding "Nieuw model
  // overnemen"), en DEMO-1004/DEMO-4995 (hierboven) met de drie gemaakte documenten en een ingevulde invulpagina.
  sjabloonVoorstelling: '01a21855-122f-7874-8356-a8b074483dd4',
  sjabloonSsv: '01a218e7-d4a7-7993-b852-fea7befe47b3',
  // 1.199.0 — het advies in het AANBRENGERSPORTAAL, als aanbrenger2 (Horizon Makelaars Oostende, mag inleiden): DEMO-3418
  // (een kantoor onder hem, Nederlandstalige klant) en DEMO-4043 (zijn eigen kantoor, Franstalige klant). Gekozen met een query
  // op credit_file.advice binnen zijn tak; valt om na een her-seed.
  // 1.205.0 — de klantgegevens in het AANBRENGERSPORTAAL, als aanbrenger2: een klant op DEMO-1229, zijn eigen kantoor. De generator van
  // de demo vult burgerlijke staat, beroep en identiteitskaart niet, dus die zijn voor dit beeld met de hand gezet op tenant_demo
  // (fictief, met een rijksregisternummer dat de controle doorstaat). Valt om na een her-seed.
  // 1.208.0 — Mijn makelaars, als aanbrenger2. Horizon Makelaars Oostende draagt op tenant_demo het vinkje "rekent zelf af", en deze makelaar
  // (Demo Zuid Krediet Sint-Niklaas 61) een standaard percentage van 50 % met spreiding. Met de hand gezet: de generator doet het niet. Valt om na een her-seed.
  makelaarPortaal: '5a09da98-9e26-4bd5-94aa-9153348607c4',
  // Register betrokken personen: de fiche met een beëindigde en een lopende functie. Klaargezet door tools/register-demo.mjs.
  persoonRegister: '27965abb-555d-4384-8f4a-226b52ae0516',
  klantPortaal: 'cc0fc683-4b0f-4ba6-b386-b191ebc7e8ad',
  dossierKlantPortaal: 'e058dcbc-6a68-4dd5-8a18-6320686644a0',
  dossierAdviesPortaal: '168d73ec-1423-4765-9da2-a9e23f8dd4fd',
  dossierAdviesPortaalFr: '6b7f5acd-00ba-4a96-8c1c-d70ea3f1c23f',
  schema:   'a9b48983-8066-4209-a315-8f950e6983dd',   // het actieve schema van DEMO-1089
  // ⚠️ Een aanbrenger die AL portaaltoegang heeft. Met een aanbrenger zónder toegang toont het venster
  // "Deze aanbrenger heeft nog geen portaaltoegang" — en dan mist het beeld precies de knoppen waar de
  // handleiding naar verwijst (Nieuw tijdelijk wachtwoord, Deactiveren).
  aanbrengerMetPortaal: '05b820be-792d-4ecb-b41e-c8b00619b872',
  // Tabje Portaalaanmeldingen (CS-101, 14/12/2026): Horizon Makelaars Ieper, met een login (aanbrenger8) die de ronde NOOIT gebruikt.
  // ⚠️ Niet aanbrengerMetPortaal: als die aanbrenger meldt de generator zich bij elke ronde aan (de portaalbeelden), na de vaste klok,
  // en dan wijzigt het beeld elke ronde. De aanmeldingen hier komen uit adm-creditsoft/dev/beeldronde/portaalaanmeldingen-demo.sql
  // (control-databank, blijvend): tien in augustus 2026, vóór de klok.
  aanbrengerAanmeldingen: '48966c0a-0c71-4524-96c5-9a37570c4f63',
  relatie:  '09ee4eb1-5c32-4e3d-ade5-a0fe4fd9ded2',   // draagt bijlagen én journaal-items
  // ⚠️ Een BORDEREL-DOCUMENT, geen batch. De route /commissie/borderel/{Id} verwacht een rij uit
  // `commission.documents` (één per aanbrenger, 5.349 stuks), niet uit `commission.document_batches`
  // (de maandelijkse ronde, 24 stuks). Met een batch-id toont het scherm "Dit borderel bestaat niet (meer)"
  // — een correcte melding op een verkeerde vraag, en die kostte mij een halve meting.
  //
  // Gekozen: openstaand (niet betaald) en met commissielijnen erop, zodat het scherm alles toont wat het
  // belooft. Overleeft een her-seed niet; opnieuw kiezen met:
  //   select id from commission.documents where archived_on_utc is null and not paid
  //   order by document_date desc limit 1;
  borderel: 'c61fccbc-4d3d-45c7-a039-60a068ab9e1a',   // 2026-1554 · Horizon Makelaars Leuven 212 · € 249,62
  aanbrenger:'0447a42c-66a4-4afd-9939-80050a0b3279',
  // Tabblad Productie (26/09/2026): Horizon Makelaars Oostende, met TIEN onderliggende aanbrengers en dossiers
  // in elke fase — zo staan de schakelaar, de commissietegel en alle vier de grafieken op het beeld. Dezelfde
  // fiche als aanbrengerMetPortaal, maar om een andere reden gekozen; krijgt die ooit een andere, dan niet deze.
  aanbrengerProductie: '05b820be-792d-4ecb-b41e-c8b00619b872',
  lead:     'd87a24fd-a6aa-4d42-a412-25dbd99b45ba',
  // ⚠️ Baken Immo Aalst — de fiche die de handleiding letterlijk beschrijft (Beukenlaan 50, 1000 Brussel,
  // documenttaal Frans; nagemeten in tenant_demo). Hier stond een notariskantoor, en het beeld toonde dus
  // een ander bedrijf dan het bijschrift. Geen enkele controle merkte dat: één merkteken volstond.
  prof:     '7ebc3535-636b-4ca2-94b7-97faad46e34c',
  // ⚠️ Demetris — de enige kredietinstelling in tenant_demo die het blok Standaard commissionering ECHT
  // toont: 50 % direct en vijf geplande betalingen die samen 100 % vormen. Hier stond Credimo, dat er geen
  // heeft, terwijl het bijschrift die betalingen beschrijft. Een fiche zonder het geval leert niets.
  fin:      '5427b583-7b10-460f-83b3-c4719f4aaad9',
  // ⚠️ AXA — de verzekeraar die het bijschrift beschrijft (Zuidlaan 47, 2800 Mechelen, VZ8278). Hier stond
  // Patronale, en dat is een fiche met louter een naam: elke verzekeraar in tenant_demo stond op adres,
  // telefoon en instellingsnummer LEEG na een her-seed. Het beeld toonde dus een leeg formulier onder een
  // bijschrift vol gegevens. De gegevens staan terug op dit record; verdwijnen ze weer, dan meldt de
  // alt-controle het.
  verz:     '631dcec1-ee1d-4ae7-a5f1-797b57ca73b8',
  borderel: '000245d0-80b0-4ba8-8354-cdcb377fc5bd',
  // ── Facturatie (06/10/2026) — gemaakt door de knop "Facturatie aanvullen" (adm-creditsoft, FacturatieDemoData).
  // Valt om na een her-seed of een nieuwe beurt van die knop: kies opnieuw met
  //   select number, id from invoicing.invoices order by number;
  // F-2026-0002 en niet 0001: zij draagt de creditnota CN-2026-0001, zodat het blok Betaling en rechtzetting een
  // gecrediteerd bedrag én een link toont. Een factuur zonder creditnota toont daar enkel nullen.
  factuur:        '6dca90ba-4bbf-4f66-a9a5-bfffb6db6b97',   // F-2026-0002 · Bernard Antoine · DEMO-1001
  factuurMail:    'bd33e79f-13e2-4173-adea-faf433a74938',   // F-2026-0001 · Guy Buelens · DEMO-1000
  // Het klad op DEMO-1003: "Uw referentie" leeg, dus de hint toont het dossiernummer — precies wat het bijschrift zegt.
  factuurKlad:    'f3417517-947d-407f-9a7f-f99e3ccf4238',
  // DEMO-1001: charter én een factuur én een creditnota, zodat het tabblad Facturen alles toont.
  dossierFacturen:'756b26d7-053b-4f7a-bcc8-4beeb2555d8d',
};
