# Herfinanciering

Een klant die jaren geleden leende aan een hogere rente, kan vandaag misschien goedkoper herfinancieren. Deze lijst toont de **lopende kredieten** waar dat de klant **netto genoeg** oplevert aan de marktrente van uw kantoor, met de grootste besparing bovenaan. Zo weet u wie u eerst belt.

## Het scherm openen

Klik in het menu links op **Herfinanciering**, onder *Krediet*. U ziet het menu-item als u kredietdossiers mag bekijken.

## Wat er in de lijst staat

![De lijst Herfinanciering met de kolommen Dossier, Aanvragers, Rente nu, Marktrente, Openstaand, Rest (jaar), Maandlast nu, Maandlast nieuw en Netto besparing, de grootste netto besparing bovenaan, en bovenaan de keuze Enkel kansen.](../images/herfinanciering-lijst.png "De herfinancieringskansen, de grootste besparing eerst"){ .volle-breedte }

| Kolom | Wat het betekent |
|---|---|
| **Dossier** · **Aanvragers** | Het dossier en wie het krediet aanging |
| **Rente nu** · **Marktrente** | De rente van het contract, en de marktrente van uw kantoor voor de resterende looptijd |
| **Openstaand** | Het saldo dat de klant vandaag nog verschuldigd is |
| **Rest (jaar)** | De resterende looptijd |
| **Maandlast nu** · **Maandlast nieuw** | Wat de klant nu betaalt, en wat hij zou betalen aan de marktrente over dezelfde resterende looptijd |
| **Netto besparing** | Wat herfinanciering de klant oplevert, na alle kosten (zie hieronder) |

Standaard ziet u enkel de **kansen**. Kies bovenaan **Ook onder de drempel** om elk krediet te zien dat gerekend kon worden, ook als de besparing de drempels van uw kantoor niet haalt.

Dubbelklik een rij om het dossier te openen. In het contract staat hoe de besparing gerekend is: zie [De herfinanciering in het contract](credit-files.md#herfinanciering). U kunt de rij ook in een nieuw tabblad openen.

## Hoe de netto besparing gerekend is

1. CreditSoft rekent uit de aflossingstabel van het contract het **openstaande saldo** en de **resterende maandlasten**.
2. Een nieuw krediet op dat saldo, over dezelfde resterende looptijd en met dezelfde aflossingswijze, aan de **marktrente**: dat geeft de nieuwe maandlast.
3. Het verschil over de hele resterende looptijd is de **bruto besparing**.
4. Daarvan gaan af: de **wederbeleggingsvergoeding** (drie maanden rente op het openstaande saldo, het wettelijke maximum bij een hypothecair krediet) en de **vaste kosten** van uw kantoor (akte, handlichting, dossierkosten).
5. Wat overblijft, is de **netto besparing**.

Een krediet is een **kans** als het renteverschil én de netto besparing allebei de drempels van uw kantoor halen. De drempels en de marktrente stelt u in onder [Platformbeheer › Beheersignalen](../beheer/beheersignalen.md#herfinancieringskans).

!!! info "Indicatief: de bank beslist"
    De marktrente is die van uw kantoor, niet het aanbod van een bank. De werkelijke rente hangt af van de klant en van de bank.

## Wat niet gerekend wordt

Onder de lijst staat hoeveel kredieten niet gerekend werden, en waarom:

- **een onvolledig contract**: de rente, het bedrag, de looptijd of de startdatum ontbreekt;
- **een onmogelijke rente of looptijd**: bijvoorbeeld een looptijd van duizenden maanden of een rente van honderden procent. Kijk die contracten na;
- **variabel na de eerste herziening**: de rente die de klant vandaag betaalt, is dan niet meer de contractrente;
- **zonder aflossingstabel**: bijvoorbeeld een stijgende maandlast waarvan de stijging per jaar niet gekend is.

Een krediet dat nog niet loopt, of dat binnen vijf jaar afbetaald is, staat er niet in.

## Veelgemaakte fouten

!!! warning
    - **De lijst is leeg en bovenaan staat een gele melding.** Er is nog geen marktrente, of ze is ouder dan 60 dagen. Werk ze bij onder [Platformbeheer › Beheersignalen](../beheer/beheersignalen.md#herfinancieringskans).
    - **Een kans die niet klopt.** Kijk in het contract na of de rente, het bedrag en de startdatum juist zijn. De berekening is zo goed als wat er in het contract staat.

## Zie ook

- [Beheersignalen](../beheer/beheersignalen.md#herfinancieringskans): een taak bij een herfinancieringskans, de drempels en de marktrente
- [Kredietdossiers](credit-files.md#herfinanciering): de berekening in het contract
