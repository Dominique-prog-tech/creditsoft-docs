# Aanbrengers

Uw aanbrengers staan in een **boom**: een hoofdaanbrenger, daaronder zijn kantoren, en daaronder de individuele medewerkers. Zo ziet u meteen wie bij wie hoort.

## Het scherm openen

Klik in de zijbalk op **CRM** en dan op **Aanbrengers**.

## De lijst

![Het scherm Aanbrengers in CreditSoft: een boomlijst met hoofdaanbrengers en de kantoren eronder, met kolommen voor naam, type, hoedanigheid, groepering en e-mail (de andere kolommen staan rechts buiten beeld), en bovenaan de filters Groepering en FSMA en de knoppen Samenvoegen, Nieuwe aanbrenger en Exporteren.](../images/aanbrengers-lijst.png "Overzicht van de aanbrengers, geordend als een boom")

De tabel toont per aanbrenger: **naam**, **type**, **hoedanigheid**, **groepering**, **e-mail**, **agentnummer**, **gemeente**, **gsm**, **actief**, **FSMA in orde** en het **FSMA-nummer**.

- **Open- en dichtklappen** — klik op het driehoekje voor een rij om een niveau te tonen of te verbergen.
- **Zoeken** — het zoekveld zoekt in alle kolommen tegelijk, ook op de naam van een groep.
- **Filteren op groepering** — hebt u [groepen](groups.md), dan staat boven de lijst de filter **Groepering**. Kies een groep en u ziet enkel de aanbrengers die ze dragen; met **Zonder groepering** ziet u wie nog nergens is ingedeeld. Een hoofdaanbrenger of een kantoor staat er enkel bij als hij de groepering zelf draagt: ze gaat niet vanzelf over op wie eronder hangt.
- **Filteren op FSMA** — met de filter **FSMA** boven de lijst ziet u wie **in orde** is, of welke aanbrengers **niet in orde** zijn. Die tweede keuze toont enkel wie nog actief is: een gestopte aanbrenger vraagt geen werk meer.
- **Kolommen kiezen** — toon of verberg kolommen; ook de breedtes die u instelt, blijven bewaard voor de volgende keer.
- **Exporteren** — naar Excel of CSV, met alle kolommen.
- **Samenvoegen** — staan er twee fiches voor dezelfde aanbrenger, dan voegt u ze samen: de gekozen rij blijft, de andere gaat erin op.
- **Nieuw / bewerken** — klik op **Nieuwe aanbrenger**, of **dubbelklik** een rij om de fiche te openen.

### Journaal

Rechts op het scherm zit de lade **Journaal**. Selecteer een aanbrenger en klap ze open: daar staat wat er rond
die fiche gebeurt — de **vrije commissieschema's**, [taken](../journaal/taken.md), [notities](../journaal/notities.md),
[bijlagen](../journaal/bijlagen.md), [mailverkeer](../journaal/mailverkeer.md), de
[portaalaanmeldingen](#portaalaanmeldingen) en het [logboek](../journaal/logboek.md) van de wijzigingen.

#### Vrije commissieschema's

Dit tabblad toont de commissies van deze aanbrenger die **niet aan een kredietdossier hangen** — bijvoorbeeld een
maandelijkse vergoeding voor dossiers van vóór een aansluiting, of een correctie. U herkent ze aan hun
**omschrijving**; die staat vooraan op elk blokje, met daaronder het bedrag, de uitbetalingsvorm en de startdatum.

Toevoegen, wijzigen, activeren, herberekenen en stopzetten werken hier precies zoals bij de schema's op een
kredietdossier — [Kredietdossiers](../credit-management/credit-files.md) beschrijft ze in detail. Twee verschillen:
u vult zelf een omschrijving in in plaats van een dossier te kiezen, en de aanbrenger ligt vast omdat u op zijn
fiche staat.

!!! note "Een bedrag mag negatief zijn"
    Een commissie die u terugneemt — bijvoorbeeld omdat de aanbrenger ze zelf al ontvangen heeft — voert u in als
    een **negatief** bedrag. Dat geldt zowel hier als bij de schema's op een dossier.

Bij een kantoor dat zelf afrekent met zijn aanbrengers staat eronder ook **Losse vergoedingen die dit kantoor zelf betaalt**:
een maandvergoeding of premie die het kantoor in het portaal aan een van zijn aanbrengers gaf, met diens naam. U leest ze
mee en vindt ze ook in de export, maar u kunt ze niet wijzigen. Ze komen op het borderel van dat kantoor, niet op het uwe.
Rekent het kantoor niet langer zelf af, of hoort de aanbrenger er niet meer bij, dan kan het kantoor de vergoeding niet meer
stopzetten. Bij die vergoeding staat dan voor u de knop **Stopzetten**.

Opent u de fiche, dan staan de vrije commissieschema's en het vooruitzicht er als eigen **tabblad**, en
de rest onder het tabblad **Journaal** — u hoeft dus niet terug naar de lijst om ze te raadplegen. Lade en
fiche tonen hetzelfde en werken op elk scherm gelijk;
[Het journaal](../journaal/overzicht.md) legt uit hoe.

## De fiche van een aanbrenger

**Nieuwe aanbrenger** en een dubbelklik openen allebei de **fiche als een volledige pagina**, met vijf blokken — Identiteit, Erkenning en status, Contact en adres, Commissie en Opmerkingen — en onderaan een knoppenbalk die in beeld blijft.

![De fiche van een aanbrenger over de volle pagina, met de vijf blokken Identiteit (inclusief de groepering), Erkenning en status, Contact en adres, Commissie en Opmerkingen, en onderaan de knoppen Bewaren, Portaal, Bekijk als aanbrenger, Annuleren en Verwijderen.](../images/aanbrengers-fiche.png "De volledige fiche van een aanbrenger, met identiteit, erkenning, contact en commissie"){ .volle-breedte }

### Identiteit

Wie deze aanbrenger is en welke rol hij speelt: **type aanbrenger** (hoofd, kantoor of sub), **valt onder** — de aanbrenger waaronder hij hangt in de boom —, **rechtsvorm**, **relatie**, **aanspreking**, **hoedanigheid**, de naam of **bedrijfsnaam** met het **bedrijfstype**, het **ondernemingsnummer**, het **aanbrengernummer**, de **documenttaal** (verplicht) en de **groepering** — de groep waartoe deze aanbrenger behoort, uit uw lijst bij [Groepen](groups.md).

!!! tip "Bedrijfsgegevens automatisch ophalen"
    Vul het **ondernemingsnummer** in en klik op **Ophalen**: CreditSoft haalt naam, rechtsvorm en adres rechtstreeks
    uit de Kruispuntbank van Ondernemingen.

### Erkenning en status

Mag deze aanbrenger bemiddelen, en loopt de samenwerking nog? Het **FSMA-nr.** met een vinkje of de inschrijving in orde is, en of hij **actief** is — met de datum vanaf wanneer, of **gestopt** met de datum sinds wanneer. Met **Geen groepsmail** krijgt deze aanbrenger geen [groepsmails](../journaal/mailverkeer.md#een-groepsmail); het vinkje staat ook aan wanneer hij zelf op de afmeldlink onderaan een groepsmail klikte, met de datum erbij. Met **Mails bij momenten** krijgt hij de [mails per moment](../beheer/mail-momenten.md#naar-de-aanbrenger) die naar de aanbrenger gaan — bijvoorbeeld wanneer zijn dossier ingediend is of de datum akte gekend is. Dat vinkje staat standaard uit.

### Contact en adres

Telefoon, gsm, e-mail, website en het adres.

!!! tip "Postcode en gemeente"
    Typ in het veld **Postcode** een postcode of een gemeentenaam; de gemeente wordt mee ingevuld. Maakt u de
    gemeente leeg — met het kruisje of met **Backspace** — dan wordt de postcode mee leeggemaakt.

### Commissie

De **IBAN** waarop zijn commissie betaald wordt, het **standaard percentage** en de **betaalwijze**.

!!! info "IBAN en ondernemingsnummer worden nagekeken"
    De IBAN moet een geldig rekeningnummer zijn. Een Belgisch ondernemingsnummer moet kloppen: tien cijfers met
    het juiste controlegetal, met of zonder *BE*, *BTW* of *TVA* ervoor. Een buitenlands nummer begint met een
    bestaande landcode, zoals *NL* of *FR*. Is een van beide fout getypt, dan noemt de fiche het en wordt ze niet
    bewaard. Een nummer dat er al stond en dat u niet wijzigt, houdt het bewaren niet tegen.

De betaalwijze bepaalt welke velden er daarna bijkomen:

- **Recurrente betaling** — het percentage dat direct uitbetaald wordt, en over hoeveel maanden de rest gespreid wordt.
- **Vast bedrag** — het bedrag zelf.
- **Geplande betaling** — een tabel van 24 regels waarin u per regel de maand en het percentage zet.

**Rekent zelf af met de aanbrengers onder zich.** Vink dit aan bij een kantoor dat zijn eigen aanbrengers betaalt. Op
een dossier van een aanbrenger onder dat kantoor betaalt uw kantoor dan het **kantoor**, en geeft het kantoor zelf
commissie door aan zijn aanbrenger, via [Commissie doorgeven](../portaal/afrekeningen.md#commissie-doorgeven) in het
portaal. Wat het kantoor en zijn aanbrengers onderling afspreken, regelen zij zelf. Concreet:

- bij een nieuw commissieschema stelt CreditSoft het kantoor voor, en staan de aanbrengers onder dat kantoor niet in de
  lijst;
- in de [verdeling volgens het barema](../beheer/commissie-instellingen.md#hoofdkantoor-voor-de-commissieverdeling)
  krijgt het kantoor het deel van het aanbrengende kantoor;
- de fiches van die aanbrengers beheert het kantoor zelf, bij [Mijn makelaars](../portaal/makelaars.md) in het portaal.
  Ze staan niet in de lijst *Aanbrengers*, niet in de zoekfunctie en niet in de prullenbak, en de fiche opent niet.
  Hun naam en de bedragen ziet u wel op de dossiers en in de rapporten;
- de [losse vergoedingen](../portaal/makelaars.md#losse-vergoedingen) die het kantoor aan zijn aanbrengers geeft, leest u
  mee op de fiche van het kantoor, onder [Vrije commissieschema's](#vrije-commissieschemas). U kunt ze niet wijzigen.

Laat het uit bij een kantoor waarvan u de aanbrengers zelf betaalt. Een schema dat al bestond, blijft zoals het is.

## De productie van een aanbrenger

Op het tabblad **Productie** van de fiche ziet u wat deze aanbrenger voor uw kantoor betekent: hoeveel dossiers hij aanbrengt, hoeveel er tot een akte komen, en hoe dat zich verhoudt tot uw kantoor als geheel. Het tabblad verschijnt zodra de aanbrenger bewaard is.

![Het tabblad Productie op de fiche van een aanbrenger: bovenaan de keuze van de periode en de schakelaar voor de onderliggende aanbrengers, daaronder tegels met dossiers, akten, omzetting, afgevallen, gemiddeld krediet, doorlooptijd, lopende dossiers en commissie, elk met het cijfer van het kantoor ernaast, en daaronder grafieken per maand en per jaar van invoer.](../images/aanbrengers-productie.png "Het tabblad Productie van een aanbrenger"){ .volle-breedte }

### Kiezen wat u ziet

- **Periode** — *Alles*, *Dit jaar*, *Vorig jaar* of *Laatste 12 maanden*.
- **Soort** — bijvoorbeeld enkel hypothecair krediet. Deze keuze verschijnt alleen als uw kantoor meer dan één productsoort gebruikt.
- **Met onderliggende aanbrengers** — telt ook de aanbrengers mee die onder deze aanbrenger hangen, over de hele boom. De schakelaar staat er alleen als er aanbrengers onder hangen.

Een andere keuze toont de cijfers meteen; er wordt niets opnieuw geladen.

### De kerncijfers

Elke tegel toont het cijfer van deze aanbrenger. De kleine vermelding ernaast zet het naast uw kantoor.

- **Dossiers** — ingevoerd in de periode, met het aandeel in het kantoor.
- **Akten** — verleden in de periode, met het kredietvolume en het aandeel in het kantoor.
- **Omzetting** — van de dossiers die in de periode ingevoerd werden en intussen afgesloten zijn: hoeveel procent werd een akte.
- **Afgevallen** — hoeveel procent van diezelfde dossiers eindigde zonder akte.
- **Gemiddeld krediet** — het gemiddelde bedrag van de akten.
- **Indiening tot akte** — hoeveel dagen er doorgaans verlopen tussen de indiening en de akte. CreditSoft neemt de mediaan, zodat één dossier dat lang bleef liggen het beeld niet scheeftrekt.
- **Lopend nu** — de dossiers die vandaag nog lopen, en hoeveel akten er gepland staan.
- **Commissie** — wat uw kantoor deze aanbrenger in de periode toekende. Deze tegel ziet u alleen als u commissies mag bekijken, en alleen als uw kantoor commissie boekt.

!!! note "Wanneer telt een dossier als akte, en wanneer als afgevallen?"
    - Een **aktedatum** tot en met vandaag telt als akte. Een aktedatum in de toekomst telt als *gepland*.
    - Een dossier dat gerealiseerd is maar geen aktedatum draagt, telt mee in de omzetting, maar in geen enkele
      periode of maand — het *wanneer* ontbreekt. Het tabblad vermeldt hoeveel zulke dossiers er zijn.
    - Een dossier zonder aktedatum waarvan de status in een **afsluitende fase** staat, telt als afgevallen. De
      reden is de [reden van afvallen](../credit-management/credit-files.md#reden-van-afvallen) op het dossier;
      staat er geen, dan de naam van die fase. Uitzondering: een fase die u op [Dashboard-fases](../beheer/dashboard-fases.md)
      als **geslaagd** aanvinkte — een dossier daarin is nooit afgevallen.

### De grafieken en de tabel

- **Dossiers en akten per maand** — altijd de laatste 24 maanden, los van de gekozen periode.
- **Omzetting per jaar van invoer** — van de dossiers die dat jaar binnenkwamen: hoeveel werden een akte, voor deze aanbrenger en voor het kantoor. Tussen haakjes onder elk jaar staat hoeveel dossiers dat jaar binnenkwamen: een jaar met één dossier staat anders als balk van 100 %. Een jaar met een **\*** heeft nog lopende dossiers; dat cijfer kan nog stijgen.
- **Akten per kredietverstrekker** — de acht grootste; de rest staat samen onder *Overige*.
- **Waarom afgevallen** — de afgevallen dossiers per reden. Een dossier zonder reden staat er onder zijn fase, met *geen reden opgegeven*; zijn er meer dan acht soorten, dan komen de kleinste samen onder *Andere redenen*. Eronder leest u bij hoeveel afgevallen dossiers er een reden is ingevuld.

Daaronder staan dezelfde cijfers **per kredietverstrekker** — voor deze aanbrenger, zoals op het [dashboard](../getting-started/dashboard.md#per-kredietverstrekker) voor het hele kantoor. Onderaan staat een tabel per jaar met de dossiers, de akten, het kredietvolume en, als u die mag zien, de commissie.

!!! tip "Een aanbrenger die stilvalt"
    Heeft deze aanbrenger drie volle maanden of langer geen nieuw dossier ingevoerd, dan toont het tabblad
    bovenaan een melding met de datum van zijn laatste dossier.

!!! warning "Streepjes bij omzetting, afgevallen en lopend"
    Dan heeft uw kantoor nog geen dossierstatus aan een **afsluitende fase** gekoppeld, en weet CreditSoft niet
    welke dossiers afgevallen zijn. Stel dat in bij **Platformbeheer → Dashboard-fases** — zie [Dashboard-fases](../beheer/dashboard-fases.md). Tot dan toont het
    tabblad een streepje in plaats van een cijfer dat niet klopt.

## Een groepsmail sturen

Vink in de boom de aanbrengers aan en klik op **Groepsmail…** in de band boven de lijst — bijvoorbeeld om een nieuwe
werkwijze of een nieuw borderel aan te kondigen. Het vakje in de kolomkop vinkt alle aanbrengers aan, ook die in een
dichtgeklapte tak; een kantoor aanvinken vinkt zijn subaanbrengers niet mee aan. Elke aanbrenger krijgt zijn eigen mail,
en die staat daarna in zijn mailverkeer. Het venster toont eerst wie de mail krijgt en wie niet, en waarom; zie
[Mailverkeer](../journaal/mailverkeer.md#een-groepsmail). De knop vraagt het recht **Groepsmail versturen**.

Voor een groepsmail naar **één groep** kiest u eerst die groep in de filter **Groepering** en vinkt u daarna alle rijen
aan met het vakje in de kolomkop. Kiest u een andere filter, dan vervalt wat aangevinkt stond: de mail gaat enkel naar
wie u op dat ogenblik aangevinkt ziet.

## Twee fiches samenvoegen

Staat dezelfde aanbrenger twee keer in de lijst, dan voegt u de fiches samen met de knop **Samenvoegen**
bovenaan. Selecteer eerst de fiche die u wil **behouden**, klik dan op de knop en kies in het venster welke
fiche daarin moet opgaan.

Is een veld op de fiche die blijft nog **leeg**, dan vult CreditSoft het aan met wat er op de andere fiche staat,
ook het nummer bij BLUE. De standaardcommissie en de stopdatum neemt CreditSoft nooit over: die kiest u zelf.

Voor u bevestigt, toont het venster de **gegevens die verloren gaan**: wat verschilt van de fiche die blijft. De naam,
de contactgegevens, het ondernemingsnummer en de standaardcommissie staan er met hun waarde; de andere velden staan
bij naam onder **Ook anders ingevuld**. Zo ziet u meteen of daar iets bij staat dat u liever eerst overneemt.

Ná het samenvoegen krijgt u een overzicht van **wat er verhuisd is**, per soort: dossiers, commissies, taken,
notities, bijlagen en mailverkeer. Ook de onderliggende kantoren en medewerkers uit de boom, de
bankrekeningen, de geplande betalingen, de gevraagde documenten, de gesprekken, de aangebrachte leads en de
afwezigheden gaan mee.

Een [online boekingspagina](online-afspraken.md) verhuist ook mee, met dezelfde link. Heeft de fiche die blijft er
zelf al een, dan gaat de andere dicht. Het venster zegt vooraf dat er een pagina is.

!!! warning "Wat op de behouden fiche staat, blijft staan"
    Verschilt een gegeven, dan geldt dat van de **behouden** fiche. Wil u toch dat van de andere fiche, bijvoorbeeld
    een recenter adres of haar commissie-afspraak, neem dat dan **eerst** over. Na het samenvoegen is het weg.

    Samenvoegen kan niet ongedaan gemaakt worden.

Opent iemand later een oude link naar de fiche die verdween, dan staat er bovenaan een verwijzing naar de fiche waarin ze opging.

Na afloop toont het venster hoeveel er precies verhuisd is, per soort. Staat er niets in die lijst, dan hing
er aan de verdwenen fiche ook niets vast.

## Toegang tot het portaal geven

Met de knop **Portaal** rechtsonder geeft u een aanbrenger een eigen login. Hij ziet daarmee:

- **Mijn dossiers** — de dossiers die hij heeft aangebracht, met hun status.
- **Mijn commissies** — wat er voor hem geboekt staat.

Per aanbrenger bepaalt u of hij het commissie-tabblad en het documenten-tabblad te zien krijgt. Zo kunt u het portaal openstellen zonder meteen alle cijfers te tonen.

!!! warning "Wat CreditSoft controleert vóór het verlenen"
    Het **e-mailadres is de gebruikersnaam** van het portaal. Daarom:

    - zonder e-mailadres op de fiche kunt u geen toegang verlenen;
    - het adres moet een geldige vorm hebben;
    - **twee aanbrengers kunnen niet hetzelfde adres dragen** — draagt een andere aanbrenger het al, dan
      toont CreditSoft welke en weigert het verlenen.

!!! warning "Een aanbrenger ziet enkel zijn eigen gegevens"
    Het portaal is afgeschermd per aanbrenger. Een kantoor ziet de dossiers van zijn eigen medewerkers, maar nooit die van een ander kantoor.
    Hangt u een makelaar onder een ander kantoor, dan volgen zijn dossiers hem. Wat zijn vorige kantoor hem betaalde, ziet het nieuwe kantoor niet.

## Het portaal bekijken als de aanbrenger

Met de knop **Bekijk als aanbrenger** naast **Portaal** opent u het aanbrengersportaal zoals deze aanbrenger het ziet, in een nieuw
tabblad. U hebt daarvoor geen login van de aanbrenger nodig, en u blijft zelf gewoon aangemeld in CreditSoft. Handig om een
aanbrenger door zijn portaal te loodsen, of om in een demo te tonen wat een tussenpersoon ziet.

- U ziet **zijn** overzicht, **zijn** dossiers (ook het dossier zelf), zijn aangebrachte klanten, zijn commissies en zijn documenten,
  precies zoals hij ze ziet.
- Een band bovenaan zegt dat het een voorbeeld is. Met **Voorbeeld sluiten** keert u terug naar de fiche van de aanbrenger.
- In het voorbeeld **kunt u niets wijzigen**: niets bewaren, geen klant doorgeven, geen dossier starten, geen afrekening boeken.
  Probeert u het toch, dan zegt CreditSoft dat het een voorbeeld is.
- Uw andere tabbladen in CreditSoft blijven werken zoals altijd.

De knop staat er voor wie portaaltoegang mag beheren. Hij staat uit voor een aanbrenger zonder nummer uit de vorige toepassing: voor
hem bestaat er nog geen portaal. Elk voorbeeld laat een regel na in het **Actielogboek**, met wie keek en als welke aanbrenger.

!!! note "Een voorbeeld duurt twee uur"
    Daarna, of na een herstart van CreditSoft, opent u het opnieuw met de knop.

## Zien wanneer een aanbrenger zich aanmeldde { #portaalaanmeldingen }

Onder **Journaal** op de fiche staat het tabje **Portaalaanmeldingen**. Het toont wanneer deze aanbrenger zich aanmeldde in zijn
portaal.

![Het tabje Portaalaanmeldingen onder Journaal op de fiche van een aanbrenger: bovenaan "Laatst aangemeld op" met datum en uur, daaronder elke aanmelding met datum en uur, de nieuwste eerst, en onderaan de bewaartermijn van twee jaar.](../images/aanbrengers-portaalaanmeldingen.png "Wanneer de aanbrenger zich aanmeldde in zijn portaal")

- Bovenaan staat de **laatste aanmelding**, daaronder elke aanmelding met datum en uur, de nieuwste eerst. U ziet er de laatste
  200; zijn er meer, dan staat onderaan hoeveel er in totaal zijn.
- Heeft de aanbrenger **meer dan één login**, dan staat bij elke aanmelding met welk e-mailadres hij zich aanmeldde.
- Enkel **geslaagde** aanmeldingen. Een mislukte poging, met het IP-adres, vindt u in het [Actielogboek](../administration/activity-log.md).
- Heeft de aanbrenger geen portaaltoegang, dan zegt het tabje dat. Heeft hij een login maar meldde hij zich nog nooit aan, dan staat
  dat er.

!!! note "Wie het ziet, en hoe lang"
    Wie het Actielogboek mag zien, ziet ook dit tabje: het is een stukje van dat logboek. Aanmeldingen worden **twee jaar** bewaard.
    Aanmeldingen in de vorige toepassing komen hier niet mee.

## Een vervanging zetten

Hangt een aanbrenger onder een kantoor, dan staat onderaan zijn fiche het blok **Vervanging**. Daarmee laat u een andere aanbrenger
onder hetzelfde kantoor tijdelijk zijn dossiers zien en behandelen in het portaal, bijvoorbeeld bij ziekte: kies de **Vervanger**, vul
**Vanaf** en eventueel **Tot en met** in, en klik op **Vervanging zetten**. De vervanger ziet niets van de commissie van de afwezige, en
de afwezige blijft de aanbrenger op zijn dossiers. Een kantoor dat zijn makelaars zelf beheert, doet hetzelfde in het portaal.

## Bewaren

De knoppenbalk onderaan blijft in beeld. De knoppen staan rechts: **Bewaren**, **Portaal**, **Bekijk als aanbrenger** en
**Annuleren**, met **Verwijderen** op afstand aan het einde — die staat er los van, want u klikt hem
zelden en per ongeluk nooit graag.

Ontbreekt er iets, zoals de naam of de documenttaal, of klopt een gegeven niet, dan zegt de band bovenaan de fiche wat er nog na te kijken is: *Nog 1 punt na te kijken:* met het veld erbij. Er wordt pas bewaard als alles in orde is. Een **ongeldig e-mailadres** wordt live onder het veld gemeld terwijl u typt. **Telefoonnummers worden opgemaakt** in de officiële notatie: typt u `09/3724829`, dan staat er na het bewaren `09 372 48 29`.

**Verwijderen** vraagt eerst bevestiging, met de naam van de aanbrenger erbij. De fiche verhuist dan naar de prullenbak, waar u ze desnoods terughaalt.

Betaalt een kantoor zijn makelaars zelf en staat daar nog commissie van open, dan zegt de vraag hoeveel. Zonder dat kantoor rekent niemand die lijnen nog af: laat ze dus eerst afrekenen of stopzetten.

Heeft de aanbrenger een [online boekingspagina](online-afspraken.md), dan gaat die mee dicht: klanten kunnen er niet meer boeken. De vraag zegt dat vooraf, met het aantal afspraken dat nog komt; die blijven in uw agenda staan. Kan CreditSoft de pagina op dat moment niet sluiten, dan wordt de aanbrenger niet verwijderd en leest u dat. Probeer het dan na enkele minuten opnieuw.
