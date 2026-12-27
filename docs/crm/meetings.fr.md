---
search:
  boost: 2
---
# Rendez-vous

<p class="trefwoorden" hidden>agenda calendrier</p>

L'agenda est **partagé** : chacun voit les rendez-vous de tous les collaborateurs, chacun dans sa propre couleur.

![L'agenda de CreditSoft en affichage semaine de travail : en haut la légende des couleurs avec sept collaborateurs, en dessous la grille du lundi au vendredi qui commence à 8 heures, avec les rendez-vous sous forme de blocs colorés à leur heure.](../images/afspraken-week-fr.png "L'agenda partagé, chaque collaborateur dans sa propre couleur"){ .volle-breedte }

## Ouvrir l'écran

Dans la barre latérale, cliquez sur **CRM**, puis sur **Rendez-vous**.

## Les couleurs

En haut figure une légende avec les collaborateurs. Chaque rendez-vous prend la couleur de son **responsable principal**, ce qui vous permet de voir d'un coup d'œil qui se trouve où.

Un collègue n'apparaît pas dans la légende ? C'est que la case **Afficher dans les listes de choix** est désactivée sur sa fiche de collaborateur. Cela se fait délibérément pour les personnes qui ont accès au programme mais ne travaillent pas sur les dossiers — un gérant, par exemple.

Avec **Collaborateurs** en haut, vous cochez qui vous souhaitez voir. Si vous ne cochez personne, vous les voyez tous. Ce filtre voit plus large que la couleur : il affiche aussi les rendez-vous où quelqu'un figure comme responsable **supplémentaire**.

!!! tip "Cocher deux noms affiche les deux agendas"
    Si vous cochez Jan *et* Piet, vous voyez les rendez-vous de Jan *et* ceux de Piet — pas uniquement ceux où ils figurent ensemble.

La pastille grise **Sans responsable** rassemble les rendez-vous dont on ne sait pas à qui ils appartiennent. Vous pouvez les ouvrir et y désigner quelqu'un après coup.

La pastille **ambre** **Via la page de réservation** rassemble les rendez-vous qu'un visiteur a réservés lui-même sur votre [page de réservation](online-afspraken.md). Ils sont hachurés tant qu'aucun collaborateur n'y figure — voir [Ce qu'une réservation en ligne fait dans votre agenda](#ce-quune-reservation-en-ligne-fait-dans-votre-agenda).

## Créer un rendez-vous

Cliquez une seule fois sur une plage libre. Un double-clic n'ouvre rien ici : il sert uniquement à ouvrir un rendez-vous existant. Dans la fenêtre qui s'ouvre, vous renseignez :

- **Objet et description** — le sujet du rendez-vous.
- **Contact** — la relation que vous rencontrez.
- **Apporteur** — si le rendez-vous passe par un apporteur.
- **Lieu** — le bureau, chez le client, ou une adresse. Choisissez un lieu dans la liste ou tapez-en un vous-même.
- **Lien vidéo** — le lien de l'appel vidéo, si vous vous rencontrez en ligne (voir [Un appel vidéo](#un-appel-video)).
- **Responsables** — un responsable principal (qui détermine la couleur) et éventuellement des collègues supplémentaires.

![La fenêtre d’un rendez-vous, ici existant : titre, responsable principal et responsables supplémentaires, dates et heures de début et de fin, journée entière, récurrence, lieu, lien vidéo, contact, apporteur, les deux cases pour la confirmation, et une description.](../images/afspraak-venster-fr.png "Tout ce qui concerne un rendez-vous, sur un seul écran")

Cliquez sur **Enregistrer** pour enregistrer le rendez-vous. Si vous cliquez sur **Annuler** ou appuyez sur Échap après avoir modifié quelque chose, CreditSoft vous demande d'abord si vous voulez fermer sans enregistrer : choisissez **Rester** pour continuer, ou **Fermer** pour abandonner la modification.

## Un rendez-vous qui revient

Sous **Récurrent**, choisissez à quelle fréquence le rendez-vous revient. S'il revient chaque semaine, vérifiez quel jour est coché. S'il diffère du jour du rendez-vous, CreditSoft demande à l'enregistrement **Répéter quel jour ?** Choisissez le bon jour.

## Un appel vidéo

Si vous vous rencontrez en ligne, collez le lien de l'appel dans **Lien vidéo** : le lien que Teams, Zoom ou Meet vous donne quand vous créez la réunion. Copiez le lien complet ; il commence par `https://`. Si vous saisissez autre chose, par exemple seulement « Teams », le champ indique que ce n'est pas un lien et CreditSoft n'enregistre pas le rendez-vous.

Avec un lien valide, le bouton **Rejoindre** apparaît à côté : il ouvre l'appel dans un nouvel onglet.

Le lien accompagne :

- la **confirmation** au contact ou à l'apporteur, comme ligne *Appel vidéo* sous quand et où ;
- votre **agenda associé** (Outlook ou Google), dans la description du rendez-vous ;
- l'**application mobile**.

Si vous modifiez le lien d'un rendez-vous dont une case de confirmation est cochée, la fenêtre d'e-mail s'ouvre à nouveau, pour que le client reçoive le nouveau lien.

## Envoyer une confirmation

Sous **Contact** et **Apporteur** figurent deux cases : **Confirmation au contact** et **Confirmation à l'apporteur**. Cochez-en une et enregistrez : la fenêtre d'e-mail s'ouvre avec la confirmation déjà remplie — le destinataire, l'objet avec la date, et un bloc indiquant quand et où le rendez-vous a lieu.

Si vous modifiez plus tard un rendez-vous dont une case est cochée, la fenêtre d'e-mail s'ouvre à nouveau si la date, l'heure, le lieu ou le lien vidéo a changé, y compris quand vous déplacez le rendez-vous dans l'agenda. Pour une autre modification, comme l'objet, elle ne s'ouvre pas.

Si vous choisissez un apporteur qui a coché **E-mails par moment** sur sa fiche (voir [Apporteurs](contributors.fr.md#agrement-et-statut)), **Confirmation à l'apporteur** est déjà cochée. Si vous ne voulez rien lui envoyer cette fois, décochez-la.

L'e-mail ne part **pas tout seul**. Vous le relisez, ajoutez éventuellement une phrase, et l'envoyez vous-même. Si vous cochez les deux, le contact vient d'abord et l'apporteur ensuite.

!!! tip "Où retrouver la confirmation envoyée"
    Sur la fiche du contact ou de l'apporteur, sous **Journal → Courrier**. Vous y voyez ce qui a été envoyé exactement, avec la date et le destinataire.

Le texte lui-même se modifie dans **Administration → Modèles d'e-mail**, modèle *Confirmation de rendez-vous*. Les espaces réservés `{{meeting.subject}}`, `{{meeting.date}}`, `{{meeting.from}}`, `{{meeting.to}}`, `{{meeting.location}}` et `{{meeting.video}}` (le lien vidéo) sont remplis par CreditSoft avec les données du rendez-vous. Si vous préférez ne pas composer vous-même, utilisez `{{meeting.details}}` : c'est un bloc prêt à l'emploi indiquant quand et où, et le lien vidéo s'il y en a un.

## Consulter ou modifier un rendez-vous

- **Consulter** : cliquez une fois sur le rendez-vous. Une petite fenêtre montre quand et où il a lieu, qui en assure le suivi, la description et le **client**. Cliquez sur le nom du client pour ouvrir sa fiche.
- **Déplacer** — glissez le rendez-vous vers un autre moment.
- **Modifier la durée** — tirez le bord inférieur ou supérieur.
- **Ouvrir** — double-cliquez sur le rendez-vous.

## Choisir l'affichage

En haut à droite, vous basculez entre jour, semaine de travail, semaine et mois. La semaine de travail affiche du lundi au vendredi et constitue l'affichage le plus pratique pour une semaine de bureau ordinaire. Sur un téléphone, l'agenda s'ouvre sur un seul jour.

### Fusionné ou par collaborateur

En haut figurent deux boutons :

| Bouton | Ce que vous voyez |
|---|---|
| **Fusionné** | Un seul agenda où tout le monde figure ensemble, distingué par la couleur. C'est l'affichage par défaut. |
| **Par collaborateur** | Une colonne par collaborateur, côte à côte, chacune avec sa couleur en tête. |

**Par collaborateur** est l'affichage pour attribuer : vous voyez d'un coup d'œil qui est encore libre à neuf heures, et vous faites glisser le rendez-vous vers sa colonne.

![L'agenda en affichage par collaborateur : une colonne par collaborateur côte à côte, avec en haut le nom dans sa propre couleur et en dessous les rendez-vous de cette personne. S'il existe des réservations issues de la page de réservation que personne n'a encore prises en charge, une colonne supplémentaire s'y ajoute.](../images/afspraken-per-medewerker-fr.png "Chaque collaborateur sa colonne — et les réservations en ligne à part, prêtes à être attribuées"){ .volle-breedte }

Ce bouton bascule automatiquement en **affichage journalier**. Une semaine entière avec une colonne par collaborateur donne trente colonnes pour six collègues, et vous défilez alors latéralement dans votre propre agenda. Si vous voulez tout de même une semaine, choisissez-la simplement en haut à droite.

!!! info "Le filtre fonctionne dans les deux"
    Si vous cochez trois collaborateurs, vous voyez dans le premier affichage uniquement leurs rendez-vous, et dans le second trois colonnes.

## Les heures affichées

L'agenda s'ouvre de 8 à 18 heures. Si vous souhaitez d'autres heures, réglez-les vous-même dans [Mes données](../getting-started/mijn-gegevens.md) sous **Agenda à partir de** et **Agenda jusqu'à**.

Si un rendez-vous de la **période affichée** tombe en dehors de ces heures, l'agenda élargit l'affichage. Un
rendez-vous matinal ou tardif reste donc visible, même s'il sort de vos propres heures. Si vous naviguez vers une
semaine sans un tel rendez-vous, vos propres heures reviennent.

!!! tip "Les rendez-vous de plusieurs jours laissent vos heures tranquilles"
    Un congé ou une formation de deux jours doit lui aussi porter une heure de début, souvent arbitraire —
    minuit, ou deux heures du matin. Ces rendez-vous **n'élargissent pas** votre agenda : ils apparaissent dans
    la barre du haut, sur les jours qu'ils couvrent, et y restent entièrement visibles.

    S'il s'agit d'un **congé**, sa place est en réalité sous [Congés & jours de fermeture](../beheer/afwezigheden.md).
    Il y hachure l'agenda de tout le monde au lieu de n'occuper qu'une colonne.

## Ce qu'une réservation en ligne fait dans votre agenda

Lorsque quelqu'un réserve un moment sur votre [page de réservation](online-afspraken.md), ce rendez-vous figure **immédiatement dans l'agenda** — en ambre, hachuré, et au nom du visiteur.

Il n'a alors pas encore de collaborateur. C'est délibéré : c'est votre bureau qui a libéré l'heure, et on décide seulement ensuite qui mène l'entretien.

**L'attribution se fait comme pour tout autre rendez-vous.** Ouvrez-le et choisissez un **responsable principal**, ou passez l'agenda en **Par collaborateur** et faites-le glisser vers la bonne colonne. Dès lors, il prend sa couleur et figure normalement dans son agenda.

!!! info "Ce que contient le rendez-vous"
    L'adresse e-mail, le numéro de téléphone et ce que le visiteur a écrit se retrouvent dans la description et dans les coordonnées du rendez-vous.

!!! warning "Le visiteur annule ?"
    Si personne n'y figurait encore, le rendez-vous disparaît. S'il était déjà attribué, il **reste affiché**, barré et en rouge, avec la pastille **Annulé par le visiteur** dans la légende. Ainsi, le collègue qui l'avait dans son agenda voit que quelque chose a changé, plutôt que d'attendre pour rien. Il reçoit aussi une **tâche** avec le nom du visiteur et l'heure.

    Si vous aviez déjà **déplacé** le rendez-vous vous-même, il reste en place. La tâche vous demande alors de vérifier si le visiteur annule aussi la nouvelle heure.

!!! warning "Vous le déplacez ou le supprimez vous-même ?"
    Le visiteur n'en reçoit **aucun message**. Prévenez-le vous-même.
