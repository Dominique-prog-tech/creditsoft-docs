# De Outlook-invoegtoepassing

Met de CreditSoft-invoegtoepassing in Outlook zet u een mail, of enkel haar bijlagen, in CreditSoft zonder ze eerst
te downloaden en opnieuw op te laden. U opent de mail in Outlook, kiest het dossier of de relatie, en klikt
**Koppelen**.

<!-- Bron: adm-creditsoft src/Host/CreditSoft.Host.Web/Outlook/CreditSoftOutlookDoelen.cs en het paneel van Adm.AppKit.Outlook
     (AppKit 0.524.0, CS-6). Beproefd in Outlook op het web, 11-12/12/2026. -->

## Voor wie

De invoegtoepassing is er voor de **medewerkers van het kantoor**. U meldt zich aan met uw **gewone CreditSoft-account**,
dezelfde als op de computer en in de [mobiele app](mobiele-app.md). Aanbrengers zien in de invoegtoepassing geen dossiers
of relaties.

## De invoegtoepassing toevoegen

Dit doet u één keer. Daarna staat **CreditSoft** bij de apps in Outlook, op elke computer waarop u met hetzelfde
Microsoft 365-account werkt.

1. Open in Outlook **Apps** en kies **Invoegtoepassingen ophalen** (*Get Add-ins*).
2. Kies **Mijn invoegtoepassingen** en, onderaan, **Aangepaste invoegtoepassing toevoegen** → **Toevoegen via URL**.
3. Vul dit adres in en bevestig:

    ```
    https://creditsoft.digitalcloud.be/outlook/manifest.xml
    ```

<!-- De menunamen zijn die van Microsoft (Outlook op het web en de nieuwe Outlook, 12/2026); Microsoft verandert ze soms. -->

Uw beheerder van Microsoft 365 kan de invoegtoepassing ook in één keer voor het hele kantoor toevoegen, met hetzelfde
adres.

## Aanmelden

De eerste keer dat u **CreditSoft** opent in Outlook, vraagt het paneel uw **gebruikersnaam of e-mail** en **wachtwoord** van
CreditSoft. Klik **Aanmelden**. Kreeg u een **tijdelijk wachtwoord**, meld u dan eerst één keer aan in de browser en kies
daar uw eigen wachtwoord.

Hebt u [tweestapsverificatie](tweestapsverificatie.md) aangezet, dan vraagt het paneel daarna een **code**: die uit uw
authenticator-app, of de code die CreditSoft per mail stuurt (met **Stuur een nieuwe code** vraagt u een nieuwe). Klik
**Bevestigen**. Hebt u de app of uw mail niet bij de hand, klik dan **Ik gebruik een herstelcode** en vul een van uw
[herstelcodes](tweestapsverificatie.md#herstelcodes) in.

U blijft daarna aangemeld. Het paneel toont met welk account u aangemeld bent; met **Afmelden** meldt u af.

## Een mail koppelen

1. Open de mail in Outlook.
2. Klik **Apps** → **CreditSoft**. Het paneel opent rechts.
3. Kies bij **Wat wilt u koppelen?**:
    - **De hele mail** — de mail komt in het [mailverkeer](../journaal/mailverkeer.md) van het dossier of de relatie,
      met haar bijlagen erin, zoals bij **Mail toevoegen**.
    - **Enkel de bijlagen** — de bestanden komen bij de [bijlagen](../journaal/bijlagen.md). U vinkt aan welke.
    - **De mail en de bijlagen** — allebei. Duidt u geen enkele bijlage aan, dan wordt enkel de mail gekoppeld.
4. Kies bij **Waar hoort ze?** het dossier of de relatie. Bovenaan staan de **voorgestelde**: de relatie met het
   e-mailadres van de afzender, en de kredietdossiers waarin die relatie aanvrager is. Opent u een mail die u **zelf verstuurde**,
   bijvoorbeeld uit *Verzonden items*, dan kijkt CreditSoft naar de ontvangers: eerst wie in **Aan** staat, dan wie in
   **Cc** staat, zonder uw collega's. Staat het juiste er niet bij, zoek dan op naam of dossiernummer.
5. Klik **Koppelen**.

Het paneel zegt daarna wat er gebeurde, bijvoorbeeld *Gekoppeld aan …* of *2 bijlagen gekoppeld aan …*. Met de link
eronder opent u het dossier of de relatie in CreditSoft.

### Een dossier of een relatie?

Hoort de mail bij een lopende aanvraag, kies dan het **dossier**. Is er nog geen dossier, bijvoorbeeld omdat de klant
pas zijn eerste stukken stuurt, kies dan de **relatie**. Wat bij de relatie staat, ziet u later ook op elk dossier
waarin ze aanvrager is, onder **Bijlagen van de aanvragers**. U hoeft niets over te zetten.

### Al gekoppeld

Opent u een mail die al gekoppeld is, dan toont het paneel bij **Al gekoppeld:** waar ze staat. Koppelt u
dezelfde mail nog eens aan hetzelfde dossier of dezelfde relatie, dan zegt het *Deze mail stond al bij …* en wordt
ze niet een tweede keer toegevoegd.

Staan de bijlagen van de mail al bij het dossier of de relatie die u kiest, dan zijn ze niet aangeduid, en het
paneel zegt *De bijlagen van deze mail staan al bij …*. Duidt u ze toch aan, dan worden ze opnieuw toegevoegd.

## Wie wat ziet en mag

| Om… | hebt u nodig… |
|---|---|
| dossiers te zien en te zoeken | **Kredietdossiers bekijken** |
| relaties te zien en te zoeken | **Relaties bekijken** |
| de hele mail te koppelen | **Mail versturen** |
| bijlagen te koppelen | **Bijlagen beheren** |

Mag u een dossier zien, maar niets toevoegen, dan zegt het paneel *U mag hier niets aan toevoegen.* Het
[Actielogboek](../administration/activity-log.md) noteert elke koppeling, met *via Outlook*.

## Veelgemaakte fouten

!!! warning "De mail is te groot"
    Een bijlage mag hoogstens **25 MB** zijn. Voor **de hele mail** telt de mail met al haar bijlagen samen, en een
    mail wordt bij het doorgeven ongeveer een derde groter. Een mail met meer dan ongeveer 18 MB aan bijlagen koppelt
    u daarom met **Enkel de bijlagen**.

!!! warning "Een afbeelding of een link naar de cloud"
    Afbeeldingen in de tekst van de mail en links naar een bestand in OneDrive of SharePoint gaan niet mee als bijlage.
    Het paneel zegt dat bij die bijlage.

!!! warning "Geen CreditSoft bij de apps"
    Ziet u **CreditSoft** niet bij de apps, kijk dan eerst of de invoegtoepassing toegevoegd is (zie hierboven). Werkt
    u in de browser, probeer dan een andere browser.

## Zie ook

- [Mailverkeer](../journaal/mailverkeer.md) — een mail uit Outlook toevoegen door te slepen
- [Bijlagen](../journaal/bijlagen.md)
- [Tweestapsverificatie (2FA)](tweestapsverificatie.md)
- [De mobiele app](mobiele-app.md)
