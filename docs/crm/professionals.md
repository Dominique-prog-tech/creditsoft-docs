---
search:
  boost: 2
---
# Professionals

<p class="trefwoorden" hidden>notaris notarissen schatter</p>

De professionals zijn de externe partijen waarmee uw kantoor samenwerkt: **notarissen, boekhouders, schatters en makelaarskantoren** — samengebracht in één lijst met een **type**. U verwijst ernaar vanuit een kredietdossier (bv. de schatter of de notaris).

## Het scherm openen

Klik in de zijbalk op **Professionals**.

## De lijst

![Het scherm Professionals in CreditSoft: een lijst van externe partijen met kolommen voor naam, type, gemeente, telefoon en e-mail, met bovenaan de typefilter en de knoppen Nieuwe professional en Exporteren en een zoekveld.](../images/professionals-lijst.png "Overzicht van de professionals waarmee het kantoor samenwerkt")

De tabel toont per professional: **naam**, **type**, **gemeente**, **telefoon** en **e-mail**.

- **Filter op type** — bovenaan kiest u *Alle types* of één type (notaris, boekhouder, schatter, makelaarskantoor).
- **Zoeken** — gebruik het zoekveld om in alle kolommen tegelijk te zoeken.
- **Kolommen kiezen** — toon of verberg kolommen; uw keuze wordt onthouden.
- **Exporteren** — exporteer de lijst naar Excel of CSV.
- **Nieuw / bewerken** — klik op **Nieuwe professional**, of **dubbelklik** een rij om de fiche te openen.
- **In een nieuw tabblad** — met **Ctrl-klik** (Cmd op een Mac), het muiswiel of het **pijltje** vooraan de rij; de lijst blijft staan. Zie [Werken met lijsten](../getting-started/lijsten.md#in-een-nieuw-tabblad).
- **Verwijderen** — een professional wordt **gearchiveerd** (soft-delete), niet definitief gewist; hij verdwijnt uit de lijst maar blijft bewaard.

### Journaal

Rechts op het scherm zit de lade **Journaal**. Selecteer een professional en klap ze open: daar staat wat er rond
die fiche gebeurt — [taken](../journaal/taken.md), [notities](../journaal/notities.md), [bijlagen](../journaal/bijlagen.md),
[mailverkeer](../journaal/mailverkeer.md) en het [logboek](../journaal/logboek.md) van de wijzigingen.

Opent u de fiche, dan vindt u dezelfde onderdelen onder het tabblad **Journaal** — u hoeft dus niet
terug naar de lijst om ze te raadplegen. Lade en fiche tonen hetzelfde en werken op elk scherm gelijk;
[Het journaal](../journaal/overzicht.md) legt uit hoe.

## De fiche van een professional

**Nieuwe professional** en een dubbelklik openen allebei de **fiche als een volledige pagina**. Bovenaan staat een
terugkeerknop naar de lijst, met daarnaast het type en de naam.

![De fiche van makelaarskantoor Baken Immo Aalst over de volle pagina: het blok Algemeen met type, naam, adres Beukenlaan 50 in 1000 Brussel, telefoon en e-mail, het btw-nummer met de knop Ophalen en de documenttaal op Frans, daaronder het blok Facturatie en het brede blok Opmerkingen, met onderaan de knoppen Bewaren, Annuleren en Verwijderen.](../images/professionals-fiche.png "De volledige fiche van een professional, met de algemene gegevens, de facturatiecontactgegevens en de opmerkingen"){ .volle-breedte }

De fiche bestaat uit drie blokken, met onderaan een knoppenbalk die in beeld blijft.

### Algemeen

- **Type** (verplicht) — notaris, boekhouder, schatter of makelaarskantoor. Het type bepaalt onder welke soort de partij in de lijst valt en waar u ze terugvindt met de filter.
- **Naam** (verplicht)
- **Adres** — straat, huisnummer, bus, postcode, gemeente, land.
- **Contact** — telefoon, kantoortelefoon, e-mail, website.
- **Btw-nummer** met de knop **Ophalen** — zie hieronder.
- **Bankrekening** en **intern nummer**.
- **Documenttaal** (verplicht) — de taal waarin u met deze partij correspondeert (Nederlands of Frans). Ze bepaalt in welke taal de mailsjablonen en documenten voor deze partij worden opgemaakt.

!!! info "Btw-nummer en bankrekening worden nagekeken"
    Een Belgisch btw-nummer moet kloppen: tien cijfers met het juiste controlegetal, met of zonder *BE*, *BTW*
    of *TVA* ervoor. Een buitenlands nummer begint met een bestaande landcode, zoals *NL* of *FR*. De
    bankrekening moet een geldige IBAN zijn. Een fout getypt nummer wordt geweigerd met een melding, en de fiche
    wordt niet bewaard. Een nummer dat er al stond en dat u niet wijzigt, houdt het bewaren niet tegen.

!!! tip "Gegevens ophalen via het btw-nummer"
    Vul het **btw-nummer** in en klik op **Ophalen**. CreditSoft haalt de onderneming op uit de Kruispuntbank
    van Ondernemingen (KBO) en vult **naam en adres** automatisch in. Niet gevonden? Dan verschijnt een melding
    en vult u de gegevens zelf aan.

!!! tip "Postcode en gemeente"
    Typ in het veld **Postcode**: de keuzelijst toont zowel de postcode als de gemeente, dus u kunt op
    beide zoeken — ook op *Gent* of *Liège*. Kiest u een postcode, dan wordt de **gemeente altijd mee
    ingevuld**, ook als er al iets stond. Maakt u de gemeente leeg — met het kruisje, of met **Backspace**
    op de geselecteerde tekst — dan wordt de postcode mee leeggemaakt.

    Bij een **buitenlands adres**, met een ander land dan België, is de postcode een gewoon tekstvak: u typt ze
    zoals ze is (bijvoorbeeld *8121 DM*).

### Facturatie

Een apart **facturatiecontact** en **facturatie-e-mailadres**, bij het adres uit het blok *Algemeen*.

### Opmerkingen

Onderaan staat een breed veld **Opmerkingen** over de volle breedte van de fiche, voor vrije notities over
deze partij.

## Bewaren

De knoppenbalk onderaan blijft in beeld terwijl u door de fiche scrolt:

- **Bewaren** — bewaart de professional.
- **Annuleren** — keert terug naar de lijst zonder te bewaren. Hebt u iets gewijzigd, dan vraagt CreditSoft eerst of u wilt blijven.
- **Verwijderen** — archiveert de professional (rechts in de balk).

Bij het opslaan worden **ontbrekende verplichte velden** (type, naam, documenttaal) en een **ongeldig
e-mailadres** gemeld. Het e-mailadres wordt gecontroleerd zolang er iets in het veld staat, ook als u het niet
zelf hebt gewijzigd. **Telefoonnummers worden opgemaakt** in de officiële notatie: typt u `09/3724829`, dan
staat er na het bewaren `09 372 48 29`.

!!! warning "Dezelfde naam bestaat al"
    Staat er al een partij **van hetzelfde type** met dezelfde naam in de lijst, dan vraagt CreditSoft of u
    toch wil bewaren. Dat is een waarschuwing, geen blokkade: twee kantoren mogen dezelfde naam dragen. Wat ze
    tegenhoudt is de tikfout waarbij u een tweede keer aanmaakt wat er al staat.

    Dezelfde naam onder een **ander** type is geen dubbel. Eén bureau kan zowel schatter als makelaarskantoor
    zijn; dat zijn twee rollen van dezelfde partij.
