# Facturen

Op dit scherm maakt u de facturen en creditnota's van uw kantoor. U stelt een factuur op als klad, maakt ze definitief, opent ze als pdf en mailt ze naar uw klant. Een factuur die niet klopt, zet u recht met een creditnota.

## Het scherm openen

Klik in het menu links op **Facturen**, onder *Facturatie*.

De facturen van één klant of één dossier vindt u ook op hun fiche:

- op een **kredietdossier**, op het tabblad *Facturen* — zie [Kredietdossiers](../credit-management/credit-files.md#facturen);
- op een **relatie**, op het tabblad *Facturen* van de fiche, en in de [journaal-lade](../journaal/overzicht.md) naast de lijst.

Drie rechten bepalen wat u hier kan:

| Recht | Wat u ermee kan |
|---|---|
| **Facturen bekijken** | De lijst en de fiches openen, en de pdf |
| **Facturen opmaken** | Een klad opstellen, wijzigen en verwijderen |
| **Facturen definitief maken en versturen** | Definitief maken, mailen, via Peppol versturen en een creditnota maken |

Een gewone gebruiker kan facturen bekijken en opmaken. Wie ze definitief mag maken en versturen, krijgt van uw beheerder een rol met dat recht — zie [Rollen](../administration/roles.md).

## De lijst

![De lijst Facturen met bovenaan het jaar 2026, de filter Alle documenten met het aantal, de knoppen Exporteren voor de boekhouder, Creditnota's koppelen, Nieuwe factuur en Exporteren, en de regel Openstaand in deze lijst met wat er te ontvangen en terug te betalen is. Per rij het nummer, de datum, de vervaldag, de klant, het dossier, het totaal incl. btw, het openstaande bedrag en de kolom Verzonden; bovenaan een klad zonder nummer met het label Klad, daaronder een creditnota en vier facturen.](../images/facturen-lijst.png "Uw facturen en creditnota's van dit jaar"){ .volle-breedte }

Per factuur ziet u het **nummer**, de **datum**, de **vervaldag**, de **klant**, het **dossier**, het **totaal incl. btw**, wat er nog **open** staat, en of ze **verzonden** werd: *Gemaild*, en bij een factuur die via Peppol vertrok *Peppol:* met de status, bijvoorbeeld *Peppol: afgeleverd*. Is de vervaldag voorbij en staat er nog iets open, dan staat dat bedrag in het **rood**. Een klad heeft nog geen nummer: daar staat het label *Klad*. Via **Kolommen kiezen** zet u er twee bij: de **soort** (factuur of creditnota) en wat er al **betaald** is.

- Bovenaan kiest u het **jaar**, of *Alle jaren*. Ligt er in een ander jaar nog een klad, een openstaande factuur of een terug te betalen creditnota, dan staat dat onder de werkbalk.
- Daarnaast toont u enkel wat **Openstaand** is, of wat **Vervallen** is: open, en de vervaldag is voorbij. Ook een losse creditnota die u nog moet terugbetalen, telt mee. Met **Niet aangekomen via Peppol** ziet u de facturen waarvan de aflevering mislukte of niet bevestigd werd.
- **Nieuwe factuur** opent een lege factuur.
- **Exporteren** zet de lijst in Excel of CSV — zie [Werken met lijsten](../getting-started/lijsten.md).
- **Exporteren voor de boekhouder…** maakt één zip voor een periode. Het venster opent op het vorige kwartaal (de btw-aangifte); u past de datums aan voor een maand of een jaar, hoogstens **twee jaar** in één keer, en ziet meteen hoeveel facturen en creditnota's erin zitten. De periode telt op **factuurdatum**. In de zip: de **pdf** en de **e-factuur (UBL)** van elke definitieve factuur en creditnota, en een **overzicht.csv** met per document het nummer, de soort, de datums, de klant en zijn btw-nummer, de bedragen excl. btw, btw en incl. btw, wat betaald is en wat nog openstaat. Kladfacturen zitten er niet in. Ontbreekt een pdf of UBL — een factuur uit het vorige programma, of een factuur waarvoor geen UBL te maken is — dan zegt de kolom *Opmerking* waarom.
- Staan er creditnota's klaar om aan hun factuur gekoppeld te worden, dan verschijnt de knop **Creditnota's koppelen** met het aantal erbij — zie [Creditnota's koppelen](creditnotas-koppelen.md).

Onder de knoppen staat **Openstaand in deze lijst**: wat u nog moet **ontvangen** (facturen) en wat u nog moet **terugbetalen** (creditnota's). Het volgt het jaar en de filter die u koos, net als de teller ernaast.

Dubbelklik een rij om de factuur te openen.

## Een factuur opstellen

Klik op **Nieuwe factuur**. De factuur begint als **klad**: u kan ze nog wijzigen, en ze heeft nog geen nummer.

![Een factuur in klad: bovenaan het label Klad, daaronder de kaart Klant met de klant, Ter attentie van, het dossier, de omschrijving en het veld Uw referentie met de grijze hint Leeg: het dossiernummer; dan de kaart Datums met factuurdatum, vervaldag en datum van de prestatie, en de kaart Lijnen met één lijn en de totalen per btw-tarief.](../images/factuur-fiche-klad.png "Een factuur in klad"){ .volle-breedte }

### Klant

- **Klant** — een persoon of een bedrijf uit uw relaties. Verplicht.
- **Ter attentie van** — vrije tekst, bijvoorbeeld de contactpersoon bij een bedrijf.
- **Dossier** — het kredietdossier waar deze factuur bij hoort. U kiest uit de dossiers waarin deze klant **aanvrager** is. Niet verplicht.
- **Omschrijving** — komt als *Betreft* op de factuur.
- **Uw referentie** — de referentie die uw klant opgaf, bijvoorbeeld het nummer van zijn bestelbon. Zie [Uw referentie](#uw-referentie) hieronder.

### Datums

- **Factuurdatum** — standaard vandaag.
- **Vervaldag** — de factuurdatum plus de betalingstermijn uit de [Factuurinstellingen](../beheer/factuurinstellingen.md). Wijzigt u de factuurdatum, dan schuift de vervaldag mee, tenzij u ze zelf aanpaste.
- **Datum van de prestatie** — niet verplicht.

### Lijnen

Klik op **Lijn toevoegen**. In het venster vult u in:

- **Artikel** — kiest u een artikel, dan vult CreditSoft de omschrijving, de prijs en de btw-code voor u in. Met *Geen — vrije lijn* typt u alles zelf.
- **Btw-code** — verplicht. De standaardcode staat al voorgesteld.
- **Omschrijving**, **Aantal**, **Prijs excl. btw** en **Korting (%)**.

Klik op **Toepassen**. Onder de lijnen staan de totalen: de **btw per tarief**, het totaal excl. btw, de btw en het totaal incl. btw. Dubbelklik een lijn om ze te wijzigen of te verwijderen.

Klik op **Bewaren** om het klad te bewaren. Een klad dat u niet meer nodig hebt, verwijdert u met **Klad verwijderen**.

!!! tip "Een factuur vanuit een dossier"
    Op het tabblad *Facturen* van een kredietdossier staat de knop **Factuur maken**. De nieuwe factuur heeft dan al de eerste aanvrager als klant en het dossier ingevuld. Heeft het dossier een charter, dan staat het charterbedrag er ook al als lijn. Welke charterdossiers nog op hun factuur wachten, ziet u op [Te factureren](te-factureren.md).

### Uw referentie

Bij elke definitieve factuur hoort een **referentie** voor uw klant: daarmee boekt hij de factuur in. Laat u het veld leeg, dan neemt CreditSoft bij *Definitief maken* het **dossiernummer**. Het veld zegt zelf wat er zal gebeuren: *Leeg: het dossiernummer (DEMO-1003)*, of *Verplicht zonder dossier*.

Heeft de factuur geen dossier en geen referentie, dan wordt ze niet definitief.

## Definitief maken

Is het klad in orde, klik dan op **Definitief maken** en bevestig. Op dat moment:

- krijgt de factuur het **volgende nummer** van het jaar: *F-2026-0001*, *F-2026-0002*, enzovoort, zonder gaten. Een creditnota volgt haar eigen reeks: *CN-2026-0001*;
- krijgt ze een **gestructureerde mededeling** (*+++…+++*) voor de betaling;
- worden de **gegevens van de klant vastgelegd** zoals ze op dat moment zijn: naam, adres, btw-nummer en taal. Wijzigt u later de relatiefiche, dan blijft de factuur zoals ze was;
- wordt de **pdf bewaard**.

Daarna kan de factuur niet meer gewijzigd of verwijderd worden. Een fout zet u recht met een [creditnota](#een-factuur-rechtzetten-de-creditnota).

![Een definitieve factuur F-2026-0002 met het label Definitief: de klant, het dossier en de lijnen zijn alleen te lezen; daaronder het blok Betaling en rechtzetting met de gestructureerde mededeling, 400,00 betaald, 90,75 gecrediteerd met de link naar creditnota CN-2026-0001 en 295,75 open; dan het blok Betalingen met het label Deels betaald, de knoppen Volledig betaald en Betaling ingeven… en één betaling van 400,00 per overschrijving met de knoppen Wijzigen en Verwijderen; onderaan de knoppen Pdf, Mailen en Creditnota maken.](../images/factuur-fiche.png "Een definitieve factuur, deels betaald en deels rechtgezet"){ .volle-breedte }

### Een factuur in een periode die al naar de boekhouder ging

Maakt u een oud klad definitief en exporteerde u die periode al [voor de boekhouder](#de-lijst), dan zegt CreditSoft dat
eerst, met de datum van die export. De btw-aangifte kan immers al ingediend zijn. U kiest:

- **Datum van vandaag** — de factuur valt in de lopende periode en de vervaldag schuift even ver mee;
- **Oude datum houden** — de factuur valt in de afgesloten periode. Verwittig dan uw boekhouder;
- **Annuleren** — de factuur blijft een klad.

Exporteerde u vandaag zelf al een periode waar vandaag in valt, dan zegt de bevestiging dat ook. Maak de export dan opnieuw.

Voor een creditnota geldt hetzelfde.

!!! warning "Wat Definitief maken tegenhoudt"
    CreditSoft kijkt dit na vóór het om uw bevestiging vraagt. Ontbreekt er iets, dan staat de reden bij de knoppen
    en blijft de factuur een klad. Dat gebeurt wanneer:

    - de factuur **geen lijnen** heeft, of een lijn **zonder btw-code**;
    - een btw-code een **wettelijke vermelding** vraagt die leeg is — vul ze in bij [Btw-codes en artikelen](../beheer/btw-codes-en-artikelen.md);
    - de **vervaldag vóór de factuurdatum** ligt;
    - op uw [Bedrijfsfiche](../administration/company-profile.md) **geen geldige IBAN** staat — zonder rekeningnummer kan uw klant niet betalen;
    - het **adres van de klant** onvolledig is: straat, postcode, gemeente en land moeten ingevuld zijn op het hoofdadres van zijn relatiefiche;
    - er **geen referentie en geen dossier** is — zie [Uw referentie](#uw-referentie);
    - een **collega het klad intussen wijzigde**: u ziet dan wat er nu bewaard is, en bevestigt opnieuw.

### Betaling en rechtzetting

Onderaan een definitieve factuur staat:

- de **gestructureerde mededeling**;
- **Betaald** — wat er al betaald is;
- **Gecrediteerd** — wat creditnota's van deze factuur rechtzetten, met een link naar elke creditnota;
- **Open** — wat er nog te betalen is.

### Betalingen

Daaronder staat het blok **Betalingen**, met de betaalstatus: *Open*, *Deels betaald*, *Betaald* of *Verrekend*.

- **Volledig betaald** boekt in één klik wat er nog openstaat, op vandaag, per overschrijving.
- Boekte een collega intussen een betaling op dezelfde factuur, dan zegt CreditSoft dat vóór het iets bewaart, met het bedrag en de datum. Is het
  dezelfde betaling, kies dan **Annuleren**. Is het een andere, klik dan opnieuw op **Bewaren**.
- **Betaling ingeven…** opent een venster met de **datum** (standaard vandaag), het **bedrag** (standaard wat er openstaat), de **betaalwijze** en eventueel een **referentie** en een **opmerking**.
- Met **Wijzigen** en **Verwijderen** past u een betaling aan. Een verwijderde betaling blijft bewaard: in de historiek van de factuur en in het actielogboek.

Op een **creditnota** die aan geen factuur hangt, heet het blok **Terugbetalingen**, met de knoppen **Volledig terugbetaald** en **Terugbetaling ingeven…**: daar boekt u wat u de klant terugbetaalde. Een creditnota die aan haar factuur gekoppeld is, is daarin verrekend; daar valt niets te betalen.

Heeft die klant nog een factuur openstaan, dan vraagt CreditSoft eerst of u toch wilt terugbetalen. Zet de creditnota die factuur recht, betaal dan nog niets terug, maar koppel ze eerst in het blok **Rechtzetting**. Daarna ziet u of er nog iets terug moet.

!!! info "Wat niet kan"
    - **Meer ingeven dan er openstaat.** Het venster zegt hoeveel er nog openstaat.
    - **Een datum in de toekomst.** Een betaling is iets wat al gebeurd is. Een datum vóór de factuurdatum mag wel, voor een voorschot.
    - **Betalen op een klad.** Een klad heeft nog geen nummer en geen mededeling.

## De pdf

Klik op **Pdf**. De factuur opent in een nieuw tabblad, zoals uw klant ze krijgt.

![De pdf van factuur F-2026-0001: bovenaan het briefhoofd van het kantoor, daaronder de titel FACTUUR met nummer, datum, vervaldag, mededeling en uw referentie, rechts de naam en het adres van de klant; dan de lijnen, de btw per tarief en het totaal te betalen, en onderaan de betaalzin met rekeningnummer en mededeling, de betaal-QR-code en de voettekst.](../images/factuur-pdf.png "De factuur zoals uw klant ze krijgt"){ .volle-breedte }

Op de pdf staan:

- uw **briefhoofd** — logo, adres en contactgegevens uit uw [Bedrijfsfiche](../administration/company-profile.md);
- de **naam en het adres van uw klant**, met zijn btw-nummer;
- het **nummer**, de **datum**, de **vervaldag**, de **mededeling** en **uw referentie**;
- de **lijnen**, de **btw per tarief** en het **totaal te betalen**;
- de **wettelijke vermelding** van een vrijgestelde of verlegde btw-code;
- de **betaalzin** met uw rekeningnummer en de mededeling, en een **betaal-QR-code**: uw klant scant ze met zijn bankapp, en bedrag, rekening en mededeling staan meteen juist;
- de **voettekst** uit de [Factuurinstellingen](../beheer/factuurinstellingen.md).

De pdf is in de **taal van de klant** — de documenttaal op zijn relatiefiche — en niet in uw eigen taal. Een Franstalige klant krijgt dus een Franse factuur.

!!! info "De bewaarde kopie"
    Bij *Definitief maken* bewaart CreditSoft de pdf. Daarna opent **Pdf** altijd die kopie. Wijzigt u later uw logo of uw rekeningnummer, dan blijft de factuur die uw klant kreeg, de factuur die u bewaart.

Een **creditnota** heeft geen vervaldag, geen betaalzin en geen QR-code: er valt niets te betalen. Ze vermeldt de factuur die ze rechtzet.

## Mailen

Klik op **Mailen**. Het venster *Nieuwe mail* opent, al ingevuld:

- **Aan** — het **facturatie-adres** van de klant: een extra e-mailadres van de soort *Facturatie* op zijn relatiefiche. Heeft hij er geen, dan zijn gewone e-mailadres;
- het **onderwerp** en de **tekst** uit het mailsjabloon *Factuur of creditnota*, in de taal van de klant;
- de **pdf** als bijlage.

![Het venster Nieuwe mail voor factuur F-2026-0001: de ontvanger en de afzender ingevuld, het onderwerp Factuur F-2026-0001 met de naam van het kantoor, de tekst met de aanhef, het nummer, de datum en het bedrag van de factuur, en onderaan de pdf van de factuur als bijlage met de knoppen Versturen en Annuleren.](../images/factuur-mailen.png "De factuur mailen naar uw klant"){ .volle-breedte }

Lees na, pas aan wat u wil, en klik op **Versturen**. De mail komt in het mailverkeer van de klant, en de factuur draagt voortaan het label **Gemaild op** met de datum. U kan een factuur opnieuw mailen.

De tekst van de mail past u aan bij de [Mailsjablonen](../administration/mail-templates.md).

## De e-factuur (UBL)

Bij een factuur aan een **Belgisch bedrijf** — een klant met een Belgisch btw-nummer — vindt u onder de knop **Meer…** de handeling **E-factuur (UBL)**. Die downloadt de factuur als **e-factuur**: het bestand dat een boekhoudpakket en het Peppol-netwerk lezen, volgens de Europese norm (Peppol BIS Billing 3.0). De pdf zit erin, zodat wie het bestand opent ook het beeld van de factuur heeft.

- De e-factuur wordt **één keer** gemaakt, de eerste keer dat u erop klikt of dat ze [via Peppol](#versturen-via-peppol) vertrekt. Daarna krijgt u altijd hetzelfde bestand, ook als uw bedrijfsfiche intussen verandert — net zoals de pdf.
- Het bestand draagt de naam van de pdf, met *.xml* in plaats van *.pdf*.
- Kan de e-factuur niet gemaakt worden, dan zegt een melding waarom, en wordt er niets bewaard. Bijvoorbeeld: de IBAN op uw [Bedrijfsfiche](../administration/company-profile.md) ontbreekt, of de factuur heeft geen *Uw referentie* (enkel bij facturen die definitief werden vóór die verplicht was).

De knop staat **niet** bij een factuur aan een particulier — een particulier ontvangt geen e-facturen —, en ook niet bij een buitenlandse klant, een klad of een factuur uit het vorige programma.

## Versturen via Peppol

**Peppol** is het Europese netwerk waarlangs bedrijven e-facturen uitwisselen. Via Peppol komt uw factuur rechtstreeks in het boekhoudpakket van uw klant, zonder mail en zonder dat iemand ze moet overtypen. Wat er vertrekt, is de e-factuur van hierboven: hetzelfde bestand dat u met **E-factuur (UBL)** downloadt, met de pdf erin.

### Wanneer u de knop ziet

Op een definitieve factuur of creditnota staat de knop **Versturen via Peppol** wanneer:

- **Peppol aan staat voor uw kantoor.** Dat zet ADM voor u aan, per kantoor, nadat ADM uw kantoor als Peppol-verzender registreerde onder het ondernemingsnummer van uw [Bedrijfsfiche](../administration/company-profile.md). Zonder die registratie zou het netwerk elke factuur weigeren. Wilt u via Peppol versturen, vraag het dan aan ADM.
- de klant een **Belgisch btw-nummer** heeft: dezelfde voorwaarde als voor de e-factuur. Een particulier en een buitenlandse klant ontvangen niets via Peppol;
- u het recht **Facturen definitief maken en versturen** hebt;
- de factuur nog **niet via Peppol vertrok**, of de vorige poging [geweigerd](#bij-een-weigering) werd.

### De factuur versturen

1. Open de factuur en klik op **Versturen via Peppol**.
2. Het venster maakt de e-factuur en zoekt uw klant op het netwerk op. Het toont het **Peppol-adres van de klant**: *0208:* gevolgd door de tien cijfers van zijn ondernemingsnummer.
3. Daaronder staat of de klant de factuur kan ontvangen.
4. Kan hij dat, klik dan op **Versturen**. Anders staat er enkel **Sluiten**.

| Wat het venster zegt | Wat u doet |
|---|---|
| *De klant staat op Peppol en kan e-facturen ontvangen.* | Klik op **Versturen**. |
| *De klant staat niet op Peppol en kan (nog) geen e-facturen ontvangen.* | Sluit het venster en [mail](#mailen) de factuur. |
| *De klant staat op Peppol, maar kan er geen facturen ontvangen.* | Sluit het venster en mail de factuur. |
| *Niet gecontroleerd: de Peppol-dienst antwoordde niet.* | Probeer het later opnieuw. CreditSoft weet dan niet of de klant op Peppol staat, en verstuurt niets. |

Bij een creditnota spreekt het venster van *creditnota's* in plaats van *e-facturen*. Kan de e-factuur niet gemaakt worden, dan staat de reden in het rood, zoals bij **E-factuur (UBL)**.

Klikt u op **Versturen**, dan zegt het venster hoe het afliep:

- *Verstuurd via Peppol.* Het netwerk heeft de factuur. De aflevering bij uw klant volgt doorgaans binnen een minuut.
- *Aangeboden. Het Peppol-netwerk is tijdelijk niet bereikbaar.* ADM verstuurt de factuur zelf zodra het kan, tot 24 uur lang. Verstuur ze niet opnieuw.
- *Aangeboden. Of het netwerk de factuur kreeg, is nog niet zeker.* ADM gaat het na. Verstuur ze niet opnieuw.
- *Niet verstuurd: het Peppol-netwerk weigerde de factuur.* Met de reden erachter. Er is niets vertrokken: zie [Bij een weigering](#bij-een-weigering).
- *Geen antwoord van het Peppol-netwerk: de factuur kan vertrokken zijn.* Probeer gerust opnieuw. Een factuur die al vertrok, vertrekt geen tweede keer; u ziet dan haar status.
- *Niet opnieuw verstuurd: deze factuur vertrok al eerder via Peppol.* Met de status van die eerdere verzending erachter. Er is niets nieuws vertrokken. Staat die status op *mislukt* of *geweigerd door de ontvanger*, vraag het dan na bij ADM.

### Na het versturen: de status

Een factuur die via Peppol vertrok, draagt bovenaan het label **Via Peppol op** met de datum en de status:

| Status | Betekenis |
|---|---|
| *aanvaard door het netwerk* | Het netwerk heeft de factuur. De bevestiging van aflevering volgt nog. |
| *in de wachtrij bij ADM* | Het netwerk was even niet bereikbaar. ADM verstuurt de factuur zelf. |
| *onzeker — ADM gaat het na* | Het is nog niet zeker of het netwerk de factuur kreeg. |
| *afgeleverd* (groen) | De factuur is bij uw klant aangekomen. |
| *mislukt* of *geweigerd door de ontvanger* (rood) | De factuur kwam niet aan. Zie [Bij een weigering](#bij-een-weigering). |

Staat een factuur na een uur nog op *aanvaard door het netwerk*, dan zegt het label erbij dat er nog geen bevestiging van aflevering is. Vraag het dan na bij ADM.

- CreditSoft haalt de status **zelf** op, elke ochtend en telkens als u de factuur opent, zolang ze nog kan veranderen.
- Met **Meer…** en dan **Peppol-status vernieuwen** vraagt u ze meteen op. Dat kan iedereen die de factuur mag bekijken.
- In de lijst staat de status in de kolom **Verzonden**.

Mailen en Peppol staan los van elkaar: een factuur kan allebei krijgen, en draagt dan ook allebei de labels.

### Bij een weigering

Een weigering ziet u op twee momenten:

- **bij het versturen**: het venster zegt *Niet verstuurd: het Peppol-netwerk weigerde de factuur*, met de reden. Er is niets vertrokken;
- **later**: de status wordt *mislukt* of *geweigerd door de ontvanger*. Opent u **Versturen via Peppol** opnieuw, dan staat bovenaan *Vorige poging:* met de status en de reden.

In beide gevallen staat de knop **Versturen via Peppol** er weer. Wat u dan doet, hangt af van de vraag of de e-factuur al vastligt. Het venster zegt zelf welk geval het is:

- **De e-factuur ligt nog niet vast.** Verbeter wat de reden noemt, bijvoorbeeld op uw [Bedrijfsfiche](../administration/company-profile.md), en verstuur opnieuw. De e-factuur wordt dan opnieuw gemaakt, met uw verbetering. Ze ligt pas vast wanneer het netwerk ze aanneemt.
- **De e-factuur ligt al vast**, omdat ze gedownload of al verstuurd werd. Opnieuw versturen helpt als de fout bij de ontvanger of bij het netwerk lag. Zat de fout in de factuur of op uw Bedrijfsfiche, maak dan een [creditnota](#een-factuur-rechtzetten-de-creditnota) en een nieuwe factuur.

## Een factuur rechtzetten: de creditnota

Klopt een definitieve factuur niet, dan maakt u een **creditnota**. Een factuur verwijdert u niet.

1. Open de factuur en klik op **Creditnota maken**.
2. Er opent een **klad** voor een creditnota, met dezelfde klant, hetzelfde dossier, dezelfde referentie en dezelfde lijnen. Ze is al aan de factuur gekoppeld.
3. Zet u maar een deel recht, pas dan de lijnen aan: verlaag de bedragen of verwijder een lijn.
4. Klik op **Definitief maken**.

Op de factuur staat de creditnota daarna bij **Gecrediteerd**, en het openstaande bedrag daalt. Samen kunnen de creditnota's van een factuur niet meer bedragen dan de factuur zelf. Is de factuur volledig rechtgezet, dan verdwijnt de knop.

Heeft de klant al een creditnota die aan geen enkele factuur hangt, dan vraagt CreditSoft eerst of u toch een nieuwe wilt maken. Kijk dan na of die creditnota deze factuur al rechtzet, ook als ze al terugbetaald is: anders krijgt de klant zijn geld twee keer. Ook het venster bij **Definitief maken** noemt zo'n creditnota.

Een tweede creditnota voor dezelfde factuur begint opnieuw met **alle** lijnen van de factuur, ook wat al rechtgezet is. Zou ze samen met de vorige meer rechtzetten dan de factuur, dan zegt de melding bovenaan het klad hoeveel er nog kan: *een totaal van ten hoogste … € (wat van de factuur nog niet gecrediteerd is)*. Verlaag de bedragen tot ze daarbinnen blijven.

Een creditnota heeft geen veld *Vervaldag*: er valt niets te betalen.

Op de fiche van een creditnota staat het blok **Rechtzetting**: welke factuur ze rechtzet. Een creditnota die aan geen factuur hangt, telt als openstaand; met **Koppelen aan een factuur…** kiest u de factuur van dezelfde klant die ze rechtzet, en met **Koppeling ongedaan maken** maakt u dat terug los.

## Facturen met het label "Uit het vorige programma"

Facturen met dit label kunt u enkel lezen. Ze krijgen geen pdf: het origineel bestaat al. **Creditnota maken** kan wel — zo annuleert u een factuur die nog openstaat. Staat er voor die factuur nog een voorstel klaar bij [Creditnota's koppelen](creditnotas-koppelen.md), beoordeel dat dan eerst.

U kunt er ook **betalingen** op ingeven. Een betaling die uit het vorige programma overgenomen is, draagt het label *Overgenomen*: die wijzigt of verwijdert u daar, niet hier. Een volgende overname zou uw wijziging anders terugdraaien.

## Veelgemaakte fouten

!!! warning
    - **Een factuur met een fout verwijderen.** Dat kan niet, en dat is de bedoeling: een definitieve factuur heeft een nummer dat nooit meer weggaat. Maak een creditnota.
    - **Definitief maken voor een klant zonder volledig adres.** Vul eerst het hoofdadres aan op zijn relatiefiche — met het land erbij.
    - **Een Franstalige klant een Nederlandse factuur sturen.** De taal van de factuur komt uit de documenttaal van de klant. Staat die verkeerd, verbeter ze dan vóór u de factuur definitief maakt.
    - **De knop E-factuur zoeken bij een bedrijf zonder btw-nummer.** Die knop verschijnt enkel als de klant een Belgisch btw-nummer heeft. Vul het aan op zijn relatiefiche vóór u de factuur definitief maakt: de factuur legt de gegevens van de klant vast zoals ze op dat moment zijn.
    - **De e-factuur downloaden vóór u via Peppol verstuurt.** Een download legt de e-factuur vast. Weigert het netwerk ze daarna om een fout op uw Bedrijfsfiche, dan neemt opnieuw versturen uw verbetering niet mee. Verstuur eerst, en download daarna.

## Zie ook

- [Te factureren](te-factureren.md)
- [Creditnota's koppelen](creditnotas-koppelen.md)
- [Btw-codes en artikelen](../beheer/btw-codes-en-artikelen.md)
- [Factuurinstellingen](../beheer/factuurinstellingen.md)
- [Mailsjablonen](../administration/mail-templates.md)
- [Relaties](../crm/relations.md)
