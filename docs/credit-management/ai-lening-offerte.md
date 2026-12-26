# Een lening of een offerte laten lezen door AI

Een aanvrager stuurt een document over een lening die nog loopt, of de bank stuurt haar offerte. CreditSoft kan ook die twee laten lezen door AI, op dezelfde manier als een [loonfiche](ai-loonfiche.md). U krijgt een voorstel, kijkt elk veld na en kiest zelf wat u overneemt. Zonder uw klik op **Overnemen** wordt er niets bewaard.

Wat uw kantoor hiervoor aanzet in ADM One, welke bestanden lukken en wat er met de gegevens gebeurt, staat op de pagina [Een loonfiche laten lezen door AI](ai-loonfiche.md). Dat geldt hier net zo.

## Het bestand laten lezen

1. Open het stuk vanuit het [kredietdossier](credit-files.md), op het tabblad **Gevraagd**, of in [Te valideren documenten](document-validation.md).
2. Naast het bestand staan de knoppen **Lezen als loonfiche**, **als lening** en **als offerte**. Klik op de soort die bij het document past.
3. Na enkele seconden verschijnt het voorstel onder de bestanden.

**als lening** en **als offerte** staan er enkel bij een stuk van een dossier. Op de relatiefiche staan ze niet: leningen en contracten horen bij een dossier.

Elke klik is één lezing op het AI-abonnement van uw kantoor. Laat u hetzelfde bestand daarna als iets anders lezen, dan verdwijnt het vorige voorstel.

## Een lopende lening

Denk aan een saldobevestiging, een aflossingstabel of een jaaroverzicht van de bank. Staan er meerdere leningen in één bestand, dan krijgt u er één blok per lening.

**Voor wie**: CreditSoft zoekt de aanvrager op de naam in het document. Staan er twee kredietnemers op die allebei aanvrager zijn, dan kiest u zelf bij wie de lening komt. Zo telt ze maar één keer mee.

Naast elke lening kiest u wat ermee gebeurt:

- **Nieuwe lening toevoegen**: er komt een regel bij op het tabblad **Leningen en lasten**. Dit staat vooraf gekozen als de aanvrager nog geen lening heeft die dezelfde kan zijn.
- **Bijwerken**: een bestaande lening krijgt de aangevinkte velden. Dit staat vooraf gekozen als het contractnummer hetzelfde is. Spaties en streepjes tellen niet mee.
- **Niets doen**, met **kies** ernaast: er staat al een lening zonder contractnummer, of er was geen nummer te lezen. Het kan dus dezelfde lening zijn. Kijk na en kies zelf.

Deze velden kunnen in het voorstel staan: soort, kredietmaatschappij, contractnummer, bedrag, saldo, aflossing per maand, rentevoet, looptijd, begindatum en einddatum. Bij het saldo staat de datum waarop het gold. Die datum wordt getoond, niet bewaard.

Noemt het document de soort krediet niet, dan kiest u ze zelf voor u een nieuwe lening overneemt.

**Overnemen**, **Valt weg**, de regelmatigheid en de wederbeleggingsvergoeding vult u zelf in op het tabblad **Leningen en lasten**.

## Een offerte van de bank

Een offerte vult een **contract aan dat al in het dossier staat**. Ze maakt nooit een contract aan, en ze wijzigt nooit het **product**: dat kiest u zelf, want het bepaalt de commissie. Heeft het dossier nog geen contract, dan zegt het blok dat. Voeg het contract toe en laat de offerte opnieuw lezen.

- **Op het dossier** staat de **uiterste datum aanbod**, als die datum in de offerte staat. Een termijn in dagen rekent CreditSoft niet om.
- Per **kredietdeel** staat het contract waar het bij hoort. CreditSoft kiest dat enkel als de bank bij uw kredietinstellingen staat en er geen twijfel is: één kredietdeel en één contract, of een bedrag dat maar één keer voorkomt. Anders staat er *Kies het contract…*

Deze velden kunnen in het voorstel staan: kredietinstelling, voorlopig dossiernummer (de referentie van de bank), bedrag, looptijd, rentevoet, maandlast en variabiliteit. Een veld dat niet bij de soort van het product hoort, ziet u niet.

Een veld dat **vergrendeld** is op het contract, blijft zoals het is. Na **Overnemen** zegt het blok welk veld dat was.

## Wat staat er aangevinkt?

Hetzelfde als bij een loonfiche: enkel een veld dat in CreditSoft nog **leeg** is. Een veld met een andere waarde krijgt **wijkt af** en is nooit aangevinkt. Wijzigde iemand anders een veld nadat u het bestand liet lezen, dan wordt het niet overschreven.

## Wat het blok kan melden

| Melding | Wat het betekent | Wat u doet |
|---|---|---|
| *Dit lijkt geen document over een lopende lening.* of *Dit lijkt geen offerte van een bank.* | De AI herkende een ander soort document | Kies de juiste knop. Staat er toch een voorstel, kijk het dan extra goed na |
| *Nr. …: een lening met dit contractnummer staat al bij …* | De lening staat al bij een andere aanvrager van dit dossier | Niets, of pas ze aan bij die aanvrager. Zo telt ze maar één keer mee |
| *… stond er, maar was niet te lezen.* | Er stond iets, maar geen bruikbaar bedrag, geen datum, of een looptijd zonder "maanden" of "jaar" | Vul het veld zelf in |
| *… staat niet bij uw kredietinstellingen.* | De naam van de bank komt niet voor in uw lijst | Kies zelf het contract |
| *Variabiliteit … staat niet in uw keuzelijst.* | De formule van de bank komt niet of meer dan één keer voor | Kies ze zelf op het contract |
| *Het saldo is hoger dan het oorspronkelijke bedrag.* | Een van de twee bedragen kan verkeerd gelezen zijn | Vergelijk met het document |
| *De gelezen einddatum ligt vóór de begindatum.* | Geen van beide datums wordt voorgesteld | Vul ze zelf in |

## Veelgemaakte fouten

!!! warning "Dezelfde lening twee keer"
    Staat er **kies** naast een lening, kijk dan eerst op het tabblad **Leningen en lasten** of ze er al staat. Kies in dat geval **Bijwerken** en niet **Nieuwe lening toevoegen**.

!!! warning "Een offerte is nog geen getekend contract"
    Het definitieve contractnummer en de status wijzigen niet door een offerte over te nemen. Die vult u in als de bank ze bevestigt.

## Zie ook

- [Een loonfiche laten lezen door AI](ai-loonfiche.md)
- [Te valideren documenten](document-validation.md)
- [Kredietdossiers](credit-files.md)
