// De instellingen van CreditSoft voor de gedeelde filmmotor (adm-appkit/tools/filmgenerator, LEESMIJ.md).
//
// Overgestapt op 20/11/2026: films.mjs, bunny.mjs en stemmen.mjs zijn starters. Aanleiding: de gedeelde motor zet de
// omschrijving als metatag bij Bunny (Google leest de speler mee, Search Console meldde "Ontbrekend veld 'description'"),
// en onze kopie stuurde het veld dat Bunny negeert. Twee herstellingen uit onze kopie zaten nog niet in de gedeelde motor
// en zijn er door adm-platform in gezet: de telling op unieke guid in `bunny.mjs check` (01/11/2026) en de statusstrook
// hieronder (21/10/2026).

// Playwright uit de bouwuitvoer van de host in de hoofdkloon, zoals onze films.mjs het altijd importeerde.
export { chromium } from '/Users/dominique/projects/adm-creditsoft/src/Host/CreditSoft.Host.Web/bin/Debug/net10.0/.playwright/package/index.mjs';
export { BASIS, stemGeheim, bunnyGeheim, appToestand } from './aansturing.mjs';
export { FILMS } from './draaiboek.mjs';

// ── DE RONDLEIDING NEEMT OP ALS EEN GEWONE KANTOORGEBRUIKER, NIET ALS OPERATOR (09/12/2026) ───────────────────────────────────
// De handleidingfilms draaien als de operator `admin`: die ziet de klantpil "Demo (testpartij)" in de kopbalk en
// Platformbeheer in het menu, en dat is in een handleiding geen probleem. De rondleiding gaat naar prospects, en
// Dominique koos (09/12, via content-hub): opnemen als een gewone kantoorgebruiker, zonder klantpil. Dat is
// demo-collega Eva Coppens (medewerker4@demo.example, rol Beheerder van het kantoor, enkel de demo), eigenaar van de meeste
// dossiers. (Met de rol Gebruiker mist ze commissie, documenten valideren en online afspraken: gemeten 09/12.)
// De demo-collega's hebben bewust GEEN wachtwoord (TestDataGenerator); dit ene account kreeg er lokaal
// één, in user-secrets van de Host (Film:Gebruiker, Film:Wachtwoord), nooit in git.
// ⚠️ Geen stille terugval op admin: ontbreekt het geheim, dan stopt de ronde. Een rondleiding als operator zou
// er af uitzien en precies tonen wat Dominique niet wilde.
import { gebruiker as beheerder, wachtwoord as beheerderWw, meldAan as meldAanBasis, SECRETS } from './aansturing.mjs';
import { geheim } from '/Users/dominique/projects/adm-appkit/tools/schermmachinerie/aansturing.mjs';
const RONDLEIDING = process.argv.includes('--uitvoering=rondleiding');
const kantoor = RONDLEIDING ? { naam: geheim(SECRETS, 'Film:Gebruiker'), ww: geheim(SECRETS, 'Film:Wachtwoord') } : null;
if (RONDLEIDING && (!kantoor.naam || !kantoor.ww))
  throw new Error('Film:Gebruiker / Film:Wachtwoord ontbreken in user-secrets van de Host: de rondleiding neemt NIET op als admin.');
export const gebruiker = RONDLEIDING ? kantoor.naam : beheerder;
export const wachtwoord = RONDLEIDING ? kantoor.ww : beheerderWw;
// Een kantoorgebruiker hoort bij één klant: er is geen klantkeuze, dus ook geen /tenants om te kiezen.
export const meldAan = (page, user, ww, kiesTenant) => meldAanBasis(page, user, ww, RONDLEIDING ? false : kiesTenant);
export const MAP = new URL('./', import.meta.url).pathname;

// ⚠️ DE STATUSSTROOK ("Opstartomgeving") hoort niet in de films: beslissing van Dominique van 12/10/2026 voor de beelden,
// sinds 21/10/2026 ook voor de films, nadat de adviesdossierfilm hem bovenaan elk beeld droeg. Enkel de film over het
// aan-de-slag-paneel toont hem, zoals het beeld daarvan (MET_STROOK in beelden.mjs). In de gedeelde motor is dit opt-in.
// Bewezen 20/11/2026 met een proefopname (dev/beeldronde/reserve/strookproef in adm-creditsoft): aan-de-slag 149 van 149 s
// mét strook; de websitefilm kredietdossiers-basis zonder, en in de tegenproef zonder deze twee regels 34 van 34 s mét.
// Bij een volledige paginalading flitst de strook 1 à 3 beeldjes (40 ms) op, net als met onze vroegere kopie.
export const VERBERG_STROOK = true;
export const FILMS_MET_STROOK = ['aan-de-slag'];

// Voor bunny.mjs: de metadata bij elke video, zoals onze kopie ze vast meegaf.
export const PRODUCT = 'CreditSoft';
export const BRON = 'creditsoft-docs/tools/films.mjs';
// Voor `bunny.mjs naar-website`: rechtstreeks in creditsoft-website, zoals altijd. Content-hub draait dat commando
// vanuit deze repo (content-hub/merken/creditsoft/openstaand.md); bij Nimble staat het doel in de docs-repo zelf.
export const WEBSITE_FILMS = '/Users/dominique/projects/creditsoft-website/src/data/films.json';
// Voor `bunny.mjs vervangproef`: twee films van verschillende lengte, de twee die onze kopie vast gebruikte.
export const VERVANGPROEF = ['kredietdossiers-basis-nl', 'kredietdossiers-basis-fr'];
