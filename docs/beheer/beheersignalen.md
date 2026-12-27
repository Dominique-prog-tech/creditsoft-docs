# Beheersignalen

Een krediet dat geakteerd is, vraagt later nog aandacht: een renteherziening die eraan komt, de verjaardag van de akte, een akte die vijf jaar oud wordt, een dossier dat u wou herbekijken. Op dit scherm bepaalt u voor welke van die gelegenheden CreditSoft **zelf een taak maakt** voor de eigenaar van het dossier. Dat gebeurt elke ochtend om 6 uur, één keer per gelegenheid.

![Het scherm Beheersignalen: bovenaan de kaart Wat de ronde vandaag zou doen met het aantal nieuwe taken voor een renteherziening, de jaarlijkse checks van vandaag, de akten die de komende 30 dagen verjaren, de akten die vijf jaar oud zijn, het aantal dossiers om te herbekijken en de nieuwe herfinancieringskansen. Daaronder een kaart per signaal met een vinkje Aan en de stand: Renteherziening nadert met het veld Hoeveel dagen vooraf, Jaarlijkse check, Vijf jaar na de akte, Herbekijken op, en Herfinancieringskans met de Drempels en de Marktrente. Onderaan de keuze van de verantwoordelijke bij een dossier zonder eigenaar.](../images/beheersignalen.png "Welke signalen een taak worden, en wat dat vandaag zou geven"){ .volle-breedte }

## Het scherm openen

Klik links onderaan op **Platformbeheer** en dan op de tegel **Beheersignalen**, in de groep *Dashboard*. U ziet de tegel als u ook de [Dashboard-fases](dashboard-fases.md) mag beheren.

## Wat de ronde vandaag zou doen

De kaart bovenaan rekent uit wat de ronde van vandaag zou opleveren:

- hoeveel **nieuwe taken voor een renteherziening**;
- hoeveel **jaarlijkse checks** er vandaag zijn, en hoeveel akten de komende 30 dagen verjaren;
- hoeveel akten vandaag **vijf jaar oud** zijn, en hoeveel de komende 30 dagen;
- hoeveel dossiers er **te herbekijken** zijn;
- hoeveel nieuwe **herfinancieringskansen** er zijn. Is er geen marktrente, of is ze ouder dan 60 dagen, dan staat er dat er **niet gerekend** is, en niet "0": zonder recente marktrente weet CreditSoft het niet.

Het is een berekening: er wordt niets aangemaakt. Ook een signaal dat uit staat, telt mee, zodat u ziet wat het zou geven voor u het aanzet.

Staat er een gele melding onder, dan zijn er signalen zonder eigenaar met een account en zonder standaardverantwoordelijke. Die worden geen taak. Hoe u dat oplost, leest u bij [Wie de taak krijgt](#wie-de-taak-krijgt).

## De vijf signalen

Elk signaal heeft een vinkje **Aan**. Daaronder staat de stand:

- *Aan vanaf de eerste ronde (standaard)*: u raakte het vinkje nooit aan, en het signaal staat standaard aan.
- *Aan sinds* een datum: vanaf die dag. Wat vóór die dag viel, krijgt geen taak.
- *Uit*.

Zet u een signaal aan, dan geldt het **vanaf vandaag**. Een renteherziening of een verjaardag die al voorbij is, krijgt achteraf geen taak.

### Renteherziening nadert

Een taak een aantal dagen vóór de volgende **renteherziening** van een contract met een variabele rentevoet. Het is dezelfde herziening die het blok [Opvolging van lopende kredieten](../getting-started/dashboard.md#opvolging-van-lopende-kredieten) op het dashboard toont: enkel voor een dossier met een akte dat in een geslaagde eindfase staat, en enkel voor een contract met de betekenis *Gerealiseerd*. Zie [Welke dossiers meetellen](#welke-dossiers-meetellen).

In het veld **Hoeveel dagen vooraf** kiest u hoe ver op voorhand de taak verschijnt: van 1 tot 366 dagen, standaard 90. Klik daarna op **Bewaren**. De vervaldatum van de taak is de dag van de herziening.

De taak noemt geen nieuwe rentevoet: een getal in een taak veroudert zodra er een nieuwe index verschijnt. Ze verwijst naar het blok [Herziening](../credit-management/credit-files.md#de-herziening) in het contract, waar het getal altijd vers is, en vraagt cap, floor en begin-index in te vullen uit het aanbod van de bank als die er nog niet staan.

Dit signaal staat standaard **aan**.

### Jaarlijkse check

Een taak op de **verjaardag van de akte**, zolang het krediet loopt, voor een dossier in een geslaagde eindfase. Het is het moment om met de klant de rentevoet, de schuldsaldoverzekering en de brandverzekering te bekijken.

Dit signaal staat standaard **uit**: het maakt elke maand taken, voor elk geakteerd dossier. Zet u het aan, dan vraagt CreditSoft eerst een bevestiging en zegt het hoeveel akten de komende 30 dagen verjaren.

Staat de jaarlijkse check aan, dan toont het dashboard er een eigen kaart voor, naast *Herbekijken* en *Renteherziening*.

### Vijf jaar na de akte

Eén taak wanneer de **akte vijf jaar oud** is en het krediet nog loopt, voor een dossier in een geslaagde eindfase. Het is een contactmoment: is de situatie van de klant veranderd, passen de lening en de verzekeringen nog, zijn er nieuwe plannen? Er vertrekt geen mail naar de klant.

Dit signaal staat standaard **uit**. Zet u het aan, dan vraagt CreditSoft eerst een bevestiging en zegt het hoeveel akten de komende 30 dagen vijf jaar oud worden. Een akte die al langer dan vijf jaar oud is op de dag dat u het aanzet, krijgt geen taak.

Staat ook de jaarlijkse check aan, dan komt deze taak die dag in de plaats: één gesprek, geen twee taken.

### Herbekijken op

Een taak op de datum **Herbekijken op** die iemand op een [kredietdossier](../credit-management/credit-files.md#dossiergegevens) zette. De reden staat op de dossierfiche.

Een dossier dat afviel, zonder gevolg bleef of geweigerd werd, krijgt geen taak: het staat in een eindfase zonder het vinkje *Geslaagd*. Een lopend dossier houdt zijn datum.

Dit signaal staat standaard **aan**.

### Herfinancieringskans

Een taak wanneer een lopend krediet de klant aan de **marktrente van uw kantoor** netto genoeg zou besparen. Hoe die besparing gerekend wordt, leest u bij [Herfinanciering](../credit-management/herfinanciering.md#hoe-de-netto-besparing-gerekend-is). Hoogstens één taak per contract per kwartaal, en geen nieuwe zolang de vorige nog open staat. De taak vervalt op de dag dat ze aangemaakt wordt. Ook deze taak noemt geen bedrag: dat veroudert met de marktrente. Ze verwijst naar het contract en naar de lijst *Herfinanciering*.

Dit signaal staat standaard **uit**.

**Drempels.** Een krediet is een kans als het **renteverschil** (in procentpunt, standaard 0,50) én de **netto besparing** (standaard € 3.000) allebei gehaald worden. De **vaste kosten** (standaard € 2.000) zijn akte, handlichting en dossierkosten samen. Bij **Vergelijken met** kiest u met welke vaste periode uit de marktrente vergeleken wordt, standaard *Vast voor de hele looptijd*. Klik daarna op **Bewaren**.

**Marktrente.** Per vaste periode en looptijd de rente die een klant vandaag ongeveer krijgt. Klik op **Rij toevoegen**, kies de vaste periode, vul de looptijd (tot en met zoveel jaar) en de rente in, en bewaar. Een rij geldt tot en met haar looptijd: voor een krediet met nog 17 jaar telt de kleinste rij van 17 jaar of meer. Staat er geen rij die de looptijd dekt, dan wordt dat krediet niet gerekend. Elke combinatie van vaste periode en looptijd staat er één keer: bestaat ze al, dan bewaart CreditSoft niets en zegt het welke rij het is. Pas dan die rij aan, of verwijder ze eerst.

!!! warning "Een oude marktrente geeft geen kansen"
    Is de marktrente ouder dan **60 dagen**, dan rekent CreditSoft niet meer: een rente van maanden geleden geeft valse kansen. Dat geldt per rij: werkt u één rij bij, dan blijven de andere rijen even oud. Een rij ouder dan 60 dagen draagt op het scherm het label **verouderd**, en een contract dat op die rij valt, wordt niet gerekend tot u ze bijwerkt. Het scherm zegt wanneer de tabel laatst bijgewerkt werd en hoeveel rijen verouderd zijn. In een demo-omgeving staan de voorbeeldtarieven van de demo: die verouderen niet, en het scherm zegt dat het om voorbeeldtarieven gaat.

Onder de marktrente staat wat de berekening niet kon rekenen en waarom: zie [Wat niet gerekend wordt](../credit-management/herfinanciering.md#wat-niet-gerekend-wordt).

## Welke dossiers meetellen

Een signaal gaat enkel naar een dossier dat er nog iets aan heeft. CreditSoft kijkt daarvoor naar de [Dashboard-fases](dashboard-fases.md#de-fases) van uw kantoor:

| Signaal | Enkel voor |
|---|---|
| **Renteherziening nadert** | een dossier met een akte, in een eindfase met het vinkje **Geslaagd**, en een contract met de [betekenis](dashboard-fases.md#wat-betekent-elke-contractstatus) **Gerealiseerd** |
| **Jaarlijkse check** en **Vijf jaar na de akte** | een dossier met een akte, in een eindfase met het vinkje **Geslaagd** |
| **Herbekijken op** | elk dossier, behalve een dossier in een eindfase **zonder** het vinkje *Geslaagd* |

Het blok [Opvolging van lopende kredieten](../getting-started/dashboard.md#opvolging-van-lopende-kredieten) op het dashboard en *Vraagt aandacht* bovenaan een [kredietdossier](../credit-management/credit-files.md) volgen dezelfde regel.

!!! info "Nog niets ingesteld bij de Dashboard-fases?"
    Hangt er bij uw kantoor nog geen enkele status aan een eindfase, dan let CreditSoft voor de renteherziening en de jaarlijkse check niet op de fase: elk dossier met een akte telt dan mee. Hetzelfde geldt als geen enkele eindfase het vinkje *Geslaagd* draagt: dan is een afgevallen dossier niet te onderscheiden van een gerealiseerd, dus telt ook het afgevallen dossier mee, en blijft *Herbekijken op* bij elk dossier staan. Het scherm [Dashboard-fases](dashboard-fases.md#de-fases) meldt dat. Een dossier met een status die aan geen enkele fase hangt, telt eveneens mee. Draagt nog geen enkele contractstatus de betekenis *Gerealiseerd*, dan telt voor de renteherziening elk contract mee. Zo valt er geen signaal weg omdat een instelling ontbreekt.

## Wie de taak krijgt

Een taak gaat naar de **eigenaar van het dossier**, als die bij CreditSoft kan aanmelden. Heeft de eigenaar geen account, of heeft het dossier geen eigenaar, dan gaat de taak naar de medewerker die u kiest onder **Verantwoordelijke bij een dossier zonder eigenaar**. Klik daarna op **Bewaren**.

Kiest u daar niemand, dan komt er voor zo'n dossier geen taak. Een renteherziening, een jaarlijkse check die aanstaat of een datum *Herbekijken op* blijft wel zichtbaar op het dashboard.

## De taken zelf

Een taak van een beheersignaal hangt aan het kredietdossier. U vindt ze in het journaal van het dossier en in de lijst [Taken](../credit-management/tasks.md). De titel zegt waarover het gaat, met het dossiernummer erachter:

- *Renteherziening op* een datum;
- *Jaarlijkse check*;
- *Vijf jaar na de akte*;
- *Herbekijken*.

De beschrijving zegt wat er te doen is. Als maker staat er *CreditSoft (beheersignalen)*.

Elke gelegenheid geeft **één taak**. Werkt u ze af of verwijdert u ze, dan komt ze niet terug. De volgende herziening of de volgende verjaardag geeft wel opnieuw een taak.

## Contracten zonder volgende herziening

Soms verschijnt onderaan nog een kaart: **Contracten zonder volgende herziening**. Ze telt de contracten van een lopend krediet die hun eerste herziening al hadden, maar waarvan de variabiliteit niet zegt om de hoeveel jaar de rente daarna opnieuw herzien wordt. Die contracten krijgen nooit meer een signaal.

Bij een vaste rente klopt dat. Bij een variabele rente vult u de jaren in onder [Keuzelijsten → Variabiliteit](keuzelijsten.md#de-variabiliteit-wanneer-de-rente-herzien-wordt). De link **Naar Keuzelijsten** brengt u er.

## Een mail aan de klant

De signalen hierboven maken een **taak voor uw medewerker**. Wilt u de klant zelf ook een mail sturen vóór een renteherziening, op de verjaardag van de akte of enkele weken na de akte, stel dat dan in bij [Mails per moment](mail-momenten.md#tijdens-de-looptijd-van-het-krediet). Zo'n mail volgt dezelfde regels (enkel bij een lopend krediet, hoogstens één keer per herziening of verjaardag), gaat naar elke aanvrager apart en draagt een afmeldlink. Standaard staat er geen.

## Veelgemaakte fouten

!!! warning "Geen taak voor een dossier zonder eigenaar"
    Staat er geen standaardverantwoordelijke ingesteld, dan wordt een signaal op een dossier zonder eigenaar geen taak. Kijk naar de gele melding in de kaart bovenaan: als die er staat, kiest u een verantwoordelijke.

!!! warning "Een contract zonder eerste herziening"
    CreditSoft kent een renteherziening enkel als het contract een datum **Eerste herziening** draagt. Het [contract](../credit-management/credit-files.md#contracten) stelt die voor uit de jaren van de variabiliteit. Staan die jaren niet bij [Keuzelijsten](keuzelijsten.md#de-variabiliteit-wanneer-de-rente-herzien-wordt), dan blijft dit signaal voor zo'n contract stil.

## Zie ook

- [Dashboard: opvolging van lopende kredieten](../getting-started/dashboard.md#opvolging-van-lopende-kredieten)
- [Dashboard-fases](dashboard-fases.md)
- [Taken](../credit-management/tasks.md)
- [Keuzelijsten](keuzelijsten.md)
- [Mails per moment](mail-momenten.md)
