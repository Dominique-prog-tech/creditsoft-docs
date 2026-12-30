// ── De beeldgenerator voor de handleiding ────────────────────────────────────────────────────────────────
//
// ⚠️ WAAROM DIT BESTAND ER IS. Tot 28/08/2026 stonden er losse scripts per onderwerp
// (beelden-agenda.mjs, beelden-online-afspraken.mjs) en was er GEEN manier om alles te hernemen. De regel
// zegt nochtans: herneem ze ALLEMAAL, want de zijbalk staat op elk beeld — verandert daar iets, dan is elk
// beeld verouderd. Op 28/08 verdween het menu-item "Home" en waren alle 175 in één klap achterhaald.
//
// ⚠️ HIJ MELDT WAT HIJ NIET KON SCHIETEN. Een generator die stilletjes overslaat, laat een halve ronde
// lezen als een volledige — en dat is precies de fout die deze hele doorlichting steeds weer opleverde.
//
// Gebruik:
//   node tools/beelden.mjs              alles, NL en FR
//   node tools/beelden.mjs relaties     enkel de namen die "relaties" bevatten
//
// Beelden komen ALTIJD uit tenant_demo — kredietunie en hypotheekwereld dragen echte klantnamen en deze
// handleiding staat publiek.
import { readFileSync, existsSync, readdirSync, writeFileSync } from 'node:fs';
import { chromium } from '/Users/dominique/projects/adm-creditsoft/src/Host/CreditSoft.Host.Web/bin/Debug/net10.0/.playwright/package/index.mjs';
// ⚠️ DE GEDEELDE KERN. De beslissingen die niets met een browser te maken hebben — de alt-controle, de
// vormgrendel, de schermbesluiten en de verantwoording — wonen sinds 29/08/2026 in adm-appkit, zodat
// CleanOps en Nimble ze niet opnieuw moeten leren. De aansturing (SCHOTEN, VERWACHT, de recepten) blijft
// hier, want die hangt aan onze eigen routes.
import { NIET_SCHERMTEKST_BASIS, ontbrekendeTermen, pngMaat, vormBesluit, schermBesluit, verantwoording }
  from '/Users/dominique/projects/adm-appkit/tools/beeldgenerator/kern.mjs';

import { BASIS, ID, SECRETS, gebruiker, wachtwoord, meldAan, appToestand } from './aansturing.mjs';
// De map waarin DIT script staat, niet de hoofdmap: vanuit een worktree schreef een ronde anders over de beelden van de hoofdmap.
const DOCS = new URL('../docs', import.meta.url).pathname;
const UIT = `${DOCS}/images`;
const BREED = 1700, HOOG = 900;

// ⚠️ DE VORM PER BEELD. De bestaande beelden zijn NIET één formaat: ze dragen elf vensterbreedtes, elf hoogtes
// en acht ELEMENTschoten (een dialoogvenster, het linkermenu, de bovenbalk). Dat is
// gekozen werk — 2000 breed waar de kolommen anders niet passen, 560×246 omdat dat precies één venster is.
// Op 29/08/2026 heeft een versie zonder deze tabel 162 beelden vervangen door volledige schermafdrukken op
// één formaat. Die tabel is AFGELEID uit de bestaande bestanden (tools/beeldvorm.json), niet verzonnen.
const VORM = JSON.parse(readFileSync(new URL('./beeldvorm.json', import.meta.url), 'utf8'));

// ⏭️ MEENEMEN BIJ DE VOLGENDE BEELDRONDE (afgesproken 29/08/2026). De Nimble-sessie doet dit beter en
// het is de moeite: zij houden GEEN afgeleide tabel bij maar lezen de bestaande PNG-header rechtstreeks
// op het moment dat ze het venster zetten.
//
// Waarom dat beter is: dan lezen het venster én de vormgrendel HETZELFDE bestand, en kunnen ze per
// definitie niet van mening verschillen. Onze tabel kan dat wel — en heeft dat gedaan. Ik leidde hem af
// uit de Nederlandse bestanden en liet Frans meeliften; vier Franse pagina's staan op een andere hoogte
// ("Institutions de crédit" is langer dan "Kredietinstellingen") en werden dus verkeerd geschreven. De
// grendel ving het, maar dat is reparatie en geen preventie. Eén bron minder die kan verouderen.
//
// ⚠️ Wat NIET afleidbaar is en dus een tabel blijft: de acht ELEMENTschoten. Een selector als
// `header.topbar` of `aside.sidebar` valt uit geen enkele PNG te lezen. Na de verbouwing draagt
// beeldvorm.json dus alleen nog die acht, en niet meer 88 maten.
//
// ⏭️ EN METEEN DIT ERBIJ, want het is bijna gratis: MELDEN WELK BEELD NERGENS GEBRUIKT WORDT. Onze
// verantwoording kijkt van de schijf naar de uitslaglijsten; wat ze niet ziet, is een beeld dat keurig
// geschoten wordt maar in GEEN ENKELE handleidingpagina staat. De Nimble-sessie vond er zo één (een
// scherm dat nog achter de beta-gate zit) en bij ons zou dat even onzichtbaar zijn.
//
// De gegevens liggen er al: ALT wordt opgebouwd door de markdown af te zoeken op
// ![alt](../images/naam.png). Een bestand op schijf zonder ALT-entry staat dus nergens. Dat is een
// vergelijking en een rapportregel, geen nieuw mechanisme.

// ⚠️ WELK ACCOUNT. Vier portaalbeelden zijn op 29/08/2026 vervangen door een "Geen toegang"-scherm omdat de
// generator als `admin` was aangemeld — en dat account is geen aanbrenger. Het weigerscherm werd netjes
// afgedrukt en over het echte beeld gezet. Een schot verklaart nu welk account het nodig heeft; wie er geen
// opgeeft, krijgt de beheerder.
const AANBRENGER_PORTAAL = ['portaal-overzicht', 'portaal-op-te-volgen', 'portaal-dossiers', 'portaal-commissies',
                            'portaal-documenten', 'portaal-dossier-detail',
                            'portaal-aangebracht', 'portaal-klant-aanbrengen', 'portaal-nieuwe-klant', 'portaal-advies',
                            'portaal-klantgegevens', 'portaal-makelaars', 'portaal-makelaar-fiche', 'portaal-profiel'];

// ⚠️ MET DE HAND UITGESNEDEN. Deze twee beelden tonen een stuk scherm dat geen enkel element is:
// rapporten-voorbeeld is één blad uit een gerenderd rapport, kantoorprofiel-vragenlijst een uitsnede
// dwars door de editor en het voorbeeldpaneel heen. Er ís geen recept. De generator laat ze staan en
// ZEGT dat — een beeld dat niemand kan hernemen, hoort geen stille faler te zijn.
const HANDWERK = { 'rapporten-voorbeeld': 'één blad uit een gerenderd rapport, met de hand uitgesneden',
                   // Een pdf, geen scherm: de browser toont ze in zijn eigen viewer, en die schiet deze generator niet.
                   // Gemaakt met `sips` uit de bewaarde pdf van F-2026-0001 (NL) en F-2026-0003 (FR) in tenant_demo.
                   'factuur-pdf': 'de pdf van een demofactuur, met sips omgezet naar png (NL: F-2026-0001, FR: F-2026-0003)',
                   // Het afschrift van het advies (1.196.0: "Kredietvergelijking"). Gemaakt met "+ Afschrift maken" op
                   // DEMO-1025 (NL) en DEMO-1086 (FR) in tenant_demo — NIET op de dossiers van de adviesbeelden, want die
                   // tonen "nog geen afschrift". Eerste blad met pdftoppm -r 150, onderaan uitgesneden tot de inhoud + 40 px.
                   'advies-afschrift': 'de pdf van een demo-kredietvergelijking, pdftoppm -r 150 + uitsnede (NL: DEMO-1025, FR: DEMO-1086)',
                 };
// ⚠️ kantoorprofiel-vragenlijst stond hier tot 24/09/2026 als handwerk, en daardoor kon niemand het hernemen:
// het beeld bleef op 22/08 staan terwijl het scherm een veld bijkreeg, en een Franse versie kwam er nooit. Het
// heeft nu een recept (zie SCHOTEN). Wat het in de weg zat, was niet de uitsnede maar het scherm zelf: dat was
// een maand lang statisch en liet geen vraag toevoegen (adm-creditsoft, Kantoorprofiel.razor, 24/09).

// ⚠️ BEELDEN UIT EEN ANDERE BRON (23/09/2026). De schermen van de mobiele app komen niet uit deze webapp maar
// uit adm-creditsoft-flutter: store/schermafbeeldingen/ios-{nl,fr}, gemaakt door test/winkel/winkel_test.dart
// en hier verkleind tot 600 px breed. Deze generator KAN ze niet schieten. Ze in ZONDER_RECEPT zetten zou
// liegen ("het recept moet nog komen"), en ze nergens zetten maakte ze "stil overgeslagen" — en dát zette
// op 23/09 de strengere controle hieronder uit, want die draait enkel als er niets vergeten is.
// Wijzigt de app, dan komen de nieuwe schermen uit de Flutter-repo — niet uit een beeldronde hier.
const ANDERE_BRON = Object.fromEntries(
  ['app-home', 'app-stukken', 'app-fiche', 'app-fotograferen', 'app-aanbrengen']
    .map(n => [n, 'mobiele app — uit adm-creditsoft-flutter/store/schermafbeeldingen/ios-{nl,fr}']));

// ⚠️ BEELDEN DIE ALTIJD WISSELEN, en waarom dat geen fout is om te repareren.
// Deze worden WEL geschreven — ze zijn geldig — maar twee identieke rondes leveren er nooit hetzelfde
// beeld voor. Zonder deze lijst gaat een volgende ronde er opnieuw uren op jagen, precies zoals op
// 02/09/2026 gebeurd is: van de 10 wisselende beelden waren er 8 een echte fout (de nu-lijn) en 2 dit.
// ⚠️ Een beeld hier zetten is een BESLISSING, geen opruiming. De vraag is: kan dit beeld PRINCIPIEEL
// stilstaan? Zo ja, hoort het hier niet en moet de oorzaak weg.
const WISSELT_ALTIJD = {
  'actielogboek': 'de generator meldt zich aan om te kunnen schieten, en dát staat bovenaan in het '
    + 'actielogboek — drie verse regels per ronde. Het beeld kan niet stilstaan zolang het zichzelf meet.',
};

// Vaste proefgegevens uit tenant_demo. ⚠️ Kies op INHOUD, niet op aantal: een fiche met een leeg journaal
// ⚠️ Vaste proefgegevens uit tenant_demo — zie tools/aansturing.mjs (ID).

// naam → route. Alles wat een `na` draagt, vraagt een handeling ná het laden.
// w2 (20/10/2026): het advies staat in de taal van de KLANT (DemoAdvies.cs) — een Nederlandstalige klant heeft een Nederlands
// advies. Het Franse beeld opent daarom een ANDER dossier, van een Franstalige klant. Eerst probeerde het recept de teksten
// in het Frans in te typen: dan zag de pagina onbewaarde wijzigingen en stond de afschriftknop grijs — een andere toestand
// dan in het Nederlandse beeld.
async function adviesInDeTaalVanHetBeeld(p) {
  if (!(await p.getByText(/^(Bewaren|Enregistrer)$/).first().innerText()).startsWith('Enregistrer')) return;
  await p.goto(p.url().replace(ID.dossierAdvies, ID.dossierAdviesFr), { waitUntil: 'networkidle' });
  if (!p.url().includes(ID.dossierAdviesFr)) throw new Error(`het Franse beeld hoort op ${ID.dossierAdviesFr} te staan, niet op ${p.url()}`);
  await p.waitForTimeout(2500);
}

// De taal van het scherm, aan het menu-item Platformbeheer (Program.cs: NavItem "Platformbeheer", "Administration"). De cultuurcookie is
// HttpOnly, dus niet leesbaar. Geen terugval: een onbekende tekst laat het recept falen in plaats van stil het Nederlandse te kiezen.
async function schermTaal(p) {
  const t = (await p.locator('a[href="administration"]').first().innerText({ timeout: 15000 })).trim();
  if (t === 'Platformbeheer') return 'nl';
  if (t === 'Administration') return 'fr';
  throw new Error(`de taal van het scherm is niet te herkennen aan het menu-item "${t}"`);
}

// Een rij van een AdmGrid openen. De RijLink is een anker met target=_blank: een klik opent een tabblad dat het schot niet
// ziet. Daarom de href van de rij die het merkteken draagt, en er in DIT tabblad naartoe. Geen rij = luid falen.
// ⚠️ De dossierkop is inklapbaar, en die keuze volgt de GEBRUIKER (IAdmUserPreferences). De ronde meldt aan als admin;
//    staat de kop bij hem ingeklapt, dan erft elk dossierbeeld dat (zoals pref_size=compact op 06/11/2026 de hele ronde
//    compact maakte). Daarom: open hem als hij dicht staat. Dat bewaart "open" voor admin, en dat is de standaard.
async function kopOpen(p) {
  const knop = p.locator('.cf-kop-knop').first();
  await knop.waitFor({ timeout: 15000 });
  if (await knop.getAttribute('aria-expanded') === 'false') { await knop.click(); await p.waitForTimeout(800); }
  if (await knop.getAttribute('aria-expanded') !== 'true') throw new Error('de dossierkop gaat niet open');
}
// Kredietdossiers toont de lijst of het bord, naar de bewaarde keuze van de gebruiker (L4a). De wisselknop draagt data-weergave
// met het doel ("bord" op de lijst, "lijst" op het bord), dus taalneutraal. Na de klik moet de ANDERE knop er staan, anders faalt het.
async function naarWeergave(p, doel) {
  const ander = doel === 'bord' ? 'lijst' : 'bord';
  const knop = p.locator(`[data-weergave="${doel}"]`);
  if (await knop.count()) { await knop.first().click(); await p.waitForTimeout(2500); }
  await p.locator(`[data-weergave="${ander}"]`).first().waitFor({ timeout: 15000 });
}
async function naarRij(p, merkteken) {
  const rij = p.locator('tr').filter({ hasText: merkteken }).first();
  await rij.waitFor({ timeout: 15000 });
  const href = await rij.locator('a[href^="/"]').first().getAttribute('href');
  if (!href) throw new Error(`de rij met ${merkteken} heeft geen link`);
  await p.goto(BASIS + href, { waitUntil: 'networkidle' });
  await p.waitForTimeout(3000);
}
// Het LAATSTE blok dat een bijschrift belooft, moet VOLLEDIG in beeld staan (06/12/2026). De bijschriftcontrole leest innerText, en
// die bevat ook wat onder de rand van een vak staat dat binnenin scrolt: zo stonden aanbrengers-fiche, kredietinstellingen-fiche en
// beheersignalen maandenlang onder een bijschrift dat meer beloofde dan het beeld toonde, met een groene controle erboven. Meet de
// kaart rond de kop tegen het venster, tegen haar scrollende ouder en tegen de knoppenbalk van de fiche (die plakt en dekt af).
async function blokInBeeld(p, kop, wat) {
  const uitslag = await p.evaluate(bron => {
    const re = new RegExp(bron);
    const h = [...document.querySelectorAll('main h1,main h2,main h3,main h4,main h5,main h6')]
      .find(e => e.offsetParent && re.test((e.textContent || '').trim()));
    if (!h) return 'geen kop';
    const kaart = h.closest('.adm-card, .card');
    if (!kaart) return 'geen kaart rond de kop';
    const r = kaart.getBoundingClientRect();
    let rand = window.innerHeight, ouder = kaart.parentElement;
    while (ouder && !/(auto|scroll)/.test(getComputedStyle(ouder).overflowY)) ouder = ouder.parentElement;
    if (ouder) rand = Math.min(rand, ouder.getBoundingClientRect().bottom);
    const balk = document.querySelector('.adm-fiche-acties');
    if (balk && balk.offsetParent) rand = Math.min(rand, balk.getBoundingClientRect().top);
    return r.bottom <= rand + 1 ? 'ok' : `${Math.ceil(r.bottom - rand)} px onder de rand`;
  }, kop.source);
  if (uitslag !== 'ok') throw new Error(`${wat} staat niet volledig in beeld: ${uitslag}`);
}

const SCHOTEN = [
  // ── lijstschermen ──
  ['aanbrengers-lijst',            '/contributors'],
  ['relaties-lijst',               '/crm/relaties'],
  ['leads-lijst',                  '/crm/leads'],
  ['professionals-lijst',          '/crm/professionals'],
  ['groepen-lijst',                '/crm/groepen'],
  // ── L4b (10/11/2026, 1.225.0): het bord van Kredietdossiers ──
  // ⚠️ LIJST OF BORD IS EEN VOORKEUR VAN DE GEBRUIKER, en die staat in de databank (credit_files_bord), niet in localStorage: de
  //    lege browseropslag per beeld wist ze NIET. Dit recept zet admin op het bord; de twee lijstrecepten hieronder zetten hem
  //    eerst terug (naarWeergave 'lijst'). Daarom staat dit beeld VÓÓR kredietdossiers-lijst: na de Franse doorgang staat admin
  //    weer op de lijst, en de film kredietdossiers-basis opent de lijst. ⚠️ Een gefilterde ronde met enkel dit beeld laat admin
  //    op het bord staan: neem dan kredietdossiers-lijst mee in het filter.
  // ⚠️ De demo moet het DOSSIER volgen (Platformbeheer → Dashboard-fases → Het bord). Staat ze op contract of nog op niets, dan
  //    faalt het recept luid: het bijschrift beschrijft fases en dossierstatussen, niet de vraag "Wat volgt het bord?".
  ['kredietdossiers-bord',         '/credit-files', async p => {
      await naarWeergave(p, 'bord');
      const bord = p.locator('.cs-bord');
      await bord.waitFor({ timeout: 15000 });
      await p.locator('.cs-bord-kaart').first().waitFor({ timeout: 20000 });
      const volgt = await bord.getAttribute('data-bord');
      if (volgt !== 'dossier') throw new Error(`het bord volgt "${volgt}", niet het dossier — kies "dossier" op Dashboard-fases in tenant_demo`);
      // De belofte is "kolommen met kaarten": tel ze in de DOM, niet in tekst (een kolomkop staat er ook boven een lege kolom).
      const gevuld = await p.locator('.cs-bord-kolom').evaluateAll(ks => ks.filter(k => k.querySelector('.cs-bord-kaart')).length);
      if (gevuld < 3) throw new Error(`maar ${gevuld} kolom(men) met kaarten op het bord; het bijschrift belooft er meer`);
      await p.waitForTimeout(1200);
  }],
  ['kredietdossiers-lijst',        '/credit-files', async p => { await naarWeergave(p, 'lijst'); }],
  ['kredietinstellingen-lijst',    '/credit/financial-institutions'],
  ['verzekeraars-lijst',           '/credit/insurance-institutions'],
  ['verzekeringen-lijst',          '/insurance-contracts'],
  ['contractenoverzicht-lijst',    '/contracts'],
  ['globaal-overzicht-lijst',      '/credit-files/overview'],
  ['schattingen-lijst',            '/credit-files/appraisals'],
  // Sinds 1.250.0 gaat het paneel enkel open met een klik, niet meer vanzelf bij de eerste rij.
  ['documenten-valideren',         '/krediet/documenten-valideren', async p => {
      await p.locator('.dv-cel').nth(2).click({ timeout: 20000 });
      await p.locator('.dv-lade-open').first().waitFor({ timeout: 10000 });
      await p.locator('button', { hasText: /Goedkeuren|Approuver/ }).first().waitFor({ timeout: 10000 });
      await p.waitForTimeout(1200);
  }],
  ['documentbibliotheek',          '/document-library'],
  ['taken-overzicht',              '/taken'],
  ['notities-lijst',               '/notities'],   // mak12
  ['opvolging-na-akte',            '/krediet/opvolging-na-akte'],
  // g6 (29/11/2026): de herfinancieringskansen, de grootste besparing eerst (de lijst sorteert zelf).
  ['herfinanciering-lijst',        '/krediet/herfinanciering', async p => {
      await p.locator('.dxbl-grid-table tbody tr td').first().waitFor({ timeout: 20000 });
      await p.waitForTimeout(1500);
  }],   // mak6 — vraagt td12 in de demo (status + instelling)
  // ── mak13 (02/10/2026): dossiers in bulk overdragen ──
  // Filter op een eigenaar, de pagina aanvinken, Overdragen… en een collega kiezen: pas dán staat er een samenvatting.
  // ⚠️ Het menu-item en niet getByText: "Lotte Cools" staat ook in de kolom Eigenaar, en een klik op die CEL filtert
  // niets — zo ging het bij de eerste meting.
  ['kredietdossiers-overdragen',   '/credit-files', async p => {
      await naarWeergave(p, 'lijst');
      await p.locator('button', { hasText: /Alle eigenaars|Tous les propriétaires/ }).first().click();
      await p.waitForTimeout(600);
      await p.locator('button.adm-menu-item', { hasText: 'Lotte Cools' }).click();
      await p.waitForTimeout(1500);
      await p.locator('.dxbl-grid thead .dxbl-checkbox').first().click();
      await p.waitForTimeout(800);
      // ⚠️ Op naam: sinds mak4 staat ook Groepsmail… in de band, en '.cf-selbar button' was dan dubbelzinnig.
      await p.locator('.cf-selbar button', { hasText: /Overdragen|Transférer/ }).click();
      await p.waitForTimeout(1500);
      await p.locator('.adm-overdracht-naar input').click();
      await p.keyboard.type('Eva');
      await p.waitForTimeout(1200);
      await p.locator('.dxbl-listbox-item, [role=option]', { hasText: 'Eva Coppens' }).first().click();
      await p.waitForTimeout(1000);
  }],
  // ── mak4 (05/10/2026): de groepsmail ──
  // Relaties en niet Kredietdossiers: de demo zet de TWEEDE relatie op naam op "geen groepsmail" (JournaalTestData,
  // VulGroepsmailAfmeldingAsync), dus de eerste drie rijen tonen één overgeslagen ontvanger. De taal leest het recept
  // af aan de knop: een Franse vrije tekst in het Franse beeld.
  ['groepsmail-venster',           '/crm/relaties', async p => {
      // ⚠️ Sinds 1.239.30 (W-157) staat de lijst op familienaam: de eerste drie rijen zijn "Adam …", zonder de enige afgemelde
      //    relatie (Alain Blondeel). Eerst zoeken op "Alain": dan zijn het Adriaenssens, Blondeel en Callens, 2 ontvangers en 1 overgeslagen.
      const z = p.locator('input[type="search"]:not(.adm-zoek-kopveld):visible, input[placeholder*="oek" i]:not(.adm-zoek-kopveld):visible, input[placeholder*="recherch" i]:not(.adm-zoek-kopveld):visible').first();
      await z.fill('Alain'); await p.waitForTimeout(2500);
      const vakjes = p.locator('.dxbl-grid-table tbody tr td.dxbl-grid-selection-cell input[type=checkbox]');
      for (let i = 0; i < 3; i++) { await vakjes.nth(i).click({ force: true }); await p.waitForTimeout(300); }
      const fr = await p.getByRole('button', { name: /E-mail groupé/ }).count() > 0;
      await p.getByRole('button', { name: /Groepsmail…|E-mail groupé…/ }).click();
      await p.waitForTimeout(2500);
      const v = p.locator('.dxbl-popup').filter({ hasText: /ontvanger\(s\)|destinataire\(s\)/ }).last();
      await v.locator('details summary').click();
      await v.locator('.dxbl-fl-item', { hasText: /^(Onderwerp|Objet)/ }).locator('input').first()
             .fill(fr ? 'Notre bureau sera fermé le 11 novembre' : 'Ons kantoor is gesloten op 11 november');
      await v.locator('.dxbl-fl-item', { hasText: /^(Bericht|Message)/ }).locator('[contenteditable=true]').first().click();
      await p.keyboard.type(fr ? '{{recipient.greeting}}, notre bureau sera fermé le mardi 11 novembre. Nous serons à nouveau joignables le 12 novembre.'
                               : '{{recipient.greeting}}, ons kantoor is gesloten op dinsdag 11 november. Vanaf 12 november staan we weer voor u klaar.');
      await p.waitForTimeout(900);
      await v.getByRole('button', { name: /^(Voorbeeld|Aperçu)$/ }).click();
      await p.waitForTimeout(2000);
  }],
  ['afwezigheden',                 '/beheer/afwezigheden'],
  ['keuzelijsten',                 '/beheer/keuzelijsten', async p => {
      // ⚠️ Zonder gekozen lijsttype toont dit scherm "Kies bovenaan een lijsttype" en een tabel met NUL
      // rijen. Het beeld was dus leeg, terwijl het bijschrift de lijst Nationaliteit met gevulde kolommen
      // belooft. Een lege pagina haalt elke controle die naar afwezigheid kijkt — vandaar dat dit
      // maandenlang onopgemerkt bleef.
      await p.getByText(/Kies een lijsttype|Choisissez un type de liste/).first().click();
      await p.waitForTimeout(1200);
      await p.getByText(/^(Nationaliteit|Nationalité)$/).first().click();
      await p.waitForTimeout(2500);
  }],
  ['documenttypes',                '/beheer/documenttypes'],
  ['dashboard-fases',              '/beheer/dashboard-fases'],
  // F8 (07/11/2026, 1.213.0): de beheersignalen. Haar eerste vorm staat met de hand in beeldvorm.json: een nieuw beeld heeft nog geen
  // PNG. Wachten tot de kaart "Wat de ronde vandaag zou doen" er staat: daarvoor toont het scherm enkel "Laden…".
  // ⚠️ 1280×2150 en niet ×1880 sinds 06/12/2026 (beeldvorm.json): de kaart Verantwoordelijke bij een dossier zonder eigenaar, die
  //    het bijschrift onderaan belooft, stond er sinds de marktrentetabel (29/11) onder de rand. Gemeten: NL 2117, FR 2135.
  ['beheersignalen',               '/beheer/beheersignalen', async p => {
      await p.getByText(/Wat de ronde vandaag zou doen|Ce que la tournée ferait aujourd'hui/).first().waitFor({ timeout: 15000 });
      await p.waitForTimeout(1200);
      await blokInBeeld(p, /^(Verantwoordelijke bij een dossier zonder eigenaar|Responsable pour un dossier sans responsable)$/,
                        'de kaart Verantwoordelijke bij een dossier zonder eigenaar');
  }],
  ['commissie-instellingen',       '/beheer/commissie-instellingen'],
  ['klantportaal-vormgeving',      '/beheer/klantportaal'],
  ['mededelingen',                 '/beheer/mededelingen'],
  ['mailsjablonen',                '/administration/mail-templates'],
  ['verzendadressen',              '/administration/sender-addresses'],
  ['mailmonitoring',               '/administration/mail-monitoring'],
  // CS-272 stap 1 (1.255.0). Vraagt adm-creditsoft/dev/beeldronde/oude-leads-demo.sql: een gewone demo heeft geen leads ouder dan twee jaar.
  // ⚠️ Na het schot de data weer weg (zelfde script, weg=1), anders staan ze ook op leads-lijst.
  ['oude-leads',                   '/administration/old-leads'],
  ['rollen',                       '/administration/roles', async p => {
      // ⚠️ KLANT KIEZEN EN DE SYSTEEMROL OPENEN (30/09/2026). Zonder dat toont het scherm enkel de uitleg en een lege
      //    keuzelijst — en DAT stond sinds cae71575 in de handleiding, onder een beschrijving van drie kolommen. De
      //    controle bleef groen omdat "Tenant-beheerder" als VASTE tekst in de uitleg stond; AppKit 0.427.2 haalde die
      //    weg (de uitleg noemt de rol nu pas als er rollen geladen zijn) en zette het gat bloot.
      const sel = p.locator('select').first();
      await sel.selectOption(await sel.evaluate(s => [...s.options].find(o => o.text.includes('(demo)'))?.value));
      await p.waitForTimeout(1500);
      await p.locator('*:visible', { hasText: /^\s*(Tenant-beheerder|Administrateur du client)/ }).last().click();   // FR vertaald sinds AppKit 0.530.0
      await p.waitForTimeout(1500);
    }],
  ['actielogboek',                 '/beheer/audit'],
  ['prullenbak',                   '/prullenbak'],
  ['platformbeheer-hub',           '/administration'],
  // ⚠️ 1280×1310 en niet ×1127 sinds 10/10/2026 (beeldvorm.json). Het blok Documenten & huisstijl kreeg er de foto van
  //    het aanmeldscherm bij en werd 289 px hoger: op 1127 viel het tweede sleepvak half achter de knoppenbalk, terwijl
  //    het bijschrift "de sleepvakken voor het logo en de foto" belooft. De vorm bewaart een keuze, geen waarheid.
  ['bedrijfsfiche',                '/administration/company-profile'],
  // 1.209.0: het register. De gegevens komen uit tools/register-demo.mjs; zonder die stap valt de controle hieronder op "Kantoorhoofd" en "Onvolledig".
  ['betrokken-personen-lijst',     '/administration/betrokken-personen'],
  ['betrokken-personen-fiche',     `/administration/betrokken-personen/${ID.persoonRegister}`],
  ['kantoorprofiel-vragenlijst',   '/beheer/kantoorprofiel', async p => {
      // ⛔ NOOIT OP BEWAREN KLIKKEN. Het kantoorprofiel wordt bewaard in ADM One, en de lokale app praat met de
      //    ECHTE hub (AdmOne:BaseUrl in appsettings.json). Alles hieronder leeft enkel in het scherm en verdwijnt
      //    bij het verlaten. Nagelezen in AdmKantoorProfiel 0.420.5: enkel BewarenAsync schrijft naar de hub;
      //    Zet(...) en de vragenlijst-editor wijzigen alleen het model in het geheugen.
      const sectie = p.locator('section.adm-profiel-sectie')
        .filter({ hasText: /Vragenlijst ter voorbereiding|Questionnaire préparatoire/ });
      await sectie.scrollIntoViewIfNeeded();
      const vul = async (loc, tekst) => { await loc.fill(tekst); await loc.press('Tab'); };
      // Volgorde van de velden in de sectie: kop NL, kop FR, dan per vraag een blok, dan de zin in de mail NL/FR.
      await vul(sectie.locator('input').nth(0), 'Ter voorbereiding van uw afspraak');
      await vul(sectie.locator('input').nth(1), 'En préparation de votre rendez-vous');
      const vragen = [
        // De soort als PLAATS in de lijst (Vragenlijst.Soorten, AppKit 0.420.5): 0 Kort antwoord, 1 Lange tekst,
        // 2 Getal, 3 Datum, 4 E-mailadres, 5 Telefoonnummer, 6 Ja / nee. Het naamgedeelte dient als controle.
        ['Wat is uw netto maandinkomen?', 'Quel est votre revenu net mensuel ?', 2, /Getal|Nombre/],
        ['Bent u eigenaar van uw woning?', 'Êtes-vous propriétaire de votre logement ?', 6, /Ja \/ nee|Oui \/ non/],
        ['Waarvoor wilt u lenen?', 'Pour quoi souhaitez-vous emprunter ?', 1, /Lange tekst|Texte long/],
      ];
      for (const [i, [nl, fr, plaats, soort]] of vragen.entries()) {
        await sectie.locator('button.adm-vragen-toevoegen').click();
        const blok = sectie.locator('.adm-vragen-velden').nth(i);
        await blok.waitFor();
        const velden = blok.locator('input');
        await vul(velden.nth(0), nl);
        await vul(velden.nth(1), fr);
        // ⚠️ KIEZEN MET HET TOETSENBORD, niet met de muis — drie pogingen op 24/09 liepen vast. DevExpress
        //    parkeert een gesloten lijst ~9000 px boven het scherm (ze telt dan als "zichtbaar"), en de lijst van
        //    een vraag onderaan valt buiten het venster; Playwright meldde telkens "element is outside of the
        //    viewport". Pijl-omlaag + Enter kiest ongeacht waar de lijst getekend wordt.
        await blok.locator('.adm-vragen-soort button').first().click();
        await p.waitForTimeout(300);
        for (let k = 0; k < plaats; k++) await p.keyboard.press('ArrowDown');
        await p.keyboard.press('Enter');
        await p.waitForTimeout(300);
        // De controle: staat de gekozen soort nu in het veld? Anders zou een verschoven lijst stil de
        // verkeerde soort op het beeld zetten.
        const gekozen = await velden.nth(2).inputValue();
        if (!soort.test(gekozen)) throw new Error(`vraag ${i + 1}: soort "${gekozen}" gekozen, verwacht ${soort}`);
        await p.waitForTimeout(300);
      }
      const alle = sectie.locator('input');
      const n = await alle.count();
      await vul(alle.nth(n - 2), 'Wilt u alvast enkele vragen beantwoorden?');
      await vul(alle.nth(n - 1), 'Souhaitez-vous déjà répondre à quelques questions ?');
      // Terug naar boven: het venster voor dit beeld is 3000 px hoog (beeldvorm.json), zodat de hele sectie past
      // zonder te scrollen. Stond de pagina nog verschoven, dan schoof de vaste kopbalk over het beeld heen
      // (gemeten 24/09: "Voorbeeldgegevens" bovenaan, de titelvelden eronder weg, de onderkant afgeknipt).
      await p.evaluate(() => window.scrollTo(0, 0));
      await p.waitForTimeout(800);
  }],
  ['dashboard-startscherm',        '/dashboard'],
  ['rapporten-bibliotheek',        '/rapporten'],
  ['commissie-vooruitzicht',       '/commissie/vooruitzicht'],
  // ⚠️ HET TWEEDE TABBLAD HAD GEEN BEELD. Sinds de splitsing (5d5e59f) toont het kale paginabezoek
  //    hierboven enkel Vooruitblik, terwijl de alt-tekst nog een lijst beloofde die daar niet meer staat.
  //    Juist dít tabblad bracht een tester in de war — het verdient een eigen beeld.
  //    Op de tekst klikken en niet op de rol: "Per aanbrenger" staat ook in de paginabeschrijving erboven,
  //    dus ankeren op de exacte tekst van het tabblad zelf.
  ['commissie-vooruitzicht-aanbrengers', '/commissie/vooruitzicht', async p => {
      //    ⚠️ ECHTE MUISKLIK OP DE PLAATS. `locator.click()` liep in beide talen in een time-out van 30
      //    seconden: de tabstrook van DxTabs ligt onder een overlay, precies zoals de agendacel verderop.
      const tab = await p.getByText(/^(Per aanbrenger|Par apporteur)$/).last().boundingBox();
      await p.mouse.click(tab.x + tab.width / 2, tab.y + tab.height / 2);
      await p.waitForTimeout(2000);
  }],
  ['commissie-restanten',          '/commissie/restanten'],
  ['commissieschemas',             '/commissie/schemas'],
  ['fiche-281-50',                 '/commissie/fiche-28150'],
  ['borderel-overzicht',           '/commissie/borderel'],
  // ── Commissiebarema (fase 1 en 2, oktober 2026). Vraagt de demostap "Commissiebarema aanvullen" (td14) in tenant_demo:
  // één versie met Record (drie trappen commissieafstand, één terugvorderingstrap), VSW met twee formules en Allianz; vier
  // dossiers op de werklijst en één vervroegde terugbetaling. ⚠️ Een RijLink opent in een NIEUW tabblad (target=_blank), dus
  // klikken toont hier niets: elk recept leest de href en gaat er zelf naartoe (naarRij). Geen vaste id's — td14 maakt ze bij
  // elke demo opnieuw aan; de weg via de lijst blijft geldig.
  ['commissiebarema-versies',      '/beheer/commissiebarema'],
  ['commissiebarema-versie',       '/beheer/commissiebarema', async p => { await naarRij(p, /Commissiebarema 2026/); }],
  ['commissiebarema-regel',        '/beheer/commissiebarema', async p => {
      await naarRij(p, /Commissiebarema 2026/);
      await naarRij(p, /Record/);
      // Het bijschrift belooft de ONDERKANT: de uitbetaling, de commissieafstand en de terugvordering.
      await p.evaluate(() => {
        const h = [...document.querySelectorAll('h6')].find(e => /^(Uitbetaling door de maatschappij|Paiement par la compagnie)$/.test((e.textContent || '').trim()));
        h?.closest('.adm-card')?.scrollIntoView({ block: 'start' });
      });
      await p.waitForTimeout(1200);
      // ⚠️ De terugvorderingstrap staat in INVULVELDEN, en een veldwaarde staat niet in innerText: VERWACHT kan haar niet zien.
      // Dus hier, op de waarden zelf — een blok zonder trap ("Geen trappen en geen vinkje") haalt de schermtekst ook.
      const trap = await p.locator('.barema-terugvordering input[type=text]').evaluateAll(i => i.map(x => x.value).join(' | '));
      if (!/24[\s\S]*upfront[\s\S]*50/i.test(trap))
        throw new Error(`de terugvordering hoort één trap "binnen 24 maanden, 50 % van het upfront-deel" te tonen, gezien: ${trap || 'geen velden'}`);
  }],
  // Het inleesscherm met een VERZONNEN bestand (tools/beeldbestanden/commissiebarema-voorbeeld.csv — nooit het barema van een
  // klant), elke naam gekoppeld en het voorbeeld klaar. NIET op Inlezen klikken: dan ontstaat er een versie in de demo.
  ['commissiebarema-inlezen',      '/beheer/commissiebarema/inlezen', async p => {
      const kaart = p.locator('main .adm-card').first();
      await kaart.locator('input').first().fill('Commissiebarema 2027');
      const datum = kaart.locator('input').nth(1);
      // Enkel de cijfers: het masker zet de schuine strepen zelf, en een getypte "/" schoof de maand op (01/10 i.p.v. 01/01).
      await datum.click({ clickCount: 3 }); await p.keyboard.type('01012027', { delay: 60 }); await p.keyboard.press('Tab');
      await p.locator('input[type=file]').setInputFiles(new URL('./beeldbestanden/commissiebarema-voorbeeld.csv', import.meta.url).pathname);
      await p.waitForTimeout(2000);
      for (const naam of ['Allianz', 'Record', 'VSW']) {
        const inp = p.locator('.barema-koppeling tr').filter({ has: p.locator('td', { hasText: new RegExp(`^${naam}$`) }) }).locator('input').first();
        await inp.click(); await p.keyboard.type(naam, { delay: 40 }); await p.waitForTimeout(700); await p.keyboard.press('Enter'); await p.waitForTimeout(700);
      }
      // Het product op NAAM kiezen in de lijst — een pijltje neemt het eerste het beste (de demo kent geen "Overbrugging").
      const tag = p.locator('.barema-koppeling tr', { hasText: 'Persoonlijke lening' }).locator('input').first();
      await tag.click(); await p.keyboard.type('PL', { delay: 40 }); await p.waitForTimeout(800);
      await p.getByRole('option', { name: 'PL', exact: true }).click(); await p.waitForTimeout(600); await p.keyboard.press('Escape');
      await p.locator('.barema-koppeling tr', { hasText: '(onroerend)' }).locator('.dxbl-checkbox, label').first().click();
      await p.waitForTimeout(1200);
      const t = await p.locator('main').innerText();
      if (!/klaar om in te lezen|prêt à importer/.test(t)) throw new Error(`het voorbeeld hoort klaar te zijn; de koppeling greep niet — ${(t.match(/\d+ \S+ (om te koppelen|à lier)|\d+ r[eè]gle?s? (met een probleem|avec un problème)/g) || ['?']).join(', ')}`);
      if (!/01\/01\/2027/.test(await datum.inputValue())) throw new Error(`de datum hoort 01/01/2027 te zijn, gezien: ${await datum.inputValue()}`);
      await p.evaluate(() => document.querySelector('main')?.scrollTo(0, 0));
  }],
  ['commissie-te-bevestigen',     '/commissie/te-bevestigen'],
  ['terugvordering-te-bevestigen', '/commissie/te-bevestigen-terugvorderingen'],
  // Het dossier van de werklijst zonder standaardpercentage: het valt onder Record (de keuzelijst Commissieafstand staat er
  // dus) en het heeft nog geen schema. Het blok staat ingeklapt; het bijschrift belooft het OPENGEKLAPT.
  ['kredietdossier-commissievoorstel', '/commissie/te-bevestigen', async p => {
      await naarRij(p, /Geen standaardpercentage|Pas de pourcentage standard/);
      await p.locator('.commissie-voorstel-details').first().click();
      await p.waitForTimeout(1500);
  }],
  // ⚠️ ÉÉN WEEK TERUG, EN TELLEN WAT ER STAAT. De klok van de ronde staat op 01/09/2026; de boekingen van het
  // demokantoor staan op dinsdag 25/08, in de week ervóór. Van 31/08 tot 10/10/2026 toonde dit beeld een LEGE
  // agenda — twaalf rondes lang "geschreven mét zijn belofte", want de belofte was afgeleid uit het bijschrift
  // en ingekort tot de schermtitel. Het bijschrift belooft een geboekt én een vrij moment: dát tellen we hier,
  // op de blokken zelf en niet op het woord "Vrij" (dat staat ook in de legende onder de agenda).
  // De pijl zoeken we op haar icoon: haar titel is per taal anders ("Vorige Work Week").
  ['online-afspraken-agenda',      '/crm/online-afspraken', async p => {
      await p.locator('.dxbl-toolbar button:has(use[href$="#dx-chevron-left"]):visible').first().click();
      await p.waitForTimeout(3000);
      const blokken = await p.evaluate(() => [...document.querySelectorAll('.dxbl-sc-apt')]
        .filter(a => a.getBoundingClientRect().width > 0).map(a => a.innerText.trim()));
      const vrij = blokken.filter(t => /^(Vrij|Libre)\b/.test(t)).length;
      if (vrij === 0 || vrij === blokken.length)
        throw new Error(`de agenda toont ${blokken.length} blok(ken), waarvan ${vrij} vrij — het bijschrift `
          + 'belooft een geboekt én een vrij moment. Haalt het scherm de blokken nog op met de klok van de ronde?');
  }],
  ['afspraken-week',               '/crm/afspraken'],
  // ⚠️ 1280×1320 en niet ×1180 sinds 06/12/2026 (beeldvorm.json). Met de hogere kaarttitel van AppKit 0.516.2 viel de titel
  //    Beveiliging half achter de knoppenbalk, terwijl het bijschrift dat blok mét zijn knoppen belooft (gemeten: het blok eindigt op
  //    1239 px, de balk is 57 px hoog).
  // ⚠️ HET BLOK AI-ASSISTENTEN WEG (MCP-connector, CreditSoft 06/12/2026). Het staat enkel op een SANDBOX, en lokaal is demo dat
  //    (PartnerApi:SandboxTenants); op productie ziet niemand het. Het staat net onder Beveiliging en zou met dit venster half in
  //    beeld komen. Weghalen (display: none mag: het staat onderaan, er schuift niets op) op het merkteken van de AppKit, en NAMETEN
  //    op iets anders: het koppeladres en de kop. Hernoemt de AppKit het merkteken, dan weigert deze scène en lekt het niet stil mee.
  ['mijn-gegevens',                '/account/mijn-gegevens', async p => {
      await p.waitForTimeout(1500);
      const nog = await p.evaluate(() => {
        for (const s of document.querySelectorAll('section[data-adm-mcp-mijn]')) s.style.display = 'none';
        return [...document.querySelectorAll('main *')].some(e => e.offsetParent && e.children.length === 0
          && (/\/mcp$/.test((e.textContent || '').trim()) || /^(AI-assistenten|Assistants IA)$/i.test((e.textContent || '').trim())));
      });
      if (nog) throw new Error('het blok AI-assistenten (enkel op een sandbox) staat nog in beeld');
  }],
  ['wachtwoord',                  '/account/wachtwoord-wijzigen'],
  ['tweestapsverificatie',         '/account/2fa'],
  ['portaal-overzicht',            '/portal-intermediary/overzicht'],
  // W-285 (1.240.0): het blok Op te volgen. Het staat ONDER de tegels en valt dus buiten portaal-overzicht (720×400, enkel de
  // bovenkant). Een ELEMENTschot van het blok zelf (data-blok); de eerste vorm staat met de hand in beeldvorm.json.
  // De tekst belooft per dossier een link, verstreken termijnen in het rood en stukken die te bezorgen zijn: het recept eist ze alle
  // drie. Het lege blok ("Niets dat nu aandacht vraagt") haalt het merkteken niet, maar een blok met één soort regel wél — vandaar hier.
  ['portaal-op-te-volgen',         '/portal-intermediary/overzicht', async p => {
      const blok = p.locator('[data-blok="op-te-volgen"]');
      await blok.waitFor({ timeout: 15000 });
      await blok.evaluate(e => e.scrollIntoView({ block: 'start' }));
      await p.waitForTimeout(1200);
      const regels = await blok.locator('li').evaluateAll(ls => ls.map(l => ({
        link: !!l.querySelector('a[href*="/portal-intermediary/dossiers/"]'),
        // Een VERSTREKEN TERMIJN is rood ÉN draagt een datum. Enkel `.text-danger` telde ook "1 geweigerd" mee (eerste versie, 24/11).
        rood: [...l.querySelectorAll('.text-danger')].some(e => /\d{2}\/\d{2}\/\d{4}/.test(e.textContent)),
        stuk: /te bezorgen|à fournir/.test(l.innerText) })));
      // Verwacht: minstens drie regels, elk met een link, minstens één verstreken termijn en één stuk te bezorgen.
      // ⚠️ De TELLINGEN VOORAAN: de generator kapt een foutmelding af op 60 tekens (misluktMet), en de eerste versie van deze
      //    melding begon met de uitleg — de sabotage gaf rood zonder dat de reden te lezen was.
      const n = regels.length, tel = k => regels.filter(r => r[k]).length;
      if (n < 3 || tel('link') !== n || !tel('rood') || !tel('stuk'))
        throw new Error(`verstreken termijn ${tel('rood')}/${n} · te bezorgen ${tel('stuk')}/${n} · link ${tel('link')}/${n}`);
  }],
  ['portaal-dossiers',             '/portal-intermediary/dossiers'],
  ['portaal-aangebracht',          '/portal-intermediary/aangebracht'],
  ['portaal-klant-aanbrengen',     '/portal-intermediary/aangebracht/nieuw'],
  // 1.205.0: de klantgegevens. Haar eerste vorm staat met de hand in beeldvorm.json: een nieuw beeld heeft nog geen PNG.
  ['portaal-klantgegevens',        `/portal-intermediary/klanten/${ID.klantPortaal}?dossier=${ID.dossierKlantPortaal}`],
  ['portaal-makelaars',            '/portal-intermediary/makelaars'],
  // 1.255.0: het blok Losse vergoedingen onderaan (CS-72). Het recept geeft er één, via het scherm, als er nog geen staat: dan heeft het kaartje
  // een echte stand en echte maanden. Een tweede ronde vindt ze en geeft er geen bij.
  ['portaal-makelaar-fiche',       `/portal-intermediary/makelaars/${ID.makelaarPortaal}`, async p => {
      const blok = p.locator('.losse-vergoedingen');
      await blok.waitFor({ timeout: 15000 });
      await blok.locator('.vergoeding-rij, .vergoeding-geen').first().waitFor({ timeout: 15000 });
      if (await blok.locator('.vergoeding-geen').count()) {
        const typ = async (k, w) => { await blok.locator(`.${k} input`).first().click(); await p.keyboard.press('ControlOrMeta+a'); await p.keyboard.type(w, { delay: 40 }); await p.keyboard.press('Tab'); await p.waitForTimeout(400); };
        await typ('vergoeding-omschrijving', 'Tussenkomst beurs Oostende'); await typ('vergoeding-bedrag', '125'); await typ('vergoeding-maanden', '6');
        await blok.locator('.vergoeding-geef').click();
        await p.locator('.dxbl-popup:visible, .dxbl-modal:visible').last().getByRole('button', { name: /Vergoeding geven|Accorder l'indemnité/ }).click();
        await blok.locator('.vergoeding-rij').first().waitFor({ timeout: 15000 });
        await p.goto(p.url()); await blok.locator('.vergoeding-rij').first().waitFor({ timeout: 15000 });   // zonder de melding en zonder de resten van het formulier
      }
  }],
  ['portaal-commissies',           '/portal-intermediary/commissies'],
  ['portaal-documenten',           '/portal-intermediary/documenten'],
  // CS-140 (20/12/2026): Mijn profiel. Haar eerste vorm staat met de hand in beeldvorm.json: een nieuw beeld heeft nog geen PNG.
  ['portaal-profiel',              '/portal-intermediary/profiel'],
  // ── fiches ──
  // ⚠️ 1280×1910 en niet ×860 sinds 06/12/2026 (beeldvorm.json): het bijschrift belooft de vijf blokken tot en met Opmerkingen,
  //    en op 860 toonde het beeld er anderhalf. Gemeten: 1895 in NL en FR.
  ['aanbrengers-fiche',            `/contributors/${ID.aanbrenger}`, async p => {
      await blokInBeeld(p, /^(Opmerkingen|Remarques)$/, 'het blok Opmerkingen');
  }],
  ['aanbrengers-productie',        `/contributors/${ID.aanbrengerProductie}`, async p => {
      // Het tabblad Productie, MET de onderliggende aanbrengers: dat is wat de handleiding belooft.
      await p.getByText(/^(Productie|Production)$/).first().click();
      await p.waitForSelector('.adm-metric', { timeout: 15000 });
      await p.getByText(/^(Met onderliggende aanbrengers|Avec les apporteurs sous-jacents)$/).first().click();
      // ⚠️ DevExpress tekent de grafieken pas na de eerste paint (±3 s in de preview, 25/09/2026). Wachten op
      //    de vier SVG's en niet op een vaste tijd: een beeld met lege kaders ziet er af uit en is fout.
      await p.waitForFunction(() => document.querySelectorAll('.productie-raster svg').length >= 4,
                              null, { timeout: 20000 });
      // En controleren dat de schakelaar AAN staat: zonder zou het beeld enkel de aanbrenger zelf tonen.
      await p.getByText(/onder deze aanbrenger mee|rattaché\(s\) à cet apporteur/).first().waitFor({ timeout: 5000 });
      await p.waitForTimeout(1500);
  }],
  ['relaties-fiche',               `/crm/relaties/${ID.relatie}`],
  // ⚠️ 1280×920 en niet ×860 sinds 06/12/2026 (beeldvorm.json), voor lead-fiche én professionals-fiche. De kaarttitel van AppKit
  //    0.516.2 (groter, met een lijn eronder) maakte elk blok een paar pixels hoger: op 860 vielen de velden van Opvolging weg
  //    (het bijschrift belooft "wie opvolgt") en het tekstvak Opmerkingen half achter de knoppenbalk.
  ['lead-fiche',                   `/crm/leads/${ID.lead}`],
  ['professionals-fiche',          `/crm/professionals/${ID.prof}`],
  // ⚠️ 1280×1150 en niet ×860 sinds 06/12/2026 (beeldvorm.json): het bijschrift belooft het brede blok Opmerkingen, dat onder de
  //    rand stond. Gemeten: 1132 in NL en FR. Het bijschrift sprak tot dan van "vijf geplande betalingen": Demetris HEEFT die rijen
  //    in de databank, maar staat op Gespreide betaling (24 maanden), en dan toont de fiche ze niet. Rechtgezet naar het scherm.
  ['kredietinstellingen-fiche',    `/credit/financial-institutions/${ID.fin}`, async p => {
      await blokInBeeld(p, /^(Opmerkingen|Remarques)$/, 'het blok Opmerkingen');
  }],
  ['verzekeraars-fiche',           `/credit/insurance-institutions/${ID.verz}`],
  // ⚠️ 1920×1200 sinds 06/11/2026: de dossierkop duwt de pagina ±105 px omlaag, en op 1080 vielen de rijen van Patrimonium,
  //    Leningen en lasten en de aanvragers weer onder de rand (gezien in de beelden zelf; de merktekens lieten het door).
  // ⚠️ 1920×1080 en niet ×860 sinds 02/10/2026 (beeldvorm.json). Bij 860 schuift de dossierpagina, en vielen de
  //    rijen van de aanvragerslijst en van het tabblad Leningen en lasten ONDER de rand — terwijl hun tekst wél in
  //    de pagina stond, dus de belofte "Valt weg" haalde de controle. Aanwezig is niet zichtbaar. Gemeten: de
  //    laatste rij eindigt op 983 px.
  ['kredietdossier-fiche',         `/credit-files/${ID.dossier}`, async p => kopOpen(p)],
  // De dossierkop (06/11/2026). Een ELEMENTschot van de kop alleen. Het demodossier toont een gezette stap, een verstreken
  // uiterste datum en documenten die nog niet in orde zijn: het merkteken eist die laatste twee (VERWACHT), zodat een lege
  // of ingeklapte kop het schot laat falen.
  ['kredietdossier-overzicht',     `/credit-files/${ID.dossierKop}`, async p => kopOpen(p)],
  // kv2 (02/10/2026). ⚠️ Het tablabel draagt een teller — zie de nota bij relaties-gevraagde-documenten: geen tab().
  ['kredietdossier-leningen-lasten', `/credit-files/${ID.dossierLasten}`, async p => {
      await p.getByRole('tab', { name: /^(Leningen en lasten|Prêts et charges)\s*\(/i }).first().click();
      await p.waitForTimeout(2500);
  }],
  ['kredietdossier-aanvrager-inkomsten', `/credit-files/${ID.dossierLasten}`, async p => {
      // Sam Cools: zijn inkomsten dragen een jaarbedrag, en dát is wat de periodekolom moet tonen.
      // ⚠️ Een dubbelklik vlak na het laden valt soms in het niets (het circuit is er nog niet) — dan opnieuw.
      const venster = p.locator('.dxbl-popup').filter({ hasText: /Aanvrager bewerken|Modifier le demandeur/ });
      for (let i = 0; i < 3 && !(await venster.count()); i++) {
        await p.getByRole('gridcell', { name: /Cools/ }).first().dblclick();
        await p.waitForTimeout(2000);
      }
      await venster.getByRole('tab', { name: /^(Inkomsten|Revenus)\s*\(/i }).first().click();
      await p.waitForTimeout(2500);
  }],
  // ── kv5 (02/10/2026): het patrimonium ──
  // ⚠️ Het tablabel draagt een teller — zie de nota bij relaties-gevraagde-documenten: geen tab(), wel de role met regex.
  // ── mak16 (03/10/2026): een stuk dat de aanvrager al aanleverde ──
  // ⚠️ Het tablabel draagt een teller ("Gevraagd (2/6)") — de role met regex, zoals bij de andere tabbladen.
  ['kredietdossier-reeds-aangeleverd', `/credit-files/${ID.dossierAangeleverd}`, async p => {
      await p.getByRole('tab', { name: /^(Gevraagd|Demandés) \(/i }).first().click();
      await p.waitForTimeout(2500);
  }],
  ['kredietdossier-herinnering', `/credit-files/${ID.dossierHerinnering}`, async p => {
      await p.getByRole('tab', { name: /^(Gevraagd|Demandés) \(/i }).first().click();
      await p.waitForTimeout(2500);
  }],
  ['kredietdossier-patrimonium', `/credit-files/${ID.dossierPatrimonium}`, async p => {
      await p.getByRole('tab', { name: /^(Patrimonium|Patrimoine)\s*\(/i }).first().click();
      await p.waitForTimeout(2500);
  }],
  ['kredietdossier-pand-venster', `/credit-files/${ID.dossierPatrimonium}`, async p => {
      await p.getByRole('tab', { name: /^(Patrimonium|Patrimoine)\s*\(/i }).first().click();
      await p.waitForTimeout(2000);
      // ⚠️ Een dubbelklik vlak na het laden valt soms in het niets (het circuit is er nog niet) — dan opnieuw.
      const venster = p.locator('.dxbl-popup').filter({ hasText: /Pand wijzigen|Modifier le bien/ });
      for (let i = 0; i < 3 && !(await venster.count()); i++) {
        await p.getByRole('gridcell', { name: /Kapelstraat/ }).first().dblclick();
        await p.waitForTimeout(2500);
      }
  }],
  // ── w2 (20/10/2026): het adviesdossier ──
  // Een demo-dossier MET advies (knop "Opvolging, patrimonium, advies en redenen van afvallen aanvullen"): zonder advies
  // toont het tabblad enkel "Advies vastleggen" en de pagina lege kaarten — het merkteken eist dus wat er pas MET staat.
  ['kredietdossier-advies',     `/credit-files/${ID.dossierAdvies}`, async p => {
      await adviesInDeTaalVanHetBeeld(p);
      await p.getByRole('tab', { name: /^(Advies|Conseil)$/i }).first().click();
      await p.waitForTimeout(2500);
      // ⚠️ De knop staat ONDER de rand van het beeld en toch in innerText: het merkteken liet de eerste proef door
      //    zonder knop in beeld (20/10/2026). Dus in beeld scrollen — en dat het lukte, ziet enkel wie kijkt.
      await p.getByText(/^(Advies openen|Ouvrir le conseil)$/).first().scrollIntoViewIfNeeded();
      await p.waitForTimeout(800);
  }],
  // Het bovenste deel: advies, basis en de klant. De rest van de pagina past niet in één beeld — vandaar een tweede.
  // ⚠️ 1700×900 sinds 06/12/2026 (beeldvorm.json; daarvoor de standaard ×860). Met de hogere kaarttitel van AppKit 0.516.2 vielen
  //    de vakken Doelstellingen en Voorkeuren half onder de rand, terwijl het bijschrift ze belooft.
  ['advies-pagina',            `/credit-files/${ID.dossierAdvies}/advies`, async p => {
      await p.waitForTimeout(2500);
      await adviesInDeTaalVanHetBeeld(p);
  }],
  ['advies-aanbiedingen',       `/credit-files/${ID.dossierAdvies}/advies`, async p => {
      await p.waitForTimeout(2500);
      await adviesInDeTaalVanHetBeeld(p);
      const gevonden = await p.evaluate(() => {
        const kop = [...document.querySelectorAll('.adm-card *')].find(e => e.children.length === 0
          && /^(Vergeleken aanbiedingen|Offres comparées)$/.test((e.textContent || '').trim()));
        const kaart = kop?.closest('.adm-card');
        kaart?.scrollIntoView({ block: 'start' });
        return !!kaart;
      });
      if (!gevonden) throw new Error('de kaart Vergeleken aanbiedingen staat niet op de adviespagina');
      await p.waitForTimeout(1000);
  }],
  // Een NIEUWE aanbieding: enkel daar staat "Overnemen uit een contract". Het recept kiest een contract zodat de cijfers er
  // staan, en bewaart NIETS — het venster blijft open voor het beeld. Elke contracttekst draagt een bedrag, vandaar "€".
  ['advies-aanbieding-venster', `/credit-files/${ID.dossierAdvies}/advies`, async p => {
      await p.waitForTimeout(2000);
      await adviesInDeTaalVanHetBeeld(p);
      await p.getByRole('button', { name: /^\+ (Aanbieding toevoegen|Ajouter une offre)$/ }).click();
      await p.waitForTimeout(1500);
      const venster = p.locator('.dxbl-popup').filter({ hasText: /Aanbieding toevoegen|Ajouter une offre/ });
      await venster.locator('.dxbl-fl-item', { hasText: /Overnemen uit een contract|Reprendre d'un contrat/ }).locator('input').click();
      await p.keyboard.type('€');
      await p.waitForTimeout(1200);
      await p.locator('.dxbl-listbox-item, [role=option]', { hasText: '€' }).first().click();
      await p.waitForTimeout(1500);
      // Een ingevuld venster, of het beeld belooft iets wat het niet toont: het bedrag staat in een INVOERVELD, buiten innerText.
      const bedrag = await venster.locator('.dxbl-fl-item').filter({ has: p.locator('.dxbl-fl-cpt', { hasText: /^(Bedrag|Montant)$/ }) })
        .locator('input').first().inputValue({ timeout: 10000 });
      if (!/\d/.test(bedrag)) throw new Error(`het venster hoort een bedrag uit het contract te dragen, gezien: "${bedrag}"`);
  }],
  // ── 1.246.2 (27/11/2026): de precontractuele documenten ──
  // De demotoestand staat in adm-creditsoft dev/beeldronde/precontractueel-demo.sql (zie ID.sjabloonVoorstelling). Drie gevallen uit de
  // handleiding, elk op een eigen document: de voorstelling aangepast door Lotte Cools, de fiche bijgewerkt door CreditSoft, de analyse
  // aangepast op het oude model (de gele melding). Elk beeld toont de taal van zijn handleiding: het tabblad Nederlands of Français, de
  // editor van die taal, en het adviesdossier van een klant in die taal (adviesInDeTaalVanHetBeeld).
  // ⚠️ Het venster en de knop "Maken en laten ondertekenen" bestaan enkel als de HUB zegt dat het kantoor OKSign heeft (lokaal: ja, de
  //    productie-hub, GET oksign/connection). Geen recept klikt ooit op Maken of op Maken en laten ondertekenen.
  ['precontractueel-lijst',          '/administration/precontractuele-documenten', async p => {
      // De drie documenten, elk met hun versies per taal: een lege of halve lijst bewijst niets over de kolom Documenten.
      await p.locator('.dxbl-grid tbody tr').filter({ hasText: /NL v\d+ · FR v\d+/ }).nth(2).waitFor({ timeout: 15000 });
  }],
  ['precontractueel-versies',        `/administration/precontractuele-documenten/${ID.sjabloonVoorstelling}`, async p => {
      await tab(p, 'Nederlands', 'Français');
      await p.getByText(/^(Versie|Version) 2$/).first().waitFor({ timeout: 15000 });
  }],
  ['precontractueel-nieuw-model',    `/administration/precontractuele-documenten/${ID.sjabloonSsv}`, async p => {
      await p.locator('[data-sjabloon-open]').first().waitFor({ timeout: 15000 });
      await p.waitForTimeout(1000);
  }],
  // Elementschot (beeldvorm.json): enkel het blok, niet de melding erboven.
  ['precontractueel-vaste-keuzes',   `/administration/precontractuele-documenten/${ID.sjabloonSsv}`, async p => {
      const blok = p.locator('[data-ssv-vaste-keuzes]');
      await blok.waitFor({ timeout: 15000 });
      await blok.scrollIntoViewIfNeeded();
      await p.waitForTimeout(800);
  }],
  // De editor heeft een eigen adres per taal (…/{id}/nl of …/fr): het Franse beeld opent de Franse voorstelling.
  ['precontractueel-editor',         `/administration/precontractuele-documenten/${ID.sjabloonVoorstelling}/nl`, async p => {
      if (await schermTaal(p) === 'fr') await p.goto(p.url().replace(/\/nl$/, '/fr'), { waitUntil: 'networkidle' });
      await p.locator('.adm-sjabloon-veldenpaneel').waitFor({ timeout: 20000 });
      await p.waitForTimeout(4000);   // de briefmotor tekent het document na het paneel
  }],
  ['kredietdossier-precontractueel', `/credit-files/${ID.dossierAdvies}`, async p => {
      await adviesInDeTaalVanHetBeeld(p);
      await p.getByRole('tab', { name: /^(Advies|Conseil)$/i }).first().click();
      await p.waitForTimeout(2500);
      const blok = p.locator('[data-precontractueel]');
      await blok.waitFor({ timeout: 15000 });
      await blok.scrollIntoViewIfNeeded();
      await p.waitForTimeout(800);
  }],
  ['precontractueel-invulpagina',    `/credit-files/${ID.dossierAdvies}/precontractueel/bemiddelingsfiche`, async p => {
      await adviesInDeTaalVanHetBeeld(p);
      await p.waitForTimeout(1000);
  }],
  // Elementschot van het venster. Het opent enkel bij een kantoor met OKSign; zonder dat maakt de knop het document METEEN — daarom eerst
  // nakijken dat de hub "ja" zei (de kolom Ondertekening staat er dan), anders zou dit recept een document maken.
  ['precontractueel-venster',        `/credit-files/${ID.dossierAdvies}`, async p => {
      await adviesInDeTaalVanHetBeeld(p);
      await p.getByRole('tab', { name: /^(Advies|Conseil)$/i }).first().click();
      await p.waitForTimeout(3000);
      const blok = p.locator('[data-precontractueel]');
      await blok.waitFor({ timeout: 15000 });
      if (!/Ondertekening|Signature/.test(await blok.innerText()))
        throw new Error('geen kolom Ondertekening: de hub zegt niet dat het kantoor OKSign heeft, en dan MAAKT de knop het document — niet geklikt');
      await blok.locator('[data-maak-voorstelling]').click();
      await p.locator('.dxbl-popup').filter({ hasText: /Wie tekent|Qui signe/ }).first().waitFor({ timeout: 15000 });
      await p.waitForTimeout(1500);
      // ⚠️ Een elementschot neemt 2 à 3 px BOVEN het venster mee (het staat op een halve pixel). Op de andere vensterbeelden ligt daar effen
      //    grijs; hier lag er een rij ingevulde velden achter, en die stond als afgesneden tekst bovenaan het beeld (27/11/2026, NL; het
      //    Franse beeld toevallig niet). Dus de pagina achter het venster onzichtbaar: de reep wordt effen, het venster blijft zoals het is.
      await p.addStyleTag({ content: 'main * { visibility: hidden !important; } '
        + 'main .dxbl-modal-root, main .dxbl-modal-root * { visibility: visible !important; }' });
      await p.waitForTimeout(300);
  }],
  // ── k1b (02/10/2026): de reden van afvallen ──
  // Het veld staat er ENKEL bij een status in een afsluitende, niet-geslaagde fase: het merkteken eist het label én een
  // gekozen reden, zodat een lopend dossier (geen veld) of een leeg veld het schot laat falen.
  ['kredietdossier-reden-afvallen', `/credit-files/${ID.dossierAfgevallen}`, async p => {
      await p.waitForTimeout(2500);
      // ⚠️ De gekozen reden staat in een INVOERVELD, en de waarde daarvan zit niet in innerText — het merkteken kan ze
      //    dus niet zien. Daarom hier, in de DOM: een leeg veld bewijst niets over "welke reden".
      const waarde = await p.locator('.dxbl-fl-item')
        .filter({ has: p.locator('.dxbl-fl-cpt', { hasText: /^(Reden van afvallen|Motif d'abandon)$/ }) })
        .locator('input').first().inputValue({ timeout: 10000 });
      if (!/^(Bank: |Banque\s: )/.test(waarde))
        throw new Error(`het veld Reden van afvallen hoort een bankreden te dragen, gezien: "${waarde}"`);
  }],
  ['dashboard-redenen',         '/dashboard', async p => {
      await dashboardProductie(p);
      // ⚠️ AdmChartCard heet `.kaart`, niet `.adm-card`: met die tweede vond closest() niets en scrolde er STIL niets —
      //    het eerste beeld toonde de bovenkant van Productie, en het merkteken liet het door, want de teller staat wél
      //    in innerText, alleen niet in beeld (02/10/2026). Vandaar: de omhullende div (kaart + teller) en daarna meten.
      const gevonden = await p.evaluate(() => {
        const t = [...document.querySelectorAll('.kaart .kop')].find(e =>
          /^(Waarom afgevallen|Motifs d'abandon)$/.test((e.textContent || '').trim()));
        const blok = t?.closest('.kaart')?.parentElement;
        blok?.scrollIntoView({ block: 'start' });
        return !!blok;
      });
      if (!gevonden) throw new Error('de kaart Waarom afgevallen staat niet op het tabblad Productie');
      await p.waitForTimeout(1200);
      const inBeeld = await p.evaluate(() => {
        const r = [...document.querySelectorAll('.text-muted')].find(e =>
          /Reden opgegeven bij|Motif indiqué pour/.test(e.textContent || ''))?.getBoundingClientRect();
        return !!r && r.top >= 0 && r.bottom <= window.innerHeight;
      });
      if (!inBeeld) throw new Error('de teller onder Waarom afgevallen staat niet in beeld');
  }],
  // ── mak2 (02/10/2026): stilgevallen dossiers ──
  // Het blok heeft een eigen anker (data-blok). Merkteken "stil sinds" staat enkel in een GEVULDE regel; het recept eist
  // bovendien dat het blok in beeld staat — de teller staat ook in innerText als hij buiten beeld valt.
  ['dashboard-stilgevallen',    '/dashboard', async p => {
      // Sinds 1.221.0 opent het blok via Vraagt aandacht (zie aandachtOpen).
      const blok = await aandachtOpen(p, /^\s*[▸▾]?\s*(Stilgevallen dossiers|Dossiers à l'arrêt)/, 'stilgevallen');
      await blok.evaluate(e => e.scrollIntoView({ block: 'start' }));
      await p.waitForTimeout(1200);
      const inBeeld = await blok.evaluate(e => { const r = e.getBoundingClientRect(); return r.top >= 0 && r.bottom <= window.innerHeight; });
      if (!inBeeld) throw new Error('het blok Stilgevallen dossiers staat niet volledig in beeld');
  }],
  // ── k2 (02/10/2026): per kredietverstrekker ──
  // De tabel telt in de demo een kleine dertig rijen: hoog venster, en het recept eist dat de onderste regel (Kantoor) in
  // beeld staat — een beeld zonder die regel mist net het ijkpunt waar de tekst over gaat.
  ['dashboard-verstrekkers',    '/dashboard', async p => {
      await dashboardProductie(p);
      const gevonden = await p.evaluate(() => {
        const h = [...document.querySelectorAll('h6')].find(e => /^(Per kredietverstrekker|Par prêteur)$/.test((e.textContent || '').trim()));
        const kaart = h?.closest('.adm-card');
        kaart?.scrollIntoView({ block: 'start' });
        return !!kaart;
      });
      if (!gevonden) throw new Error('de tabel Per kredietverstrekker staat niet op het tabblad Productie');
      await p.waitForTimeout(1200);
      const inBeeld = await p.evaluate(() => {
        const h = [...document.querySelectorAll('h6')].find(e => /^(Per kredietverstrekker|Par prêteur)$/.test((e.textContent || '').trim()));
        const r = h?.closest('.adm-card')?.querySelector('tfoot')?.getBoundingClientRect();
        return !!r && r.top >= 0 && r.bottom <= window.innerHeight;
      });
      if (!inBeeld) throw new Error('de regel Kantoor onder de tabel per kredietverstrekker staat niet in beeld');
  }],
  // F9 (11/11/2026): de tabel per medewerker, op de keuze Eigenaar. In de demo draagt maar 1.767 van de 4.003 dossiers een Sales,
  // waardoor de rij Zonder medewerker op Sales de grootste is; op Eigenaar staat er één dossier zonder, en toont het beeld waar de
  // tabel over gaat. De alt-tekst noemt die keuze. Ook hier moet de regel Kantoor in beeld staan: zij is het ijkpunt.
  ['dashboard-medewerkers',     '/dashboard', async p => {
      await dashboardProductie(p);
      const kaart = p.locator('[data-kaart="per-medewerker"]');
      await kaart.waitFor({ timeout: 15000 });
      await kaart.getByRole('button', { name: /^(Eigenaar|Propriétaire)$/ }).click();
      await p.waitForFunction(() => /(Eigenaar|Propriétaire)\s+Dossiers/.test(
        document.querySelector('[data-kaart="per-medewerker"] thead')?.innerText || ''), null, { timeout: 10000 });
      await p.evaluate(() => document.querySelector('[data-kaart="per-medewerker"]')?.scrollIntoView({ block: 'start' }));
      await p.waitForTimeout(1200);
      const inBeeld = await p.evaluate(() => {
        const r = document.querySelector('[data-kaart="per-medewerker"] tfoot')?.getBoundingClientRect();
        return !!r && r.top >= 0 && r.bottom <= window.innerHeight;
      });
      if (!inBeeld) throw new Error('de regel Kantoor onder de tabel per medewerker staat niet in beeld');
  }],
  // ── kv4 (02/10/2026): de opvolging van lopende kredieten ──
  // ⚠️ Vraagt de knop "Opvolging kredieten aanvullen" ONDER DE VASTE KLOK: de demodatums Herbekijken op liggen
  // rond de verjaardag van de akte, gerekend vanaf de dag waarop de knop gedrukt werd. Gedrukt op 1 september
  // (vaste klok) staan er zes binnen het venster, waarvan twee voorbij — het rood dat de handleiding beschrijft.
  // Het blok heeft een eigen anker (data-blok): een ".row met deze tekst" koos ook elke omvattende rij.
  ['dashboard-opvolging',       '/dashboard', async p => {
      // Twee lege kaarten halen het merkteken niet, maar één lege kaart wél — dus beide hier nagekeken.
      // Sinds 1.221.0 opent het blok via Vraagt aandacht (zie aandachtOpen).
      const blok = await aandachtOpen(p, /^\s*[▸▾]?\s*(Opvolging|Suivi)/, 'opvolging');
      await blok.evaluate(e => e.scrollIntoView({ block: 'start' }));
      await p.waitForTimeout(1200);
      const regels = await blok.locator('.adm-card').evaluateAll(ks => ks.map(k => k.querySelectorAll('li').length));
      if (regels.length !== 2 || regels.some(n => n === 0))
        throw new Error(`het opvolgingsblok hoort twee gevulde kaarten te tonen, gezien: ${JSON.stringify(regels)}`);
  }],
  // g6 (29/11/2026): het blok Herfinanciering in het contract, met de opbouw opengeklapt. Een uitsnede van het blok zelf.
  ['kredietdossier-herfinanciering', `/credit-files/${ID.dossierHerfinanciering}`, async p => {
      const venster = p.locator('.dxbl-popup').filter({ hasText: /Contract bewerken|Modifier le contrat/ });
      for (let i = 0; i < 3 && !(await venster.count()); i++) {
        await p.getByRole('gridcell', { name: /C-1581-1/ }).first().dblclick();
        await p.waitForTimeout(2500);
      }
      const blok = venster.locator('[data-herfinanciering]');
      await blok.waitFor({ timeout: 15000 });
      if (await blok.getAttribute('data-herfinanciering') !== 'Kans')
        throw new Error(`het blok toont geen kans maar "${await blok.getAttribute('data-herfinanciering')}": kijk de demo-marktrente en DEMO-2580 na`);
      await blok.locator('summary').click();
      await p.waitForTimeout(800);
      await blok.scrollIntoViewIfNeeded();
  }],
  ['kredietdossier-contract-herziening', `/credit-files/${ID.dossierOpvolging}`, async p => {
      // ⚠️ Een dubbelklik vlak na het laden valt soms in het niets (het circuit is er nog niet) — dan opnieuw.
      const venster = p.locator('.dxbl-popup').filter({ hasText: /Contract bewerken|Modifier le contrat/ });
      for (let i = 0; i < 3 && !(await venster.count()); i++) {
        await p.getByRole('gridcell', { name: /C-021-1/ }).first().dblclick();
        await p.waitForTimeout(2500);
      }
      // F7 golf 2, laag C1 (08/11/2026, 1.218.0): cap, floor en begin-index uit het aanbod. C-021-1 draagt ze niet, dus het recept TYPT
      // ze in het venster en BEWAART NIET: er blijft niets achter in de demo. De tekst belooft Cap 2, Floor 2, 2,590 en 03/2026; het recept
      // meet ze na in de velden zelf, want innerText ziet geen invulvak.
      // ⚠️ C3 (09/11/2026): de begin-index is nu die van 03/2026 (index E: 2,590), de maand vóór de start van het contract (04/2026). Hier
      //    stond 3,738 en 10/2026: een maand NA de start, en sinds het blok Herziening rekent, geeft dat een onzinnig voorbeeld.
      const veld = naam => venster.locator('.dxbl-fl-item').filter({ hasText: naam }).first();
      const getal = async (naam, waarde) => {
        await veld(naam).locator('input').first().click(); await p.waitForTimeout(300);
        await p.keyboard.press('Meta+A'); await p.keyboard.type(waarde, { delay: 30 }); await p.keyboard.press('Tab'); await p.waitForTimeout(600);
      };
      await getal(/^(Cap: grootste stijging|Cap : hausse maximale)/, '2');
      await getal(/^(Floor: grootste daling|Floor : baisse maximale)/, '2');
      await getal(/^(Begin-index|Indice de départ)/, '2,59');
      await veld(/^(Maand van de begin-index|Mois de l'indice de départ)/).locator('input').first().click(); await p.waitForTimeout(400);
      await p.keyboard.type('03/2026', { delay: 40 }); await p.waitForTimeout(900);
      await p.getByRole('option', { name: '03/2026' }).first().click(); await p.waitForTimeout(800);
      await venster.locator('[data-herziening="maandlast"]').waitFor({ timeout: 15000 });
      const gezien = [];
      for (const n of [/^(Cap: grootste stijging|Cap : hausse maximale)/, /^(Floor: grootste daling|Floor : baisse maximale)/,
                       /^(Begin-index|Indice de départ)/, /^(Maand van de begin-index|Mois de l'indice de départ)/])
        gezien.push(await veld(n).locator('input').first().inputValue());
      if (JSON.stringify(gezien) !== JSON.stringify(['2', '2', '2,59', '03/2026']))
        throw new Error(`de vier velden uit het aanbod staan niet zoals de tekst belooft: ${JSON.stringify(gezien)}`);
  }],
  // C3 (09/11/2026): het blok Herziening bij een herziening die al voorbij is (V13), op een 1/1/1-contract van de demo dat sinds de
  // demostap "Herziening in de demo" cap, floor en begin-index draagt. Een elementschot van het blok zelf.
  ['kredietdossier-herziening-voorbij', `/credit-files/${ID.dossierHerziening}`, async p => {
      const venster = p.locator('.dxbl-popup').filter({ hasText: /Contract bewerken|Modifier le contrat/ });
      for (let i = 0; i < 3 && !(await venster.count()); i++) {
        await p.getByRole('gridcell', { name: /C-1562-1/ }).first().dblclick();
        await p.waitForTimeout(2500);
      }
      const blok = venster.locator('[data-blok="herziening"]');
      await blok.locator('[data-herziening="huidig"]').waitFor({ timeout: 15000 });
      await blok.scrollIntoViewIfNeeded(); await p.waitForTimeout(800);
  }],
  // C3 (09/11/2026, K3): de aflossingstabel van datzelfde contract, zoals het krediet nu loopt (de standaardweergave na een herziening).
  ['kredietdossier-aflossingstabel-herziening', `/credit-files/${ID.dossierHerziening}`, async p => {
      const venster = p.locator('.dxbl-popup').filter({ hasText: /Contract bewerken|Modifier le contrat/ });
      for (let i = 0; i < 3 && !(await venster.count()); i++) {
        await p.getByRole('gridcell', { name: /C-1562-1/ }).first().dblclick();
        await p.waitForTimeout(2500);
      }
      await venster.getByRole('button', { name: /Aflossingstabel…|Tableau d'amortissement…/ }).click();
      await p.locator('[data-herziening="toegepast"]').first().waitFor({ timeout: 15000 });
      await p.waitForTimeout(1200);
  }],
  // F7 laag 4 (07/11/2026, 1.214.0): de aflossingstabel van hetzelfde contract (C-021-1 draagt sinds de demo-aanvulling het producttype
  // Mensualiteiten, met een bevestigde wijze). Een elementschot van het tabelvenster; eerste vorm met de hand in beeldvorm.json.
  ['kredietdossier-aflossingstabel', `/credit-files/${ID.dossierOpvolging}`, async p => {
      const venster = p.locator('.dxbl-popup').filter({ hasText: /Contract bewerken|Modifier le contrat/ });
      for (let i = 0; i < 3 && !(await venster.count()); i++) {
        await p.getByRole('gridcell', { name: /C-021-1/ }).first().dblclick();
        await p.waitForTimeout(2500);
      }
      await venster.getByRole('button', { name: /Aflossingstabel…|Tableau d'amortissement…/ }).click();
      await p.getByText(/Gelijkblijvende maandlast; maandrente|Mensualité constante ; taux mensuel/).first().waitFor({ timeout: 15000 });
      await p.waitForTimeout(1200);
  }],
  // F7 laag 3 (07/11/2026, 1.215.0): de raming van de aankoopkosten. Het gewest kiest de recept (R12: er is geen voorstel), het
  // doel komt uit het bevestigde kredietdoel. Een elementschot van het rekenvenster; eerste vorm met de hand in beeldvorm.json.
  ['kredietdossier-raming', `/credit-files/${ID.dossierRaming}`, async p => {
      const raming = p.locator('.dxbl-popup').filter({ hasText: /Raming aankoopkosten|Estimation des frais d'achat/ });
      for (let i = 0; i < 3 && !(await raming.count()); i++) {
        const fiche = p.locator('.dxbl-popup').filter({ hasText: /Investeringsfiche & pand|Fiche d'investissement & bien/ });
        if (!(await fiche.count())) { await p.getByText(/^(Investeringsfiche & pand|Fiche d'investissement & bien)$/).first().click(); await p.waitForTimeout(2000); }
        await p.getByText(/^(Aankoopkosten ramen…|Estimer les frais d'achat…)$/).first().click();
        await p.waitForTimeout(2000);
      }
      // ⚠️ Het PIJLTJE van het gewestveld, niet het invulvak: een klik in het vak zet enkel de cursor, de lijst gaat pas open op
      //    het pijltje (gezien 07/11: de optie werd nooit zichtbaar, 30 s wachten). Het veld op zijn opschrift, niet op volgorde.
      await raming.locator('.dxbl-fl-item').filter({ hasText: /^(Gewest van het pand|Région du bien)/ })
        .locator('.dxbl-edit-btn-dropdown').first().click();
      await p.waitForTimeout(800);
      await p.getByRole('option', { name: /^(Vlaams Gewest|Région flamande)$/ }).click();
      await p.getByText(/^(Totaal|Total)$/).first().waitFor({ timeout: 15000 });
      await p.mouse.move(5, 5);
      await p.waitForTimeout(1200);
  }],
  // F7 golf 2, laag A (07/11/2026, 1.216.0): de losse simulatie, met het ijkpunt van het rekenpakket (255.000 over 300 maanden aan
  // 3,99 %; een aankoop van 300.000 in Vlaanderen, enige woning). Velden op hun OPSCHRIFT, niet op volgorde; de keuzelijsten via
  // het pijltje (een klik in het vak opent de lijst niet, zie kredietdossier-raming). Na elk getal Tab: de pagina rekent bij het
  // verlaten van een veld.
  // ⚠️ 1440×1340 en niet ×1300 sinds 06/12/2026 (beeldvorm.json): met de hogere kaarttitel van AppKit 0.516.2 stond de zin over de
  //    investering 4 px onder de rand, en de controle onderaan deze scène weigerde het beeld (zoals bedoeld).
  ['simulatie', '/krediet/simulatie', async p => {
      const veld = naam => p.locator('.dxbl-fl-item').filter({ hasText: naam });
      // ⚠️ GEEN fill(): het DevExpress-getalveld gooit een met fill gezette waarde weg bij het verlaten (gemeten 07/11: leeg na Tab).
      //    Echte toetsen, maar pas een halve seconde na de klik: anders valt het eerste cijfer weg ("55.000,00" voor 255000).
      const getal = async (naam, waarde) => {
        await veld(naam).locator('input').first().click(); await p.waitForTimeout(500);
        await p.keyboard.press('Meta+A'); await p.keyboard.type(waarde, { delay: 30 });
        await p.keyboard.press('Tab'); await p.waitForTimeout(500);
      };
      const kies = async (naam, optie) => {
        await veld(naam).locator('.dxbl-edit-btn-dropdown').first().click(); await p.waitForTimeout(700);
        await p.getByRole('option', { name: optie }).click(); await p.waitForTimeout(700);
      };
      // ⚠️ Vlak na het laden is de live verbinding er soms nog niet, en dan valt wat je invult in het niets (gezien 07/11: de eerste
      //    ronde lukte in het Nederlands, de volgende twee keer niet). Dus: invullen tot de eerste termijn er staat, hoogstens drie keer.
      const termijn = p.getByText(/^(Eerste termijn|Première échéance)$/).first();
      for (let i = 0; i < 3 && !(await termijn.isVisible()); i++) {
        await p.waitForTimeout(2000);
        await getal(/^(Bedrag|Montant)/, '255000');
        await getal(/^(Looptijd|Durée)/, '300');
        await getal(/^(Rentevoet per jaar|Taux annuel)/, '3,99');
        await kies(/^(Aflossingswijze|Mode de remboursement)/, /^(Gelijkblijvende maandlast|Mensualité constante)$/);
      }
      await termijn.waitFor({ timeout: 10000 });
      // Golf 2, laag B (08/11/2026, 1.217.0): de kosten van het krediet voor het JKP; met de aankoop erbij telt ook de kredietakte.
      await getal(/^(Dossierkosten|Frais de dossier)/, '500');
      await getal(/^(Schattingskosten|Frais d'expertise)/, '300');
      await getal(/^(Verzekeringen per maand|Assurances par mois)/, '45');
      await getal(/^(Aankoopprijs|Prix d'achat)/, '300000');
      await kies(/^(Doel van de raming|Objet de l'estimation)/, /^(Aankoop \(met of zonder werken\)|Achat \(avec ou sans travaux\))$/);
      await kies(/^(Gewest van het pand|Région du bien)/, /^(Vlaams Gewest|Région flamande)$/);
      await kies(/^(Enige eigen woning|Seule habitation propre)/, /^(Ja|Oui)$/);
      await p.getByText(/totale investering van|investissement total de/).first().waitFor({ timeout: 15000 });
      await p.mouse.move(5, 5);
      await p.waitForTimeout(1000);
      // ⚠️ De zin over de investering staat ONDERAAN, en ook buiten het beeld in innerText: met het JKP-blok (1.217.0) schoof ze
      //    onder de rand van 1150 px en de belofte liet het beeld toch door (08/11/2026). Dus meten dat ze IN het venster staat.
      const onder = await p.evaluate(() => {
        const z = [...document.querySelectorAll('p, div')].find(e => e.children.length === 0
          && /totale investering van|investissement total de/.test(e.textContent || ''));
        return z ? z.getBoundingClientRect().bottom - window.innerHeight : null;
      });
      if (onder === null || onder > 0) throw new Error(`investering buiten beeld (${onder} px te laag)`);
  }],
  ['keuzelijsten-variabiliteit', '/beheer/keuzelijsten', async p => {
      await p.getByText(/Kies een lijsttype|Choisissez un type de liste/).first().click();
      await p.waitForTimeout(1200);
      await p.getByText(/^(Variabiliteit \(rentevoetformule\)|Variabilité \(formule de taux\))$/).first().click();
      await p.waitForTimeout(2500);
  }],
  // F7 laag 2 (07/11/2026, 1.213.0): de aflossingswijze per producttype, met het voorstel uit de naam. Eerste vorm met de hand
  // (beeldvorm.json), zoals de variabiliteit.
  ['keuzelijsten-aflossingswijze', '/beheer/keuzelijsten', async p => {
      await p.getByText(/Kies een lijsttype|Choisissez un type de liste/).first().click();
      await p.waitForTimeout(1200);
      await p.getByText(/^(Producttype hypothecair|Type de produit hypothécaire)$/).first().click();
      await p.waitForTimeout(2500);
  }],
  // F7 laag 3 (07/11/2026, 1.215.0): het doel voor de raming per kredietdoel. Na de demo-aanvulling zijn er zeven bevestigd en
  // drie niet (geen voorstel uit de naam).
  ['keuzelijsten-kredietdoel', '/beheer/keuzelijsten', async p => {
      await p.getByText(/Kies een lijsttype|Choisissez un type de liste/).first().click();
      await p.waitForTimeout(1200);
      await p.getByText(/^(Kredietdoel|But du crédit)$/).first().click();
      await p.waitForTimeout(2500);
  }],
  // F7 golf 2, laag C2 (08/11/2026, 1.219.0): de kopie van de referte-indexen. Vraagt een gevulde kopie in de Default-databank: lokaal
  // via een nagebootste CrediMatch met de echte historiek tot 08/2026 (de vaste klok staat op 01/09/2026, dan is 08/2026 de nieuwste
  // die er hoort te zijn). Eerste vorm met de hand in beeldvorm.json.
  ['referte-indexen', '/beheer/referte-indexen', async p => {
      await p.waitForTimeout(2500);
  }],
  ['borderel-fiche',               `/commissie/borderel/${ID.borderel}`],
  ['navigatie',                    '/dashboard'],
  // ── Facturatie (vrijgegeven 06/10/2026). Vraagt de demostap "Facturatie aanvullen" (td13) in tenant_demo. ──
  ['facturen-lijst',               '/facturen'],
  ['factuur-fiche-klad',           `/facturen/${ID.factuurKlad}`],
  // ⚠️ 1700×1300 en niet ×1250 sinds 06/12/2026 (beeldvorm.json), zoals het Franse beeld al had. Met de hogere kaarttitel van AppKit
  //    0.516.2 viel de betaling van 400,00 onderaan half weg, en het bijschrift belooft ze met Wijzigen en Verwijderen.
  ['factuur-fiche',                `/facturen/${ID.factuur}`],
  ['te-factureren',                '/facturen/te-factureren'],
  ['creditnotas-koppelen',         '/facturen/koppels'],
  ['btw-codes-en-artikelen',       '/beheer/facturatie'],
  // ⚠️ DE PEPPOL-KAART IS ENKEL VOOR EEN OPERATOR (fase 5, P2) — en de ronde meldt zich aan als operator. Een
  // kantoorbeheerder, voor wie deze pagina geschreven is, ziet ze nooit. Weghalen (display: none mag hier: ze staat
  // onderaan, er schuift niets op) en NAMETEN dat er geen Peppol-tekst meer in beeld staat — anders faalt een
  // gewijzigde kaarttitel stil en belandt de operatorkaart alsnog in de handleiding.
  ['factuurinstellingen',          '/beheer/facturatie/instellingen', async p => {
      const nog = await p.evaluate(() => {
        for (const k of document.querySelectorAll('.adm-card'))
          if (/^Peppol \((e-facturen versturen|envoi de factures)/.test((k.innerText || '').trim())) k.style.display = 'none';
        return [...document.querySelectorAll('.adm-card')].some(k => k.offsetParent && /Peppol/.test(k.innerText || ''));
      });
      if (nog) throw new Error('de Peppol-kaart (enkel operator) staat nog in beeld');
  }],
  // HANDWERK (zie bovenaan): staat hier zodat de ronde het VERANTWOORDT. Buiten deze lijst werd het in de eerste volle
  // ronde (06/10/2026) als "stil overgeslagen" gemeld — een handwerkbeeld zonder schot bestaat voor de generator niet.
  ['factuur-pdf',                  '/facturen'],
  ['advies-afschrift',             `/credit-files/${ID.dossierAdvies}/advies`],
  // Het mailvenster: een ELEMENTschot (beeldvorm.json). De knop heet in het Frans anders dan in het Nederlands.
  ['factuur-mailen',               `/facturen/${ID.factuurMail}`, async p => {
      await knop(p, 'Mailen', 'Envoyer par e-mail');
      await p.waitForTimeout(1500);
  }],
  ['kredietdossier-facturen',      `/credit-files/${ID.dossierFacturen}`, async p => {
      await p.getByRole('tab', { name: /^(Facturen|Factures)$/ }).first().click();
      await p.waitForTimeout(2500);
  }],

  // ── recepten: een handeling ná het laden ──────────────────────────────────────────────────────────────
  // journaal-onderdelen: op de FICHE zijn het tabjes onder het tabblad Journaal (AppKit 0.449.0, CreditSoft
  // 1.174.0) — vandaar journaalTab(). ⚠️ In de LADE (vanuit een lijst) is het een keuzelijst; dat is een ander
  // beeld — zie 'journaal-lade'. Kredietdossiers staat NIET onder Journaal: dat blijft een eigen tabblad.
  ['journaal-taken',            `/crm/relaties/${ID.relatie}`, p => journaalTab(p, 'Taken', 'Tâches')],
  ['journaal-notities',         `/crm/relaties/${ID.relatie}`, p => journaalTab(p, 'Notities', 'Notes')],
  ['journaal-gesprekken',       `/crm/relaties/${ID.relatie}`, p => journaalTab(p, 'Gesprekken', 'Appels')],
  ['journaal-bijlagen',         `/crm/relaties/${ID.relatie}`, p => journaalTab(p, 'Bijlagen', 'Pièces jointes')],
  ['journaal-mailverkeer',      `/crm/relaties/${ID.relatie}`, p => journaalTab(p, 'Mailverkeer', 'Courrier')],
  ['journaal-logboek',          `/crm/relaties/${ID.relatie}`, p => journaalTab(p, 'Logboek', 'Historique')],
  ['journaal-kredietdossiers',  `/crm/relaties/${ID.relatie}`, p => tab(p, 'Kredietdossiers', 'Dossiers de crédit')],
  ['relaties-fiche-journaal',   `/crm/relaties/${ID.relatie}`, p => journaalTab(p, 'Taken', 'Tâches')],
  // ⚠️ Deze relatie is BEWUST Alain Adriaenssens: hij draagt één gevraagd stuk in de toestand
  // "Ontvangen" (aangeleverd, nog niet beoordeeld). Een relatie zonder stukken toont een lege lijst en
  // bewijst niets over de statuskolom die het bijschrift beschrijft. De VERWACHT-regel hieronder valt
  // om zodra dat stuk verdwijnt — bijvoorbeeld na een her-seed.
  ['relaties-gevraagde-documenten', `/crm/relaties/${ID.relatie}`,
     // ⚠️ NIET via tab(): die bouwt een VERANKERDE regex (^…$) en dit tablabel draagt een teller —
     // "Gevraagd (1)". Dan matcht er niets, en .last().click() loopt in een time-out van 30 s.
     // Daarom werkt tab() wél voor "Taken" en niet hier: dat label heeft geen teller.
     // ⚠️ En let op met het zelf naproeven: een losse tekst in hasText is een SUBSTRING en vindt het tabblad
     // wel. Dan test je een andere matcher dan de code gebruikt en denk je dat je selector deugt.
     // ⚠️ HET LABEL IS OP 30/08/2026 HERNOEMD: "Gevraagde documenten" → "Gevraagd" (FR "Demandés"), omdat
     // de tabrij van een relatiefiche niet paste. Dit recept liep daarna in precies die time-out van 30 s
     // waar de opmerking hierboven voor waarschuwt — de generator ving het, twee beelden vielen uit.
     async p => {
       await p.getByRole('tab', { name: /^(Gevraagd|Demandés)\s*\(/i }).first().click();
       await p.waitForTimeout(2500);
     }],

  // Gelinkte contacten (05/10/2026): dezelfde relatie — de testdata (Journaal vullen) geeft haar twee links. Ook dit
  // tablabel draagt een teller, dus de role met regex en geen tab().
  ['relaties-gelinkt', `/crm/relaties/${ID.relatie}`,
     async p => {
       await p.getByRole('tab', { name: /^(Gelinkt|Liés)\s*\(/i }).first().click();
       await p.waitForTimeout(2000);
     }],

  // vensters en lades
  ['borderel-borderellen',      '/commissie/borderel',            p => tab(p, 'Borderellen', 'Bordereaux')],
  ['borderel-nieuwe-ronde',     '/commissie/borderel',            async p => { await tab(p, 'Borderellen', 'Bordereaux'); await knop(p, 'Nieuwe ronde aanmaken', 'Créer une nouvelle série'); }],
  // ⚠️ 1700×2450 (FR 2526) en niet ×2378 (FR 2430) sinds 10/10/2026 (beeldvorm.json). Onder de vragenlijst staat er een
  //    regel bij ("In de bevestigingsmail staat erbij: …"); op de oude hoogte brak het beeld midden in die zin af en viel
  //    de knop Bewaren eronder weg, waar het vroeger net onder die knop eindigde.
  ['online-afspraken-instellingen', '/crm/online-afspraken',      p => rechterTab(p, ['Instellingen', 'Paramètres'])],
  ['documenttypes-categorieen', '/beheer/documenttypes',          p => knop(p, 'Categorieën beheren', 'Gérer les catégories')],
  ['mail-momenten',             '/beheer/mail-momenten'],
  ['mail-momenten-venster',     '/beheer/mail-momenten',          async p => {
      await p.locator('.dxbl-grid-table tbody tr:not(.dxbl-grid-empty-row)').first().dblclick();
      await p.waitForTimeout(2000);
  }],
  ['mail-momenten-termijn',     '/beheer/mail-momenten',          async p => {
      // ⚠️ Sinds F8 stap 6 (1.231.0) staat er ook een renteherziening die "nadert"/"approche". De woorden maken het eenduidig.
      await p.locator('.dxbl-grid-table tbody tr', { hasText: /uiterste datum van het aanbod nadert|date limite de l'offre approche/ }).first().dblclick();
      await p.waitForTimeout(2000);
  }],
  // F8 stap 6 (11/11/2026): het venster van een klantsignaal. Het moment "renteherziening nadert" staat in de demo (aangemaakt bij de
  // proef van 11/11); dit recept opent het, net als de termijn.
  ['mail-momenten-klantsignaal', '/beheer/mail-momenten',         async p => {
      await p.locator('.dxbl-grid-table tbody tr', { hasText: /renteherziening van een contract nadert|révision du taux d'un contrat approche/ }).first().dblclick();
      await p.waitForTimeout(2000);
  }],
  ['documenttypes-herinnering', '/beheer/documenttypes',          p => knop(p, 'Herinneringen: na 7 dagen', 'Rappels : après 7 jours')],
  ['lead-klant-maken',          `/crm/leads/${ID.lead}`,          p => knop(p, 'Klant van maken', 'En faire un client')],
  ['portaal-toegang',           `/contributors/${ID.aanbrengerMetPortaal}`, p => knop(p, 'Portaal', 'Portail')],
  // CS-101 (14/12/2026): het tabje onder Journaal. Een eigen aanbrenger, zie ID.aanbrengerAanmeldingen in app.mjs.
  ['aanbrengers-portaalaanmeldingen', `/contributors/${ID.aanbrengerAanmeldingen}`, p => journaalTab(p, 'Portaalaanmeldingen', 'Connexions au portail')],
  ['commissieschemas-journaal', `/credit-files/${ID.dossierMetSchema}`, async p => {
      // eerst het journaal openen — de knop staat RECHTSBOVEN, niet in het linkermenu
      await p.evaluate(() => {
        const el = [...document.querySelectorAll('button, a')].find(e => {
          const r = e.getBoundingClientRect();
          return /^(Journaal|Journal)$/i.test((e.textContent || '').trim()) && r.top < 160;
        });
        if (el) el.click();
      });
      await p.waitForTimeout(3500);
      // ⚠️ IN DE LADE IS HET EEN KEUZELIJST, GEEN TABSTROOK. Eén klik opent het menu en laat het OPEN staan —
      // dan bedekt het precies de inhoud die het beeld moet tonen. Het schot lukt, het beeld deugt niet.
      // Dus: openen, het onderdeel kiezen, en het menu laten sluiten.
      // ⚠️ GEEN ESCAPE. Die sloot de HELE lade, niet enkel het keuzemenu — en dan toont het beeld een dossier
      // zónder journaalpaneel, terwijl de alt-tekst juist dat paneel belooft. Het menu sluit vanzelf zodra je
      // een onderdeel kiest; dat is de enige klik die nodig is.
      // ⚠️ HIER STOND `tab(p, "Commissieschema's", …)`, en dat werkte om de VERKEERDE reden: de lade opende
      // toevallig ÓP Commissieschema's, dus die tekst stond op de kiezerknop. Sinds CreditSoft v1.51.0 opent
      // ze op Taken en verdween die tekst — waarna dit recept 30 seconden op niets wachtte. De knop zelf
      // heeft een eigen klasse en die verandert niet mee met wat er toevallig in staat.
      await p.locator('button.adm-section-switch-btn').first().click();
      await p.waitForTimeout(1200);
      await p.locator('button.adm-menu-item')
             .filter({ hasText: /Commissieschema|Schémas de commission|Barèmes de commission/i })
             .first().click();
      await p.waitForTimeout(3000);
  }],
  // ⚠️ De pijplijn staat ONDERAAN het dashboard en valt buiten het schot van dashboard-startscherm — de
  // handleiding beschrijft hem in een eigen sectie en had er geen beeld bij. Dit schot scrolt ernaartoe.
  // Vraagt een INGEVULDE fase-indeling in tenant_demo: zonder koppeling status→fase valt alles onder
  // "Niet ingedeeld" en toont het scherm één kaart plus een melding. Die indeling is er sinds 30/08/2026.
  // ⚠️ L3a (1.221.0): "Dossiers per fase" is geen blok onderaan meer, maar een rij fasetegels bovenaan (data-blok="pijplijn").
  // Tot dan scrolde dit recept naar een h5 die niet meer bestaat: dan scrolde er STIL niets. Nu het anker, en nameten dat er
  // tegels staan met een getal.
  // De tekst belooft "klik op een tegel en eronder klapt de lijst van haar statussen open": het beeld toont dus één tegel open
  // (Ingediend), en het recept eist dat die lijst er staat met meerdere statussen.
  ['dashboard-pijplijn',        '/dashboard', async p => {
      const blok = p.locator('[data-blok="pijplijn"]');
      await blok.waitFor({ timeout: 15000 });
      const tegels = blok.locator('.fase-tegel');
      const aantal = await tegels.count();
      if (aantal < 2) throw new Error(`de pijplijn hoort meerdere fasetegels te tonen, gezien: ${aantal}`);
      const ingediend = tegels.filter({ hasText: /(Ingediend|Introduit)/ }).first();
      await ((await ingediend.count()) ? ingediend : tegels.first()).click();
      const statussen = p.locator('[data-blok="fase-statussen"]');
      await statussen.waitFor({ timeout: 10000 });
      const regels = await statussen.locator('li').count();
      if (regels < 2) throw new Error(`onder de open tegel horen meerdere statussen te staan, gezien: ${regels}`);
      await blok.evaluate(e => e.scrollIntoView({ block: 'start' }));
      await p.waitForTimeout(1500);
  }],
  // ⚠️ DE GRAFIEKEN KREGEN EEN EIGEN SCHOT (02/10/2026), en sinds 06/10/2026 een ELEMENTschot. Tot 06/10 stonden ze
  // onderaan het dashboard en scrolde dit recept naar de eerste grafiektitel. Sindsdien staan ze in ÉÉN rij meteen onder de
  // tegels (CreditSoft 1.169.0, beslist door Dominique): scrollen sneed de bovenkant van de kaarten af en vulde twee derde
  // van het beeld met termijnen. Nu het eigen anker (data-blok="grafieken") — en NAMETEN dat er drie kaarten in staan, met
  // elk hun titel: een lege of half getekende rij haalt anders het merkteken alleen al.
  ['dashboard-grafieken',       '/dashboard', async p => {
      const blok = p.locator('[data-blok="grafieken"]');
      await blok.waitFor({ timeout: 15000 });
      await p.waitForTimeout(2500);
      const titels = await blok.evaluate(b => [...b.querySelectorAll('*')].filter(e => e.children.length === 0
        && /^(Gerealiseerd volume per maand|Volume réalisé par mois|Volume per instelling|Volume par institution|Volume per verantwoordelijke|Volume par responsable)/
             .test((e.textContent || '').trim())).length);
      // > 40 px: een echte grafiek, niet de kleurblokjes van de legende (16 px). Niet > 80: op 240 px hoog was een ring maar 67 px.
      const svgs = await blok.locator('svg').evaluateAll(s => s.filter(x => x.getBoundingClientRect().height > 40).length);
      if (titels !== 3 || svgs < 3)
        throw new Error(`het grafiekblok hoort drie grafieken met titel te tonen, gezien: ${titels} titels, ${svgs} grafieken`);
  }],
  // ⚠️ HET TABBLAD PRODUCTIE VAN HET DASHBOARD (01/10/2026, kans kv6). Twee schoten: de bovenkant (tegels en de
  // eerste grafieken) en de twee aanbrengerlijsten onderaan. Hun EERSTE vorm staat met de hand in
  // beeldvorm.json — een nieuw beeld heeft nog geen PNG om ze uit af te leiden; vanaf de volgende ronde leest
  // de tabel ze zoals alle andere. Merktekens die het VERKEERDE geval uitsluiten: "Omzetting" staat niet op
  // Vandaag (een klik die niet aankwam faalt dus), en "Stilgevallen aanbrengers" staat er enkel als de kaarten
  // gerenderd zijn (zonder aanbrengerrecht niet).
  ['dashboard-productie',       '/dashboard', async p => { await dashboardProductie(p); }],
  ['dashboard-aanbrengers',     '/dashboard', async p => {
      await dashboardProductie(p);
      await p.evaluate(() => {
        const h = [...document.querySelectorAll('h6')].find(e => /^(Aanbrengers|Apporteurs)$/.test((e.textContent || '').trim()));
        h?.closest('.adm-card')?.scrollIntoView({ block: 'start' });
      });
      await p.waitForTimeout(1200);
  }],
  // ⚠️ Het blok "Aan de slag" staat BOVENAAN het dashboard en verschijnt ALLEEN in een omgeving met
  // voorbeeldgegevens. Twee dingen kunnen het stil wegnemen, en dan levert dit schot een beeld van iets
  // anders zonder te melden dat het misging:
  //   · de proefvlag weg (de demo-opruiming haalt hem weg — dan hoort het blok er ook niet meer te staan);
  //   · de voorkeur `creditsoft.aandeslag.weggeklikt` op true voor de gebruiker die het schot maakt.
  // Daarom controleert dit recept dat het blok er ÉCHT staat en faalt het luid als dat niet zo is.
  ['dashboard-aan-de-slag',     '/dashboard', async p => {
      await p.waitForTimeout(1200);
      // ⚠️ L3a (1.221.0): zodra er één stap gedaan is, toont het dashboard enkel een regel met "Toon de stappen". Het beeld en
      // de tekst tonen het hele blok, dus eerst openklikken.
      const toon = p.locator('[data-blok="aandeslag-regel"]').getByText(/^(Toon de stappen|Afficher les étapes)$/);
      if (await toon.count()) { await toon.first().click(); await p.waitForTimeout(1500); }
      const blok = p.locator('.adm-aan-de-slag, [class*="aan-de-slag"], [class*="aandeslag"]').first();
      if (await blok.count() === 0) {
        const tekst = await p.locator('body').innerText();
        if (!/Aan de slag|Pour commencer/.test(tekst))
          throw new Error('Het blok "Aan de slag" staat NIET op het dashboard — geen proefvlag, of weggeklikt '
                        + 'door deze gebruiker (wis reference.adm_user_preferences waar key like \'%aandeslag%\').');
      }
      await p.evaluate(() => window.scrollTo(0, 0));
      await p.waitForTimeout(800);
  }],
  ['voorkeuren-paneel',         '/dashboard',                     p => avatar(p)],
  ['voorkeuren',                '/dashboard',                     p => avatar(p)],
  ['filteren-zoekveld',         '/crm/relaties',                  async p => {
      // ⚠️ `:visible` is hier het hele punt. Zonder dat pakte `.first()` de VERBORGEN globale zoekbalk uit de
      // kopbalk, die eerder in de DOM staat — en dan loopt `fill()` in een time-out op een veld dat niemand ziet.
      const z = p.locator('input[type="search"]:not(.adm-zoek-kopveld):visible, input[placeholder*="oek" i]:not(.adm-zoek-kopveld):visible, input[placeholder*="recherch" i]:not(.adm-zoek-kopveld):visible').first();
      if (await z.count()) { await z.fill('Cuypers'); await p.waitForTimeout(2500); }
  }],
  ['aanbrenger-groepering',     `/contributors/${ID.aanbrenger}`],
  ['bedrijfsfiche-logo',        '/administration/company-profile', async p => {
      // ⚠️ Zocht tot 10/10/2026 een kop op "huisstijl|documenten" — enkel Nederlands. In het Frans heet het blok "Documents
      //    et charte graphique": er scrolde STIL niets (h?.scrollIntoView()), en de knoppenbalk onderaan (Enregistrer ·
      //    Retour) lag over de uitleg van de foto. Het merkteken liet het door, want de tekst staat wél in innerText, alleen
      //    niet in beeld. Vandaar: het blok zelf bovenaan zetten (zelfde keuze als de vormtabel) en daarna METEN dat zijn
      //    boven- en onderkant vrij liggen.
      const gevonden = await p.evaluate(() => {
        const kaart = [...document.querySelectorAll('.adm-card')].find(k => /huisstijl|graphique/i.test(k.textContent || ''));
        kaart?.scrollIntoView({ block: 'start' });
        return !!kaart;
      });
      if (!gevonden) throw new Error('blok Documenten & huisstijl niet gevonden');
      await p.waitForTimeout(1200);
      const vrij = await p.evaluate(() => {
        const kaart = [...document.querySelectorAll('.adm-card')].find(k => /huisstijl|graphique/i.test(k.textContent || ''));
        const r = kaart.getBoundingClientRect(), x = r.left + r.width / 2;
        return [r.top + 6, r.bottom - 6].map(y => { const e = document.elementFromPoint(x, y); return !!e && kaart.contains(e); });
      });
      if (!vrij[0]) throw new Error('bovenkant van het blok ligt niet vrij');
      if (!vrij[1]) throw new Error('onderkant van het blok ligt niet vrij (knoppenbalk)');
  }],
  ['afspraken-per-medewerker',  '/crm/afspraken', async p => {
      // ⚠️ Stond hier als kaal paginabezoek. Dat de kolomweergave in beeld kwam, was TOEVAL: de agenda
      // onthoudt de gekozen weergave per gebruiker. Bij een verse gebruiker of na een reset toont hetzelfde
      // recept de samengevoegde weergave — en dan is het beeld niet wat het bijschrift zegt.
      await p.getByText(/^(Per medewerker|Par collaborateur)$/).first().click();
      await p.waitForTimeout(1500);
      // ⚠️⚠️ EN NAAR EEN VASTE WERKDAG BLADEREN (06/09/2026). Dit recept liet de agenda op "vandaag" staan.
      // ADM_TIJD_VAST bevriest de klok van de SERVER, maar DxScheduler leest "vandaag" uit de BROWSER — en
      // die staat op de echte dag. Een ronde op zondag leverde daardoor zeven LEGE kolommen op: 42 KB minder
      // dan het vorige beeld, en de handleiding beloofde "wie wat heeft staan" boven een lege agenda.
      // De kolomtelling hieronder ving dat niet: kolommen zijn er ook zonder afspraken. Structuur is geen
      // inhoud. Zelfde aanpak als `agenda-afwezigheid`: bladeren tot een vaste dag in beeld staat.
      let gevonden = false;
      // ⚠️ 200 en niet 40 (02/10/2026): in de DAGweergave is één klik één dag, en het vertrekpunt is de ECHTE dag —
      //    Meetings.razor start op DateTime.Today, niet op de vaste klok (AdmTijd). Op 02/10 lag 22/08 41 dagen terug
      //    en faalde dit in beide talen. 200 houdt tot ver in 2027; de echte oplossing is de agenda op AdmTijd laten
      //    starten (dan ligt 02/09 VÓÓRUIT en moeten deze recepten in twee richtingen zoeken).
      // 🔁 08/10/2026: Meetings.razor start nu op AdmTijd.Vandaag (de vaste klok, 01/09) — precies "de echte oplossing"
      //    van hierboven. 02/09 ligt dan VÓÓRUIT: eerst vooruit zoeken (een paar klikken), pas daarna achteruit. Zonder
      //    die eerste lus bladerde dit recept weg van 2 september en faalde het in beide talen.
      const merk = /\b2 (september|septembre) 2026/;
      for (let i = 0; i < 10 && !gevonden; i++) {
        if (merk.test(await p.locator('body').innerText())) { gevonden = true; break; }
        await p.locator('.dxbl-sc-nav-next, button[title*="volgende" i], button[title*="suivant" i]')
               .first().click().catch(() => {});
        await p.waitForTimeout(400);
      }
      for (let i = 0; i < 200 && !gevonden; i++) {
        // ⚠️⚠️ \b VÓÓR HET DAGNUMMER, en dat is geen netheid maar de reparatie van 15/09/2026.
        // Zonder die grens matcht `2 september` ÓÓK binnenin "1**2 september**" en "2**2 september**".
        // Dit recept bladert terug vanaf de dag van de BROWSER: op 06/09 kwam het nooit langs 12 september
        // en werkte het; op 15/09 stopte de lus meteen op 12 september, telde de 2 afspraken van díé dag en
        // meldde "een lege agenda toont niet wie". Een merkteken moet het VERKEERDE geval uitsluiten — dit
        // bevestigde enkel het juiste. Getoetst: \b2 matcht "2 september" wel en "12/22 september" niet.
        if (/\b2 (september|septembre) 2026/.test(await p.locator('body').innerText())) { gevonden = true; break; }
        await p.locator('.dxbl-sc-nav-prev, button[title*="vorige" i], button[title*="précédent" i]')
               .first().click().catch(() => {});
        await p.waitForTimeout(400);
      }
      if (!gevonden) throw new Error('02/09/2026 niet bereikt — de agenda staat op een andere weergave');
      await p.waitForTimeout(2000);
      // ⚠️ En de belofte is "een kolom per medewerker". Dat is geen tekst maar een STRUCTUUR, dus tellen we
      // de kolomkoppen. Een merkteken op een medewerkersnaam bewijst niets: die naam staat ook in de legende
      // boven de samengevoegde weergave.
      const kolommen = await p.evaluate(() =>
        new Set([...document.querySelectorAll('.dxbl-sc-resource-hr')]
          .map(e => e.textContent?.trim()).filter(Boolean)).size);
      if (kolommen < 2) throw new Error(`slechts ${kolommen} medewerkerskolom(men) — dit is niet de weergave per medewerker`);
      // 🔨 EN DE INHOUD, want dat is waar het beeld voor bestaat.
      const blokken = await p.evaluate(() => document.querySelectorAll('.dxbl-sc-apt').length);
      if (blokken < 3) throw new Error(`slechts ${blokken} afspraakblok(ken) — een lege agenda toont niet wie wat heeft staan`);
  }],
  // ⚠️ HET BEELD TOONDE HET VERKEERDE SCHERM. Het recept wees naar /beheer/afwezigheden — het beheerscherm
  // "Verlof & sluitingsdagen" — terwijl het in de handleiding onder de kop "Wat u in de agenda ziet" staat
  // en de alt de AGENDA belooft met gearceerde kolommen. Er viel voor dit beeld geen merkteken af te
  // leiden, dus de beloftecontrole zweeg erover: het stond bij "niet gecontroleerd" en niet bij "fout".
  // De arcering hangt bovendien aan de DATUM — het verlof in tenant_demo loopt 18–24/08 — dus één week
  // terugbladeren hoort bij het recept.
  ['agenda-afwezigheid',        '/crm/afspraken', async p => {
      await p.getByText(/^(Per medewerker|Par collaborateur)$/).first().click();
      await p.waitForTimeout(1500);
      // ⚠️ 22/08/2026 is de ENIGE dag waarop twee medewerkers samen afwezig zijn in tenant_demo (Eva Coppens
      // 18–24/08 verlof, Jana Michiels 22/08 opleiding). Terugbladeren tot die dag in beeld staat — tellen
      // hoeveel keer je moet klikken werkt niet, want de weergave (dag/week) onthoudt zichzelf per gebruiker.
      let gevonden = false;
      // ⚠️ 200 en niet 40 (02/10/2026): in de DAGweergave is één klik één dag, en het vertrekpunt is de ECHTE dag —
      //    Meetings.razor start op DateTime.Today, niet op de vaste klok (AdmTijd). Op 02/10 lag 22/08 41 dagen terug
      //    en faalde dit in beide talen. 200 houdt tot ver in 2027; de echte oplossing is de agenda op AdmTijd laten
      //    starten (dan ligt 02/09 VÓÓRUIT en moeten deze recepten in twee richtingen zoeken).
      for (let i = 0; i < 200 && !gevonden; i++) {
        if (/\b22 (augustus|août) 2026/.test(await p.locator('body').innerText())) { gevonden = true; break; }
        await p.locator('.dxbl-sc-nav-prev, button[title*="vorige" i], button[title*="précédent" i]')
               .first().click().catch(() => {});
        await p.waitForTimeout(400);
      }
      if (!gevonden) throw new Error('22/08/2026 niet bereikt — de agenda staat op een andere weergave');
      await p.waitForTimeout(2000);
      // ⚠️ EN NU HET ENIGE DAT ER ECHT TOE DOET. Een merkteken op "Eva Coppens" bewijst niets: dat is een
      // kolomkop en staat er ook zonder verlof. De ARCERING is de belofte, dus die meten we in de DOM.
      const gearceerd = await p.evaluate(() => document.querySelectorAll('.adm-afwezig').length);
      if (gearceerd < 2) throw new Error(`slechts ${gearceerd} gearceerde cellen — de handleiding belooft twee afwezige medewerkers`);
  }],
  ['portaal-dossier-detail',    '/portal-intermediary/dossiers',  async p => {
      // ⚠️ HET BEELD TOONDE DE LIJST. In dit portaal opent een dossier via de LINK op het kenmerk, niet met een
      // dubbelklik op de rij — die doet niets. En het merkteken stond op "Kredietbedrag", wat óók een kolomkop
      // van de lijst is: de controle bevestigde dus keurig het verkeerde scherm.
      // ⚠️ NIET "de eerste link in de rij": sinds 1.180.0 (11/10/2026) is dat het PIJLTJE vooraan (AdmGrid.RijLink), en
      // dat opent het dossier in een ANDER tabblad — dit tabblad bleef op de lijst staan en de belofte hieronder
      // ("Aanvragers") hield het beeld terecht tegen. De link op het dossiernummer draagt geen target.
      await p.locator('tbody a:not([target="_blank"])').first().click();
      await p.waitForURL(/\/portal-intermediary\/dossiers\/[0-9a-f-]{36}/, { timeout: 15000 });
      await p.waitForTimeout(3500);
  }],
  // 1.198.0: "+ Nieuwe klant" in het venster Aanvrager koppelen — enkel in het portaal (de backoffice heeft het
  // relatiescherm). Zelfde weg naar het dossier als hierboven; het venster blijft LEEG: wat het beeld moet tonen, zijn
  // de zes velden, niet een verzonnen klant.
  ['portaal-nieuwe-klant',      '/portal-intermediary/dossiers',  async p => {
      await p.locator('tbody a:not([target="_blank"])').first().click();
      await p.waitForURL(/\/portal-intermediary\/dossiers\/[0-9a-f-]{36}/, { timeout: 15000 });
      await p.waitForTimeout(3000);
      await knop(p, '\\+ Aanvrager koppelen', '\\+ Lier un demandeur');   // knop() maakt er een regex van
      await p.waitForTimeout(1500);
      await knop(p, '\\+ Nieuwe klant', '\\+ Nouveau client');
      await p.waitForTimeout(1500);
  }],
  // 1.199.0: het advies in het portaal — dezelfde pagina als in de backoffice, in de schil van het portaal. Het Franse beeld op
  // een dossier met een Franstalige klant (zoals adviesInDeTaalVanHetBeeld voor de backoffice).
  ['portaal-advies',            `/portal-intermediary/dossiers/${ID.dossierAdviesPortaal}/advies`, async p => {
      await p.waitForTimeout(2500);
      if ((await p.getByText(/^(Bewaren|Enregistrer)$/).first().innerText()).startsWith('Enregistrer')) {
        await p.goto(p.url().replace(ID.dossierAdviesPortaal, ID.dossierAdviesPortaalFr), { waitUntil: 'networkidle' });
        await p.waitForTimeout(2500);
      }
  }],
  // ⚠️ Stond van 29/08 tot 23/11/2026 op '/beheer/klantportaal': het BEHEERSCHERM Portaalvormgeving, terwijl het bijschrift
  //    "Bekijk als klant" belooft (gele balk, ← Voorbeeld sluiten, de stukken met hun status). Achttien rondes groen, want de
  //    controle zocht "Voorbeeld", en dat woord staat ook in het voorbeeldpaneel van het beheerscherm.
  ['klantportaal-klant',        `/klantportaal/voorbeeld/${ID.dossierKlantportaal}`],
  ['rapporten-periode',         '/rapporten', async p => {
      // ⚠️ Een kaal paginabezoek gaf de rapportenBIBLIOTHEEK, niet het venster met Van/Tot en met en de
      // knoppen Afdrukken en Sluiten. Het rapport moet eerst aangeklikt worden.
      await p.getByText(/Gerealiseerd \+ commissiebedrag|Réalisés \+ montant/).first().click();
      await p.waitForTimeout(2500);
  }],
  ['rapporten-voorbeeld',       '/rapporten'],
  ['gebruikers-fiche',          '/administration/users', async p => {
      // ⚠️ Stond hier als kaal paginabezoek — en dan is er geen fiche te fotograferen. De fiche zit achter
      // de chevron van de rij (vloot-regel: alles in een lijst-werkbalk is de chevron-knop).
      await p.locator('tbody tr:not(.dxbl-grid-empty-row)').first().locator('button').first().click();
      await p.waitForTimeout(1200);
      await p.locator('[role=dialog]').first().getByText(/^(Fiche)$/).first().click();
      await p.waitForTimeout(2500);
  }],
  // ⚠️ Een EIGEN ROUTE, geen tabblad. Het dossierscherm heeft geen tabblad "Commissieschema's" — die zitten
  // in het journaal, achter de knop rechtsboven. Ik klikte op iets dat er niet is, in beide talen.
  ['commissieschema-fiche',     `/credit-files/${ID.dossierMetSchema}/commissieschema/${ID.schema}`],
  ['afspraak-venster',          '/crm/afspraken', async p => {
      // ⚠️ Stond hier als kaal paginabezoek — dan toont het beeld de agenda en niet het venster dat de
      // handleiding belooft. De beloftecontrole ving dat; met het oog was het niet opgevallen.
      // ⚠️ EN ER IS GEEN KNOP. "Nieuwe afspraak" / "Nouveau rendez-vous" is de TITEL van het venster
      // (Meetings.razor, sleutel new_title), niet het opschrift van een knop. Het venster opent door in
      // een lege cel van de agenda te dubbelklikken. In het Nederlands sloeg de tekstklik toevallig aan
      // op de titel van een reeds open venster; in het Frans liep hij in een time-out van 30 seconden.
      // ⚠️ EN HET WERD HET VERKEERDE VENSTER. De terugval `button:has-text("Nieuw")` pakte "Nieuwe taak" uit
      // de bovenbalk — die staat op ELKE pagina. Het beeld toonde daardoor het TAKENvenster op het
      // takenscherm, terwijl de handleiding een afspraakvenster belooft met Terugkerend, Hele dag, Locatie
      // en Aanbrenger. Het oude merkteken "Verantwoordelijke" liet dat door: dat woord staat in beide.
      // ⚠️⚠️ EERST NAAR EEN VASTE DAG BLADEREN (07/09/2026). Dit recept keek naar "vandaag" en dat werkte
      // zolang de ronde toevallig rond 02/09 draaide. ADM_TIJD_VAST bevriest de klok van de SERVER;
      // DxScheduler leest "vandaag" uit de BROWSER, en die staat op de echte dag. Vijf dagen later landde
      // cel 12 in een andere week en opende er geen nieuw-venster meer — de ronde meldde "belofte niet op
      // het scherm" in beide talen. `afspraken-per-medewerker` en `agenda-afwezigheid` doen dit al; dit
      // recept was de enige agenda-schot dat het niet deed. Dezelfde valkuil, derde gedaante.
      // ⚠️ NAAR DE WEEK VAN 2 SEPTEMBER 2026, en die kop is een BEREIK: "31 augustus 2026 - 4 september
      //    2026". Op "2 september 2026" testen matcht dus nooit — dat is de vorm die de dagweergave van
      //    `afspraken-per-medewerker` toont, en ik nam ze klakkeloos over. Gemeten door de koppen tijdens
      //    het terugbladeren af te drukken.
      let opDeDag = false;
      for (let i = 0; i < 40 && !opDeDag; i++) {
        if (/\b31 (augustus|août) 2026/.test(await p.locator('body').innerText())) { opDeDag = true; break; }
        await p.locator('.dxbl-sc-nav-prev, button[title*="vorige" i], button[title*="précédent" i]')
               .first().click().catch(() => {});
        await p.waitForTimeout(400);
      }
      if (!opDeDag) {
        // ⚠️ De melding DRAAGT wat er wél stond. Een grendel die enkel "niet bereikt" zegt, laat de volgende
        //    in de UI zoeken — en die zoekt makkelijk in de verkeerde klant. Mij overkwam dat.
        const kop = (await p.locator('.dxbl-scheduler, main').first().innerText()).replace(/\s+/g, ' ').slice(0, 300);
        console.log(`\n   ── wat de agenda toont ──\n   ${kop}\n`);
        throw new Error('de week van 02/09/2026 niet bereikt — zie de kop hierboven');
      }

      // De cel opent enkel met een ECHTE muis-dubbelklik; locator.dblclick loopt op een overlay vast.
      const cel = await p.locator('.dxbl-sc-time-cell:visible').nth(12).boundingBox();
      await p.mouse.dblclick(cel.x + cel.width / 2, cel.y + cel.height / 2);
      await p.waitForTimeout(3000);
  }],
  ['globaal-overzicht-voorinstelling', '/credit-files/overview', async p => {
      // ⚠️ Het is GEEN keuzelijst maar een werkbalkknop met de huidige voorinstelling als opschrift
      // ("Lopend" / "En cours"). Op `.dxbl-combobox, select` mikken liep in beide talen in een time-out.
      // ⚠️ Op de ROL "button" mikken klikt het omhulsel aan en niet het opschrift: de lijst klapt dan niet
      // open, zonder fout. Gemeten: op de exacte tekst klikken werkt wél. Beide talen, want het opschrift
      // is de huidige voorinstelling.
      await p.getByText(/^(Lopend|En cours)$/).first().click();
      await p.waitForTimeout(2000);
  }],
  ['hoofdbalk',                 '/dashboard'],
  ['menu-links',                '/dashboard', async p => {
      // ⚠️ De alt-tekst belooft de OPENGEKLAPTE groepen CRM en Krediet. Dichtgeklapt toont het menu
      // "Kredietinstellingen" niet en is het beeld niet wat de handleiding zegt dat het is.
      for (const [nl, fr] of [['CRM', 'CRM'], ['Krediet', 'Crédit']]) {
        const g = p.locator('aside.sidebar').getByText(new RegExp(`^(${nl}|${fr})$`)).first();
        if (await g.count()) { await g.click().catch(() => {}); await p.waitForTimeout(600); }
      }
      await p.waitForTimeout(800);
  }],
  // ⚠️ Deze twee stonden in GEEN van beide lijsten en werden stil overgeslagen. Gevonden door de
  // zelfcontrole onderaan — die vergelijkt met de MAP, niet met een lijst die ik met de hand bijhoud.
  ['verzendadressen-bewerken',  '/administration/sender-addresses', async p => {
      const r = p.locator('tr').nth(1); if (await r.count()) { await r.dblclick(); await p.waitForTimeout(2500); }
  }],
  ['journaal-lade',             '/crm/relaties', async p => {
      // ⚠️ Een rij AANKLIKKEN volstaat niet: de lade blijft dan dicht en het beeld toont enkel de lijst met
      // een verticaal "Journaal"-labeltje aan de rand — terwijl de alt-tekst een OPEN lade belooft.
      const r = p.locator('tr').nth(1);
      if (await r.count()) { await r.click(); await p.waitForTimeout(2000); }
      await rechterTab(p, ['Journaal', 'Journal']);
      await p.locator('button.adm-menu-item')
             .filter({ hasText: /Kredietdossiers|Dossiers de crédit/i })
             .first().click().catch(() => {});
      await p.waitForTimeout(3000);
  }],
];

// ⚠️ NOG GEEN RECEPT. Deze beelden vragen een handeling (een tabblad openen, een venster, een keuze) en die
// stond nergens opgeschreven. Ze worden NIET geschoten en NIET stilzwijgend overgeslagen: de generator noemt
// ze aan het eind. Wie er een toevoegt, verplaatst hem naar SCHOTEN met een `na`.
// ⚠️ LEEG SINDS 28/08/2026 — alle 33 kregen een recept, uitgeschreven op basis van de alt-teksten in de
// handleiding (dát is waar het recept al die tijd stond, alleen niet als code). Blijft er ooit iets over,
// zet het hier: de generator noemt de namen dan aan het eind in plaats van ze stil over te slaan.
const ZONDER_RECEPT = [];
const _OUD_ZONDER_RECEPT = [
  'aanbrenger-groepering', 'afspraak-venster', 'afspraken-per-medewerker', 'agenda-afwezigheid',
  'bedrijfsfiche-logo', 'borderel-borderellen', 'borderel-nieuwe-ronde', 'commissieschema-fiche',
  'commissieschemas-journaal', 'documenttypes-categorieen', 'filteren-zoekveld', 'gebruikers-fiche',
  'globaal-overzicht-voorinstelling', 'hoofdbalk', 'journaal-bijlagen', 'journaal-gesprekken',
  'journaal-kredietdossiers', 'journaal-lade', 'journaal-logboek', 'journaal-mailverkeer',
  'journaal-notities', 'journaal-taken', 'klantportaal-klant', 'lead-klant-maken', 'menu-links',
  'online-afspraken-instellingen', 'portaal-dossier-detail', 'portaal-toegang', 'rapporten-periode',
  'rapporten-voorbeeld', 'relaties-fiche-journaal', 'voorkeuren', 'voorkeuren-paneel',
];


// ── hulpjes voor de recepten ────────────────────────────────────────────────────────────────────────────
// ⚠️ Klik tabbladen op PLAATS-en-tekst, niet op tekst alleen: "Instellingen" en "Notities" staan ook in het
// linkermenu, en dan navigeert het schot weg zonder dat je het merkt. Kost je een beeld van een ander scherm.
// ⚠️ TWEETALIG, want de FR-ronde faalde anders. Op 28/08 klikten deze hulpjes enkel op de Nederlandse
// tekst; zes Franse beelden liepen daardoor in een time-out. Alle vertalingen zijn uit de broncode gehaald
// (Journaal/*/*.cs en de Tr-woordenboeken), niet geraden — "Gesprekken" is in het Frans "Appels", niet
// "Conversations", en dat had ik fout gegokt.
const alt = (nl, fr) => new RegExp(`^(${nl}|${fr})$`, 'i');
const tab = async (p, nl, fr) => {
  await p.locator('span:visible', { hasText: alt(nl, fr) }).last().click();
  await p.waitForTimeout(2500);
};
// Een tabje onder het tabblad Journaal van een fiche (AppKit 0.449.0, AdmFicheGroep): eerst de groep openen. Het
// tabje bestaat pas in de pagina zodra Journaal open staat, dus tab() alleen loopt in een time-out van 30 s.
const journaalTab = async (p, nl, fr) => {
  await p.getByRole('tab', { name: /^(Journaal|Journal)$/ }).first().click();
  await p.waitForTimeout(2000);
  await tab(p, nl, fr);
};
const knop = async (p, nl, fr) => {
  await p.getByText(alt(nl, fr)).first().click(); await p.waitForTimeout(2500);
};
const rechterTab = async (p, naam) => {
  await p.evaluate((namen) => {
    const bw = window.innerWidth;
    const el = [...document.querySelectorAll('button, div, span, a')].find(e => {
      const r = e.getBoundingClientRect();
      return namen.includes((e.textContent || '').trim()) && r.left > bw - 120 && r.height > 40;
    });
    if (el) el.click();
  }, naam);
  await p.waitForTimeout(3000);
};
// ⚠️ L3a (CreditSoft 1.221.0, 08/11/2026): de lijsten Opvolging en Stilgevallen staan niet meer altijd op het dashboard.
// Ze openen ter plaatse met een klik op hun regel in het blok Vraagt aandacht. Deze hulp klikt de regel aan en eist daarna dat
// ze open staat (aria-expanded) én dat het blok met het anker er is: een klik die niet aankwam, levert anders een beeld van
// het dashboard zonder lijst, en het merkteken van de lijst staat dan nergens.
// ⚠️ Het patroon van de regel moet ▸ én ▾ toelaten: na de klik draait het pijltje, en een patroon met enkel ▸ vindt de knop
// dan niet meer (30 s wachten op getAttribute). En geen \b na de naam: het getal staat er vlak tegen ("Opvolging36").
async function aandachtOpen(p, regel, anker) {
  const knop = p.locator('[data-blok="vraagt-aandacht"] button.aandacht-regel').filter({ hasText: regel }).first();
  await knop.waitFor({ timeout: 15000 });
  for (let i = 0; i < 3 && (await knop.getAttribute('aria-expanded')) !== 'true'; i++) {
    await knop.click(); await p.waitForTimeout(1200);
  }
  if ((await knop.getAttribute('aria-expanded')) !== 'true')
    throw new Error(`de regel ${regel} in Vraagt aandacht ging niet open`);
  const blok = p.locator(`[data-blok="${anker}"]`);
  await blok.waitFor({ timeout: 15000 });
  return blok;
}

// Het tabblad Productie op het dashboard openen en wachten tot de vier grafieken getekend zijn — zelfde reden
// als bij aanbrengers-productie: DevExpress tekent ze pas na de eerste paint, en lege kaders zijn een fout beeld.
async function dashboardProductie(p) {
  await p.locator('.dxbl-tabs').getByText(/^(Productie|Production)$/).first().click();
  await p.waitForSelector('.adm-metric', { timeout: 15000 });
  await p.waitForFunction(() => document.querySelectorAll('.productie-raster svg').length >= 4, null, { timeout: 20000 });
  await p.waitForTimeout(1500);
}

const avatar = async (p) => {
  await p.evaluate(() => {
    const el = [...document.querySelectorAll('button, div, span')].find(e => {
      const r = e.getBoundingClientRect();
      return r.top < 60 && r.left > window.innerWidth - 90 && r.width > 20 && r.width < 60;
    });
    if (el) el.click();
  });
  await p.waitForTimeout(2500);
};


// ── DE BELOFTE CONTROLEREN ──────────────────────────────────────────────────────────────────────────────
//
// ⚠️ WAAROM DIT ER IS. Een generator kan enkel melden dát hij een bestand schreef, niet of er het juiste op
// staat. Op 28/08/2026 werden drie beelden netjes "geschreven" en toonden ze het verkeerde: een keuzelijst
// die openbleef en juist de inhoud bedekte, een Escape die de hele lade sloot, en een venster dat niet open
// was. Vier nagekeken, drie fout — op 175 beelden is steekproeven dan geen controle maar een gok.
//
// DE ALT-TEKST IS DE SPECIFICATIE. "Het venster Nieuwe ronde aanmaken met de velden Jaar, Maand en
// Documentdatum" zegt precies wat er op het beeld hoort te staan. Die tekst staat al in de handleiding, voor
// de blinde lezer — hier wordt ze ook de controle.
//
// Werkwijze: het merkteken komt uit VERWACHT als het er staat, anders wordt het uit de alt-tekst afgeleid.
// Staat het niet op het scherm, dan wordt het beeld NIET geschreven en volgt de naam in het verslag.
const VERWACHT = {
  // De dossierkop: de documenten die niet in orde zijn én een verstreken termijn. Een lege kop ("Niets dringends") of een
  // ingeklapte ("2 punten vragen aandacht") draagt geen van beide.
  'kredietdossier-overzicht':   /gevraagde documenten nog niet in orde[\s\S]*verstreken|documents demandés pas encore en ordre[\s\S]*dépassée/,
  // 09/11/2026: een eigen merkteken. Het afgeleide uit de beschrijving viel weg toen DEMO-3587 (terecht) van "Krediet zonder gevolg" naar
  // "Commissie uitbetaald" ging: de beschrijving sprak van een afgesloten status met een reden van afvallen.
  'kredietdossier-fiche':       /^(?=[\s\S]*(Commissie uitbetaald|Commission payée))[\s\S]*(Kredietaanvragers \(\d|Demandeurs de crédit \(\d)/,
  // Staat de vraag in het live voorbeeld, dan werkte de editor écht (tekst, geen veldwaarde). Op een statisch
  // scherm blijft het voorbeeld leeg — precies wat van 22/08 tot 24/09 onopgemerkt bleef.
  'kantoorprofiel-vragenlijst': /Wat is uw netto maandinkomen|Quel est votre revenu net mensuel/,
  // Vensters: de titel alléén volstaat niet — die staat vaak ook op de knop eronder. Neem iets dat ENKEL
  // in het geopende venster voorkomt.
  'borderel-nieuwe-ronde':      /Voorbeeld tonen|Afficher l'aperçu/i,
  'portaal-toegang':            /Nieuw tijdelijk wachtwoord|Nouveau mot de passe/i,
  // De zin bovenaan, en NIET de tabnaam: die staat er ook als het tabje dicht is. Zonder aanmeldingen staat er "nog niet aangemeld".
  'aanbrengers-portaalaanmeldingen': /Laatst aangemeld op|Dernière connexion le/,
  'lead-klant-maken':           /Documenttaal|Langue des documents/i,
  // Het venster Aanvrager koppelen draagt de knop "+ Nieuwe klant" ook — de taal staat ENKEL in het nieuwe venster.
  'portaal-nieuwe-klant':       /Taal van de documenten|Langue des documents/,
  // De portaalschil ÉN de adviespagina: zonder het eerste is het het backofficebeeld, zonder het tweede een weigering.
  'portaal-advies':             /Mijn dossiers[\s\S]*Advies of geen advies|Mes dossiers[\s\S]*Conseil ou pas de conseil/,
  'documenttypes-categorieen':  /Categorie|Catégorie/i,
  'documenttypes-herinnering':  /Herinneren na|Rappeler après/,
  'mail-momenten':              /krijgt de status|reçoit le statut/,
  'mail-momenten-venster':      /Voorstellen:|Proposer :/,
  'mail-momenten-termijn':      /Dagen vooraf|Jours avant/,
  // F8 stap 6: de vaste ontvanger met de afmeldlink bestaat enkel bij een klantsignaal (sinds 1.231.0).
  'mail-momenten-klantsignaal': /eigen mail met een afmeldlink|e-mail personnel avec un lien de désinscription/,
  'voorkeuren-paneel':          /Kies foto|Choisir une photo|Omgevingsgrootte|Taille/i,
  'voorkeuren':                 /Kies foto|Choisir une photo|Omgevingsgrootte|Taille/i,
  'journaal-lade':              /Kredietdossiers|Dossiers de crédit/i,
  // ⚠️ Niet op "Per aanbrenger" — dat is de tabbladnaam en staat er ook wanneer het tabblad DICHT is.
  //    "Openstaande transacties" hoort bij de kaart die enkel op dit tabblad staat.
  'commissie-vooruitzicht-aanbrengers': /Openstaande transacties|Transactions en attente/i,
  // ⚠️ Niet op "schema" — dat staat al in de paginatitel en bewijst enkel dat je op het juiste TABBLAD zit.
  // Herberekenen verschijnt alleen bij een ACTIEF schema, en dát is wat het bijschrift belooft.
  'commissieschemas-journaal':  /Herberekenen|Recalculer/i,
  // Een VRIJ BLOK met zijn uur. "Vrij" alleen staat ook in de legende, en die staat er ook bij een lege agenda.
  'online-afspraken-agenda':    /(Vrij|Libre)\s+\d\d:\d\d\s*-\s*\d\d:\d\d/,
  'online-afspraken-instellingen': /Vragenlijst|Questionnaire|Locaties|Lieux/i,
  'filteren-zoekveld':          /Cuypers/i,
  // Commissiebarema: telkens iets dat ENKEL in de beloofde toestand staat, niet de schermtitel.
  'commissiebarema-versies':    /(?=[\s\S]*(Geldt nu|En vigueur))(?=[\s\S]*(Inlezen uit een bestand|Importer depuis un fichier))/,
  // Klaar én gekoppeld: het label staat er enkel als elke naam een kredietinstelling heeft.
  'commissiebarema-inlezen':    /(?=[\s\S]*(klaar om in te lezen|prêt à importer))(?=[\s\S]*commissiebarema-voorbeeld\.csv)/,
  // De drie maatschappijen in de regeltabel; "Commissiebarema 2026" staat ook in de lijst ervóór.
  'commissiebarema-versie':     /(?=[\s\S]*Record)(?=[\s\S]*Formule B)(?=[\s\S]*Allianz)/,
  // De trappen afstand met wat de commissie wordt (tekst in een tabel). De terugvorderingstrap staat in invulvelden en
  // wordt in het recept getoetst.
  'commissiebarema-regel':      /(?=[\s\S]*(Commissie wordt|Commission devient)[\s\S]*1,50 %)(?=[\s\S]*(Terugvordering bij|Récupération en cas))/,
  // De knop Verdelen ÉN de melding: beide toestanden die het bijschrift belooft.
  'commissie-te-bevestigen':    /(?=[\s\S]*(Verdelen|Répartir))(?=[\s\S]*(Geen standaardpercentage|Pas de pourcentage standard))/,
  'terugvordering-te-bevestigen': /(?=[\s\S]*10\/07\/2026)(?=[\s\S]*(Terugvorderen|Récupérer))/,
  // Opengeklapt: de link onderaan het blok staat er enkel open.
  'kredietdossier-commissievoorstel': /Vervroegde terugbetaling of opeising|Remboursement anticipé ou exigibilité/,
  'gebruikers-fiche':           /Mailhandtekening|Signature|Toon in keuzelijsten|listes de choix/i,
  // ⚠️ Niet op de kop "Aan de slag": die zegt enkel dat het blok er staat, niet dat de STAPPEN erin staan —
  // en het blok toont ook een klaar-toestand zonder stappen. Deze zin komt alleen voor als eerste stap.
  'dashboard-aan-de-slag':      /Vul uw Bedrijfsfiche in|Complétez votre Fiche d'entreprise/i,
  'hoofdbalk':                  /Nieuwe taak|Nouvelle tâche/i,
  'menu-links':                 /Kredietinstellingen|Institutions de crédit/i,
  'documenten-valideren':       /Te valideren|À valider|Wachttijd|attente/i,
  // Op een FASENAAM en niet op de kop: die staat er ook wanneer alles onder "Niet ingedeeld" valt.
  'dashboard-pijplijn':         /In behandeling|En traitement|Zonder gevolg|Sans suite/i,
  'dashboard-productie':        /Omzetting|Taux de conversion/,
  'dashboard-grafieken':        /Volume per instelling|Volume par institution/,   // zichtbaarheid meet het recept zelf
  'dashboard-aanbrengers':      /Stilgevallen aanbrengers|Apporteurs à l'arrêt/,
  // Niet op het TABBLAD zoeken maar op de INHOUD: het tablabel staat er ook bij een lege lijst.
  'relaties-gevraagde-documenten': /Laatste 3 loonfiches|3 derniers|Ontvangen|Reçu/i,
  // Enkel als er een link GETOOND wordt: "Ex-partner" staat in de kolom Soort, niet op een leeg tabblad (dat zegt "Nog geen …").
  'relaties-gelinkt': /Ex-partner|Ex-partenaire/,
  // Sinds 1.239.28 (W-263) staan Begin en Prioriteit standaard verborgen (kolomkiezer); de vervaldatum heet "Tegen".
  'taken-overzicht':            /^(?=[\s\S]*(Vervaldatum|Échéance))(?=[\s\S]*(Verantwoordelijke|Responsable))/,
  // mak12: de kolomkop Hangt aan staat op Taken én op Notities; 'Inhoud' enkel op Notities.
  'notities-lijst':             /Inhoud|Contenu/,
  // Een kolomkop: staat er enkel als de lijst getoond wordt, NIET bij de melding "nog geen opvolgstatus ingesteld".
  'opvolging-na-akte':          /Laatste opmerking|Dernière remarque/,
  'kredietdossiers-overdragen': /Komen van|Proviennent de/,   // staat enkel in het venster, en pas met een selectie
  // mak4: het VOORBEELD én een overgeslagen ontvanger — een venster zonder selectie of zonder de demo-afmelding haalt dit niet.
  'groepsmail-venster':         /^(?=[\s\S]*(Voorbeeld voor|Aperçu pour))(?=[\s\S]*(geen groepsmail: 1|pas d'e-mail groupé : 1))/,
  'wachtwoord':                 /Huidig wachtwoord|Mot de passe actuel/i,
  'keuzelijsten':               /Nationaliteit|Nationalité|Volgorde|Ordre/i,
  // De kop van de MIDDELSTE kolom: staat er enkel als een klant gekozen én precies de systeemrol open is. Het oude
  // merkteken (/Tenant-beheerder/) stond ook in de uitleg bovenaan en keurde zo het lege scherm goed.
  'rollen':                     /Rechten — Tenant-beheerder|Droits — Administrateur du client/,
  'aanbrenger-groepering':      /Groepering|Groupement/i,
  'afspraken-per-medewerker':   /Samengevoegd|Fusionné/,   // de echte controle telt de kolommen, in het recept
  // g13 (29/11/2026): het veld Videolink moet in beeld staan (enkel in het afspraakvenster), naast een woord dat het venster zelf bewijst.
  'afspraak-venster':           /^(?=[\s\S]*(Videolink|Lien vidéo))[\s\S]*(Terugkerend|Récurrent|Hele dag|Journée entière)/i,
  'keuzelijsten':               /Nationaliteit|Nationalité/,
  'rapporten-periode':          /Afdrukken|Imprimer/,
  'professionals-fiche':        /Baken Immo Aalst/,
  'kredietdossiers-lijst':      /Kenmerk aanbr|Référence apporteur|Kredietbedrag|Montant du crédit/i,
  // De zin boven de kolommen: staat er enkel als het bord het DOSSIER volgt en de kolommen getoond worden (niet bij de keuzevraag).
  'kredietdossiers-bord':       /Het bord volgt de status van het dossier|Le tableau suit le statut du dossier/,
  // ⚠️ De ARCERING is niet in tekst te vatten. Dit merkteken bewijst enkel dat we op de kolomweergave
  // zitten; dát twee kolommen gearceerd staan, moet een mens zien. Beter een controle die zegt wat ze
  // wél meet dan een beeld dat helemaal ongecontroleerd blijft.
  'agenda-afwezigheid':         /Eva Coppens/,   // zwak merkteken; de ECHTE controle op de arcering zit in het recept
  'verzendadressen-bewerken':   /Verzendnaam|Nom d'expéditeur|E-mailadres/i,
  'globaal-overzicht-voorinstelling': /Alle dossiers|Tous les dossiers/i,
  'rapporten-periode':          /Periode|Période/i,
  // De knop van de voorbeeldbalk: staat ENKEL op "Bekijk als klant", niet op het beheerscherm (dat het vorige merkteken ook haalde).
  'klantportaal-klant':         /Voorbeeld sluiten|Fermer l'aperçu/,
  'portaal-dossier-detail':     /Aanvragers|Demandeurs/i,   // staat op het DETAIL, niet op de lijst
  // De aangebrachte klant van de proefaanbrenger (de demolead uit de mobiele app): DATA, geen schermtitel — de titel
  // "Aangebracht" staat er ook boven een lege lijst.
  'portaal-aangebracht':        /Ellen Maes/,
  // Enkel op de pagina met het formulier: de knop die doorgeeft. "Klant aanbrengen" staat ook op de knop van de lijst.
  'portaal-klant-aanbrengen':   /Doorgeven aan kantoor|Transmettre au bureau/i,
  // Het formulier zelf, met een veld dat enkel daar staat. De titel staat ook boven "Deze klant is niet beschikbaar".
  'portaal-klantgegevens':      /Burgerlijke staat|État civil/,
  // DATA: een makelaar in de lijst. De titel staat er ook boven de melding voor wie dit scherm niet mag openen.
  'portaal-makelaars':          /Sint-Niklaas 61/,
  // Een veld dat enkel op het formulier staat, niet op "Deze makelaar is niet beschikbaar".
  // En het gegeven kaartje onderaan (1.255.0): het blok staat er ook zonder één vergoeding.
  'portaal-makelaar-fiche':     /(Standaard percentage|Pourcentage standard)[\s\S]*Tussenkomst beurs Oostende/,
  // DATA: een lege lijst of een uitgezette instelling toont dezelfde titel.
  'oude-leads':                 /Bogaert[\s\S]*Vandamme/,
  // De groep met de velden die de aanbrenger zelf wijzigt: staat enkel op het formulier, niet boven "hangt aan geen enkele
  // aanbrengerfiche" en niet bij een laadfout (de titel Mijn profiel staat er wel boven allebei).
  'portaal-profiel':            /Adres en telefoon|Adresse et téléphone/,
  'bedrijfsfiche-logo':         /Logo/i,
  // DATA, geen titel: de melding en de status tonen samen dat het randgeval op het beeld staat.
  'betrokken-personen-lijst':   /Onvolledig|Incomplet/,
  'betrokken-personen-fiche':   /Kantoorhoofd/,
  'commissieschema-fiche':      /Algemene gegevens|Données générales/i,
  // "Omzetting" staat enkel op het tabblad Productie — niet op de fiche, niet op het dashboard.
  'aanbrengers-productie':      /Omzetting|Taux de conversion/,
  // kv2: op de INHOUD van een regel, niet op het tablabel of de kolomkop — die staan er ook bij een lege lijst
  // (de kop "Na het krediet" niet, maar een lijst zonder overgenomen of wegvallende regel bewijst de kolom niet).
  'kredietdossier-leningen-lasten': /\bValt weg\b|\bDisparaît\b/,
  'kredietdossier-aanvrager-inkomsten': /Per jaar|\bPar an\b/,
  // kv4: op wat er ENKEL staat als het geval getoond wordt. De variabiliteit achter een naam staat er enkel bij een
  // herzieningsregel; "Voorstel: <datum>" enkel bij een variabiliteit met jaren én een datum om van te vertrekken;
  // de jarenkolom enkel bij de variabiliteitslijst (niet bij Nationaliteit).
  'dashboard-opvolging':        /· Variabel \d|· Variable \d/,
  // W-285: een TELLING van te bezorgen stukken. De titel alleen staat ook op het lege blok ("Niets dat nu aandacht vraagt").
  'portaal-op-te-volgen':       /\d+ stuk\(ken\) te bezorgen|\d+ pièce\(s\) à fournir/,
  // \s en geen spatie: het Frans draagt een VASTE spatie vóór de dubbele punt (\u00a0, 02/10/2026).
  // F7 golf 2 (1.218.0): ook de zin onder de vier velden uit het aanbod, die enkel bij die velden staat.
  // C3 (09/11/2026): het merkteken is het blok Herziening met een getal, niet meer de zin "draagt nog geen referte-index" (de demo geeft
  // haar variabiliteiten sinds de demostap een letter).
  'herfinanciering-lijst':      /(Netto besparing|Économie nette)[\s\S]*DEMO-\d+[\s\S]*€\s?\d/,
  // De opbouw staat enkel in innerText als ze OPENGEKLAPT is (een dichte <details> verbergt haar): dit merkteken bewijst de klik.
  // ⚠️ In de volgorde van het blok: eerst de vergoeding die afgaat, de netto besparing als laatste regel (de eerste ronde had ze omgekeerd).
  'kredietdossier-herfinanciering': /(Wederbeleggingsvergoeding|Indemnité de remploi)[\s\S]*(Netto besparing|Économie nette)/,
  'kredietdossier-contract-herziening': /^(?=[\s\S]*(Voorstel:\s\d|Proposition\s:\s\d))[\s\S]*(Herziening op \d\d\/\d\d\/\d{4}: indicatief \d|Révision le \d\d\/\d\d\/\d{4} : indicatif \d)/,
  'kredietdossier-herziening-voorbij': /(Rentevoet sinds \d\d\/\d\d\/\d{4}: \d|Taux depuis le \d\d\/\d\d\/\d{4} : \d)/,
  'kredietdossier-aflossingstabel-herziening': /(Herziening op \d\d\/\d\d\/\d{4}: [\d,]+ %, herberekend|Révision le \d\d\/\d\d\/\d{4} : [\d,]+ %, recalculé)/,
  // F7 laag 4: de rekenwijze staat enkel in het tabelvenster; het voorstel in cursief enkel bij een onbevestigd producttype.
  'kredietdossier-aflossingstabel': /maandrente \d|taux mensuel \d/,
  'keuzelijsten-aflossingswijze': /Voorstel: Aflossingsvrij|Proposition\s:\sRemboursement in fine/,
  // F7 laag 3: "Tarieven geldig vanaf" staat er enkel als er posten zijn (een raming, geen reden); het bevestigde doel enkel in de
  // kolom van de kredietdoelen.
  'kredietdossier-raming':      /Tarieven geldig vanaf \d|Barème en vigueur depuis le \d/,
  'keuzelijsten-kredietdoel':   /Aankoop \(met of zonder werken\)|Achat \(avec ou sans travaux\)/,
  // Golf 2, laag A: de zin over de investering staat er enkel bij een volledige raming én een maandlast erboven. Laag B: het JKP
  // met een percentage, en GEEN "Niet meegeteld": dan telt de kredietakte mee en zijn de drie kosten ingevuld.
  'simulatie':                  /^(?![\s\S]*(Niet meegeteld|Non compris))(?=[\s\S]*(totale investering van|investissement total de))[\s\S]*(JKP|TAEG) \((illustratief|illustratif)\)\s*\d+,\d\d\s?%/,
  // kv5: de somregel draagt het woord VOOR het bedrag ("Waarde € 1.320.000,00"); de cellen van de lijst niet. Het venster:
  // de hint over de maandlast staat enkel daar.
  'kredietdossier-patrimonium': /(Waarde|Valeur) € \d/,
  // Facturatie (06/10/2026). Merktekens die het VERKEERDE scherm uitsluiten: een nummer of een label dat enkel op dít
  // scherm staat wanneer het recept aankwam.
  'facturen-lijst':             /F-2026-0004/,
  // ⚠️ NIET de hint "Leeg: het dossiernummer": dat is een PLAATSHOUDER in het veld, en die staat niet in innerText —
  // de eerste ronde (06/10/2026) faalde daarop. "Klad verwijderen" staat enkel op een klad, niet op een definitieve fiche.
  'factuur-fiche-klad':         /Klad verwijderen|Supprimer le brouillon/,
  'factuur-fiche':              /CN-2026-0001/,
  'te-factureren':              /Klad bestaat|Brouillon existant/,
  'creditnotas-koppelen':       /2025\/431/,
  'btw-codes-en-artikelen':     /Nultarief|Taux zéro/,
  'factuurinstellingen':        /Voettekst factuur|Pied de page de la facture/,
  // De bijlage staat ENKEL in het geopende venster; de titel "Nieuwe mail" kan ook elders staan.
  'factuur-mailen':             /factuur-f-2026-0001|facture-f-2026-0001/,
  'kredietdossier-facturen':    /Dit dossier heeft een charter|Ce dossier a une charte/,
  // Staat enkel in beeld als een voorstel er is — zonder het geval in de demo (td5) faalt het schot, niet stil.
  'kredietdossier-reeds-aangeleverd': /Reeds aangeleverd door|Déjà fourni par/,
  'kredietdossier-herinnering': /Herinneringen:|Rappels :/,
  'kredietdossier-pand-venster': /Loopt er een lening|Si un prêt court/,
  // w2: "Advies openen" staat enkel op het tabblad van een dossier MET advies. De pagina: "Aanbevolen" TWEE keer — de
  // kolomkop en de badge in een rij. NIET "… maanden": dat toont ook "Maximale looptijd" bij De klant, ook zonder één
  // aanbieding. "Overnemen uit een contract" staat enkel in het venster van een NIEUWE aanbieding.
  'kredietdossier-advies':      /Advies openen|Ouvrir le conseil/,
  'advies-pagina':              /Aanbevolen[\s\S]*Aanbevolen|Recommandé[\s\S]*Recommandé/,
  'advies-aanbiedingen':        /Aanbevolen[\s\S]*Aanbevolen|Recommandé[\s\S]*Recommandé/,
  'advies-aanbieding-venster':  /Overnemen uit een contract|Reprendre d'un contrat/,
  // k1b: het label staat er enkel bij een afsluitende status (een lopend dossier faalt hier); de gekozen reden meet het
  // recept zelf, want een invoerwaarde staat niet in innerText.
  'kredietdossier-reden-afvallen': /Reden van afvallen|Motif d'abandon/,
  // mak2: enkel in een gevulde regel van het blok.
  'dashboard-stilgevallen':     /stil sinds \d{2}\/\d{2}\/\d{4}|à l'arrêt depuis le \d{2}\/\d{2}\/\d{4}/,
  // k2: de kolomkop bestaat enkel sinds 1.151.0.
  'dashboard-verstrekkers':     /Geweigerd door de bank|Refusé par la banque/,
  // F9: de tabel bestaat enkel sinds 1.230.0, en het beeld staat op Eigenaar (de kop van de eerste kolom).
  'dashboard-medewerkers':      /(Per medewerker|Par collaborateur)[\s\S]*(Eigenaar|Propriétaire)\s+Dossiers/,
  // De teller bestaat enkel sinds k1b — een beeld van vóór 1.150.0 haalt hem niet.
  'dashboard-redenen':          /Reden opgegeven bij \d+ van \d+|Motif indiqué pour \d+ des \d+/,
  // F7 golf 2 (1.218.0): de kolom Referte-index met het voorstel uit het ritme (Variabel 5/5/5 en 10/5/5: E).
  // ⚠️ 09/11/2026: de demo BEVESTIGT haar letters sinds de demostap "Herziening in de demo" (C3): het scherm toont de letter zelf, geen
  // "Voorstel: E" meer. Het merkteken eist de rij 5/5/5 met haar jaren en de bevestigde E (de kolom toont de letter kaal).
  'keuzelijsten-variabiliteit': /^(?=[\s\S]*(Eerste herziening na|Première révision après))[\s\S]*Variabel 5\/5\/5\s+Variable 5\/5\/5\s+5\s+5\s+E\b/,
  // F7 golf 2 (1.219.0): de stand met de nieuwste maand én het label Actueel. Een lege kopie ("Nog geen referte-indexen") of een kopie
  // zonder sleutel (geen label) haalt dit niet.
  'referte-indexen': /^(?=[\s\S]*(Nieuwste maand: 08\/2026|Mois le plus récent : 08\/2026))[\s\S]*(Actueel|À jour)/,
  // 1.246.2: de precontractuele documenten. De lijst: drie rijen met hun versies per taal (een halve lijst zegt niets over de kolom).
  'precontractueel-lijst':          /NL v\d+ · FR v\d+[\s\S]*NL v\d+ · FR v\d+[\s\S]*NL v\d+ · FR v\d+/,
  // Versie 2 van een medewerker boven versie 1: een document met enkel versie 1 toont het geval niet waar de tekst over gaat.
  'precontractueel-versies':        /(Versie|Version) 2[\s\S]*Lotte Cools[\s\S]*(Versie|Version) 1/,
  'precontractueel-nieuw-model':    /Nieuw model overnemen|Reprendre le nouveau modèle/,
  'precontractueel-vaste-keuzes':   /^(?=[\s\S]*(RPR: rechtbank van de zetel|RPM : tribunal du siège))[\s\S]*(Vaste keuzes bewaren|Enregistrer les choix fixes)/,
  // Het paneel Velden met zijn namen (AppKit 0.510.0): zonder paneel is dit het beeld van vóór 1.246.2.
  'precontractueel-editor':         /(Naam van het kantoor|Nom du bureau)[\s\S]*(Ondernemingsnummer|Numéro d'entreprise)/,
  // Drie gemaakte documenten, de omschrijving in de taal van het SCHERM (adm-creditsoft c30171da, 27/11/2026): Nederlands
  // "(NL, sjabloon versie N)", Frans "(FR, version N du modèle)". De vorm hangt aan de Franse knop, zodat een Frans scherm met
  // Nederlandse omschrijvingen (het gebrek van vóór c30171da) rood wordt; een regex die beide vormen aanvaardt, zag dat niet.
  'kredietdossier-precontractueel': /^(?:(?=[\s\S]*Créer la présentation du bureau)(?:[\s\S]*?version \d+ du modèle[^)]*\)){3}|(?![\s\S]*Créer la présentation du bureau)(?:[\s\S]*?sjabloon versie \d+[^)]*\)){3})/,
  'precontractueel-invulpagina':    /(Wat nog ontbreekt|Ce qui manque encore)[\s\S]*(Maken en laten ondertekenen|Créer et faire signer)/,
  'precontractueel-venster':        /(Wie tekent|Qui signe)[\s\S]*(Maken en laten ondertekenen|Créer et faire signer)/,
};

// Merktekens uit de alt-tekst: hoofdletterwoord + eventuele vervolgwoorden, zonder verbindingswoord op het
// eind. Bewust EEN merkteken en niet vier: hoe meer je eist, hoe meer vals alarm — en een guard die vals
// alarm slaat, wordt uitgezet.
const STOP = new Set(('Het De Een Met Bovenaan Onderaan Links Rechts Daaronder Daarnaast Hier Elke Elk Er Dit '
  + 'Die Dat Op In Aan Van Voor Zo Wat Wie Waar Alle La Le Les Un Une Avec En Sur Dans Pour Ce Cette Vous Il Elle').split(' '));
const STAART = /\s+(met|en|van|een|in|op|de|het|die|dat|voor|bij|tot|als|avec|et|de|du|des|la|le|les|un|une|dans|sur|pour)$/i;

function merkUitAlt(alt) {
  const ruw = alt.match(/\b[A-ZÀ-Ý][\wà-ÿ-]{2,}(?:\s+[a-zà-ÿ][\wà-ÿ-]{1,}){0,3}/g) || [];
  const kand = [];
  for (let r of ruw) {
    let w = r.split(/\s+/);
    while (w.length && STOP.has(w[0])) w = w.slice(1);
    if (!w.length) continue;
    let t = w.join(' ').replace(/[ ,.:;—-]+$/, '');
    while (STAART.test(t)) t = t.replace(STAART, '');
    if (t.length >= 5 && !kand.includes(t)) kand.push(t);
  }
  // het langste is doorgaans het meest kenmerkende
  return kand.sort((a, b) => b.length - a.length)[0] || null;
}

const filter = process.argv[2];
// ⚠️ Aanmeldgegevens: zie tools/aansturing.mjs. Nooit printen; enkel invullen.

// de alt-teksten uit de handleiding: dát is de specificatie waartegen we controleren
const ALT = {};
for (const map of ['', 'getting-started/', 'crm/', 'credit-management/', 'beheer/', 'administration/', 'journaal/', 'portaal/']) {
  try {
    for (const f of readdirSync(`${DOCS}/${map}`)) {
      if (!f.endsWith('.md')) continue;
      const t = readFileSync(`${DOCS}/${map}${f}`, 'utf8');
      for (const m of t.matchAll(/!\[([^\]]*)\]\(\.\.\/images\/([^)"\s]+)\.png/g)) {
        if (!ALT[m[2]]) ALT[m[2]] = m[1];
      }
    }
  } catch { /* map bestaat niet */ }
}

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: BREED, height: HOOG }, deviceScaleFactor: 2 });

// ⚠️ DE STATUSSTROOK VAN DE SCHIL HOORT NIET OP EEN HANDLEIDINGBEELD (12/10/2026, beslist door Dominique).
// Sinds CreditSoft 1.183.0 tekent de schil onder de bovenbalk een strook voor een proef- of opstartomgeving
// (`.account-banner`, "Opstartomgeving") — en onze demo IS een opstartomgeving. De eerste ronde zette ze op 234
// beelden, terwijl een gewoon kantoor ze nooit ziet. Ze is bovendien 36 px hoog en schuift elk scherm omlaag: op
// `dashboard-aan-de-slag` viel de link "Verbergen" zo buiten de uitsnede, terwijl de beschrijving ze noemt.
//
// ⚠️ `display: none` en NIET `visibility: hidden` zoals in VERBERG_VERSIE. Daar moet een element zijn plaats houden
// (de versiebadge: anders schuift de zijbalk in); hier is het juist de PLAATS die weg moet, anders staat er op elk
// beeld een lege band van 36 px.
// ⚠️ VANAF HET LADEN, niet pas vlak vóór het schot. Een recept schuift en klikt; verdwijnt de strook daarna pas,
// dan verspringt alles 36 px ná het schuiven. Daarom een stijlblad op het DOCUMENT (adoptedStyleSheets) via een
// init-script: het geldt vóór de eerste opmaak, en het is geen knoop in de <head>, dus Blazor's enhanced
// navigation gooit het niet weg (gemeten: na een klik naar een ander scherm staat de strook nog op `none`).
// ⚠️ ÉÉN beeld toont ze wél, omdat het erover gaat: zie MET_STROOK. De grendel verderop roodt in BEIDE richtingen.
const VERBERG_STROOK = '.account-banner { display: none !important; }';
const MET_STROOK = new Set(['dashboard-aan-de-slag']);
await ctx.addInitScript(css => {
  try {
    const blad = new CSSStyleSheet(); blad.replaceSync(css);
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, blad];
    window.__strookBlad = blad;
  } catch { /* de grendel vóór het schot meldt een strook die er toch staat */ }
}, VERBERG_STROOK);

// ⛔ RAAK DE BROWSERKLOK NIET AAN. Hier stond `page.clock.setFixedTime(...)`, om het "nu"-streepje van
// DxScheduler stil te zetten — dat streepje komt uit `new Date()` in de PAGINA, en ADM_TIJD_VAST bevriest
// enkel de server. Het leek de juiste plek. Het brak de DEVEXPRESS-GRAFIEKEN.
//
// Gemeten op 02/09/2026, 10 ladingen per vakje, geteld op `svg.dxc-chart`:
//
//                        lopende klok   Playwright-klok
//   voorrendering aan       0/10             5/10   grafiek niet getekend
//   voorrendering uit       0/10            10/10
//
// `setSystemTime` doet het even hard (4/6) — het is dus niet de STILSTAAND tijd maar de ingreep zelf:
// Playwright hangt zijn schil voor Date, en de tekenlus van DevExpress struikelt erover. Het scherm toont
// dan twee lege witte kaders met enkel hun titel, en dat is PERFECT STIL — de stilstandcontrole keurt het
// goed, de beloftecontrole ook, want de titel staat er wél. Vandaar de grendel `grafiekLeeg()` hieronder.
//
// Het streepje van de agenda wordt gewoon door CSS verborgen (`.dxbl-sc-time-indicator` in VERBERG_VERSIE).
// Hier stond ooit dat CSS er niet op grijpt; dat klopte niet — een STIJLREGEL blijft gelden ook wanneer
// DevExpress hertekent, in tegenstelling tot een element uit de DOM halen.


// ── DE BOEKINGSLINK GAAT GEMASKEERD IN BEELD ───────────────────────────────────────────────────────────
// ⚠️ Het scherm Online afspraken toont de VOLLEDIGE boekingslink van het kantoor, token en al:
//     https://platform.digitalcloud.be/afspraak/0c8d29adabfe4737a1d4b05696c24ba4
// Dat is geen geheim — zo'n link geef je aan je klanten — maar in een GEPUBLICEERDE handleiding betekent het
// dat iedere lezer in de agenda van het demokantoor kan boeken. Gemerkt op 01/09/2026: het stond al in het
// gepubliceerde beeld `online-afspraken-instellingen.png`, dus dit is een reparatie en geen voorzorg.
//
// ⚠️ EEN WAARNEMER EN NIET ÉÉN VERVANGING. Blazor rendert dit element ná het laden, en een film loopt door —
// een eenmalige vervanging bij het begin van een scène is er dan al of nog niet.
//
// ⚠️ ZELFDE LENGTE. De bolletjes vervangen het token teken voor teken, zodat het veld niet krimpt en de
// vormgrendel van de beeldronde geldig blijft.
const MASKEER_BOEKINGSLINK = () => {
  const maskeer = () => {
    for (const e of document.querySelectorAll('code, input, span')) {
      const t = e.value ?? e.textContent ?? '';
      const m = t.match(/\/afspraak\/([0-9a-f]{16,})/i);
      if (!m) continue;
      const bol = '•'.repeat(m[1].length);
      if (e.value !== undefined && e.value !== '') e.value = t.replace(m[1], bol);
      else e.textContent = t.replace(m[1], bol);
    }
  };
  const start = () => {
    maskeer();
    new MutationObserver(maskeer).observe(document.body, { childList: true, subtree: true, characterData: true });
  };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
};

// ⚠️ TWEE DINGEN GAAN UIT ELK BEELD, en om dezelfde reden: ze wijzigen zonder dat er iets wijzigt.
//   `.nav-version` — het versienummer linksonder (zie de uitleg verderop).
//   de SCHUIFBALK   — gemeten op 01/09/2026: `documenttypes.png` en `fiche-281-50-fr.png` verschilden van
//                     hun vorige ronde in exact 6 pixels breed aan de rechterrand, en verder in niets. De
//                     inhoud was regel voor regel identiek. Het is de overlay-schuifbalk van de grid, die
//                     na een seconde wegvaagt: sta je er nét voor of nét na, dan krijg je een ander beeld.
//                     Daardoor meldde de verouderingscontrole twee schermen als gewijzigd die niet wijzigden.
//
// `background: transparent` en NIET `display: none`. Een overlay-schuifbalk neemt geen ruimte in, maar een
// klassieke wel — en die zou bij `display: none` inschuiven, waarna de vormgrendel élk bestaand beeld als
// "andere vorm" weigert. Transparant maken werkt in beide gevallen en laat de afmetingen met rust.
// ⚠️ EN DE KLOK-PIL. Die verschijnt sinds AppKit 0.315.0 in de kopbalk zodra ADM_TIJD_VAST gezet is — en
// dat is precies wat een beeldronde doet. Zonder deze regel bakt de ronde "Klok vastgezet · 02/09/2026" in
// ÉLK beeld: 152 van de 178 wijzigden erdoor, en een dev-only badge zou in de handleiding belanden.
// Gemeten en teruggedraaid op 02/09/2026, vóór het publiceren.
//
// `visibility: hidden` en niet `display: none`, om dezelfde reden als hieronder: de pil mag geen ruimte
// vrijgeven, anders schuift de hele kopbalk op en weigert de vormgrendel elk bestaand beeld.
// ⚠️ EN DE "NU"-LIJN VAN DE AGENDA. DxScheduler tekent een streepjeslijn op het huidige uur, en die komt
// uit de klok van de BROWSER — ADM_TIJD_VAST staat op de server en reikt daar niet. Gevolg: tien
// agendabeelden wijzigden bij élke ronde, ook met een vaste klok. Gemeten 02/09/2026 door dezelfde ronde
// twee keer te draaien: 12 van de 178 wijzigden, en het verschil was telkens 1642 x 58 px op de hoogte van
// dat streepje.
// ⚠️ EN DE DEVEXPRESS-SCHUIFBALK. De regel hieronder maakt de NATIVE schuifbalken transparant, maar
// DevExpress tekent in een raster zijn eigen duim (`dxbl-scroll-viewer-scroll-thumb`). Die stond op twee
// identieke rondes op een net andere hoogte: een strook van 6 x 728 px, 4.373 pixels verschil op een beeld
// dat er met het blote oog identiek uitzag. Gemeten op 02/09/2026 — de rijen waren gelijk, de volgorde ook.
// ⚠️ DE AGENDA HEEFT TWEE NU-MERKTEKENS, geen één. `dxbl-sc-time-indicator(-line)` is de streep in het
// raster; `dxbl-sc-time-marker-wrapper` is de blauwe streepjeslijn MET de bol op de tijdschaal, en die
// stond hier niet. Gevolg: acht agendabeelden bleven wijzigen bij een identieke ronde. Gemeten
// 02/09/2026 op de computed visibility: indicator=hidden, marker=visible.
// ⛔ NIET `[class*="dxbl-sc-time-"]` gebruiken om ze samen te vangen: dat merkteken sluit het
// verkeerde geval niet uit — het verbergt óók `dxbl-sc-time-cell` en `dxbl-sc-time-scale-cell`, en
// dat zijn de UURLABELS. Nagemeten: met de brede filter gingen veertien elementen op hidden.
const VERBERG_VERSIE = '.nav-version, .adm-klok-vast, .dxbl-sc-time-indicator, .dxbl-sc-time-indicator-line,'
  + ' .dxbl-sc-time-marker-wrapper,'
  + ' .dxbl-scroll-viewer-scroll-thumb, .dxbl-scroll-viewer-vert-scroll-bar, .dxbl-scroll-viewer-hor-scroll-bar'
  + ' { visibility: hidden !important; }'
  + '::-webkit-scrollbar, ::-webkit-scrollbar-track, ::-webkit-scrollbar-thumb, ::-webkit-scrollbar-corner'
  + ' { background: transparent !important; box-shadow: none !important; border-color: transparent !important; }';
let badgeGezien = 0;
let strookGezien = 0;
const HERHAALPROEF = process.env.CS_HERHAALPROEF || 'documenttypes';
let herhaalProef = null;
const labelBotsingen = [];

// ── DE UITSLAGTABEL VAN DE BEELDRONDE ────────────────────────────────────────────────────────────────────
// ⚠️ Per beeld: tegen welke toestand van de app het geschoten is. Zonder dat kan niets later zeggen of het
// verouderd is — en een beeld dat een gewijzigd scherm toont, ziet er even overtuigend uit als een juist.
// De tabel staat NAAST .films-uit/ en dus IN git: verouderd.mjs leest haar, en zij hoort bij de bron.
const BEELD_UITSLAG = new URL('./beelden-uitslag.json', import.meta.url).pathname;
const beeldUitslag = existsSync(BEELD_UITSLAG) ? JSON.parse(readFileSync(BEELD_UITSLAG, 'utf8')) : {};
const page = await ctx.newPage();
// ⚠️ ENKEL de vraag "pagina verlaten?" van de browser zelf aanvaarden (24/10/2026). Het schot `commissiebarema-inlezen` laat een
// pagina met onbewaard werk achter (een gekozen bestand, nog niet ingelezen) — dat IS de toestand die het beeld toont. Het volgende
// schot gaat met page.goto weg; Playwright WEIGERT een dialoog standaard, en dan blijft de navigatie hangen. Elke andere dialoog
// blijft zoals hij was.
page.on('dialog', d => d.type() === 'beforeunload' ? d.accept() : d.dismiss());

// ⚠️ HET VERSIENUMMER GAAT UIT DE BEELDEN. Linksonder in de zijbalk staat "v1.70.0 nieuw", en de zijbalk
// staat op ELK beeld. Bij elke release verspringt dat nummer, en dan is de hele ronde van 162 beelden
// verouderd — voor nul informatie: het versienummer is geen onderdeel van wat de handleiding uitlegt.
// De regel "herneem ze allemaal" is er voor ECHTE wijzigingen aan de zijbalk, niet voor dit.
//
// `visibility: hidden` en niet `display: none`: de badge houdt zo zijn ruimte, dus de afmetingen van de
// beelden blijven gelijk en de vormgrendel verderop blijft geldig. Met `display: none` zou de zijbalk
// inschuiven en zou elk bestaand beeld als "andere vorm" geweigerd worden.
await ctx.addInitScript(() => {
  const stijl = document.createElement('style');
  stijl.textContent = '.nav-version { visibility: hidden !important; }'
    + '::-webkit-scrollbar, ::-webkit-scrollbar-track, ::-webkit-scrollbar-thumb, ::-webkit-scrollbar-corner'
    + ' { background: transparent !important; box-shadow: none !important; border-color: transparent !important; }';
  document.addEventListener('DOMContentLoaded', () => document.head.appendChild(stijl));
});
await ctx.addInitScript(MASKEER_BOEKINGSLINK);
const fouten = [];
page.on('pageerror', e => fouten.push(e.message.slice(0, 100)));

// ⚠️ HET PORTAAL VRAAGT EEN EIGEN AANMELDING. Het wachtwoord van de proefaanbrenger staat NIET in git en
// NIET in dit bestand; het komt uit een omgevingsvariabele. Ontbreekt die, dan worden de portaalbeelden
// overgeslagen MET een melding — nooit stilzwijgend, en nooit met een weigerscherm als resultaat.
const PORTAAL_GEBRUIKER = process.env.CS_PORTAAL_USER || 'aanbrenger2@demo.example';
// ⚠️ Ook uit USER-SECRETS, net als het beheerderswachtwoord hierboven — niet enkel uit een omgevingsvariabele.
// Zolang het alleen via CS_PORTAAL_PW kon, werden de vier portaalbeelden bij élke ronde overgeslagen: wie de
// variabele niet toevallig gezet had, kreeg een nette melding en vier verouderde beelden. Een melding die je
// elke keer ziet, lees je op den duur niet meer.
const PORTAAL_WW = process.env.CS_PORTAAL_PW
  || (existsSync(SECRETS)
      ? JSON.parse(readFileSync(SECRETS, 'utf8').replace(/^\uFEFF/, ''))['Dev:PortaalPassword']
      : null)
  || null;

// Eén element fotograferen. `bevat` kiest uit meerdere gelijkaardige (welke .adm-card), `minBreed`
// weert het chevron-menu dat óók [role=dialog] draagt maar 161 breed is.
// ── De alt-tekst als SPECIFICATIE, niet als losse zin ────────────────────────────────────────────────
// ⚠️ Tot 29/08/2026 toetste de generator één merkteken per beeld: staat dát woord op het scherm, dan
// geldt het beeld als juist. Een alt die zegt "de groep CRM met Relaties, Professionals, Afspraken,
// Aanbrengers en Groepen" haalde die toets op het woord "Relaties" — terwijl er ondertussen ook Leads en
// Online afspraken in stonden en één opsomming dus niet meer klopte. Dit leest ELKE hoofdletterterm uit
// de alt en meldt wat er níét op het scherm staat. Het is een RAPPORT, geen blokkade: een alt mag namen
// dragen die geen schermtekst zijn ("een blauw teller-bolletje", "Regio Zuid"). Wat hier verschijnt,
// moet een mens beoordelen — maar het verschijnt tenminste.
// ⚠️ De basis staat in de AppKit; dit zijn de CreditSoft-EIGEN woorden die in een alt met een hoofdletter
// staan maar geen schermtekst zijn — de productnaam en de namen van proefkantoren uit tenant_demo.
const NIET_SCHERMTEKST = new Set([...NIET_SCHERMTEKST_BASIS,
  'CreditSoft', 'Kredietkantoor', 'Regio', 'Zuid', 'Noord', 'Testkantoor']);

async function kiesElement(page, el) {
  let loc = page.locator(el.kies);
  if (el.bevat) loc = loc.filter({ hasText: new RegExp(el.bevat, 'i') });
  if (el.minBreed) {
    const n = await loc.count();
    for (let i = 0; i < n; i++) {
      const b = await loc.nth(i).boundingBox();
      if (b && b.width >= el.minBreed) return loc.nth(i);
    }
    throw new Error(`geen element van ${el.kies} breder dan ${el.minBreed}px`);
  }
  return loc.first();
}
async function elementSchot(page, el) {
  return await (await kiesElement(page, el)).screenshot({ timeout: 15000 });
}
// ⚠️ meldAan(): zie tools/aansturing.mjs.

// ⚠️ ÉÉN HERKANSING BIJ DE KLANTKEUZE (27/11/2026). De volledige ronde brak af na ±230 beelden, bij het terugwisselen van het portaal
//    naar de beheerder: "Rij Demo (testpartij) gevonden, maar geen knop Gebruiken" — terwijl die knop er een minuut later gewoon stond.
//    meldAan (adm-appkit, bevroren) wacht al 15 s op de knop; ook op 19/11 lukte de tweede poging. Enkel voor DEZE twee meldingen van de
//    klantkeuze, één keer, en het verslag zegt het: een tweede mislukking breekt de ronde zoals voorheen.
async function meldAanMetHerkansing(page, user, ww, kiesTenant) {
  try { return await meldAan(page, user, ww, kiesTenant); }
  catch (e) {
    if (!kiesTenant || !/geen knop|Geen rij met tenant/i.test(String(e?.message))) throw e;
    console.log(`↻ klantkeuze mislukte (${String(e.message).slice(0, 90)}…): één herkansing na 10 s`);
    await page.waitForTimeout(10000);
    return await meldAan(page, user, ww, kiesTenant);
  }
}

await meldAanMetHerkansing(page, gebruiker, wachtwoord, true);

// ── De klok moet vaststaan ────────────────────────────────────────────────────────────────────────────
// ⚠️ WAAROM DIT EEN WEIGERING IS EN GEEN WAARSCHUWING. Bij een dagwissel veranderen er ~30 van de 178
// beelden zonder dat er één regel code gewijzigd is: agenda, dashboard, leads, vooruitzicht, en de
// menuteller die taken telt die vandaag vervallen. De verouderingscontrole meldt dan "30 gewijzigd", en wie
// daarop stuurt gaat achter niets aan. Een waarschuwing die je élke ronde ziet, lees je niet meer — dus
// stopt hij.
//
// Deze generator START de app niet, dus hij kan de klok niet zelf vastzetten: de variabele wordt door
// AdmTijd één keer BIJ HET LADEN gelezen. Wat hij wél kan, is weigeren op een lopende klok te draaien.
//
// De losse klok blijft mogelijk, maar als EXPLICIETE uitzondering (`--losse-klok`), niet als stille
// standaard. Faalrichting boven faalzichtbaarheid.
const LOSSE_KLOK = process.argv.includes('--losse-klok');
{
  const balk = await page.locator('body').innerText();
  const m = balk.match(/Klok vastgezet · ([\d/]+)|Horloge figée · ([\d/]+)/);
  if (m) {
    console.log(`🕐 klok staat vast op ${m[1] ?? m[2]} — de ronde is herhaalbaar.`);
  } else if (LOSSE_KLOK) {
    console.log('⚠️ --losse-klok: de app draait op de ECHTE tijd. Beelden met een datum erin verouderen morgen.');
  } else {
    console.log('⛔ De app draait op de echte klok. Een beeldronde bakt dan de datum van vandaag in ~30 beelden,');
    console.log('   en die melden zich morgen als "gewijzigd" terwijl er niets gewijzigd is.');
    console.log('');
    console.log('   Zet in src/Host/CreditSoft.Host.Web/Properties/launchSettings.json bij het http-profiel:');
    console.log('       "ADM_TIJD_VAST": "2026-09-01"');
    console.log('   herstart de app, en draai deze ronde opnieuw.');
    console.log('');
    console.log('   Bewust op de echte tijd draaien? Voeg --losse-klok toe.');
    await browser.close();
    process.exit(1);
  }
}

// ── De weergave moet "gewoon" zijn ────────────────────────────────────────────────────────────────────
// Elk beeld erft de weergave van wie aangemeld is. Stond de beheerder op "Compact", dan was élk venster kleiner dan in de handleiding,
// en de ronde meldde dat als "elementschoten van GROOTTE veranderd", wat leest als een gewijzigde app. Drie rondes gingen er zo verloren
// (06/11, 21/12 en 27/12/2026). Daarom een weigering, zoals bij de klok. Geen kenmerk gevonden = ook stoppen: dan meet dit niets meer.
{
  const maat = await page.evaluate(() => document.documentElement.className.match(/adm-size-(\w+)/)?.[1] ?? null);
  if (maat !== 'normal') {
    console.log(maat ? `⛔ De beheerder kijkt in de weergave "${maat}". Elk beeld zou die maat dragen.`
                     : '⛔ De pagina zegt niet in welke weergave ze staat (klasse adm-size-… ontbreekt). Kijk na of de AppKit ze hernoemde.');
    console.log('   Zet zijn weergave op "Normaal" (Mijn gegevens) en draai de ronde opnieuw.');
    await browser.close();
    process.exit(1);
  }
}

let ok = 0; const mislukt = []; const ongecontroleerd = []; const overgeslagenPortaal = []; const zwakGecontroleerd = []; const handwerk = []; const gegroeid = []; const altAfwijkingen = []; const schermteksten = {};
// ⚠️ De KERN eist de NAMEN, niet een telling: hij controleert dat élk bestand op schijf in precies één
// uitslaglijst zit. Onze eigen controle hieronder kijkt of er een RECEPT bestaat — dat is iets anders, en
// allebei zijn ze nodig. Een beeld kan een recept hebben en toch in geen enkele uitslag belanden.
const misluktMet = (regel) => { mislukt.push(regel); verantwoord.mislukt.push(regel.split(' — ')[0]); };
const verantwoord = { geschreven: [], zwak: [], ongecontroleerd: [], portaal: [], handwerk: [], mislukt: [] };
let alsAanbrenger = false;
let portaalAanmeldingMislukt = false;
for (const taal of ['nl-BE', 'fr-BE']) {
  await page.goto(`${BASIS}/culture/set?c=${taal}`); await page.waitForLoadState('networkidle');
  const achtervoegsel = taal.startsWith('fr') ? '-fr' : '';
  for (const [naam, url, na] of SCHOTEN) {
    if (filter && !naam.includes(filter)) continue;

    // ⚠️ Portaalbeelden vragen de aanbrenger-aanmelding. Zonder wachtwoord: overslaan MET melding.
    const portaal = AANBRENGER_PORTAAL.includes(naam);
    if (portaal && !PORTAAL_WW) {
      if (!overgeslagenPortaal.includes(naam)) overgeslagenPortaal.push(naam);
      verantwoord.portaal.push(`${naam}${achtervoegsel}`);
      continue;
    }
    // ⚠️ Is de portaalaanmelding al eens mislukt in deze ronde? Dan NIET opnieuw proberen.
    //    Op 23/09/2026 vergrendelde Identity het account `aanbrenger2` na herhaalde pogingen met een
    //    verkeerd wachtwoord — elke filterronde probeerde het opnieuw, en de generator merkte niets.
    if (portaal && portaalAanmeldingMislukt) {
      misluktMet(`${naam}${achtervoegsel} — overgeslagen: de aanmelding als aanbrenger mislukte eerder in deze ronde`);
      continue;
    }
    if (portaal !== alsAanbrenger) {
      await meldAanMetHerkansing(page, portaal ? PORTAAL_GEBRUIKER : gebruiker,
                          portaal ? PORTAAL_WW : wachtwoord, !portaal);
      // ⚠️⚠️ meldAan CONTROLEERT DE PORTAALAANMELDING NIET. Met kiesTenant=false keert hij terug meteen
      //    na de klik (adm-appkit/tools/schermmachinerie/aansturing.mjs, bevroren). Mislukt de aanmelding,
      //    dan blijft de BEHEERDERSSESSIE actief, weigert het portaal die, en meldde deze generator
      //    "GEEN TOEGANG" — de verkeerde oorzaak. Op 23/09 stuurde dat twee sessies de verkeerde kant op.
      //    Een mislukte aanmelding herken je aan de pagina: die staat dan nog op /login.
      if (portaal && new URL(page.url()).pathname.toLowerCase().startsWith('/login')) {
        portaalAanmeldingMislukt = true;
        misluktMet(`${naam}${achtervoegsel} — AANMELDING ALS AANBRENGER MISLUKT (${PORTAAL_GEBRUIKER}). `
          + `Klopt Dev:PortaalPassword met het wachtwoord van dat LOKALE account? De overige portaalbeelden `
          + `worden niet meer geprobeerd, anders vergrendelt het account.`);
        continue;
      }
      await page.goto(`${BASIS}/culture/set?c=${taal}`); await page.waitForLoadState('networkidle');
      alsAanbrenger = portaal;
    }
    if (HANDWERK[naam]) { if (!handwerk.includes(naam)) handwerk.push(naam);
                          verantwoord.handwerk.push(`${naam}${achtervoegsel}`); continue; }
    try {
      fouten.length = 0;
      // ⚠️ Vensterbreedte VÓÓR het laden: een lijst met veel kolommen rendert anders op 1280 dan op 2000,
      // en dat is precies waarom die beelden elk hun eigen breedte hebben.
      const v = VORM[naam + achtervoegsel] || VORM[naam] || {};
      await page.setViewportSize({ width: v.breedte || BREED, height: v.hoogte || 860 });
      // ⚠️ ELK BEELD BEGINT MET EEN LEGE BROWSEROPSLAG. Een lade (`adm-drawer-…-open`) en een lijst
      // (`adm-grid-…`) onthouden hun stand in localStorage, en de hele ronde draait in één browsercontext.
      // Gemeten op 10/10/2026: `online-afspraken-agenda-fr` toonde sinds 29/08 in ELKE volledige ronde de lade
      // Instellingen OPEN — het Nederlandse recept `online-afspraken-instellingen` had ze geopend en de Franse
      // doorgang erfde dat — terwijl het bijschrift zegt dat de agenda het scherm krijgt. Een gerichte
      // herneming gaf het ándere beeld: wat er op stond hing af van de VOLGORDE van de ronde, niet van het
      // scherm. Ook fout daardoor: `filteren-zoekveld-fr` (sinds 30/08 de zoekterm in het veld van de LADE, de
      // lijst ongefilterd), `relaties-lijst-fr` en `journaal-lade-fr` (sinds begin oktober). ⚠️ Het teken was er
      // al die tijd: een `-fr`-beeld dat tientallen procenten groter of kleiner is dan zijn Nederlandse tweeling.
      // Bewust zonder vangnet: lukt het wissen niet, dan is dit beeld mislukt en niet "geschreven".
      await page.evaluate(() => localStorage.clear());
      await page.goto(`${BASIS}${url}`, { waitUntil: 'domcontentloaded' });
      // Het ene beeld dat over de strook GAAT, krijgt ze terug — meteen na het laden, zodat het recept op de
      // echte opmaak werkt. Zie VERBERG_STROOK.
      if (MET_STROOK.has(naam))
        await page.evaluate(() => {
          document.adoptedStyleSheets = document.adoptedStyleSheets.filter(b => b !== window.__strookBlad);
        });
      await page.waitForTimeout(3500);
      if (na) await na(page);
      // ⚠️ BIJ EEN ELEMENTSCHOT TOETSEN WE HET ELEMENT. De belofte van `hoofdbalk` is "CreditSoft-logo en
      // rechts…" — dat toetsen tegen de hele pagina zegt niets over de bovenbalk, en tegen het menu evenmin.
      const vormNu = VORM[naam + achtervoegsel] || VORM[naam] || {};
      const tekst = vormNu.element
        ? await (await kiesElement(page, vormNu.element)).innerText().catch(() => '')
        : await page.locator('body').innerText();
      if (/Er ging iets mis|Er is een fout|Une erreur/i.test(tekst)) { misluktMet(`${naam}${achtervoegsel} — foutmelding op het scherm`); continue; }

      // ⚠️ "GEEN TOEGANG" IS NOOIT EEN GELDIG BEELD, en dat moest hard: op 29/08/2026 zijn vier
      // portaalbeelden vervangen door dit scherm. De generator meldt aan als `admin`, en dat account is geen
      // aanbrenger — het portaal weigert hem. Het weigerscherm werd netjes afgedrukt en over het echte beeld
      // gezet. De beloftecontrole liet het door: er viel voor die beelden geen merkteken af te leiden dat
      // hier ontbrak. Een lege pagina haalt nu eenmaal elke controle die naar afwezigheid kijkt.
      // ⚠️ EEN BIJNA-LEEG SCHERM IS NOOIT EEN GELDIG BEELD. De beloftecontrole kijkt of iets AANWEZIG is;
      // een lege of geweigerde pagina haalt elke controle die naar afwezigheid zoekt. Vandaar een ondergrens
      // op de inhoud: een echt scherm draagt tientallen regels tekst, een weigerpagina een handvol.
      // ⚠️ Bij een ELEMENTschot slaat de ondergrens niet op: een dialoogvenster of de bovenbalk draagt
      // weinig tekst, en dat is juist de bedoeling. De grens geldt voor paginaschoten.
      // ⚠️ Eén scherm is ECHT zo kort: wachtwoord-wijzigen draagt drie velden en een knop, punt. Een
      // uitzondering mét reden, geen verlaagde grens voor iedereen — dan vangt hij niets meer.
      const KORT_MAG = { 'wachtwoord': 'drie velden en een knop; korter kan dit scherm niet zijn' };
      // ⚠️ Onze weigertekst is ruimer dan die van de kern: het portaal zegt óók "niet de nodige rechten".
      const besluit = schermBesluit({
        tekst, isElementSchot: !!(VORM[naam + achtervoegsel] || VORM[naam] || {}).element,
        magKortZijn: !!KORT_MAG[naam],
        geenToegang: /Geen toegang|Accès refusé|niet de nodige rechten|droits nécessaires/i });
      if (!besluit.ok) { misluktMet(`${naam}${achtervoegsel} — ${besluit.reden}`); continue; }

      // ⚠️ EEN LEEG GRAFIEKKADER HAALT ELKE ANDERE CONTROLE. Op 02/09/2026 stond op `commissie-vooruitzicht`
      // een kaart met haar titel ("Verwacht per maand") en daaronder wit — de grafiek was niet getekend.
      // De beloftecontrole zag de titel en keurde goed; de stilstandcontrole zag twee identieke schoten en
      // keurde goed, want wit is uitzonderlijk stil. Het beeld ging mee naar de handleiding.
      // ⚠️ `.dxbl-chart-with-legend-container` en NIET `.dxbl-widget-container`. Die tweede stond hier eerst
      // en weigerde vier beelden die helemaal geen grafiek dragen (mailsjablonen, gebruikers-fiche, in beide
      // talen): DevExpress gebruikt hem ook voor andere widgets, en die bevatten geen svg. Nagemeten: op
      // /beheer/mailsjablonen staan er NUL grafiekcontainers, dus het merkteken sloot het verkeerde geval
      // niet uit. Het nauwe kader bestaat wél altijd op een grafiekscherm — 8 ladingen, telkens 2 — dus de
      // grendel bijt nog: bij een kapotte tekenlus is er één van de twee leeg.
      const legeGrafieken = await page.evaluate(() =>
        [...document.querySelectorAll('.dxbl-chart-with-legend-container')].filter(e => !e.querySelector('svg')).length);
      if (legeGrafieken > 0) {
        misluktMet(`${naam}${achtervoegsel} — ${legeGrafieken} LEEG GRAFIEKKADER: de kaart draagt haar titel `
          + 'maar er is geen grafiek getekend. Raakt de browserklok aan? Zie het blok bij VERBERG_VERSIE.');
        continue;
      }

      // ⚠️ DE BELOFTE MOET OP HET SCHERM STAAN, anders schrijven we niets.
      const eigen = VERWACHT[naam];
      // ⚠️ DE ALT-TEKST VAN DE JUISTE TAAL. Hier stond `ALT[naam]` — zonder het -fr-achtervoegsel — en dus
      // werd elk Frans beeld getoetst aan de NEDERLANDSE belofte. Gevolg: 28 Franse beelden vielen af op
      // merktekens als "Erkenning en status" en "Betaald markeren", terwijl er niets mis was met het beeld.
      // Alle 28 falers droegen `-fr`; dat die lijst maar uit één taal bestond, was het teken.
      const afgeleid = eigen ? null : merkUitAlt(ALT[naam + achtervoegsel] || ALT[naam] || '');

      if (eigen) {
        // handgeschreven merkteken: dat MOET kloppen, geen inkorting
        if (!eigen.test(tekst)) {
          misluktMet(`${naam}${achtervoegsel} — belofte niet op het scherm: ${String(eigen)}`);
          continue;
        }
      } else if (afgeleid) {
        // ⚠️ AFGELEIDE MERKTEKENS ZIJN VAAK BESCHRIJVENDE ZINNEN, geen labels: "Overzicht van het
        // aanbrengersportaal" staat zo niet op het scherm — daar staat "Overzicht" en "Aanbrengersportaal"
        // apart. Daarom korten we in tot iets matcht, en NOTEREN we welk deel het werd. Vindt zelfs het
        // eerste woord niets, dan kijken we naar het verkeerde scherm en schrijven we niet.
        const w = afgeleid.split(/\s+/);
        let gevonden = null;
        for (let n = w.length; n >= 1; n--) {
          const kandidaat = w.slice(0, n).join(' ');
          if (new RegExp(kandidaat.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i').test(tekst)) { gevonden = kandidaat; break; }
        }
        if (!gevonden) {
          misluktMet(`${naam}${achtervoegsel} — belofte niet op het scherm, zelfs niet "${w[0]}" (uit: "${afgeleid}")`);
          continue;
        }
        if (gevonden.split(/\s+/).length === 1) { zwakGecontroleerd.push(`${naam}${achtervoegsel} → "${gevonden}"`);
                                                    verantwoord.zwak.push(`${naam}${achtervoegsel}`); }
      } else {
        ongecontroleerd.push(`${naam}${achtervoegsel}`);
        verantwoord.ongecontroleerd.push(`${naam}${achtervoegsel}`);
      }

      // ⚠️⚠️ DE VORM MOET KLOPPEN, EN DIT IS DE BELANGRIJKSTE GRENDEL VAN DIT SCRIPT.
      //
      // De bestaande beelden zijn NIET allemaal volledige schermafdrukken op één formaat. Ze dragen meer dan
      // tien verschillende afmetingen, en dat is gekozen werk: 4000 breed waar de kolommen anders niet passen,
      // 2560×2480 voor een lange pagina, 1440×800 voor het portaal — en echte UITSNEDEN, zoals hoofdbalk
      // (2560×104, alleen de bovenbalk) en menu-links (440×1616, alleen het linkermenu).
      //
      // Deze generator maakt van alles één volledige afdruk op één formaat. Op 29/08/2026 heeft hij daarmee
      // 162 beelden VERVANGEN door iets anders — menu-links werd een schermafdruk van het hele dashboard.
      // Niets in de controle merkte dat: ik toetste of de BELOFTE op het scherm stond, nooit of het beeld
      // dezelfde VORM had als wat het verving. De commit is teruggedraaid; er is niets gepubliceerd.
      //
      // Zolang dit script geen vorm per beeld draagt (venstergrootte + optionele uitsnede), mag het een
      // bestaand beeld met een ANDERE afmeting niet overschrijven. Het meldt en laat staan.
      const doel = `${UIT}/${naam}${achtervoegsel}.png`;
      const vorm = VORM[naam + achtervoegsel] || VORM[naam] || {};
      // ⚠️ HIER opnieuw aanbrengen, en niet enkel bij het laden. Gemeten op 31/08/2026: een schot dat KLIKT
      // om te navigeren (rapporten-periode) verliest de ingespoten stijl — Blazor's enhanced navigation
      // vervangt de <head> en gooit hem weg. Vóór de klik stond hij er, erna niet meer. Daarom vlak vóór
      // elk schot opnieuw; addStyleTag is idempotent genoeg voor dit doel.
      await page.addStyleTag({ content: VERBERG_VERSIE }).catch(() => {});

      // Staat de badge écht uit? De klasse `.nav-version` woont in de AppKit-schil, niet in deze repo.
      // Hernoemt ze daar, dan grijpt de CSS niet meer en verschijnt het versienummer weer op alle beelden.
      //
      // ⚠️ ONTBREKEN is GEEN fout: niet elk scherm draagt de zijbalk (de wachtwoordpagina bijvoorbeeld).
      // Een per-beeld-eis dat ze bestaat, weigerde op 31/08 tien geldige beelden. Het hernoemen vangen we
      // op RONDE-niveau: is ze op geen énkel beeld gevonden, dan is de klasse weg.
      const badge = await page.evaluate(() => {
        const el = document.querySelector('.nav-version');
        if (!el) return 'ontbreekt';
        return getComputedStyle(el).visibility === 'hidden' ? 'verborgen' : 'ZICHTBAAR';
      });
      if (badge === 'verborgen') badgeGezien++;
      if (badge === 'ZICHTBAAR') {
        misluktMet(`${naam}${achtervoegsel} — versiebadge ZICHTBAAR: de filter op .nav-version grijpt hier `
          + `niet. Het versienummer zou op dit beeld komen te staan.`);
        continue;
      }

      // Dezelfde controle voor de KLOK-PIL. Die staat er alleen wanneer de klok vastgezet is — wat bij een
      // beeldronde de bedoeling is — en ze mag op geen enkel beeld te zien zijn. Hernoemt `.adm-klok-vast`,
      // dan grijpt de filter niet meer en staat "Klok vastgezet · <datum>" op ÉLK beeld. Dat is precies wat
      // op 02/09/2026 gebeurde: 152 van de 178 beelden wijzigden erdoor.
      const pil = await page.evaluate(() => {
        const el = document.querySelector('.adm-klok-vast');
        if (!el) return 'ontbreekt';   // klok loopt gewoon, of de pil staat niet op dit scherm
        return getComputedStyle(el).visibility === 'hidden' ? 'verborgen' : 'ZICHTBAAR';
      });
      if (pil === 'ZICHTBAAR') {
        misluktMet(`${naam}${achtervoegsel} — KLOK-PIL ZICHTBAAR: de filter op .adm-klok-vast grijpt hier `
          + `niet. "Klok vastgezet" zou op dit beeld komen te staan.`);
        continue;
      }

      // En de STATUSSTROOK van de schil (zie VERBERG_STROOK), in beide richtingen. Hernoemt de AppKit
      // `.account-banner`, dan grijpt de regel niet meer en staat de strook weer op elk beeld; een recept dat een
      // nieuwe pagina laadt, kan ze op het ene beeld dat ze moet tonen juist weer wegnemen.
      // ⚠️ ONTBREKEN is geen fout: het aanmeldscherm en het klantenportaal dragen de schil niet. Het hernoemen
      // vangen we op RONDE-niveau, zoals bij de versiebadge.
      const strook = await page.evaluate(() => {
        const el = document.querySelector('.account-banner');
        if (!el) return 'ontbreekt';
        return getComputedStyle(el).display === 'none' ? 'verborgen' : 'ZICHTBAAR';
      });
      if (strook === 'verborgen') strookGezien++;
      if (MET_STROOK.has(naam) ? strook !== 'ZICHTBAAR' : strook === 'ZICHTBAAR') {
        misluktMet(MET_STROOK.has(naam)
          ? `${naam}${achtervoegsel} — DE STATUSSTROOK ONTBREEKT (${strook}): dit beeld hoort ze te tonen, de `
            + `beschrijving noemt ze. Is de demo geen opstartomgeving meer, of laadde het recept een nieuwe pagina?`
          : `${naam}${achtervoegsel} — STATUSSTROOK ZICHTBAAR: de regel op .account-banner grijpt hier niet. `
            + `"Opstartomgeving" zou op dit beeld komen te staan, en het scherm staat 36 px lager.`);
        continue;
      }

      // ⚠️ BOTSENDE FORMULIERLABELS, en dit is gratis: de ronde staat hier tóch al, met het scherm open, in
      // beide talen. Een DevExpress-formulierlabel staat op `white-space: nowrap`; is de vertaling langer dan
      // haar kolom, dan breekt ze niet af maar loopt ze de buurkolom in. Frans is stelselmatig langer dan
      // Nederlands, dus dit treft in de praktijk vooral de FR-ronde — en het valt op een schermafdruk niet op
      // als je niet weet dat je moet kijken. Dominique zag het op 01/09/2026 zelf, in de pandfiche.
      //
      // Het MELDT en blokkeert niet: een botsing maakt het beeld niet fout, ze maakt het scherm lelijk.
      // ⚠️ ENKEL BINNEN DEZELFDE LAAG (02/10/2026). Een label in een open venster lag "over" een label van de pagina
      // erachter: "Reden" (dossierrij, achtergrond) <> "Maandlast" (contractvenster) — vals alarm, en een controle
      // die vals alarm slaat, leert men negeren. Een venster bedekt de pagina; botsen kan enkel naast elkaar.
      // ⚠️ EN ENKEL WAT IN BEELD STAAT (06/11/2026). Een label dat weggescrold is binnen zijn kader, telt niet: op
      // kredietdossier-advies lagen de vijf datumlabels van het weggescrolde linkerkader "onder" de labels van het
      // bovenste kader, en de controle meldde tien botsingen die op het scherm niet te zien waren. Een echte
      // botsing ligt naast elkaar en zichtbaar; die blijft hier gewoon staan.
      const botsingen = await page.evaluate(() => {
        const inBeeld = e => {
          const r = e.getBoundingClientRect();
          for (let p = e.parentElement; p; p = p.parentElement) {
            const s = getComputedStyle(p);
            if (!/(auto|scroll|hidden|clip)/.test(s.overflow + ' ' + s.overflowX + ' ' + s.overflowY)) continue;
            const q = p.getBoundingClientRect();
            if (r.bottom <= q.top || r.top >= q.bottom || r.right <= q.left || r.left >= q.right) return false;
          }
          return true;
        };
        const labels = [...document.querySelectorAll('.dxbl-fl-cpt')]
          .filter(e => e.getBoundingClientRect().width > 0 && inBeeld(e));
        const laag = e => e.closest('.dxbl-popup');
        const uit = [];
        for (let i = 0; i < labels.length; i++)
          for (let j = i + 1; j < labels.length; j++) {
            if (laag(labels[i]) !== laag(labels[j])) continue;
            const a = labels[i].getBoundingClientRect(), b = labels[j].getBoundingClientRect();
            if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1
             && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1)
              uit.push(labels[i].textContent.trim().slice(0, 34) + ' <> ' + labels[j].textContent.trim().slice(0, 28));
          }
        return uit;
      }).catch(() => []);
      for (const b of botsingen) labelBotsingen.push(`${naam}${achtervoegsel}: ${b}`);

      // ⚠️ HIER OPNIEUW, vlak vóór het schot — niet enkel vóór het recept. Een recept dat KLIKT om te
      // navigeren verliest de ingespoten stijl (Blazor's enhanced navigation vervangt de <head>), en dan
      // staat de nu-lijn of de klok-pil er tóch op. Gemeten op 02/09/2026: vijf agendabeelden bleven
      // wijzigen ondanks de filter, omdat hun recept navigeert ná het injecteren.
      await page.addStyleTag({ content: VERBERG_VERSIE }).catch(() => {});

      // ⚠️ WACHTEN TOT DE PAGINA STIL STAAT, en enkel waar dat nodig is.
      //
      // Op 02/09/2026 stond op `commissie-vooruitzicht-fr` de volledige legende van de ringgrafiek (acht
      // aanbrengersnamen), en in de volgende ronde was diezelfde plek LEEG WIT. Zelfde app, zelfde data,
      // zelfde recept. Het schot landde vóór DevExpress de legende getekend had.
      //
      // ⚠️ En de generator meldde dat beeld gewoon als geslaagd: zijn merkteken voor dat scherm is het woord
      // "Vooruitzicht", en dat stond er wél. Dat is precies wat hij zelf elke ronde zegt — één woord bewijst
      // dat je op het juiste SCHERM zit, niet dat de juiste TOESTAND getoond wordt. Zonder de herhaalproef
      // was dit gepubliceerd, onder een bijschrift dat de verdeling per aanbrenger belooft.
      //
      // GEEN legende-specifieke controle. Die dekt enkel het geval dat we nu kennen. Twee opeenvolgende
      // schoten vergelijken dekt élke onafgemaakte rendering — een animatie die nog loopt, een teller die
      // optelt, een grafiek die nog tekent. Alleen op schermen mét een grafiek, want het kost een extra
      // schot en de rest van de ronde heeft het niet nodig.
      // ⚠️ HET BEWEZEN BEELD BEWAREN, niet een nieuw schot erna. Mijn eerste versie schoot twee keer om de
      // stilstand te BEWIJZEN en nam daarna een DERDE schot om op te slaan — waartussen alles opnieuw kon
      // bewegen. Gemeten: 7 van de 178 wijzigden nog steeds, waaronder precies het beeld waarvoor deze
      // controle gebouwd was. Een bewijs dat je daarna weggooit, bewijst niets.
      // ⚠️ OP ÉLK SCHERM, niet enkel waar een grafiek staat. Mijn eerste versie keek naar `.dxc-chart` — en
      // de agenda gebruikt `dxbl-sc-*`, dus die schermen sloeg ze over en die bleven wijzigen. Een filter
      // per bekend geval dekt alleen wat je al kent; dit dekt élke onafgemaakte rendering.
      //
      // Twee opeenvolgende schoten moeten byte-identiek zijn, en het BEWEZEN beeld wordt bewaard — niet een
      // nieuw schot erna. Dat laatste stond er eerst, en dan bewijs je iets dat je vervolgens weggooit.
      // ⚠️ DE MUIS WEG VAN HET SCHERM (30/09/2026). Playwright laat de muis staan waar de laatste klik viel — bij
      //    het aanmelden is dat de knop om de klant te kiezen. In de Franse opmaak van Platformbeheer lag daar net de
      //    tegel "Suivi des e-mails", en die stond met een blauwe hoverrand op het handleidingbeeld; in het
      //    Nederlands lag er niets. Een beeld mag niet afhangen van waar een vorige klik toevallig viel.
      await page.mouse.move(0, 0);
      let nieuw = null, vorige = null;
      for (let poging = 0; poging < 6 && nieuw === null; poging++) {
        const a = vorm.element ? await elementSchot(page, vorm.element) : await page.screenshot();
        if (vorige && Buffer.compare(vorige, a) === 0) nieuw = a;
        else { vorige = a; await page.waitForTimeout(400); }
      }
      if (nieuw === null) {
        misluktMet(`${naam}${achtervoegsel} — het scherm stond na 6 pogingen nog niet stil. Het beeld zou `
          + `halverwege een rendering genomen zijn (een lege legende of een halve grafiek ziet er af uit).`);
        continue;
      }
      // ⚠️ IS DEZE RONDE HERHAALBAAR? Eén beeld wordt twee keer na elkaar geschoten, en de twee moeten
      // byte-identiek zijn. Dat is de enige controle die de HELE familie vangt waar de schuifbalk er maar
      // één van was: alles wat tussen twee schoten verandert zonder dat de app verandert — een animatie die
      // nog loopt, een tooltip die vervaagt, een teller die tikt. Een filter per gevonden geval dekt enkel
      // het geval dat je al kent; dit dekt ook de volgende.
      //
      // Het beeld is met opzet `documenttypes`: het draagt geen datum (dus geen ruis van de klok) en het
      // is net het scherm waarop de schuifbalk betrapt werd. Het MELDT en blokkeert niet.
      if (`${naam}${achtervoegsel}` === HERHAALPROEF) {
        await page.addStyleTag({ content: VERBERG_VERSIE }).catch(() => {});
        const tweede = vorm.element ? await elementSchot(page, vorm.element) : await page.screenshot();
        herhaalProef = Buffer.compare(nieuw, tweede) === 0
          ? { gelijk: true }
          : { gelijk: false, a: nieuw.length, b: tweede.length };
      }
      if (existsSync(doel)) {
        const besluitVorm = vormBesluit({
          bestaandeMaat: pngMaat(readFileSync(doel)), nieuweMaat: pngMaat(nieuw),
          isElementSchot: !!vorm.element });
        if (besluitVorm.besluit === 'weigeren') {
          misluktMet(`${naam}${achtervoegsel} — ${besluitVorm.reden}`); continue;
        }
        if (besluitVorm.besluit === 'gegroeid') gegroeid.push(`${naam}${achtervoegsel}: ${besluitVorm.reden}`);
      }
      // ⚠️ De hele alt als specificatie — een rapport, geen blokkade (zie altTermen).
      const volledigeAlt = ALT[naam + achtervoegsel] || '';
      if (volledigeAlt) {
        // ⚠️ VELDWAARDEN STAAN NIET IN innerText. DevExpress zet ze in `value`, dus een alt die zegt
        // "adres Beukenlaan 50 in 1000 Brussel" leek altijd te liegen, ook op de juiste fiche. Dat is ruis
        // die de echte vondsten begraaft, dus lezen we de waarden erbij.
        const zoek = naam === 'menu-links' || naam === 'hoofdbalk' ? tekst
          : await page.evaluate(() => document.body.innerText + '\n' +
              [...document.querySelectorAll('input, textarea, select')]
                // ⚠️ ALLEEN ZICHTBARE VELDEN. Een verborgen veld staat per definitie niet op het beeld, dus
                // het hoort niet in een beeldcontrole — en er staat er één bij dat er echt niet in mag: het
                // ASP.NET-antiforgery-token (prefix CfDJ8, de handtekening van Data Protection). De
                // Nimble-sessie kreeg dat op 29/08/2026 in haar bewaarde ronde, en dat bestand gaat bij hen
                // in git. Bij ons niet — het staat in .gitignore en wij bewaren de innerText en niet deze
                // samenstelling — maar dat is geluk en geen ontwerp, dus hier het filter.
                .filter(e => e.type !== 'hidden' && e.type !== 'password' && e.offsetParent !== null)
                .map(e => (e.value || '').replace(/[A-Za-z0-9_-]{22,}/g, ''))
                .join('\n'));
        const ontbreekt = ontbrekendeTermen(volledigeAlt, zoek, NIET_SCHERMTEKST);
        if (ontbreekt.length) altAfwijkingen.push(`${naam}${achtervoegsel}: ${ontbreekt.join(', ')}`);
      }
      // ⚠️ De schermtekst bewaren. Een ronde kost 25 minuten; een controle die achteraf bedacht wordt,
      // zou daar telkens opnieuw op moeten wachten. Nu kan ze op deze bestanden draaien.
      schermteksten[`${naam}${achtervoegsel}`] = tekst;
      writeFileSync(doel, nieuw);
      // ⚠️ Ook vastleggen WAARTEGEN dit beeld geschoten is: de route en de toestand van de app. Zonder die
      // twee kan verouderd.mjs later niets zeggen, en een beeld van een gewijzigd scherm ziet er even
      // overtuigend uit als een juist.
      beeldUitslag[`${naam}${achtervoegsel}`] = {
        route: (typeof url === 'string' ? url : String(url ?? '')).split('${')[0].split('?')[0].replace(/\/+$/, ''),
        app: appToestand(),
      };
      ok++;
      verantwoord.geschreven.push(`${naam}${achtervoegsel}`);
    } catch (e) { misluktMet(`${naam}${achtervoegsel} — ${e.message.slice(0, 60)}`); }
  }
}
// ⚠️ De tabel pas NA de ronde wegschrijven, en samengevoegd met wat er stond: draai je één beeld met een
// filter, dan mogen de negentig andere niet verdampen. Zelfde reden als bij de films-uitslag.
writeFileSync(BEELD_UITSLAG, JSON.stringify(beeldUitslag, null, 2) + '\n');

await browser.close();

console.log(`\n✅ ${ok} beelden geschreven — elk mét zijn belofte op het scherm`);

// ⚠️ NIETS GEVONDEN IS GEEN "IN ORDE". Draaide het proefbeeld niet mee (een filter op de opdrachtregel,
// een hernoemd schot), dan is de herhaalbaarheid deze ronde NIET gemeten — en dat moet het zeggen.
if (herhaalProef === null) {
  console.log(`\n◐ herhaalbaarheid NIET gemeten — '${HERHAALPROEF}' zat niet in deze ronde.`);
  console.log('   Zet CS_HERHAALPROEF op een beeld dat wél meedraait, anders bewijst een schone ronde niets.');
} else if (herhaalProef.gelijk) {
  console.log(`\n✅ herhaalbaar: '${HERHAALPROEF}' twee keer na elkaar geschoten, byte-identiek.`);
} else {
  console.log(`\n⚠️  NIET HERHAALBAAR: '${HERHAALPROEF}' gaf twee verschillende beelden na elkaar `
    + `(${herhaalProef.a} vs ${herhaalProef.b} bytes).`);
  console.log('   Er verandert iets tussen twee schoten zonder dat de app verandert. Zolang dat zo is,');
  console.log('   meldt de verouderingscontrole wijzigingen die er niet zijn — zoek het vóór je op de');
  console.log('   uitslag van deze ronde vertrouwt.');
}
if (zwakGecontroleerd.length) {
  console.log(`\n◐ ${zwakGecontroleerd.length} beelden zijn maar ZWAK gecontroleerd — enkel op één woord:`);
  console.log('   ' + zwakGecontroleerd.slice(0, 40).join(', ') + (zwakGecontroleerd.length > 40 ? ' …' : ''));
  console.log('   Eén woord bewijst dat je op het juiste SCHERM zit, niet dat de juiste TOESTAND getoond wordt.');
}
if (altAfwijkingen.length) {
  console.log(`\n🔎 ${altAfwijkingen.length} beelden dragen een alt-tekst met woorden die NIET op het scherm staan:`);
  for (const a of altAfwijkingen) console.log(`   ${a}`);
  console.log('   Een alt mag namen dragen die geen schermtekst zijn. Wat hier staat, vraagt een oordeel —');
  console.log('   maar een opsomming die niet meer klopt, staat hier ook. Loop ze na.');
}
if (handwerk.length) {
  console.log(`\n✋ ${handwerk.length} beelden zijn MET DE HAND uitgesneden en dus NIET hernomen:`);
  for (const n of handwerk) console.log(`   ${n} — ${HANDWERK[n]}`);
  console.log('   Ze staan er nog zoals ze waren. Wijzigt dat scherm, dan moet iemand ze opnieuw uitsnijden.');
}
const wisselend = Object.keys(WISSELT_ALTIJD)
  .filter(n => verantwoord.geschreven.some(g => g === n || g.startsWith(n + '-')));
if (wisselend.length) {
  console.log(`\n🔄 ${wisselend.length} beeld(en) WISSELEN bij elke ronde — geschreven, maar niet vergelijkbaar:`);
  for (const n of wisselend) console.log(`   ${n} — ${WISSELT_ALTIJD[n]}`);
  console.log('   Een herhaalbaarheidscontrole hoort deze over te slaan; ze rood melden leert niets.');
}
if (gegroeid.length) {
  console.log(`\n📐 ${gegroeid.length} elementschoten zijn van GROOTTE veranderd (het element zelf groeide):`);
  for (const g of gegroeid) console.log(`   ${g}`);
  console.log('   Ze zijn wél geschreven — bij een elementschot is de grootte het element, geen kaderkeuze.');
}
if (overgeslagenPortaal.length) {
  console.log(`\n⚠️ ${overgeslagenPortaal.length} PORTAALBEELDEN OVERGESLAGEN — geen aanbrenger-wachtwoord:`);
  console.log('   ' + overgeslagenPortaal.join(', '));
  console.log('   Zet CS_PORTAAL_PW en draai opnieuw. De oude beelden blijven staan; ze zijn NIET overschreven.');
}
if (ongecontroleerd.length) {
  console.log(`\n⚠️ ${ongecontroleerd.length} beelden zijn NIET tegen hun belofte gecontroleerd (geen merkteken af te leiden):`);
  console.log('   ' + ongecontroleerd.join(', '));
  console.log('   Die moet iemand met eigen ogen nakijken, of geef ze een regel in VERWACHT.');
}
if (mislukt.length) { console.log(`\n⚠️ ${mislukt.length} MISLUKT:`); mislukt.forEach(m => console.log('   ' + m)); }
if (labelBotsingen.length) {
  console.log(`\n⚠️ ${labelBotsingen.length} BOTSEND FORMULIERLABEL — een vertaling past niet in haar kolom:`);
  labelBotsingen.forEach(b => console.log('   ' + b));
  console.log('   Kort de tekst in, of geef het veld een bredere kolom. Het beeld is niet fout, het scherm wel.');
}
// ⚠️ DE GENERATOR CONTROLEERT ZICHZELF. Op 28/08/2026 stonden `verzendadressen-bewerken` en `journaal-lade`
// in GEEN van beide lijsten — niet bij de schoten, niet bij "zonder recept". Ze werden dus stil overgeslagen,
// precies wat dit script moest voorkomen. Een lijst die je met de hand bijhoudt, raakt onvolledig; de map met
// beelden is de enige bron die niet liegt.
if (!filter) {
  const geschoten = new Set(SCHOTEN.map(x => x[0]));
  const opSchijf = readdirSync(UIT).filter(f => f.endsWith('.png') && !f.endsWith('-fr.png'))
                                   .map(f => f.replace('.png', ''));
  const vergeten = opSchijf.filter(n => !geschoten.has(n) && !ZONDER_RECEPT.includes(n) && !ANDERE_BRON[n]);
  const uitAndereBron = Object.keys(ANDERE_BRON).filter(n => opSchijf.includes(n));
  if (uitAndereBron.length) {
    console.log(`\n📱 ${uitAndereBron.length} beelden komen uit een ANDERE BRON en zijn dus NIET hernomen:`);
    for (const n of uitAndereBron) console.log(`   ${n} — ${ANDERE_BRON[n]}`);
  }
  if (vergeten.length) {
    console.log(`\n⚠️ ${vergeten.length} beelden staan op schijf maar in GEEN ENKELE lijst — stil overgeslagen:`);
    console.log('   ' + vergeten.join(', '));
    console.log('   Voeg ze toe aan SCHOTEN, of aan ZONDER_RECEPT met de reden.');
  } else {
    writeFileSync(new URL('./.schermteksten.json', import.meta.url),
              JSON.stringify(schermteksten, null, 1));
    // ⚠️ EN DE STRENGERE CONTROLE VAN DE KERN. Die hierboven vraagt "bestaat er een recept?"; deze vraagt
    // "is dit bestand in deze ronde ergens terechtgekomen?" — en dat is niet hetzelfde. Een beeld met een
    // recept dat halverwege wegvalt zonder in een lijst te belanden, leest als geslaagd.
    const opSchijfVolledig = readdirSync(UIT).filter(f => f.endsWith('.png')).map(f => f.replace('.png', ''));
    // ⚠️ DE LIJSTEN MOETEN ELKAAR UITSLUITEN, en dat had ik mis. "Zwak gecontroleerd" is geen uitkomst
    // naast "geschreven" maar een KWALIFICATIE erop: zo'n beeld is wél geschreven. Bij de eerste ronde met
    // deze controle stonden 66 beelden dus in twee lijsten. De controle zei dat meteen — precies waarvoor
    // ze bestaat, en meteen op zichzelf toegepast.
    const zwakOfOngecontroleerd = new Set([...verantwoord.zwak, ...verantwoord.ongecontroleerd]);
    // Een app-beeld telt als verantwoord ALS HET BESTAND ER STAAT, in elke taal apart — de Franse versie
    // hangt niet mee aan de Nederlandse.
    const andereBron = opSchijfVolledig.filter(n => ANDERE_BRON[n.replace(/-fr$/, '')]);
    const uitsluitend = { ...verantwoord, andereBron,
      geschreven: verantwoord.geschreven.filter(n => !zwakOfOngecontroleerd.has(n)) };
    const { nergens, meermaals } = verantwoording(opSchijfVolledig, uitsluitend);
    if (nergens.length || meermaals.length) {
      if (nergens.length) {
        console.log(`\n⚠️ ${nergens.length} beelden zitten in GEEN ENKELE uitslaglijst van deze ronde:`);
        console.log('   ' + nergens.join(', '));
      }
      if (meermaals.length) {
        console.log(`\n⚠️ ${meermaals.length} beelden zitten in MEER DAN ÉÉN uitslaglijst:`);
        console.log('   ' + meermaals.join(', '));
      }
    } else {
      console.log('\n✅ elk beeld op schijf zit in een lijst — niets stil overgeslagen.');
    }
  }
}

if (!filter && ZONDER_RECEPT.length) {
  console.log(`\n⚠️ ${ZONDER_RECEPT.length} beelden hebben NOG GEEN RECEPT en zijn dus NIET hernomen:`);
  console.log('   ' + ZONDER_RECEPT.join(', '));
  console.log('   Ze staan dus nog op de oude toestand. Voeg een recept toe in SCHOTEN met een `na`.');
}

// ⚠️ DE FILTER ZELF, OP RONDE-NIVEAU. Per beeld is "de badge ontbreekt" geen fout — niet elk scherm draagt
// de zijbalk. Maar is ze op GEEN ENKEL beeld gevonden, dan bestaat de klasse `.nav-version` niet meer (ze
// woont in de AppKit-schil, niet hier) en heeft de filter dus niets meer gedaan. Zonder deze controle zou
// het versienummer stil op alle beelden terugkeren en zou de hele ronde bij elke release weer verouderen.
if (!filter) {
  if (badgeGezien === 0) {
    console.log('\n⛔ DE VERSIEFILTER HEEFT NIETS GEDAAN: `.nav-version` is op geen enkel beeld gevonden.');
    console.log('   De klasse is vermoedelijk hernoemd in de AppKit-schil. Zoek de nieuwe naam op en pas');
    console.log('   VERBERG_VERSIE aan — anders staat het versienummer weer op elk beeld.');
    process.exitCode = 1;
  } else {
    console.log(`\n✅ versiebadge verborgen op ${badgeGezien} beelden — een versiebump veroudert de ronde niet.`);
  }
  // Zelfde redenering voor de statusstrook: op geen enkel beeld gevonden = de klasse bestaat niet meer, of de demo
  // is geen proef- of opstartomgeving meer. In beide gevallen heeft de regel niets gedaan en zegt "verborgen" niets.
  if (strookGezien === 0) {
    console.log('\n⛔ DE STROOKREGEL HEEFT NIETS GEDAAN: `.account-banner` is op geen enkel beeld gevonden.');
    console.log('   Hernoemd in de AppKit-schil, of de demo draagt geen proefvlag meer. Kijk het na — staat de');
    console.log('   strook er wél onder een andere naam, dan staat ze nu op elk beeld.');
    process.exitCode = 1;
  } else {
    console.log(`✅ statusstrook van de schil verborgen op ${strookGezien} beelden — ze staat enkel op: ${[...MET_STROOK].join(', ')}.`);
  }
}
