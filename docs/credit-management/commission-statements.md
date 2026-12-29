---
search:
  boost: 2
---
# Borderel

<p class="trefwoorden" hidden>bordereel borderellen</p>

CreditSoft rekent bij elk kredietdossier uit welke commissie uw aanbrenger toekomt, en boekt die per maand. Op dit scherm zet u de volgende stap: u **rekent af**. Per aanbrenger maakt u een borderel, drukt het af of mailt het door, en legt vast wanneer het betaald werd.

!!! info "Commissie kan per kantoor uitgeschakeld zijn"
    Gebruikt uw kantoor geen commissie, dan zet ADM dit onderdeel op uw vraag uit. De commissieschermen en de commissie op dossiers, aanbrengers en kredietinstellingen verdwijnen dan voor iedereen in uw kantoor, ook in het portaal. Er wordt niets gewist: weer aanzetten toont alles zoals het was.

## Het scherm openen

Klik in het menu links op **Borderel**, onder *Krediet*.

![Het scherm Borderel op het tabblad Overzicht: per rij een aanbrenger met jaar, maand, de toestand Openstaand, het aantal boekingen en het totaalbedrag, met bovenaan de filters Toestand en Alle jaren.](../images/borderel-overzicht.png "Wat er per aanbrenger nog uitbetaald moet worden"){ .volle-breedte }

Bovenaan staan drie tabbladen:

| Tabblad | Wat u ziet |
|---|---|
| **Overzicht** | Wat er **geboekt** staat, per aanbrenger en per periode. Dit beweegt mee: past u een commissieschema aan en herberekent u het, dan verandert dit overzicht |
| **Borderellen** | Wat er **afgerekend** is. Een borderel is een document — het blijft staan zoals het op dat moment was |
| **Afrekenrondes** | Dezelfde borderellen **per ronde**, om ze [allemaal samen](#een-hele-ronde-samen-afwerken) te mailen, af te drukken of te betalen |

## Tabblad Overzicht: wat er nog uitbetaald moet worden

Elke regel is één aanbrenger in één maand, met het aantal boekingen en het totaal.

De filter **Toestand** vooraan staat op **Openstaand**: enkel wat nog niet op een borderel staat. Dat is bijna altijd wat u wil zien — het bedrag dat u nog moet uitbetalen.

- **Afgerekend** toont wat al op een borderel staat.
- **Alles** toont beide door elkaar. Dan verdient de kolom **Toestand** uw aandacht: staat er **Deels afgerekend**, dan is een stuk van die maand al uitbetaald en een stuk nog niet, met het openstaande bedrag ernaast. Dat gebeurt wanneer er commissie bijkomt op een periode die u al afgerekend had.

Met de tweede filter kiest u een **jaar**.

!!! info "Wat een aanbrenger zelf uitbetaalt, staat hier niet"
    Geeft een aanbrenger commissie door aan zijn eigen makelaars, dan rekent hij die zelf af in zijn [portaal](../portaal/afrekeningen.md). Die bedragen staan niet in dit overzicht en niet bij de borderellen hieronder: u betaalt ze niet uit, en u kunt ze hier ook niet afrekenen.

## Tabblad Borderellen: wat er afgerekend is

Hier staat elk borderel dat u ooit aanmaakte: nummer, documentdatum, aanbrenger, bedrag en of het betaald is.

![Het tabblad Borderellen: een lijst met per rij het nummer, de documentdatum, de aanbrenger, het bedrag en de toestand, met bovenaan de knop Nieuwe ronde aanmaken.](../images/borderel-borderellen.png "Elk borderel dat u aanmaakte, met zijn toestand"){ .volle-breedte }

!!! info "Het nummer"
    Borderellen die u in CreditSoft aanmaakt, krijgen een nummer per jaar — *2026-0001*, *2026-0002*, en zo verder. Bij oudere borderellen staat er een nummer met een hekje ervoor, zoals *#6127*: dat is het kenmerk waarmee dat borderel in uw gegevens terug te vinden is.

    Een aanbrenger die zijn eigen makelaars afrekent, heeft een eigen reeks. Zijn borderellen nemen dus geen nummer uit de uwe.

### Een ronde aanmaken

Klik bovenaan op **Nieuwe ronde aanmaken**. U kiest drie dingen:

- het **jaar**;
- de **periode** — een maand, of een kwartaal wanneer uw kantoor per kwartaal afrekent;
- de **documentdatum**, de datum die op het borderel komt te staan. Standaard vandaag. Rekent u begin januari de maand december af, dan zet u die hier gerust op de datum die u wil. Een datum in een jaar waarvan de fiches 281.50 [definitief](fiche-281-50.md#een-jaar-definitief-maken) zijn, wordt geweigerd.

![Het venster Nieuwe ronde aanmaken met de velden Jaar, Maand en Documentdatum ingevuld, en de knoppen Voorbeeld tonen en Annuleren eronder.](../images/borderel-nieuwe-ronde.png "Jaar, periode en documentdatum kiezen"){ .volle-breedte }

Staat er nog commissie open in een maand **vóór** de gekozen periode, dan noemt het venster die maand en het bedrag. Dat gebeurt bijvoorbeeld als u een [terugvordering](commission-clawback.md) verwerkt nadat die maand al afgerekend was. Zo'n bedrag komt enkel op een borderel als u hier die maand kiest.

Klik daarna op **Voorbeeld tonen**. U krijgt per aanbrenger te zien hoeveel lijnen er meegaan en voor welk bedrag, met het totaal onderaan. **Er is dan nog niets vastgelegd** — u kan gerust een andere periode kiezen en opnieuw kijken.

Staat er niets? Dan zegt CreditSoft dat: *er staat geen enkele niet-afgerekende commissie in deze periode*. Meestal betekent dat dat u die periode al afgerekend had.

Pas wanneer u op **Borderellen aanmaken** klikt, gebeurt er iets: elke aanbrenger krijgt zijn borderel, en de commissielijnen die erop staan zijn vanaf dat moment **beschermd**. U komt meteen op de pagina van de nieuwe ronde.

!!! warning "Wat 'beschermd' betekent"
    Een lijn die op een borderel staat, verandert niet meer. Past u nadien het commissieschema van dat dossier aan en herberekent u het, dan blijft die lijn staan zoals ze was. Dat is de bedoeling: u hebt dat bedrag afgerekend, en een afrekening die achteraf van bedrag verandert is geen afrekening.

Een periode kan u opnieuw afrekenen: een tweede ronde neemt enkel wat er sinds de vorige bijkwam, bijvoorbeeld commissie die later nog op die maand geboekt werd. Staat er niets meer open, dan zegt CreditSoft dat er geen niet-afgerekende commissie is.

### Een negatief saldo

Een [terugvordering bij vervroegde terugbetaling](commission-clawback.md) staat als negatieve lijn bij de aanbrenger. Is ze groter dan wat er in die periode bijkomt, dan komt er **geen negatief borderel**:

- het voorbeeld toont bij die aanbrenger het negatieve bedrag met **wordt overgedragen**, en het totaal onderaan is wat er werkelijk uitbetaald wordt;
- zijn borderel komt op **€ 0,00**, met de lijn *Saldo overgedragen naar het volgende borderel*;
- het tekort komt als lijn *Overgedragen saldo van borderel …* op zijn volgende borderel, en wordt daar verrekend met wat er dan bijkomt.

Komt er de volgende periode niets bij, dan schuift het saldo één periode verder, zonder borderel.

## Een hele ronde samen afwerken

Op het tabblad **Afrekenrondes** staat elke ronde met haar periode, het aantal borderellen, het totaal, en hoeveel er al gemaild en betaald zijn. Open een ronde: u ziet al haar borderellen met het bedrag, het e-mailadres en het rekeningnummer van de aanbrenger. Onderaan staan vier knoppen.

!!! warning "Een ronde van meer dan drie maanden oud"
    Staat er in zo'n ronde nog iets open, dan vraagt CreditSoft bij **Alles mailen** en bij **Betaalbestand** om eerst bij uw bank na te kijken of ze al betaald is. Dat gebeurt vooral bij oude rondes die u betaalde zonder ze in CreditSoft op betaald te zetten: die staan nog op openstaand. Is ze betaald, kies dan **Alles betaald** en maak geen betaalbestand.

### Samen afdrukken

Zet alle borderellen in één pdf, op naam gesorteerd. Elk borderel begint op een nieuw blad en houdt zijn eigen paginanummers, zodat u ze afzonderlijk kunt versturen.

### Alles mailen

Stuurt elke aanbrenger zijn eigen borderel. Het venster zegt vooraf hoeveel mails er vertrekken en **wie er geen krijgt** omdat het e-mailadres ontbreekt of niet klopt. Klik op een naam om de fiche aan te vullen.

Wie zijn borderel al kreeg, wordt overgeslagen. Wilt u het toch nog eens versturen, vink dan **Ook die opnieuw versturen** aan.

Antwoordde de mailserver niet, dan staat er **Onzeker** bij het borderel: de mail is misschien toch vertrokken. Vraag de aanbrenger of hij toekwam. Zo niet, vink dan **Toch opnieuw versturen** aan.

Laat de pagina open tot alles verstuurd is. Sluit u ze toch, dan stopt het versturen; klik later opnieuw op **Alles mailen** en CreditSoft gaat verder met wie nog niets kreeg.

### Betaalbestand

Maakt een **SEPA-bestand** met één overschrijving per borderel, dat u zelf bij uw bank oplaadt en goedkeurt. U kiest de rekening waarvan u betaalt (uit uw [bedrijfsfiche](../administration/company-profile.md)) en de uitvoeringsdatum.

- Er wordt gestort op de **eerste rekening** op de fiche van de aanbrenger.
- Borderellen van € 0,00 staan er niet in. In de lijst staat er **Niets te betalen** bij, en ze houden de ronde niet open.
- Ontbreekt een rekeningnummer of klopt het niet, dan staat die aanbrenger **apart vermeld** met zijn bedrag. Vul de fiche aan en maak een tweede bestand: dat neemt enkel wat nog in geen bestand zat.

Het bestand blijft bij de ronde staan, met de knop **Downloaden**. Staat er **Achterhaald** naast een bestand, dan kunt u het niet meer downloaden: de betalingen erin kloppen niet meer. Dat gebeurt bijvoorbeeld als u een borderel eruit intrekt, of als het rekeningnummer op de fiche van een aanbrenger intussen wijzigde. De reden staat bij het bestand, en in de lijst staat bij die borderellen **Betaalbestand achterhaald**.

Kijk dan **eerst bij uw bank** of u het bestand al oplaadde:

- **Nog niet opgeladen?** Maak een nieuw bestand met **Toch opnieuw opnemen** aangevinkt. Enkel de borderellen uit het achterhaalde bestand komen erin; wat in een ander, geldig bestand zit, blijft daar.
- **Al opgeladen?** Maak geen nieuw bestand, want dan betaalt u twee keer. Kijk na wat er betaald is en kies **Alles betaald**.

!!! warning "Laad een bestand maar één keer op"
    CreditSoft weet niet wat uw bank met het bestand doet. Een borderel dat al in een bestand zit, komt daarom niet vanzelf in een volgend. Vink **Toch opnieuw opnemen** enkel aan als u het vorige bestand niet gebruikt hebt.

### Alles betaald

Zet de openstaande borderellen die in een betaalbestand zitten op betaald, op de datum die u kiest. **Dat gebeurt nooit vanzelf**, ook niet na het maken van een betaalbestand: u doet het wanneer uw bank de betaling uitvoerde. Wat al betaald was, houdt zijn eigen datum.

Zijn er borderellen die niet in een geldig betaalbestand zitten, dan staan ze apart, met hun bedrag. Dat geldt ook voor borderellen uit een bestand met het label **Achterhaald**, bijvoorbeeld omdat u een ander borderel eruit introk: CreditSoft weet dan niet of u dat bestand al oplaadde. Zijn ze betaald, vink dan **Ja, zet ook deze op betaald** aan. Vergiste u zich, dan zet u de betaling terug op het borderel zelf.

## Eén borderel openen

Dubbelklik een regel in de lijst. Wilt u de lijst laten staan, open de rij dan in een [nieuw tabblad](../getting-started/lijsten.md#in-een-nieuw-tabblad): met **Ctrl-klik** (Cmd op een Mac), het muiswiel of het **pijltje** vooraan de rij.

![De fiche van één borderel: bovenaan de algemene gegevens met nummer, documentdatum, aanbrenger en bedrag, daaronder de commissielijnen met akte, dossiernummer, klant, pand, kredietverstrekker, krediet en commissie, en onderaan de link Hele ronde en de knoppen Afdrukken, Mailen, Betaald markeren en Terug naar de borderellen, met Intrekken apart aan de rechterkant.](../images/borderel-fiche.png "Eén borderel, met zijn lijnen en zijn acties"){ .volle-breedte }

Bovenaan staan de **algemene gegevens**: nummer, documentdatum, aanbrenger en bedrag, en of het al **verstuurd** en **afgedrukt** werd. Daaronder staan de **commissielijnen**, met dezelfde gegevens als op de afdruk: aktedatum, uw kenmerk, klant, pand, kredietverstrekker, kredietbedrag en commissie, gesorteerd op aktedatum. Hangt een lijn niet aan een dossier, dan staat er **vrij**: dat is een vrije commissie, bijvoorbeeld een maandelijkse vergoeding of een correctie, en de omschrijving ervan leest u in de kolom Klant.

Klopt een bedrag niet volgens de aanbrenger? **Dubbelklik** de lijn: haar dossier opent. Onder **Journaal → Commissieschema's** staat het schema waaruit het bedrag komt, met wat al ontvangen is en wat nog volgt.

Onderaan staat de knoppenbalk: **Afdrukken**, **Mailen**, **Betaald markeren** en **Terug naar de
borderellen**. **Intrekken** staat apart, met ruimte ertussen en in het rood — het maakt een borderel
ongedaan, en die knop hoort niet naast een knop die u elke dag gebruikt.

### Afdrukken

Opent het **afdrukvoorbeeld**: een pdf op een liggend blad, met uw briefhoofd — logo, adres, contactgegevens en FSMA-nr. uit uw bedrijfsfiche — en rechts het adres van de aanbrenger met zijn ondernemingsnummer, zodat het document leest als een afrekening die aan hém gericht is.

Het borderel is in de **documenttaal** op de fiche van de aanbrenger, niet in de taal van uw scherm: een Franstalige aanbrenger krijgt een Frans borderel. Staat er op zijn fiche geen documenttaal, dan neemt CreditSoft uw taal. Dat geldt ook voor de pdf en de tekst bij [Mailen](#mailen).

Per commissielijn staat er: de **aktedatum**, **uw kenmerk**, de **klant**, het **pand**, de **kredietverstrekker**, het **kredietbedrag** en de **commissie**. De lijnen staan op aktedatum gesorteerd. Een vrije commissie heeft geen dossier: daar leest u de omschrijving in de plaats. Onderaan het totaal, en de kolomkoppen staan op elke bladzijde opnieuw met een paginanummer.

Vanuit dat venster kan u het bestand **downloaden** of **doorsturen per mail** naar wie u wil. Dat laatste is iets anders dan de knop *Mailen* hiernaast: die stuurt het borderel naar de aanbrenger zelf, met uw vaste begeleidende tekst.

CreditSoft onthoudt wanneer u afdrukte — dat leest u terug bij *Afgedrukt op*.

### Mailen

Stuurt diezelfde pdf naar de aanbrenger, met de tekst uit het mailsjabloon **Commissieborderel**. Die tekst past u zelf aan bij de mailsjablonen.

Twee dingen kunnen het versturen tegenhouden, en CreditSoft zegt in beide gevallen wat er scheelt in plaats van stil niets te doen:

- de aanbrenger heeft **geen e-mailadres** — vul zijn fiche eerst aan;
- het **mailsjabloon bestaat nog niet** — dat staat al op het borderel, met een link naar Mailsjablonen, en **Mailen** is dan niet te gebruiken.

Afdrukken en mailen kan altijd, ook op een borderel dat al betaald is. Een aanbrenger die zijn afrekening kwijt is, moet ze opnieuw kunnen krijgen.

Van een betaald borderel blijven **naam, adres en taal** die van het laatste exemplaar dat vóór de betaling vertrok, ook als de aanbrenger intussen verhuisde. Vertrok er nog geen, dan geldt zijn fiche op het moment dat u het op betaald zette. Is er bij een betaald borderel geen ontvanger bewaard, dan toont het de gegevens van de fiche van nu. Zolang het borderel niet betaald is, volgt het de fiche: verbetert u een adres, dan staat het juist op het volgende exemplaar.

### Betaald markeren

U geeft de **betaaldatum** op en bevestigt. Het borderel staat vanaf dan als betaald in de lijst, met die datum erbij. Vergiste u zich, dan zet **Betaling terugdraaien** het weer open.

### Intrekken

Trekt het hele borderel terug. De commissielijnen komen weer vrij en verschijnen opnieuw onder *Openstaand* in het overzicht, zodat u die periode opnieuw kan afrekenen.

Dat kan **zolang het borderel niet betaald is**. Is het wel betaald, dan verdwijnt de knop: zet eerst de betaling terug. Staat het op de fiches van een jaar dat [definitief](fiche-281-50.md#een-jaar-definitief-maken) is, dan weigert CreditSoft het: heropen eerst dat jaar.

Was het ingetrokken borderel het laatste van zijn ronde, dan verdwijnt ook de ronde: die periode geldt dan als niet afgerekend.
Een ronde waarin nog een ander borderel staat, blijft bestaan.

!!! info "De kolom Uw kenmerk"
    Dat is het **kenmerk dat de aanbrenger zelf aan het dossier gaf** — geen nummer dat CreditSoft uitdeelt. Werkt een kantoor daar niet mee, dan blijft die kolom leeg voor al zijn dossiers. Dat is geen ontbrekende informatie.

!!! tip "Waarvoor intrekken dient"
    Meestal voor een verkeerd gekozen periode, of wanneer u merkt dat er nog een commissieschema ontbrak. Trek in, vul aan, en maak de ronde opnieuw aan.

## Per maand of per kwartaal

Standaard verzamelt een ronde één maand. Rekent uw kantoor per kwartaal af, dan verzamelt een ronde drie maanden tegelijk en kiest u bij het aanmaken een kwartaal in plaats van een maand. Die keuze geldt voor uw hele kantoor en stelt u in bij [Commissie-instellingen](../beheer/commissie-instellingen.md), onder Platformbeheer.
