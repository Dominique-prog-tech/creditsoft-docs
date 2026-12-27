# Corbeille

Dans la **Corbeille**, vous trouvez les enregistrements qui ont été supprimés. Une fiche, une tâche, une note, un rendez-vous ou un e-mail supprimé est déplacé vers la Corbeille et reste **récupérable**. Un administrateur peut ainsi restaurer une relation, un apporteur ou un dossier supprimé par erreur, sans perte de données.

![L'écran Corbeille dans CreditSoft : un tableau avec les colonnes Type, Nom et Supprimé le, avec derrière chaque ligne un bouton Restaurer, et en haut un champ de recherche et un bouton d'exportation.](../images/prullenbak-fr.png "La corbeille avec les enregistrements supprimés et le bouton pour les restaurer")

## Ouvrir l'écran

Cliquez dans la barre latérale sur **Administration**, puis sur la tuile **Corbeille** (sous *Données*).

## Ce que vous voyez

Les enregistrements supprimés sont **regroupés par type**, par exemple *Relations*, *Leads*, *Institutions de crédit*, *Assureurs*, *Apporteurs*, *Personnes concernées*, *Dossiers de crédit*, *Rendez-vous* et les éléments du journal (*Tâches*, *Notes*, *Pièces jointes*, *Courrier*). Pour chaque enregistrement, vous voyez :

- **Nom** — le nom ou le titre de l'enregistrement supprimé.
- **Supprimé le** — la date à laquelle il a été placé dans la Corbeille.
- **Supprimé par** — qui l'a supprimé, d'après l'historique de cet enregistrement. Pour les pièces jointes et les e-mails, et pour ce qui a été supprimé du journal avant le 22/11/2026, ce n'est pas connu ; la cellule reste alors vide.
- **Restaurer** — le bouton pour remettre l'enregistrement en place.

## Restaurer un enregistrement

Cliquez sur **Restaurer** à côté de l'enregistrement. Celui-ci disparaît de la Corbeille et redevient immédiatement disponible à son emplacement habituel, exactement comme avant.

**Un dossier de crédit.** Si vous supprimez un [dossier de crédit](../credit-management/credit-files.md#supprimer-un-dossier), ses tâches l'accompagnent dans la Corbeille, sous *Tâches*. Si vous restaurez le dossier, ces tâches reviennent avec lui. Une tâche qui avait déjà été supprimée séparément avant le dossier y reste ; vous la restaurez vous-même sous *Tâches*. Si un autre dossier a reçu entre-temps le même numéro, la Corbeille le signale et le dossier y reste : donnez d'abord un autre numéro à l'autre dossier.

Il en va de même pour les tâches d'une relation, d'un lead, d'un apporteur, d'un professionnel, d'une institution de crédit et d'un assureur : elles l'accompagnent et reviennent avec lui.

**Une personne concernée.** Sous *Personnes concernées* figurent les personnes supprimées dans le [Registre des personnes concernées](involved-persons.md#verwijderen). La restauration remet la fiche dans la liste du registre.

## Ce qui ne va pas dans la Corbeille

Certains éléments ne peuvent **pas être restaurés par vous-même** après la suppression, par exemple un paiement, un document demandé, une ligne de revenus ou de charges, un projet de facture, un code TVA, une ligne d'un barème de commissions et un document de la bibliothèque. La question posée avant la suppression le dit toujours : *Vous ne pourrez pas le restaurer vous-même ensuite*.

## Bon à savoir

- Une fiche **fusionnée** avec une autre ne se restaure pas : elle a été intégrée dans cette autre fiche.
- La Corbeille n'affiche que les enregistrements de **votre bureau** — vous ne voyez jamais les données supprimées d'un autre client.
- La **restauration** nécessite un droit supplémentaire : seules les personnes disposant de ce droit voient le bouton. La consultation et la restauration se règlent par rôle dans **Administration → Rôles**.
- Chaque suppression et chaque restauration est consignée dans l'historique.
