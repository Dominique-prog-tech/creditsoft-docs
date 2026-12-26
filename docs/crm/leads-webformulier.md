# Leads vanaf uw website

<!-- Bewust GEEN afbeelding. Deze pagina beschrijft een koppeling, geen scherm: wat de makelaar ziet is de
     gewone leadlijst, en die staat al op leads-lijst.png. Een schermafdruk van een contactformulier toont
     bovendien de website van een klant, of een verzonnen site die niets bewijst. -->

Het contactformulier van uw website kan zijn inzendingen rechtstreeks in CreditSoft zetten. Wie het formulier invult, staat binnen de minuut in uw [leadlijst](leads.md) — zonder dat iemand een mailbox moet uitpluizen of iets moet overtypen.

!!! info "Dit wordt per kantoor aangezet"
    De koppeling werkt niet vanzelf: er is een **websitesleutel** voor nodig, en die vraagt u aan bij ADM-Concept. Zolang die er niet is, verandert er niets aan hoe uw formulier vandaag werkt.

## Hoe het werkt

1. Een bezoeker vult het contactformulier op uw website in.
2. Het formulier stuurt die vraag door, met uw websitesleutel erbij.
3. CreditSoft maakt er een lead van, in uw eigen omgeving.

De lead draagt het tijdstip waarop de **bezoeker** het formulier indiende — niet het moment waarop CreditSoft hem oppikte. De kolom *Wacht al* klopt dus vanaf de eerste seconde.

## De websitesleutel

De sleutel is wat uw formulier herkenbaar maakt. Twee dingen om te weten:

**U vraagt er één per formulier aan.** Hebt u een contactformulier op uw hoofdsite én een aparte campagnepagina, vraag dan twee sleutels. Elke sleutel krijgt een naam — bijvoorbeeld *contactformulier hoofdsite* en *campagne najaar* — en die naam wordt de **bron** van elke lead die er binnenkomt.

**Daardoor klopt uw bronrapportering.** In de leadlijst ziet u per lead uit welk formulier hij kwam, en dus welk kanaal u klanten oplevert. Dat werkt alleen omdat de bron uit de sleutel komt en niet uit wat het formulier meestuurt: zo kan een verkeerd ingestelde pagina uw cijfers niet vertekenen.

Een sleutel kan **ingetrokken** worden zonder de andere te raken. Een campagne stopzetten laat uw hoofdsite dus met rust.

## Voor de bouwer van uw website

De technische beschrijving — waar het formulier naartoe post, welke velden meekunnen, hoe de sleutel meegegeven wordt — staat op één plaats en wordt daar bijgehouden:

**[platform.digitalcloud.be/docs/leads-contactformulier](https://platform.digitalcloud.be/docs/leads-contactformulier){ target=_blank }**

Stuur die **link** door aan uw webbouwer, en niet een kopie van de tekst. Een doorgestuurd document veroudert stil in een mailbox; de pagina toont altijd wat er nú geldt.

De **websitesleutel** geeft u apart mee. Die hoort niet in een e-mail met de rest van de uitleg te staan.

## Wie krijgt er bericht?

Standaard: **niemand**. De leads komen gewoon in de lijst terecht, en wie die elke ochtend opent, heeft niets meer nodig.

Wilt u wél een mail zodra er iemand aanklopt, dan stelt u dat in bij **Platformbeheer → Communicatie → Leadmeldingen**. Vul daar één of meer e-mailadressen in, gescheiden door een puntkomma.

!!! tip "Een gedeelde bus is vaak beter dan één persoon"
    `info@kantoor.be` blijft werken wanneer iemand met verlof is. Eén naam in dat veld betekent dat er twee weken lang niemand kijkt.

**Wat er in dat bericht staat** — wie het is, wat hij vroeg, via welk formulier hij binnenkwam, en een link die de lead meteen opent — past u aan bij de [mailsjablonen](../administration/mail-templates.md). Zoek daar het sjabloon *Nieuwe lead binnengekomen*.

Op datzelfde scherm stelt u ook het **dagelijkse bericht** in over leads die blijven liggen — zie [Het dagelijkse bericht](leads.md#het-dagelijkse-bericht) — en zet u de **maandelijkse opvolgmail** aan leads aan — zie [Maandelijks opvolgen](leads.md#maandelijks-opvolgen).

U kiest er ook **binnen hoeveel uur** u een lead wilt contacteren. Die termijn, standaard 24 uur, gebruikt de kaart
[Van lead tot akte](../getting-started/dashboard.md#van-lead-tot-akte) op het dashboard.

Twee dingen die bewust zo werken:

- **Geeft een aanbrenger een klant door** via het [aanbrengersportaal](../portaal/aangebracht.md) of de mobiele app, dan krijgt u hetzelfde bericht. Als bron staat er dan *Aanbrengersportaal* of *Mobiele app*.
- **Voegt u zelf een lead toe** in het scherm, dan volgt er géén mail. U staat er op dat moment al naar te kijken, en een melding over iets wat u net zelf deed, leert u meldingen wegklikken.
- **Stelt dezelfde persoon een tweede vraag**, dan krijgt u wél bericht, maar met de vermelding dat ze bij een bestaande lead gezet is. Anders zou u een nieuwe rij zoeken die er niet is.

**De prospect zelf** kan ook meteen een antwoord krijgen: zie [Nieuwe leads automatisch opvolgen](leads.md#nieuwe-leads-automatisch-opvolgen).

## Wat er in de lead terechtkomt

| Op de leadfiche | Waar het vandaan komt |
|---|---|
| **Naam** | het naam-veld van uw formulier, ongesplitst |
| **Bedrijf**, **E-mail**, **Telefoon** | de overeenkomstige velden |
| **Vraag** | het onderwerp, het bericht, en alle overige velden van uw formulier |
| **Bron** | de naam van de websitesleutel |
| **Herkomst** | de pagina waarop het formulier stond |
| **UTM-bron**, **UTM-medium**, **UTM-campagne** | de velden `utm_source`, `utm_medium` en `utm_campaign` van uw formulier, of anders dezelfde labels in het adres van de pagina |

!!! tip "Uw eigen formuliervelden gaan niet verloren"
    Vraagt uw formulier bijvoorbeeld naar het aantal m² of naar hoe iemand u gevonden heeft, dan komen die antwoorden mee onderaan het veld *Vraag*. U hoeft uw formulier dus niet aan te passen aan CreditSoft.

## Campagnes opvolgen met UTM-labels

Wie advertenties of nieuwsbrieven verstuurt, zet vaak **UTM-labels** in de link: `?utm_source=google&utm_medium=cpc&utm_campaign=herfinanciering`. CreditSoft leest die labels en zet ze in drie eigen velden op de lead: **UTM-bron**, **UTM-medium** en **UTM-campagne**.

- **Ze komen op twee manieren binnen.** Stuurt uw formulier ze mee als velden, dan gelden die. Zo niet, dan leest CreditSoft ze uit het adres van de pagina waarop het formulier stond.
- **In de leadlijst** staan ze als kolom klaar, maar verborgen. Haal ze erbij met **Kolommen kiezen**, of filter erop met **Uitgebreid filteren**: zo ziet u hoeveel leads één campagne opleverde.
- **Op de leadfiche** staan ze in het blok *De vraag*, enkel wanneer er iets ingevuld is. Ze zijn niet bewerkbaar: ze zeggen wat er binnenkwam.
- **Vult dezelfde persoon later opnieuw in** via een andere campagne, dan blijven de labels van de **eerste** aanmelding staan. Die campagne bracht de klant binnen.

De **bron** blijft de naam van uw websitesleutel. De UTM-labels komen erbij, ze vervangen de bron niet.

## Dezelfde persoon die twee keer invult

Dat blijft **één lead**. CreditSoft herkent hem aan zijn e-mailadres of telefoonnummer en hangt de nieuwe vraag onder de bestaande, met de datum erbij — precies zoals bij een lead die u zelf toevoegt. Zie [Leads](leads.md#een-lead-toevoegen).

Ook een dubbele verzending van het formulier zelf — iemand die twee keer op *Verzenden* klikt — levert maar één lead op.

## Als er niets binnenkomt

Op **Platformbeheer → Communicatie → Leadmeldingen** staat bovenaan de kaart **Uw websiteformulier**: wanneer de laatste lead van uw website binnenkwam en uit welk formulier, en hoeveel leads elk formulier de laatste 90 dagen aanleverde. Kwam er nog nooit een lead van uw website, dan zegt de kaart dat, met een link naar deze pagina en naar de uitleg voor uw webbouwer. De kaart ziet enkel wat er binnenkwam: of uw formulier al gekoppeld is, ziet ze niet.

- **Is de sleutel al aangevraagd en ingesteld?** Zolang die er niet is, komt er niets door.
- **Post het formulier naar het juiste adres?** Dat staat op de pagina voor uw webbouwer.
- **Kijk in de leadlijst op *Alle statussen*.** Een lead van iemand die al klant is, kan bij een bestaande lead gezet zijn in plaats van als nieuwe rij te verschijnen.

Komt u er niet uit, neem dan contact op met ADM-Concept: aan onze kant is zichtbaar of uw formulier iets ingestuurd heeft en wat ermee gebeurd is.
