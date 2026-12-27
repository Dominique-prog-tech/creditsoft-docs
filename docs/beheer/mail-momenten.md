# Mails per moment

Op dit scherm bepaalt u welke mail uw klant, de **aanbrenger**, de **notaris**, de **schatter** of het **immokantoor** krijgt wanneer een **contract** of het **dossier** een bepaalde status krijgt — bijvoorbeeld een bericht dat de aanvraag ingediend is, of dat het aanbod beschikbaar is —, wanneer de **datum akte** ingevuld wordt, wanneer een **partij aangesteld** wordt, wanneer een **uiterste datum** nadert, tijdens de looptijd van het krediet: vóór een **renteherziening** en op de **verjaardag van de akte**, **enkele weken na de akte**, of wanneer u een **commissieschema stopzet** of **commissie terugvordert**.

![Het scherm Mails per moment: een lijst met per moment de kolommen Wanneer, Status, Naar, Tekst en Hoe, met bijvoorbeeld Een contract krijgt de status Ingediend, naar De aanvragers, op Voorstellen.](../images/mail-momenten.png "De mails per moment van uw kantoor")

## Het scherm openen

Klik in de zijbalk op **Platformbeheer** en daarna op de tegel **Mails per moment** (onder *Communicatie*).

## Een moment instellen

Met **Nieuw moment** — of een dubbelklik op een bestaand moment — opent het venster.

![Het venster Moment wijzigen: de velden Wanneer (Een contract krijgt de status), Status (Aanbod getekend), Naar (De aanvragers) en Tekst, met de link Tekst aanpassen, en daaronder de keuze Hoe: Voorstellen of Automatisch.](../images/mail-momenten-venster.png "Wanneer, welke tekst en hoe")

| Veld | Waarvoor |
|---|---|
| **Wanneer** | *Een contract krijgt de status* of *Het dossier krijgt de status* — werkt uw kantoor met contractstatussen, dan kiest u de eerste. Of *De datum akte wordt ingevuld*: zie [De datum akte](#de-datum-akte). Of *Een partij wordt aangesteld*: zie [Bij een aanstelling](#bij-een-aanstelling). Of *De uiterste datum van het aanbod nadert* of *… van de akte nadert*: zie [Bij een uiterste datum](#bij-een-uiterste-datum). Of *Een aantal dagen na de akte*: zie [Enkele weken na de akte](#enkele-weken-na-de-akte). Of *De renteherziening van een contract nadert* of *De verjaardag van de akte*: zie [Tijdens de looptijd van het krediet](#tijdens-de-looptijd-van-het-krediet). Of *Een commissieschema wordt stopgezet* of *Commissie wordt teruggevorderd*: zie [Bij commissie](#bij-commissie). |
| **Status** | De status waarbij de mail vertrekt. |
| **Naar** | *De aanvragers* of *De aanbrenger* van het dossier: zie [Naar de aanbrenger](#naar-de-aanbrenger). Of *De notaris*, *De schatter* of *Het immokantoor*: zie [Naar een notaris, schatter of immokantoor](#naar-een-notaris-schatter-of-immokantoor). |
| **Tekst** | De mail zelf. Met *Nieuwe tekst* krijgt u een standaardtekst; met **Tekst aanpassen** past u die aan bij [Mailsjablonen](../administration/mail-templates.md). |
| **Verborgen kopie (BCC)** | Een adres dat elke mail van dit moment ongezien meekrijgt, bijvoorbeeld voor Trustpilot. Leeg = geen kopie. Zie [Een verborgen kopie, bijvoorbeeld voor Trustpilot](#een-verborgen-kopie-bijvoorbeeld-voor-trustpilot). |
| **Hoe** | **Voorstellen**: na *Bewaren* opent de mail, ingevuld, en u verstuurt ze zelf. **Automatisch**: de mail vertrekt meteen. |

**Voorstellen** is de veilige keuze: u ziet de mail eerst. Bij **Automatisch** vertrekt ze bij het bewaren, ook als u de status per vergissing aanklikte.

## Wat er gebeurt bij het bewaren

Bewaart u een contract of dossier en krijgt het daarbij een status waarvoor een moment bestaat, dan:

- gaat de mail naar wie bij **Naar** staat: **de aanvragers met een mailadres**, **de aanbrenger**, of een **partij** op het dossier;
- vertrekt ze **hoogstens één keer** per contract of dossier — zet u de status terug en daarna opnieuw, dan volgt er geen tweede;
- staat ze daarna bij het **mailverkeer** van het dossier.

Een dossier bewaren zonder zijn status te wijzigen, stuurt niets. Bij *Voorstellen* telt de mail pas als verstuurd wanneer u ze ook verstuurt: sluit u het venster, dan stelt een volgende wissel ze opnieuw voor.

## Een verborgen kopie, bijvoorbeeld voor Trustpilot

Bij **Verborgen kopie (BCC)** vult u een mailadres in dat elke mail van dit moment ongezien meekrijgt. Zo kan u een klant bijvoorbeeld laten uitnodigen voor een review: vul het persoonlijke uitnodigingsadres in dat Trustpilot uw kantoor geeft, en Trustpilot stuurt de klant zelf een uitnodiging.

- De ontvanger ziet de kopie niet. Het [mailverkeer](../journaal/mailverkeer.md) van het dossier toont ze wel, bij de ontvangers.
- Meerdere adressen scheidt u met een puntkomma. Een ongeldig adres weigert het venster bij *Bewaren*.
- Gaat het moment naar **de aanvragers**, dan krijgt met een kopie **elke aanvrager een eigen mail**, aangesproken op zijn eigen naam. Zonder kopie gaat er, zoals altijd, één mail naar alle aanvragers samen. Twee aanvragers met hetzelfde adres krijgen samen één mail.
- Bij **Voorstellen** opent het mailvenster dan één keer per aanvrager, met de kopie ingevuld. Wist u het veld, dan vertrekt die ene mail zonder kopie.
- Mislukt de mail aan één aanvrager, dan noemt de melding zijn adres. Wie de mail wel kreeg, krijgt bij een volgende wissel geen tweede.
- Bij *De renteherziening van een contract nadert*, *De verjaardag van de akte* en *Een aantal dagen na de akte* kan er geen kopie mee: die mails hebben een afmeldlink.

!!! warning "Privacy"
    Met de kopie gaan de naam en het mailadres van uw klant naar de dienst achter dat adres. Vermeld dat in uw privacyverklaring en maak er afspraken over met die dienst, bijvoorbeeld in een verwerkersovereenkomst.

## Naar de aanbrenger

Kies bij **Naar** *De aanbrenger* om de aanbrenger van het dossier op de hoogte te houden: bijvoorbeeld wanneer het dossier
ingediend is, of wanneer de datum akte gekend is.

- De aanbrenger krijgt de mail **enkel als op zijn fiche *Mails bij momenten* aangevinkt staat** (blok *Erkenning en status*,
  zie [Aanbrengers](../crm/contributors.md#erkenning-en-status)). Zo kiest u per aanbrenger wie deze berichten krijgt. Staat
  het vinkje uit, dan vertrekt er niets en verschijnt er ook geen melding.
- Staat het vinkje aan maar heeft de aanbrenger geen mailadres, dan meldt het scherm na *Bewaren* dat de mail niet kon vertrekken.
- De mail komt in de **documenttaal** van de aanbrenger. Is die niet ingevuld, dan in de taal van uw kantoor.
- Met *Nieuwe tekst* krijgt u een standaardtekst voor de aanbrenger: die noemt het dossier en de klant die hij aanbracht.

Wil u bij hetzelfde moment de klant én de aanbrenger een mail sturen, maak dan **twee momenten**: één naar de aanvragers en
één naar de aanbrenger, elk met een eigen tekst.

## Naar een notaris, schatter of immokantoor

Kies bij **Naar** *De notaris*, *De schatter* of *Het immokantoor* om een partij van het dossier te mailen, bijvoorbeeld de
notaris wanneer het aanbod beschikbaar is. Het gaat om de partijen op het tabblad
[Partijen](../credit-management/credit-files.md#partijen) van het dossier.

- De mail gaat naar de partij van die soort die **aangesteld** is. Staan er meerdere aangesteld, dan gaan ze samen in *Aan*. Is er
  geen enkele aangesteld, dan gaat ze naar alle partijen van die soort.
- Het adres is dat van de **contactpersoon** bij de partij, en anders dat op de fiche van de notaris, de schatter of het
  immokantoor.
- De mail komt in de **documenttaal** van die professional, met een neutrale aanhef. Is de documenttaal niet ingevuld, dan in de
  taal van uw kantoor.
- Staat er geen partij van die soort op het dossier, of heeft ze nergens een mailadres, dan meldt het scherm na *Bewaren* dat de
  mail niet kon vertrekken.
- Met *Nieuwe tekst* krijgt u een standaardtekst die het dossier, de klant en de status noemt.

## Bij een aanstelling

Kiest u bij **Wanneer** *Een partij wordt aangesteld*, dan kiest u ernaast **welke partij**: notaris, schatter of immokantoor. De
mail vertrekt wanneer iemand op het tabblad *Partijen* van het dossier het vinkje **Aangesteld** aanzet, ook bij een nieuwe partij
die meteen aangevinkt bewaard wordt.

- Kiest u bij **Naar** dezelfde soort, dan gaat de mail enkel naar de partij die net aangesteld werd. Zo vraagt u een schatting
  aan zodra u de schatter aanstelt: met *Nieuwe tekst* krijgt u daar een standaardtekst voor, met het adres van het pand.
- De mail vertrekt **hoogstens één keer per partij**. Zet u het vinkje uit en weer aan, dan volgt er geen tweede.
- Bij **Naar** kan u ook *De aanvragers* kiezen, om uw klant te laten weten dat de notaris of de schatter aangesteld is.

## De datum akte

Kiest u bij **Wanneer** *De datum akte wordt ingevuld*, dan vertrekt de mail wanneer iemand op het dossier het veld *Datum
akte* invult, met een datum van vandaag of later. Er is geen status te kiezen.

- Een datum die **verzet** wordt, stuurt geen nieuwe mail: het bericht dat de datum gekend is, ging al weg.
- Een datum **in het verleden** stuurt niets: dat is een akte die al verleden werd, geen nieuws.

## Bij een uiterste datum

Kiest u bij **Wanneer** *De uiterste datum van het aanbod nadert* of *De uiterste datum van de akte nadert*, dan vult u in hoeveel **dagen vooraf** de mail vertrekt (standaard 7). Het gaat om de velden *Uiterste datum aanbod* en *Uiterste datum akte* van het dossier.

![Het venster Moment wijzigen voor een uiterste datum: Wanneer staat op De uiterste datum van het aanbod nadert, met daarnaast Dagen vooraf 7; bij Hoe staat dat de mail automatisch vertrekt, elke ochtend om 6 uur.](../images/mail-momenten-termijn.png "Een mail enkele dagen vóór de uiterste datum")

Zo'n mail vertrekt altijd **automatisch**, elke ochtend om 6 uur, ook in het weekend en op een feestdag, want wachten kan te laat zijn:

- enkel bij een **lopend** dossier, en zolang de datum niet verstreken is;
- niet meer als de stap al gezet is: bij het aanbod als het getekend is (ondertekeningsdatum, *Getekend aanbod verzonden*, of de akte is verleden), bij de akte als die verleden is;
- **één keer per datum**: wordt de uiterste datum verlengd, dan volgt er voor de nieuwe datum één nieuwe mail.

## Bij commissie

Met *Een commissieschema wordt stopgezet* en *Commissie wordt teruggevorderd* verwittigt u het kantoor van wie de commissie is,
zonder er zelf een mail voor te schrijven. Het kantoor kan dan zijn eigen doorbetalingen aan zijn makelaars aanpassen.

- De mail gaat naar **de ontvanger van de commissie**: het kantoor of de makelaar die de commissie van dat schema krijgt, ook
  als het dossier op naam van iemand anders staat. Het vinkje *Mails bij momenten* op zijn fiche is hiervoor niet nodig.
- *Stopgezet* vertrekt wanneer u op het tabblad [Commissieschema's](../credit-management/credit-files.md#commissieschemas) van een dossier een schema stopzet.
  *Teruggevorderd* vertrekt wanneer u een terugvordering verwerkt op de lijst [Te bevestigen terugvorderingen](../credit-management/commission-clawback.md),
  of een schema met een negatief bedrag activeert.
- Bij het stopzetten of activeren staat het vinkje **Kantoor verwittigen**, met de naam en het mailadres van de ontvanger.
  Vervangt u een schema enkel door een nieuw, vink het dan uit: dan vertrekt er die keer niets.
- De mail noemt het dossier, de klant, de stopdatum, de reden die u invulde, wat het kantoor op dat dossier al ontving (volgens
  de borderellen), bij een terugvordering het bedrag, en de makelaars aan wie het kantoor op dat dossier nog commissie doorgeeft.
- Ze vertrekt **hoogstens één keer per schema**, en staat daarna bij het **mailverkeer** van het dossier.

## Enkele weken na de akte

Kiest u bij **Wanneer** *Een aantal dagen na de akte*, dan vraagt CreditSoft uw klant of alles goed verliep. U kiest hoeveel **dagen na de akte** de mail vertrekt (standaard 28). Er staat geen zo'n moment klaar: zolang u er geen aanmaakt, vertrekt er niets.

- Enkel voor een **akte vanaf de dag waarop u het moment aanmaakt**. Oude dossiers krijgen niets.
- **Hoogstens één keer per dossier**, ook als u de datum van de akte nadien verbetert.
- Vult u de datum van de akte pas later in, dan vertrekt de mail nog tot 30 dagen na de voorziene dag. Daarna niet meer.
- Het is een **commerciële mail**, met dezelfde regels als hieronder bij [Tijdens de looptijd van het krediet](#tijdens-de-looptijd-van-het-krediet): elke aanvrager een eigen mail met een afmeldlink, en niets voor wie *Geen groepsmail* heeft.

**Een review vragen.** Vul bij **Link om een review te schrijven** het volledige adres in van uw reviewpagina, bijvoorbeeld bij Google. Het moet met `https://` beginnen. De mail nodigt de klant dan uit om een review te schrijven, op de plaats van `{{review.invitation}}` in de tekst. Laat u het veld leeg, dan valt die zin weg. De link geldt voor uw hele kantoor.

!!! warning "Vraag iedereen hetzelfde"
    Nodig niet enkel tevreden klanten uit en beloof niets in ruil voor een review: Google laat dat niet toe. De standaardtekst stelt de vraag daarom aan elke klant op dezelfde manier.

## Tijdens de looptijd van het krediet

Twee momenten mailen uw klant nadat de akte verleden is, op dezelfde momenten als de [beheersignalen](beheersignalen.md) die een taak maken voor uw medewerkers:

- **De renteherziening van een contract nadert**: zoveel **dagen vooraf** als u invult (standaard 60), vóór de volgende herziening van een contract met een veranderlijke rentevoet. Hoogstens één mail per herziening.
- **De verjaardag van de akte**: op de verjaardag van de akte, elk jaar zolang het krediet loopt. Een moment dat u vandaag aanmaakt, mailt niets over vorige verjaardagen. Liep de ronde een dag niet, dan vertrekt de mail hoogstens 7 dagen later alsnog, geteld vanaf de eerste werkdag.

![Het venster Moment wijzigen voor een renteherziening: Wanneer staat op De renteherziening van een contract nadert, met daarnaast Dagen vooraf 60; bij Naar staat dat de aanvragers elk een eigen mail met een afmeldlink krijgen, bij Tekst dat het een commerciële mail is, en bij Hoe dat de mail automatisch vertrekt, elke ochtend om 6 uur.](../images/mail-momenten-klantsignaal.png "Een mail aan de klant, ruim vóór de renteherziening")

Dit zijn **commerciële mails**, en daarom gelden er strengere regels dan bij de andere momenten:

- Ze vertrekken altijd **automatisch**, om 6 uur 's ochtends, en enkel bij een **lopend krediet**.
- Ze vertrekken op een **werkdag**. Valt de dag in het weekend, op een feestdag of op een sluitingsdag van uw kantoor, dan vertrekt de mail de eerste werkdag erna. Eén uitzondering: komt er vóór een renteherziening geen werkdag meer, dan vertrekt die mail toch.
- Ze gaan enkel naar **de aanvragers**, en **elke aanvrager krijgt een eigen mail**, met de eigen aanhef en in de eigen documenttaal.
- Onder elke mail staat een **afmeldlink**. Wie erop klikt, krijgt op de [relatiefiche](../crm/relations.md) het vinkje *Geen groepsmail* en krijgt deze mails en uw groepsmails niet meer.
- Wie dat vinkje al heeft, of een adres dat als ongeldig gemarkeerd staat, krijgt niets. Twee aanvragers met hetzelfde adres krijgen samen één mail.
- Laat uw omgeving geen mail vertrekken (een demo of een opleiding), dan vertrekt er niets.

Met *Nieuwe tekst* krijgt u een standaardtekst die de klant met de eigen aanhef aanspreekt en uitnodigt om de lening en de verzekeringen samen te bekijken. Bij de renteherziening staat de datum van de herziening in `{{moment.termijn}}`, bij de verjaardag de verjaardag zelf.

!!! tip "Variabelen voor deze teksten"
    In de tekst kan u onder meer `{{client.firstnames}}` (de voornamen van de klanten), `{{file.applicants}}` (de namen van de aanvragers), `{{file.institution}}` (de kredietinstelling — bij een contractmoment die van het contract), `{{file.amount}}`, `{{file.number}}`, `{{file.deeddate}}` (de datum akte), `{{moment.status}}` (de status die de mail deed vertrekken) en `{{moment.termijn}}` (de uiterste datum, bij een termijn) gebruiken. In een mail aan de aanbrenger of een partij staat `{{recipient.name}}` voor zijn naam en `{{recipient.greeting}}` voor de aanhef. Voor het pand en de partijen: `{{property.address}}` (het adres van het pand), `{{notary.name}}`, `{{notary.email}}` en `{{notary.phone}}`, en hetzelfde met `valuator` voor de schatter en `realestate` voor het immokantoor.
