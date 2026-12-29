# Kredietinstellingen

De kredietinstellingen zijn de **banken en kredietverstrekkers** waarmee uw kantoor samenwerkt — de geldschieters waar u kredietdossiers bij plaatst. Op dit scherm beheert u hun gegevens en de **standaard commissieregeling** per instelling.

## Het scherm openen

Klik in de zijbalk op **Kredietinstellingen**.

## De lijst

![Het scherm Kredietinstellingen in CreditSoft: een lijst van banken en kredietverstrekkers met kolommen voor naam, gemeente, telefoon, e-mail en website, met bovenaan de knoppen Nieuwe instelling en Exporteren en een zoekveld.](../images/kredietinstellingen-lijst.png "Overzicht van de kredietinstellingen waarmee het kantoor samenwerkt")

De tabel toont per instelling: **naam**, **gemeente**, **telefoon**, **e-mail** en **website**.

- **Zoeken** — gebruik het zoekveld om in alle kolommen tegelijk te zoeken.
- **Kolommen kiezen** — toon of verberg kolommen; uw keuze wordt onthouden.
- **Exporteren** — exporteer de lijst naar Excel of CSV.
- **Nieuw / bewerken** — klik op **Nieuwe instelling**, of **dubbelklik** een rij om de fiche te openen.
- **In een nieuw tabblad** — met **Ctrl-klik** (Cmd op een Mac), het muiswiel of het **pijltje** vooraan de rij; de lijst blijft staan. Zie [Werken met lijsten](../getting-started/lijsten.md#in-een-nieuw-tabblad).
- **Verwijderen** — een instelling wordt **gearchiveerd** (soft-delete), niet definitief gewist; ze verdwijnt uit de lijst maar blijft bewaard. De vraag zegt vooraf op hoeveel kredieten ze staat; daar blijft haar naam staan.

### Journaal

Rechts op het scherm zit de lade **Journaal**. Selecteer een instelling en klap ze open: daar staat wat er rond
die fiche gebeurt — [taken](../journaal/taken.md), [notities](../journaal/notities.md), [bijlagen](../journaal/bijlagen.md),
[mailverkeer](../journaal/mailverkeer.md) en het [logboek](../journaal/logboek.md) van de wijzigingen.

Opent u de fiche, dan vindt u dezelfde onderdelen onder het tabblad **Journaal** — u hoeft dus niet
terug naar de lijst om ze te raadplegen. Lade en fiche tonen hetzelfde en werken op elk scherm gelijk;
[Het journaal](../journaal/overzicht.md) legt uit hoe.

## De fiche van een instelling

**Nieuwe instelling** en een dubbelklik openen allebei de **fiche als een volledige pagina**. Bovenaan staat een
terugkeerknop naar de lijst, met daarnaast de naam van de instelling.

![De fiche van kredietinstelling Demetris over de volle pagina: bovenaan het blok Algemene informatie met naam, adres, contactgegevens en documenttaal, daaronder het blok Standaard commissionering met een percentage direct van 50 % en een gespreide betaling over 24 maanden, onderaan het brede blok Opmerkingen en een balk met de knoppen Bewaren, Annuleren en Verwijderen.](../images/kredietinstellingen-fiche.png "De volledige fiche van een kredietinstelling, met algemene gegevens, commissionering en opmerkingen"){ .volle-breedte }

De fiche bestaat uit drie blokken, met onderaan een knoppenbalk die in beeld blijft.

### Algemene informatie

- **Naam** (verplicht)
- **Adres** — straat, huisnummer, bus, postcode, gemeente, land.
- **Contact** — telefoon, e-mail, website
- **Documenttaal** (verplicht) — de taal waarin u met deze instelling correspondeert (Nederlands of Frans). Ze bepaalt in welke taal de mailsjablonen en documenten voor deze instelling worden opgemaakt.
- **Logo** — laad een afbeelding op; ze verschijnt onder meer op afdrukken.

!!! tip "Postcode en gemeente"
    Typ in het veld **Postcode**: de keuzelijst toont zowel de postcode als de gemeente, dus u kunt op
    beide zoeken — ook op *Gent* of *Liège*. Kiest u een postcode, dan wordt de **gemeente altijd mee
    ingevuld**, ook als er al iets stond. Maakt u de gemeente leeg — met het kruisje, of met **Backspace**
    op de geselecteerde tekst — dan wordt de postcode mee leeggemaakt. Zo blijven de twee velden altijd
    bij elkaar horen.

    Bij een **buitenlands adres**, met een ander land dan België, is de postcode een gewoon tekstvak: u typt ze
    zoals ze is (bijvoorbeeld *8121 DM*).

### Standaard commissionering

Hier legt u de **standaard commissieregeling** vast die voor deze kredietverstrekker geldt. U kiest **maximaal één** van beide types (ze sluiten elkaar uit):

- **Percentage direct** — het percentage dat direct wordt uitgekeerd.
- **Gespreide betaling** — de commissie wordt gespreid over een **aantal maanden**.
- **Geplande betalingen** — u geeft een lijst op (tot 24 regels) met per regel een **maand** en een **percentage** van de totale commissie.

Percentages voert u in van **0 tot 100** met twee decimalen; ze worden getoond met een %-teken (bv. *1,50 %*).

Onder de lijst met geplande betalingen ziet u een **lopend totaal**: *Totaal: 75 % van 100 %*. Zodra u op 100 % staat, kleurt het groen.

!!! warning "Wat CreditSoft controleert bij het opslaan"
    - **Eén type tegelijk** — er kan slechts **0 of 1** type van commissionering gekozen worden. Kiest u zowel *Gespreide betaling* als *Geplande betalingen*, dan zegt de melding bovenaan de fiche dat u er één moet kiezen, en wordt er niet bewaard.
    - **Aantal maanden** — vinkt u *Gespreide betaling* aan, dan moet het **aantal maanden** ingevuld zijn.
    - **Samen 100 %** — bij *Geplande betalingen* moeten het **percentage direct** en alle geplande percentages **samen exact 100 %** vormen. De melding bovenaan de fiche zegt het, en onder de lijst staat het lopende totaal, bijvoorbeeld *Totaal: 75 % van 100 %*, zodat u ziet hoeveel er ontbreekt.

### Opmerkingen

Onderaan staat een breed veld **Opmerkingen** over de volle breedte van de fiche, voor vrije notities over deze
instelling.

## Bewaren

De knoppenbalk onderaan blijft in beeld terwijl u door de fiche scrolt:

- **Bewaren** — bewaart de instelling.
- **Annuleren** — keert terug naar de lijst zonder te bewaren. Hebt u iets gewijzigd, dan vraagt CreditSoft eerst of u wilt blijven.
- **Verwijderen** — archiveert de instelling (rechts in de balk).

**Ontbrekende verplichte velden** (naam, documenttaal), een **ongeldig e-mailadres of telefoonnummer** en een
ongeldige commissiekeuze staan samen in de melding bovenaan de fiche, en er wordt pas bewaard als ze in orde zijn. Het e-mailadres wordt gecontroleerd zolang er iets in het veld staat, ook
als u het niet zelf hebt gewijzigd.
