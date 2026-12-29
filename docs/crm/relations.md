---
search:
  boost: 2
---
# Relaties

<p class="trefwoorden" hidden>klant klanten</p>

Alle personen en bedrijven waarmee u te maken hebt, staan in één lijst: klanten, borgen, eigenaars en contactpersonen — één scherm met een filter.

## Het scherm openen

Klik in de zijbalk op **CRM** en dan op **Relaties**.

## De lijst

![Het scherm Relaties in CreditSoft: een lijst van particulieren en bedrijven met de kolommen naam, voornaam, type, geboortedatum, e-mail en telefoon — de overige kolommen staan rechts, buiten beeld —, de balk om te groeperen, met bovenaan een filter op soort, de knoppen Samenvoegen, Nieuwe relatie en Exporteren en een zoekveld.](../images/relaties-lijst.png "Overzicht van alle relaties van het kantoor")

De tabel toont per relatie: **naam**, **voornaam**, **type**, **geboortedatum**, **e-mail**, **telefoon**, **gemeente**, **gsm**, **intern nummer**, **type contact** en **verantwoordelijke**. Is uw scherm smaller dan de lijst, dan schuift ze opzij; de naam en het e-mailadres blijven altijd leesbaar.

De lijst staat standaard gesorteerd op **Naam**. Bij een persoon staat daar de familienaam, en in **Voornaam** de voornaam. Bij een bedrijf staat de bedrijfsnaam in **Naam** en blijft **Voornaam** leeg. Is bij een persoon geen familienaam ingevuld, dan staat de volledige naam in **Naam**.

- **Filter op soort** — bovenaan kiest u alles, enkel de particulieren of enkel de bedrijven.
- **Zoeken** — het zoekveld zoekt in alle kolommen tegelijk.
- **Sorteren en filteren** — klik op een kolomkop om te sorteren; onder elke kop staat een filterveld.
- **Kolommen kiezen** — toon of verberg kolommen; uw keuze wordt onthouden.
- **Exporteren** — naar Excel of CSV, met de filters die op dat moment aan staan.
- **Nieuw / bewerken** — klik op **Nieuwe relatie**, of **dubbelklik** een rij om de fiche te openen.
- **In een nieuw tabblad** — met **Ctrl-klik** (Cmd op een Mac), het muiswiel of het **pijltje** vooraan de rij; de lijst blijft staan. Zie [Werken met lijsten](../getting-started/lijsten.md#in-een-nieuw-tabblad).
- **Samenvoegen** — twee fiches voor dezelfde partij samenvoegen; zie hieronder.
- **Verwijderen** — een relatie wordt **gearchiveerd** (soft-delete), niet definitief gewist. Is ze aanvrager in een
  kredietdossier, of staat ze bij iemand als partner, dan zegt de vraag vooraf in hoeveel dossiers en bij wie.
  Ze noemt ook de facturen op deze naam (die blijven bestaan) en een privacyverklaring die nog ter ondertekening ligt
  (die wordt mee ingetrokken).
- **Groeperen op een kolom** — sleep een kolomkop naar de balk boven de lijst. Zo ziet u bijvoorbeeld per
  collega welke prospecten er opgevolgd worden: filter op het type contact van uw prospecten en groepeer op
  **Verantwoordelijke**. Sleep de kop terug om het groeperen op te heffen.

### Journaal

Rechts op het scherm zit de lade **Journaal**. Selecteer een relatie en klap ze open: daar staat wat er rond
die fiche gebeurt — de [kredietdossiers](../journaal/kredietdossiers.md) van deze klant,
[taken](../journaal/taken.md), [notities](../journaal/notities.md), [bijlagen](../journaal/bijlagen.md),
[mailverkeer](../journaal/mailverkeer.md) en het [logboek](../journaal/logboek.md) van de wijzigingen.

Het onderdeel **Kredietdossiers** staat alleen bij een relatie: het toont de dossiers waarin die persoon als
aanvrager staat, recentste bovenaan. Belt een klant, dan gaat u van zijn fiche rechtstreeks naar zijn dossier.

Opent u de fiche, dan staan de kredietdossiers en de facturen er als eigen **tabblad**, en de rest onder
het tabblad **Journaal** — u hoeft dus niet terug naar de lijst om ze te raadplegen. Lade en fiche tonen
hetzelfde en werken op elk scherm gelijk;
[Het journaal](../journaal/overzicht.md) legt uit hoe.

## Een groepsmail sturen

Vink in de lijst de relaties aan — het vakje in de kolomkop vinkt alles aan wat aan uw zoekterm en filters voldoet, zoek dus bijvoorbeeld op een gemeente — en klik op **Groepsmail…** in de band boven de lijst. Elke relatie krijgt haar
eigen mail, en die staat daarna in haar mailverkeer. Het venster toont eerst wie de mail krijgt en wie niet, en
waarom; zie [Mailverkeer](../journaal/mailverkeer.md#een-groepsmail). De knop vraagt het recht
**Groepsmail versturen**.

## Twee fiches samenvoegen

Staat dezelfde persoon of hetzelfde bedrijf twee keer in de lijst, dan voegt u de fiches samen met de knop
**Samenvoegen** bovenaan. Selecteer eerst de fiche die u wil **behouden**, klik dan op de knop en kies in het
venster welke fiche daarin moet opgaan.

Is een veld op de fiche die blijft nog **leeg**, dan vult CreditSoft het aan met wat er op de andere fiche staat:
een telefoonnummer, de geboorteplaats, de werkgever, de partner. Wat al ingevuld is, blijft staan.

Voor u bevestigt, toont het venster de **gegevens die verloren gaan**: wat op allebei ingevuld is, maar anders.
De naam, het rijksregisternummer, het adres, de telefoonnummers en het btw-nummer staan er met hun waarde; de
andere velden staan bij naam onder **Ook anders ingevuld**. Zo ziet u meteen of daar iets bij is dat u liever
eerst overneemt.

Ná het samenvoegen krijgt u een overzicht van **wat er verhuisd is**, per soort: kredietdossiers, adressen,
extra e-mailadressen, gelinkte contacten, afspraken, taken, notities, bijlagen en mailverkeer. Een extra e-mailadres
dat de behouden fiche al heeft, wordt niet dubbel overgenomen.

Had een van de twee fiches het vinkje **Geen groepsmail**, dan heeft de fiche die blijft het ook.

!!! warning "Wat op de behouden fiche staat, blijft staan"
    Verschilt een gegeven, dan geldt dat van de **behouden** fiche. Wil u toch dat van de andere fiche, bijvoorbeeld
    een recenter adres, neem dat dan **eerst** over. Na het samenvoegen is het weg.

    Samenvoegen kan niet ongedaan gemaakt worden.

Opent iemand later een oude link naar de fiche die verdween, dan staat er bovenaan een verwijzing naar de fiche waarin ze opging.

Na afloop toont het venster hoeveel er precies verhuisd is, per soort. Staat er niets in die lijst, dan hing
er aan de verdwenen fiche ook niets vast.

## Particulier of bedrijf

Een relatie is ofwel een **particulier** ofwel een **bedrijf**. Dat kiest u bovenaan de fiche en het bepaalt welke velden u te zien krijgt: bij een particulier de geboortedatum en de burgerlijke staat, bij een bedrijf de rechtsvorm en het btw-nummer.

!!! tip "Bedrijfsgegevens automatisch ophalen"
    Vult u bij een bedrijf het **btw-nummer** in en klikt u op **Ophalen**, dan haalt CreditSoft de naam, de
    rechtsvorm en het adres rechtstreeks op uit de Kruispuntbank van Ondernemingen. U hoeft ze niet over te
    typen en er sluipen geen tikfouten in.

!!! info "Het btw-nummer wordt nagekeken"
    Een Belgisch btw-nummer moet kloppen: tien cijfers met het juiste controlegetal, met of zonder *BE*, *BTW*
    of *TVA* ervoor. Een buitenlands nummer begint met een bestaande landcode, zoals *NL* of *FR*. Een fout
    getypt nummer wordt geweigerd met een melding, en de fiche wordt niet bewaard. Een nummer dat er al stond en
    dat u niet wijzigt, houdt het bewaren niet tegen.

## De fiche van een relatie

**Nieuwe relatie** en een dubbelklik openen allebei de **fiche als een volledige pagina**. Bovenaan staat een
terugkeerknop naar de lijst, met daarnaast de soort en de naam. Een kleine grijze regel zegt wanneer de fiche het
laatst gewijzigd werd en door wie, zoals in het [logboek](../journaal/logboek.md). Een fiche die sinds de overzet naar
CreditSoft niet meer gewijzigd werd, toont die regel niet.

![De fiche van particulier Alain Adriaenssens over de volle pagina: het tabblad Algemeen met links type, aanspreking, naam, voornaam, telefoon, gsm en documenttaal, rechts het interne nummer, e-mail en website, daaronder het begin van het hoofdadres, en onderaan een balk met de knoppen Bewaren, Nieuw kredietdossier, Alle gegevens downloaden, Annuleren en Verwijderen.](../images/relaties-fiche.png "De volledige fiche van een relatie, met de algemene gegevens en de opmerkingen"){ .volle-breedte }

De gegevens van de relatie staan op **twee tabbladen**, met daarnaast *Kredietdossiers*, *Facturen* en het
tabblad [Journaal](../journaal/overzicht.md). Elk van de twee sluit af met een blok **Opmerkingen** — het is telkens
hetzelfde veld — en onderaan blijft de knoppenbalk in beeld.

### Tabblad "Algemeen" (particulier)

- **Naam** (verplicht) en **voornaam**
- **Documenttaal** (verplicht) — zie hieronder
- **Contact** — telefoon, gsm, e-mail, website
- **E-mail ongeldig** — een vinkje om te markeren dat een adres niet meer werkt, zonder het weg te gooien. Een groepsmail slaat dit adres over.
- **Geen groepsmail** — deze relatie krijgt geen [groepsmails](../journaal/mailverkeer.md#een-groepsmail), wel gewone mails over haar dossier. Het vinkje staat ook aan wanneer zij zelf op de afmeldlink onderaan een groepsmail klikte; de datum van afmelden staat eronder.
- **Extra e-mailadressen** — naast het hoofdadres kan een relatie meer adressen hebben, elk met een soort:
  *Privé*, *Professioneel*, *Facturatie* of *Andere*. Klik op **+ E-mailadres toevoegen**; *Wijzigen* en
  *Verwijderen* staan naast elk adres, en wat u daar doet, is meteen bewaard. Mails, het klantenportaal en
  groepsmails gaan naar het **hoofdadres** in het veld *E-mail*. Een [factuur](../facturatie/facturen.md#mailen) die
  u mailt, gaat naar het adres van de soort *Facturatie*, als er een is; er kan er één zijn. Bij een nieuwe relatie
  bewaart u eerst de fiche.
- **Aanspreking** en **Intern nr.**
- **Hoofdadres** — straat, huisnummer, bus, postcode, gemeente, land
- **Toekomstig adres** (enkel bij een particulier): waar de klant na de aankoop gaat wonen. Klik op **+ Toekomstig adres
  toevoegen** onder het hoofdadres en vul het in; met **Weghalen** en daarna *Bewaren* verdwijnt het weer. Op documenten en
  in de lijsten staat altijd het hoofdadres. Is de klant verhuisd, vul dan zelf het hoofdadres in met het nieuwe adres.

### Tabblad "Bijkomend" (particulier)

Alles wat u voor een kredietdossier nodig hebt — maar niet alles tegelijk in beeld.

**Standaard ziet u** de **geboortedatum** en **-plaats**, het **rijksregisternummer**, de **nationaliteit**,
de **burgerlijke staat**, het **beroep**, het **type contact**, de **verantwoordelijke**, de **contactbron** en de
datum van het eerste contact. Daar staat ook **Bron (lead)** bij: waar deze prospect vandaan kwam.

Met de knop **Meer velden** klapt de rest open: geboorteland, geslacht, taal, **identiteitskaart** met
geldigheidsdata, huwelijksstelsel en -datum, **partner**, kinderen en personen ten laste, werkgever, in dienst
sinds, contracttype, functie, en voor een zelfstandige de **activiteit**, de startdatum en het
**ondernemingsnummer**. **Minder velden** klapt ze weer dicht.

De **verantwoordelijke** is de collega die deze relatie opvolgt. U kiest uit de medewerkers aan wie u werk
mag toewijzen. Komt de relatie uit de vorige CreditSoft, dan neemt de conversie de collega mee aan wie ze daar
toegewezen was. Bij een **bedrijf** staat de verantwoordelijke op het tabblad **Algemeen**.

!!! tip "Waarom niet alles ineens"
    De meeste fiches hebben die tweede reeks niet nodig. Ze staan er wel, maar buiten beeld, zodat u niet door
    twintig lege velden hoeft te scrollen om bij het volgende tabblad te raken.

### De identiteitskaart inlezen { #identiteitskaart-inlezen }

Bij een **particulier** leest u de gegevens van de Belgische identiteitskaart rechtstreeks in de fiche, in plaats
van ze over te typen. Dat kan op een nieuwe fiche en op een bestaande.

<!-- Bron: adm-creditsoft RelationDetail.razor (LeesIdentiteitskaart), EidKaart.cs (EidInvulling) en
     tools/CreditSoft.EidLezer. Beproefd op Windows in Edge, 12/2026. -->

**Wat u nodig hebt:** een Windows-pc met een kaartlezer en het programma **CreditSoft eID-lezer** (zie
[hieronder](#het-programma-creditsoft-eid-lezer)). Op een Mac, tablet of gsm kan het niet.

1. Steek de identiteitskaart in de lezer, met de chip naar boven.
2. Klik bovenaan het tabblad **Algemeen** op **Identiteitskaart inlezen**.
3. CreditSoft vult de velden in en toont een blauw vak met welke velden het invulde of wijzigde. De velden
   onder **Meer velden** klappen daarbij open, zodat u ook het geslacht, het kaartnummer en de geldigheid ziet.
4. Kijk de velden na en klik **Bewaren**. Tot dan is er niets bewaard: klikt u **Annuleren**, dan blijft de
   fiche zoals ze was.

<!-- AFBEELDING: het tabblad Algemeen van een particulier, net na het inlezen, met het blauwe vak "Ingelezen van de identiteitskaart" (demo-tenant, verzonnen persoon) -->

**Wat de kaart invult:** naam, voornaam, geboortedatum, geboorteplaats, geslacht, nationaliteit,
rijksregisternummer, eID-kaartnummer, **Geldig van** en **Geldig tot**, en het **hoofdadres**. Het adres op de
kaart is de woonplaats in België; het land wordt dus altijd België.

**Wat er met de bestaande gegevens gebeurt:**

- Wat op de kaart staat, **vervangt** wat er op de fiche stond.
- Wat niet op de kaart staat, of niet te lezen was, **blijft staan**. Stond een veld op de kaart maar was het niet
  te lezen, dan zegt het vak dat, zodat een leeg veld niet leest als "stond niet op de kaart".
- De **nationaliteit** en het **geslacht** zoekt CreditSoft op in uw keuzelijsten. Vindt het geen passende waarde,
  dan blijft de bestaande waarde staan en meldt het vak welke tekst op de kaart stond. Dat gebeurt onder meer bij
  een Duitstalige kaart.
- De **aanspreking** volgt het geslacht op de kaart (*De heer* of *Mevrouw*), maar **enkel als ze nog leeg was**. Een
  aanspreking die er al stond, zoals *Juffrouw*, blijft staan: de kaart maakt dat onderscheid niet.

!!! warning "Bestaat deze persoon al?"
    Staat er al een andere relatie met hetzelfde **rijksregisternummer**, dan toont het vak in het rood welke, met
    een link naar haar fiche. Open die fiche in plaats van een tweede aan te maken. Zijn het er al twee, dan
    voegt u ze samen met [Twee fiches samenvoegen](#twee-fiches-samenvoegen).

Dat u een kaart inlas, staat in het [actielogboek](../administration/activity-log.md): wie, wanneer en voor welke relatie, zonder de gegevens zelf.
De gewijzigde velden komen pas in het **logboek** van de fiche wanneer u bewaart.

#### Als het inlezen niet lukt

| Melding | Wat u doet |
|---|---|
| *Het programma CreditSoft eID-lezer draait niet op deze pc, of uw browser weigerde de toegang.* | Start het programma. Vroeg de browser om toegang en klikte u **Blokkeren**, zet het dan op **Toestaan** (het pictogram links van het adres in de browser). |
| *Er is geen kaartlezer gevonden.* | Sluit de lezer aan en probeer opnieuw. |
| *Er zit geen identiteitskaart in de lezer.* | Steek de kaart in de lezer. |
| *De kaart antwoordt niet.* | Steek de kaart volledig in de lezer, met de chip naar boven. |
| *Het lezen duurde te lang.* of *De kaart kon niet gelezen worden.* | Haal de kaart uit de lezer, steek ze opnieuw in en probeer opnieuw. |

#### Het programma CreditSoft eID-lezer { #het-programma-creditsoft-eid-lezer }

De browser mag zelf niet aan een kaartlezer. Daarom draait er op de pc een klein programma dat de kaart leest en
de gegevens aan CreditSoft doorgeeft. Het leest enkel de gegevens hierboven: **geen foto en geen pincode**. Het
bewaart niets, en enkel CreditSoft kan het aanspreken.

U installeert het één keer per pc:

1. Sluit de kaartlezer aan. Windows herkent een gewone eID-lezer zelf; u hebt er geen software van de overheid
   voor nodig.
2. Zet het bestand **CreditSoft.EidLezer.exe**, dat u van ADM-Concept krijgt, op de pc, bijvoorbeeld in
   `C:\CreditSoft\`. Er valt niets te installeren: het is één bestand.
3. Dubbelklik erop. Toont Windows de eerste keer *Windows heeft uw pc beschermd*, klik dan op **Meer info** en
   daarna op **Toch uitvoeren**. Dat vraagt Windows maar één keer.
4. Er opent een zwart venster met *CreditSoft eID-lezer — actief op http://127.0.0.1:5252*. **Laat het open**
   terwijl u werkt. Sluit u het, dan kan CreditSoft de kaart niet lezen.
5. Klik de eerste keer in CreditSoft op **Identiteitskaart inlezen**. Edge of Chrome vraagt dan of
   *creditsoft.digitalcloud.be* apparaten op uw lokale netwerk mag gebruiken. Klik **Toestaan**: dat is het
   programma op uw eigen pc.

<!-- NAKIJKEN na het ondertekenen (Azure Artifact Signing, 12/2026): toont Windows dan nog SmartScreen, of de uitgever ADM-Concept? Stap 3 aanpassen. -->

!!! tip "Vanzelf laten starten"
    Wilt u het programma niet elke dag zelf starten, zet er dan een snelkoppeling naar in de map Opstarten:
    druk op de Windows-toets + R, typ `shell:startup` en druk op Enter.

### Bij een bedrijf

Daar heten de tabbladen **Algemeen** en **Overig**. Op het eerste staan de bedrijfsnaam, de **rechtsvorm**, het
btw-nummer met de knop **Ophalen**, het interne nummer, de documenttaal en de contactgegevens; op het tweede
duidt u aan of het bedrijf een **klant** en/of een **leverancier** is.

### De documenttaal

Op elke fiche staat een **documenttaal**. Die bepaalt in welke taal deze relatie haar brieven en e-mails krijgt — los van de taal waarin u zelf werkt. Een Franstalige klant krijgt dus Franse documenten, ook als uw scherm in het Nederlands staat.

Dit veld is **verplicht**. Is het op een oudere fiche nog leeg, dan gaan de mails in de taal van uw kantoor.
Staat het op een bestaande fiche nog leeg, dan zegt een waarschuwing bovenaan de fiche dat, en kunt u toch bewaren;
zie [Wat er op een bestaande fiche al niet klopte](#bestaand-gebrek).

!!! tip "Postcode en gemeente"
    Typ in het veld **Postcode**: de keuzelijst toont zowel de postcode als de gemeente, dus u kunt op
    beide zoeken — ook op *Gent* of *Liège*. Kiest u een postcode, dan wordt de **gemeente altijd mee
    ingevuld**. Maakt u de gemeente leeg — met het kruisje, of met **Backspace** op de geselecteerde tekst —
    dan wordt de postcode mee leeggemaakt.

    Bij een **buitenlands adres**, met een ander land dan België, is de postcode een gewoon tekstvak: u typt ze
    zoals ze is (bijvoorbeeld *8121 DM*).

### Tabblad "Ondertekenen" (particulier) { #tabblad-ondertekenen }

Bij een **persoon** staat het tabblad **Ondertekenen**, zodra de fiche bewaard is. Daar laat u de
**privacyverklaring** digitaal ondertekenen met OKSign. Bovenaan staat de datum waarop de persoon ze ondertekende.
Uw kantoor heeft daarvoor een contract met OKSign nodig. Hoe het werkt, leest u bij
[Digitaal ondertekenen](../credit-management/ondertekenen.md).

## Gevraagde documenten

Op de fiche staat het tabblad **Gevraagd**: de stukken die u van deze persoon verwacht. U hebt
daarvoor **geen dossier nodig** — een prospect kan zijn loonbrieven en zijn identiteitskaart aanleveren
voordat er sprake is van een kredietaanvraag.

In de titel staan twee getallen. *Gevraagd (2/5)* betekent twee gevalideerd van de vijf die u
vraagt.

![Het tabblad Gevraagd op de fiche van Alain Adriaenssens: bovenaan de knoppen Document toevoegen, Klant uitnodigen en Bekijken als klant, daaronder een tabel met de kolommen Document, Status en Reden, met drie regels: één In orde, één Ontvangen en één Gevraagd.](../images/relaties-gevraagde-documenten.png "De stukken die u van deze relatie verwacht, met hun status"){ .volle-breedte }

- **Document toevoegen** — kies een documenttype uit de lijst en het komt op de checklist. De lijst is
  gegroepeerd per **categorie**, met de naam van de categorie als kop erboven. Dat is nodig omdat
  eenzelfde stuk in meerdere soorten dossiers voorkomt: *Gegevens notaris* bestaat apart voor Aankoop,
  Erfenis, Herfinanciering en nog vijf andere. Typt u een stuk van de naam, dan blijft elk resultaat
  onder zijn eigen categorie staan, zodat u ziet welke u nodig hebt.
- **Klant uitnodigen** — stuurt een e-mail met een link naar het **klantenportaal**,
  waar deze persoon zijn stukken oplaadt. Heeft ze geen e-mailadres, dan maakt u enkel de link en bezorgt u
  die zelf. Onder **Uitgegeven links** in dat venster ziet u per uitnodiging of ze *gemaild* werd of *enkel als link*
  gemaakt, en wanneer ze de link het laatst opende, of *nog niet geopend*. Trekt u de link in die net in het
  venster staat, dan verdwijnt hij en zegt het venster dat hij niet meer werkt.
- **Bekijken als klant** — opent in een nieuw tabblad wat uw klant te zien krijgt. Uw fiche blijft
  openstaan, zodat u beide naast elkaar kunt leggen. De taalknop **NL · FR** in dat voorbeeld wisselt enkel de
  taal van het voorbeeld; uw eigen scherm blijft in uw taal.

**Dubbelklik** een regel om ze te beoordelen: u ziet de bestanden die binnenkwamen en keurt ze goed of af,
net als [op een kredietdossier](../credit-management/credit-files.md#gevraagde-documenten). Vraagt u een stuk
toch niet, dan haalt **Verwijderen** het van de lijst. Het komt niet in de
[prullenbak](../administration/recycle-bin.md): hebt u het later toch nodig, dan vraagt u het opnieuw.

## Gelinkte contacten

Op de fiche van een **persoon** staat het tabblad **Gelinkt**: andere personen waaraan deze persoon gelinkt is —
een partner, een ex-partner, een familielid. Het getal in de titel is het aantal links.

![Het tabblad Gelinkt op de fiche van een particulier: bovenaan de knop Contact linken, daaronder een tabel met de kolommen Naam, Soort en Omschrijving, met de naam als link en per regel de knop Verwijderen.](../images/relaties-gelinkt.png "De personen waaraan deze relatie gelinkt is"){ .volle-breedte }

- **Contact linken** — kies een persoon, een **soort** (*Is gelinkt aan* of *Ex-partner*) en eventueel een korte
  **omschrijving**. U ziet enkel personen die nog niet gelinkt zijn.
- Klik op een **naam** om de fiche van die persoon te openen.
- **Verwijderen** haalt de link weg, na een bevestiging.

Een link geldt **in beide richtingen**: linkt u An aan Bert, dan staat Bert op de fiche van An én An op de fiche
van Bert. Verwijdert u ze aan één kant, dan verdwijnt ze aan beide. Een verwijderde link komt niet in de
[prullenbak](../administration/recycle-bin.md) — wilt u ze terug, dan legt u ze opnieuw.

Bij een **bedrijf** staat dit tabblad niet; voor de contactpersoon van een bedrijf is er de koppeling tussen persoon
en bedrijf.

## Alle gegevens van een klant downloaden { #alle-gegevens }

Een klant mag vragen welke gegevens u over hem bewaart. U moet daar binnen een maand op antwoorden. Klik onderaan zijn
fiche op **Alle gegevens downloaden** en bevestig. U krijgt één zip met:

- een **overzicht in Excel**: zijn fiche, zijn kredietdossiers, zijn leads, afspraken, mails, notities, telefoons en
  taken, zijn facturen, en de vroegere waarden van zijn fiche en zijn adressen;
- alle **bestanden** die bij zijn fiche en zijn dossiers staan, per dossier in een eigen map.

Heeft een dossier twee aanvragers, dan staan enkel de inkomsten, lasten en eigendommen van déze klant in het overzicht.
Is hij in het dossier van iemand anders borg of verzekerde, dan staat enkel het dossiernummer met zijn rol erin.

!!! warning "Lees de zip na voor u hem bezorgt"
    Notities, mails en bestanden van een dossier kunnen ook over iemand anders gaan, zoals een partner of een verkoper.
    CreditSoft kan dat niet zien. Haal weg wat niet over uw klant gaat.

Het eerste blad van het overzicht zegt wat er niet in staat. Mag uw account bijvoorbeeld geen mails zien, dan staan de
mails er niet in, en staat **NIET VOLLEDIG** op dat blad en in de naam van de zip. Laat de download dan doen door een
collega die alles mag zien. Op hetzelfde blad staat ook waar u zelf nog moet kijken, zoals in de mailbox van uw
medewerkers.

## Bewaren

De knoppenbalk onderaan blijft in beeld terwijl u door de fiche scrolt. De knoppen staan rechts:
**Bewaren**, **Nieuw kredietdossier**, **Alle gegevens downloaden** en **Annuleren**, met **Verwijderen** op afstand aan het einde —
die staat er los van, want u klikt hem zelden en per ongeluk nooit graag.

Kwam deze klant binnen als lead van een aanbrenger, dan staat op het tabblad **Algemeen** **Aangebracht door**, en
vult **Nieuw kredietdossier** die aanbrenger vooraf in op het dossier — zie
[Leads van een aanbrenger](leads.md#leads-van-een-aanbrenger).

Bij het opslaan worden **ontbrekende verplichte velden**, een **ongeldig e-mailadres** en een **ongeldig
telefoonnummer** gemeld, en wordt de fiche niet bewaard. Op een bestaande fiche geldt dat enkel voor wat u zelf
wijzigt; zie [Wat er op een bestaande fiche al niet klopte](#bestaand-gebrek).
**Telefoonnummers worden opgemaakt** in de officiële notatie: typt u `09/3724829`, dan staat er na het bewaren
`09 372 48 29`.

!!! warning "Deze relatie bestaat mogelijk al"
    Bestaat er al een relatie met **dezelfde naam of hetzelfde e-mailadres**, dan toont CreditSoft welke, en
    vraagt of u toch wil bewaren. Dat is een waarschuwing, geen blokkade — naamgenoten bestaan. Ze houdt tegen
    dat u een tweede keer aanmaakt wat er al staat.

### Wat er op een bestaande fiche al niet klopte { #bestaand-gebrek }

Op een bestaande relatie kan er al iets ontbreken of niet kloppen: geen documenttaal, geen rechtsvorm bij een
bedrijf, of een e-mailadres, telefoon- of gsm-nummer dat niet geldig is. Dat staat dan als **gele waarschuwing**
bovenaan de fiche, bijvoorbeeld: *Op deze fiche ontbreekt of klopt nog niet: de documenttaal, een geldig
e-mailadres. U kunt toch bewaren; vul het aan wanneer u kunt.*

U kunt de fiche dus bewaren zonder dat eerst te herstellen, bijvoorbeeld wanneer u enkel het adres aanpast. Enkel
een waarde die u **zelf wijzigt** naar iets wat ontbreekt of niet klopt, houdt het bewaren tegen. Bij een nieuwe
relatie moet alles meteen in orde zijn.
