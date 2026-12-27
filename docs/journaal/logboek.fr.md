# Historique

L'**Historique** montre ce qui est arrivé à cette fiche : qui a modifié quel champ, quand, et de quelle valeur
vers quelle autre. C'est la question *« qui a changé cela ? »* — répondue sans que personne doive s'en souvenir.

![La partie Historique avec les modifications d'une relation, la plus récente en haut : par ligne l'étiquette, le moment, l'utilisateur et, par champ, l'ancienne valeur barrée suivie de la nouvelle.](../images/journaal-logboek-fr.png "L'historique d'une relation")

## Ce que vous voyez

Les lignes vont **du plus récent au plus ancien**, la dernière en haut. Chaque ligne commence par une étiquette
qui dit ce qui s'est passé :

| Étiquette | Signification |
|---|---|
| **Créé** | La fiche a été ajoutée. En dessous figurent les valeurs de départ. |
| **Modifié** | Quelque chose a changé. Par champ, l'ancienne valeur est barrée, puis une flèche, puis la nouvelle. |
| **Supprimé** | La fiche est partie vers la [Corbeille](../administration/recycle-bin.md), ou une note, une tâche ou un appel a été supprimé. |

À côté de l'étiquette figurent le **moment** et l'**utilisateur**. Un champ qui était vide ou qui l'est devenu
affiche un tiret. Sous **Créé** ne figurent que les champs qui ont reçu une valeur.

Les valeurs s'affichent comme à l'écran : un choix dans une liste avec son nom, un organisme avec son nom, un
montant en euros, une date en jour/mois/année. Si un numéro ou un code apparaît malgré tout, cette valeur n'existe
plus nulle part, par exemple un élément supprimé. L'historique montre alors ce que contenait réellement le champ
ce jour-là.

Si beaucoup de champs ont changé d'un coup, l'historique affiche les quatre premiers et, en dessous, un bouton
**+ tant d'autres champs**. Cliquez dessus pour tout voir.

!!! note "Uniquement les deux cents plus récentes"
    D'une fiche à la longue histoire, l'historique montre les deux cents modifications les plus récentes. Si la
    liste est pleine, il le signale en bas.

## Sur un dossier de crédit : aussi les contrats

L'historique d'un dossier de crédit montre aussi les modifications de ses **contrats**, mêlées à celles du
dossier lui-même et classées dans le temps. Vous voyez ainsi en un seul endroit qui a adapté le taux d'intérêt,
le montant ou la première révision d'un contrat.

Une ligne qui porte sur un contrat affiche sous le moment une deuxième ligne qui indique **de quel contrat** il
s'agit : le numéro de contrat (ou à défaut le numéro provisoire), le produit, l'organisme et le montant, et pour
une assurance solde restant dû, l'assuré. Ce sont les données du contrat tel qu'il est maintenant, donc telles
que vous les retrouvez dans la liste **Contrats**.

- Sur la fiche du dossier, **un clic** sur cette ligne ouvre le contrat.
- Un contrat supprimé porte *(supprimé)* après son nom. Ses modifications restent dans l'historique.

## Sur une relation : aussi les adresses

L'historique d'une relation montre aussi ce qui est arrivé à ses **adresses** et à ses **adresses e-mail
supplémentaires**. Sous l'heure figure de laquelle il s'agit, par exemple *Adresse principale*, *Adresse future* ou
*Adresse e-mail supplémentaire* suivie de l'adresse. Une adresse supprimée porte la mention *(supprimé)*, et son
contenu reste lisible.

## Notes, tâches et appels

L'historique montre aussi ce qui est arrivé aux [notes](notities.md), aux [tâches](taken.md) et aux
[appels](gesprekken.md) de la fiche : qui en a créé, modifié ou supprimé un, et quand. Ces lignes sont mêlées aux
modifications de la fiche elle-même, classées dans le temps.

- Une telle ligne affiche sous le moment une deuxième ligne qui indique de quoi il s'agit : *Note*, *Tâche* ou
  *Appel*, suivi du titre, par exemple *Tâche: Appeler le notaire*.
- Pour une note modifiée, l'ancien texte est barré, suivi du nouveau. Le statut, la priorité, le sens et le
  résultat y figurent avec les mêmes mots que dans les onglets.
- Une note, une tâche ou un appel supprimé porte *(supprimé)* après le titre, et reste dans l'historique avec
  son contenu.

L'historique connaît les notes, tâches et appels à partir du 22 novembre 2026. Ce qui leur est arrivé avant ce
jour n'y figure pas.

## Ce qui n'y figure pas

- **Les horodatages techniques.** Les champs que l'application tient elle-même à jour — quand le dernier
  enregistrement a eu lieu, et par qui — n'apparaissent pas comme modification dans la liste. Ce moment figure
  d'ailleurs déjà à droite de chaque ligne. Sans ce filtre, chaque ligne commencerait par là et la vraie
  modification disparaîtrait en dessous.
- **Les demandeurs et autres éléments d'un dossier.** Si vous ajoutez ou retirez un **demandeur**, un revenu ou une
  charge dans un dossier, il s'agit d'un enregistrement distinct qui n'apparaît pas ici.
- **Les e-mails.** Qui supprime un e-mail du [courrier](mailverkeer.md) apparaît dans le
  [Journal des actions](../administration/activity-log.md), avec l'objet et la date de l'e-mail.

## Vous ne pouvez rien y changer

L'historique est en **lecture seule**. Aucun bouton ne permet de modifier ou de supprimer une ligne, pas même
pour un administrateur. Ce n'est pas une lacune mais une intention : un historique dans lequel vous pouvez
effacer n'est pas un historique.

## Qui peut le voir

L'Historique demande le même droit que le [Journal des actions](../administration/activity-log.md). Si vous ne
l'avez pas, la partie n'apparaît pas — ni dans le tiroir, ni comme onglet sur la fiche. Cela se règle sous [Rôles](../administration/roles.md).

## Différence avec le Journal des actions

Ils se ressemblent et répondent à deux questions différentes :

- L'**Historique** présent ici porte sur **une seule fiche** et montre **champ par champ** ce qui a changé.
- Le [Journal des actions](../administration/activity-log.md) dans l'Administration porte sur **toute
  l'application** et montre des **actions** : qui s'est connecté quand, qui a exporté quelque chose, qui a
  désactivé un utilisateur.

Vous cherchez ce qui est arrivé à un dossier ? Regardez ici. Vous cherchez ce qu'un utilisateur a fait ce
jour-là ? Regardez dans le Journal des actions.

## Sur quelles fiches

L'Historique figure sur les six fiches principales : dossiers de crédit, relations, professionnels, apporteurs,
organismes de crédit et assureurs. Sur une fiche sans historique, la partie n'apparaît pas.

Un élément d'une [liste de choix](../beheer/keuzelijsten.md) a lui aussi un historique. Vous le trouvez dans sa
fenêtre de modification, sous **Afficher l'historique de cet élément**.
