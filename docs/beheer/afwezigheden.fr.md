# Congés & jours de fermeture

Vous consignez ici qui est absent et quand, et les jours où votre bureau est fermé. L'[agenda](../crm/meetings.md)
**hachure** ces jours, pour que vous les voyiez avant de planifier quoi que ce soit.

## Encoder une période

![L'écran Congés & jours de fermeture avec cinq périodes : un congé demandé, deux journées de formation, un congé de plusieurs jours et une fermeture du bureau signalée par la mention Tout le bureau, chacune avec ses dates, son nombre de jours, son type, l'état (Demandé ou Approuvé) et une note. En haut, les filtres par année, type et état.](../images/afwezigheden-fr.png "Congés et jours de fermeture")

Cliquez sur **Ajouter**. Le **type** détermine le reste de la fenêtre :

| Type | Pour quoi | Qui |
|---|---|---|
| **Congé** | Vacances | une personne |
| **Maladie** | Maladie ou accident | une personne |
| **Formation** | Séminaire, journée d'étude | une personne |
| **Bureau fermé** | Pont, fermeture collective, congé du bâtiment | tout le monde |

Pour *Bureau fermé*, le champ **Qui** disparaît : un tel jour vaut pour l'ensemble du bureau. Si vous choisissez
l'un des trois autres, vous désignez un **collaborateur ou un apporteur** — la même liste que pour les tâches et
les appels.

La période va **du … au … inclus**. Un seul jour d'absence ? Indiquez deux fois la même date. Si vous avez
inversé les dates, CreditSoft les remet dans l'ordre au lieu de se plaindre.

La **note** est libre et facultative — pratique pour « joignable par e-mail » ou « remplacé par Ann ».

## Décider des demandes de congé { #verlofaanvragen }

Un collaborateur peut lui-même **demander un congé ou une formation** dans [Mes données](../getting-started/mijn-gegevens.md#verlof-aanvragen).
Une telle demande figure ici avec l'état **Demandé**, jusqu'à ce qu'un responsable des congés décide. Un collaborateur
signale aussi lui-même une maladie, mais elle n'attend pas d'accord : elle est immédiatement **Approuvé**. Ce que vous
encodez vous-même ici est aussi approuvé d'emblée.

Vous voyez qu'une demande attend :

- à un **e-mail** indiquant l'auteur de la demande, la période et s'il s'agit d'un congé ou d'une formation. Chaque
  responsable des congés le reçoit, dans sa langue. La note du collaborateur n'y figure pas ;
- à la **cloche** en haut à droite, avec une notification par demande ;
- à un bandeau en haut de l'**Administration** ;
- dans le mode de travail classique, à un **compteur** à côté de *Congés et jours fériés* dans le menu.

Dans le filtre **Tous les états**, choisissez **À décider** pour ne voir que les demandes en attente. Une demande
en attente s'affiche toujours, même si elle tombe dans une autre année que celle que vous avez choisie. Ouvrez une demande
et cliquez sur **Approuver**, ou indiquez un **motif** et cliquez sur **Refuser**. Sans motif, vous ne pouvez pas
refuser : le collaborateur le lit dans ses Mes données. Corriger une date reste possible : **Approuver** l'enregistre en
même temps, et le collaborateur lit alors quelle période il avait demandée. La demande d'un collaborateur ne peut pas
devenir une fermeture du bureau ; encodez une fermeture séparément.

Le collaborateur voit la décision pendant une semaine dans sa cloche. Une demande refusée reste dans la liste avec
l'état **Refusé**, mais ne compte plus nulle part.

## Ce que vous voyez dans l'agenda

![L'agenda en vue par colonnes : les colonnes de deux collaborateurs absents sont hachurées en diagonale, les autres colonnes restent blanches.](../images/agenda-afwezigheid-fr.png "Colonnes hachurées dans l'agenda")

- Dans la **vue par colonnes** (une colonne par collaborateur), le congé de chaque personne apparaît dans sa
  propre colonne.
- Dans la **vue normale**, il n'y a pas de colonne par personne. Seuls les jours de fermeture du **bureau** y
  sont hachurés — un congé personnel semblerait sinon valoir pour tout le monde.
- Un **jour de fermeture** reçoit une hachure plus dense qu'un congé personnel, afin que vous distinguiez les
  deux lorsqu'ils tombent le même jour.
- Une **demande en attente** reçoit une hachure plus légère, avec la ligne *Congé demandé* dans la légende. Ainsi,
  qui planifie un rendez-vous voit que quelqu'un sera peut-être absent ce jour-là. Une demande refusée n'apparaît pas.

!!! warning "Une absence ne bloque rien"
    Vous pouvez toujours placer un rendez-vous sur un jour hachuré — c'est parfois nécessaire. Et un client qui
    réserve **en ligne** ne voit pas vos congés : cette page de réservation ne connaît pas encore vos absences.
    Si vous fermez le bureau une semaine, fermez également vos heures d'ouverture en ligne pour cette semaine.

Si un collaborateur a associé son [propre agenda](../getting-started/mijn-gegevens.md#agenda-koppelen) à Outlook ou à
Google, son absence approuvée y figure comme **Absent**, sans la raison. S'il la supprime ou la déplace dans son agenda,
rien ne change ici.

## Vous ne devez pas encoder les jours fériés légaux

Le Nouvel An, Pâques, le 21 juillet et les autres sont identiques pour chaque bureau. **Ils y figurent déjà** —
l'agenda les hachure comme un jour de fermeture, et ils se décalent d'eux-mêmes chaque année. Trois d'entre eux
dépendent de Pâques et changent donc de date chaque année ; cela aussi se fait sans intervention. Vous ne pouvez
pas les modifier ici, et ce n'est pas nécessaire.

Ce que vous encodez ici est propre à **votre** bureau : un pont après l'Ascension, la semaine entre Noël et
Nouvel An, le congé du bâtiment.

## Supprimer

Ouvrez la période et cliquez sur **Supprimer**. Elle disparaît de l'agenda et se retrouve dans la
[Corbeille](../administration/recycle-bin.md), d'où vous pouvez la récupérer.
