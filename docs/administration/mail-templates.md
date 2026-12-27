---
search:
  boost: 2
---
# Mailsjablonen

<p class="trefwoorden" hidden>mailtemplate mailtemplates template</p>

Op het scherm **Mailsjablonen** past u de tekst van uw uitgaande e-mails aan. De sjablonen zijn **vast** — u kiest er één uit de lijst en past hem aan; u maakt hier zelf geen nieuwe aan en verwijdert er geen (zo blijft elk sjabloon gekoppeld aan zijn rol). Elk sjabloon is **tweetalig** (NL/FR).

De teksten van uw [mails per moment](../beheer/mail-momenten.md) staan ook in de lijst, als *Bij een moment (status of moment): titel*, bijvoorbeeld *Bij een moment (De verjaardag van de akte): …*. Een nieuwe zulke tekst maakt u bij *Mails per moment*.

![Het scherm Mailsjablonen in CreditSoft: bovenaan de keuze van het sjabloon en de afzender, daaronder links de tabbladen Nederlands en Frans met het onderwerp en een tekstverwerker voor de inhoud, en rechts een voorbeeld van de mail.](../images/mailsjablonen.png "Een mailsjabloon bewerken, met het voorbeeld ernaast"){ .volle-breedte }

## Het scherm openen

Klik in de zijbalk op **Platformbeheer** en daarna op de tegel **Mailsjablonen** (onder *Communicatie*). Bovenaan brengt de link **← Terug naar platformbeheer** u terug naar het overzicht.

## Een sjabloon kiezen

Kies bovenaan bij **Sjabloon** welk sjabloon u wilt aanpassen. Elk sjabloon hoort bij één soort mail:

| Sjabloon | Wanneer CreditSoft het gebruikt |
|---|---|
| **Algemeen** | Een mail die u zelf opstelt, los van een specifieke handeling |
| **Ongeldige documenten (klantenportaal)** | U keurt een stuk af dat uw klant aanleverde |
| **Uitnodiging klantenportaal** | U nodigt een klant uit om zijn stukken aan te leveren |
| **Herinnering ontbrekende stukken (klantenportaal)** | Er ontbreken nog stukken, en de herinnering vertrekt |
| **Bevestiging afspraak** | U bevestigt een afspraak |
| **Commissieborderel** | U mailt een [borderel](../credit-management/commission-statements.md) naar de aanbrenger |
| **Nieuwe lead binnengekomen** | Er komt een lead binnen via uw website, het aanbrengersportaal of de mobiele app — deze mail gaat naar uw kantoor |
| **Verlofaanvraag om te beoordelen** | Een medewerker vraagt verlof of opleiding aan. Deze mail gaat naar wie verlof beheert |
| **Dagelijks leadoverzicht** | Het overzicht van de leads die aandacht vragen — ook naar uw kantoor |
| **Factuur of creditnota** | U mailt een [factuur of creditnota](../facturatie/facturen.md#mailen) naar uw klant |

Het sjabloon *Factuur of creditnota* heeft eigen variabelen, zoals `{{invoice.number}}`, `{{invoice.amount}}` en `{{invoice.payment}}` — de betaalzin met de vervaldag, uw rekeningnummer en de mededeling. Bij een creditnota blijft die betaalzin leeg, zodat één tekst voor beide werkt.

## Variabelen

Een sjabloon kan **variabelen** bevatten die bij het versturen automatisch ingevuld worden, bijvoorbeeld `{{company.name}}` of `{{employee.firstname}}`. Het **variabelen-palet** toont enkel de variabelen die bij de gekozen soort mail echt ingevuld worden: **sleep** een variabele naar het onderwerp of de body, of **klik** erop om ze te kopiëren. Het **Voorbeeld** rechts toont het sjabloon met voorbeeldwaarden, zodat u meteen ziet hoe het eruitziet.

De ingevulde gegevens volgen de taal van de ontvanger: een Franstalige klant leest ook de datums, de bedragen, de status en de aanspreking in het Frans. Heeft de ontvanger geen documenttaal, dan telt de taal van uw kantoor.

Staat er in uw tekst een variabele die bij die soort mail leeg blijft, dan zegt het scherm welke. Vervang ze door een uit het palet, of haal ze weg.

### Telefoon en e-mail van de medewerker op één regel

Voor een handtekening is er `{{employee.contact}}`: de telefoon en het e-mailadres van de medewerker op één regel,
bijvoorbeeld *T: 02 123 45 68 · E: jan.janssens@voorbeeld.be*. Er staat enkel in wat ingevuld is: heeft de medewerker
geen telefoonnummer, dan staat er enkel het e-mailadres, zonder een lege *T:*. Het standaardsjabloon *Algemeen*
gebruikt deze variabele in de handtekening.

Staat er in een sjabloon `T: {{employee.phone}} · E: {{employee.email}}`, dan blijft bij een lege telefoon of een
leeg e-mailadres de *T:* of *E:* alleen staan. Vervang die regel door `{{employee.contact}}` om dat te vermijden.

## Aanpassen

- **Afzender** — kies (optioneel) welk verzendadres als afzender gebruikt wordt. Leeg = het standaardadres.
- **Onderwerp** en **Body** — per taal (tabbladen **Nederlands** / **Frans**). De body is een opgemaakte HTML-tekst.
- **Bijlagen** — voeg per taal één of meer bestanden toe die met de mail meegaan. *(Bijlagen kunt u pas toevoegen nadat u het sjabloon een eerste keer hebt opgeslagen.)*

Klik op **Bewaren**.
