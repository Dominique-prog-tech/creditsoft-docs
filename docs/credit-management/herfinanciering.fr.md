# Refinancement

Un client qui a emprunté il y a des années à un taux plus élevé peut peut-être refinancer moins cher aujourd'hui. Cette liste montre les **crédits en cours** pour lesquels cela rapporte **assez en net** au client au taux du marché de votre bureau, la plus grande économie en haut. Vous savez ainsi qui appeler en premier.

## Ouvrir l'écran

Cliquez dans le menu de gauche sur **Refinancement**, sous *Crédit*. Vous voyez l'élément de menu si vous pouvez consulter les dossiers de crédit.

## Ce que contient la liste

![La liste Refinancement avec les colonnes Dossier, Demandeurs, Taux actuel, Taux marché, Solde, Reste (ans), Mensualité, Nouvelle mens. et Économie nette, la plus grande économie nette en haut, et en haut le choix Uniquement les opportunités.](../images/herfinanciering-lijst-fr.png "Les opportunités de refinancement, la plus grande économie d'abord"){ .volle-breedte }

| Colonne | Ce que cela signifie |
|---|---|
| **Dossier** · **Demandeurs** | Le dossier et qui a contracté le crédit |
| **Taux actuel** · **Taux marché** | Le taux du contrat, et le taux du marché de votre bureau pour la durée restante |
| **Solde** | Le solde que le client doit encore aujourd'hui |
| **Reste (ans)** | La durée restante |
| **Mensualité** · **Nouvelle mens.** | Ce que le client paie maintenant, et ce qu'il paierait au taux du marché sur la même durée restante |
| **Économie nette** | Ce qu'un refinancement rapporte au client, après tous les frais (voir ci-dessous) |

Par défaut, vous ne voyez que les **opportunités**. Choisissez en haut **Aussi sous le seuil** pour voir chaque crédit qui a pu être calculé, même si l'économie n'atteint pas les seuils de votre bureau.

Double-cliquez sur une ligne pour ouvrir le dossier. Le contrat montre comment l'économie est calculée : voir [Le refinancement dans le contrat](credit-files.md#refinancement). Vous pouvez aussi ouvrir la ligne dans un nouvel onglet.

## Comment l'économie nette est calculée

1. CreditSoft calcule à partir du tableau d'amortissement du contrat le **solde restant dû** et les **mensualités restantes**.
2. Un nouveau crédit sur ce solde, sur la même durée restante et avec le même mode de remboursement, au **taux du marché** : cela donne la nouvelle mensualité.
3. La différence sur toute la durée restante est l'**économie brute**.
4. On en déduit l'**indemnité de remploi** (trois mois d'intérêts sur le solde restant dû, le maximum légal pour un crédit hypothécaire) et les **frais fixes** de votre bureau (acte, mainlevée, frais de dossier).
5. Ce qui reste est l'**économie nette**.

Un crédit est une **opportunité** si l'écart de taux et l'économie nette atteignent tous deux les seuils de votre bureau. Les seuils et le taux du marché se règlent dans [Administration › Signaux de gestion](../beheer/beheersignalen.md#opportunite-de-refinancement).

!!! info "Indicatif : la banque décide"
    Le taux du marché est celui de votre bureau, pas l'offre d'une banque. Le taux réel dépend du client et de la banque.

## Ce qui n'est pas calculé

Sous la liste figure le nombre de crédits non calculés, et pourquoi :

- **un contrat incomplet** : le taux, le montant, la durée ou la date de début manque ;
- **un taux ou une durée impossible** : par exemple une durée de milliers de mois ou un taux de centaines de pour cent. Vérifiez ces contrats ;
- **variable après la première révision** : le taux que le client paie aujourd'hui n'est alors plus le taux du contrat ;
- **sans tableau d'amortissement** : par exemple une mensualité croissante dont la hausse annuelle n'est pas connue.

Un crédit qui ne court pas encore, ou qui est remboursé dans les cinq ans, n'y figure pas.

## Erreurs fréquentes

!!! warning
    - **La liste est vide et un message jaune apparaît en haut.** Il n'y a pas encore de taux du marché, ou il date de plus de 60 jours. Mettez-le à jour dans [Administration › Signaux de gestion](../beheer/beheersignalen.md#opportunite-de-refinancement).
    - **Une opportunité qui ne semble pas correcte.** Vérifiez dans le contrat que le taux, le montant et la date de début sont justes. Le calcul vaut ce que contient le contrat.

## Voir aussi

- [Signaux de gestion](../beheer/beheersignalen.md#opportunite-de-refinancement) : une tâche pour une opportunité de refinancement, les seuils et le taux du marché
- [Dossiers de crédit](credit-files.md#refinancement) : le calcul dans le contrat
