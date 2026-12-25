# Gebruikers

Op het scherm **Gebruikers** beheert u wie in uw kantoor toegang heeft tot CreditSoft: u voegt een collega toe, bewerkt zijn fiche, reset een wachtwoord of verwijdert een login.

## Het scherm openen

Klik in de zijbalk op **Platformbeheer** en daarna op de tegel **Gebruikers** (onder *Toegang*). Bovenaan brengt de link **← Terug naar platformbeheer** u terug naar het overzicht.

## Een collega toevoegen

Klik boven de lijst op **Nieuwe gebruiker**. Vul in het venster de **Gebruikersnaam** in (waarmee de collega aanmeldt, meestal zijn e-mailadres) en de **Weergavenaam**, en kies zijn **Rol**: **Gebruiker** doet het dagelijkse werk (dossiers, klanten, notities, taken, mails), **Beheerder** mag alles, ook het platformbeheer, de gebruikers en de rollen. U wijzigt de rol later in de lijst; dat geldt meteen. Moet iemand iets meer kunnen zonder beheerder te worden, geef hem dan een extra rol bij [Rollen](roles.md): een rol voegt rechten toe, ze neemt er geen af. Kies daarna hoe hij aan een wachtwoord komt:

- **Uitnodigen per mail**: de collega krijgt een mail om zelf een wachtwoord te kiezen. Kies de **Taal van de mail**. De link is 7 dagen geldig en werkt één keer. De gebruikersnaam moet daarvoor een e-mailadres zijn.
- **Wachtwoord zelf instellen**: u typt een tijdelijk wachtwoord en geeft het zelf door, liefst langs een andere weg dan de gebruikersnaam. De collega wijzigt het bij de eerste aanmelding.

Klik op **Gebruiker aanmaken**. De collega verschijnt in de lijst.

## De fiche bewerken

Klik bij een gebruiker op **Fiche**. Hier vult u de CreditSoft-gegevens in:

![Het venster Fiche van een medewerker: bovenaan zijn naam en aanmeldadres met de notitie dat naam, e-mail en functie door ADM One beheerd worden, daaronder de velden Telefoon, Gsm en Vertegenwoordiging, de keuzelijst Kleur in de agenda, het vinkje Toon in keuzelijsten met uitleg, en onderaan de opgemaakte Mailhandtekening met zijn werkbalk.](../images/gebruikers-fiche.png "De fiche van een medewerker, met zijn contactgegevens en mailhandtekening"){ .volle-breedte }

- **Telefoon** en **Gsm**
- **Vertegenwoordiging**
- **Mailhandtekening** — een opgemaakte handtekening (tekst en eventueel een afbeelding) die in uitgaande mails gebruikt wordt.

!!! note "Naam, e-mail en functie"
    Die worden door ADM One beheerd en kunt u hier niet wijzigen.

Klik op **Bewaren**.

## Een nieuw wachtwoord geven

Klik bij een gebruiker op de drie puntjes. Daar staan deze mogelijkheden:

- **Uitnodigen…** stuurt opnieuw een uitnodiging per mail. Een nieuwe uitnodiging maakt de vorige ongeldig.
- **Tijdelijk wachtwoord geven…** maakt een leesbaar tijdelijk wachtwoord dat u zelf doorgeeft. De gebruiker wijzigt het bij de eerste aanmelding.
- **Wachtwoord** laat u zelf een wachtwoord intikken. Ook dat is tijdelijk: de gebruiker kiest daarna een eigen wachtwoord.
- **Reset-link** geeft een link die u kopieert en zelf doorgeeft. Ze werkt één keer.

!!! note "Een tijdelijk wachtwoord werkt niet in de mobiele app of in Outlook"
    De gebruiker meldt zich eerst één keer aan in de browser en kiest daar een eigen wachtwoord. Daarna kan hij zich
    ook in de [mobiele app](../getting-started/mobiele-app.md) en in [Outlook](../getting-started/outlook.md) aanmelden.

## Tweestapsverificatie van een collega uitzetten

De kolom **2FA** toont wie [tweestapsverificatie](../getting-started/tweestapsverificatie.md) aan heeft. Is een collega
zijn telefoon én zijn herstelcodes kwijt, dan kan hij zich niet meer aanmelden. U helpt hem zo:

1. Ga na dat de vraag echt van die collega komt, bijvoorbeeld door zelf te bellen.
2. Klik bij de gebruiker op de drie puntjes en kies **Tweestapsverificatie uitzetten…**.
3. Lees de vraag onderaan en klik op **Tweestapsverificatie uitzetten**.

De collega meldt zich daarna aan met enkel zijn wachtwoord. De koppeling met zijn telefoon, zijn herstelcodes en zijn
passkeys zijn weg. Hij krijgt er een mail over. Vraag hem om tweestapsverificatie meteen weer aan te zetten.

## Een gebruiker verwijderen

Klik op **Verwijderen** om de login van een gebruiker weg te halen, en bevestig de vraag.
