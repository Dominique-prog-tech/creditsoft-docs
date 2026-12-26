# Actes sans commission

Une liste de contrôle. Elle montre les dossiers dont l'acte est passé, mais pour lesquels CreditSoft ne connaît pas de commission. Vous voyez ainsi ce qu'il reste à compléter ou à régler avant le décompte.

## Ouvrir l'écran

Allez dans le menu vers **Schémas** et cliquez en haut de la liste sur **Actes sans commission**.

## Que manque-t-il ?

La dernière colonne indique par dossier ce qui manque :

| Ce qui manque | Ce que cela signifie | Ce que vous faites |
|---|---|---|
| **Pas de montant** | Le montant de la commission sur le dossier est vide ou nul | Complétez le montant sur la fiche du dossier |
| **Pas de schéma** | Le montant y est, mais il n'y a pas de schéma de commission pour l'apporteur | Créez le schéma dans le journal du dossier, sur l'onglet *Schémas de commission* |

Cliquez sur la **flèche** au début d'une ligne pour ouvrir le dossier ; avec **Ctrl-clic** (Cmd sur un Mac), il s'ouvre dans un [nouvel onglet](../getting-started/lijsten.md#dans-un-nouvel-onglet).

## Quels dossiers y figurent ?

- La **date de l'acte** est aujourd'hui ou antérieure. Un acte encore planifié ne compte pas.
- Au moins un **contrat de crédit** est au statut *Réalisé*. Une assurance solde restant dû ne compte pas comme un crédit. Si vous n'encodez pas de contrats sur un dossier, la date de l'acte suffit.
- Il n'y a **pas de schéma de commission** et **aucune ligne de commission** n'est comptabilisée.

Un dossier sans apporteur dont le montant est complété n'y figure pas : cette commission revient entièrement à votre bureau, un schéma n'est donc pas nécessaire.

## Choisir la période

Par défaut, vous voyez les actes depuis le 1er janvier de l'année passée. Avec la première liste de choix au-dessus de la liste, vous vous limitez à cette année, ou vous demandez **Tous les actes**. Avec la seconde, vous n'affichez que les dossiers sans montant, ou que ceux sans schéma.

!!! info "Un message en haut"
    Parfois, un message indique que d'autres dossiers ne figurent pas dans la liste. Ils ont bien un acte et pas de commission, mais aucun contrat de crédit n'y est au statut *Réalisé*. Vérifiez-y d'abord le statut du contrat. Votre administrateur choisit quel statut signifie *Réalisé* sous [Phases du tableau de bord](../beheer/dashboard-fases.md).

## Voir aussi

- [Schémas de commission](commission-schemes.md)
- [Commissions à confirmer](commission-to-confirm.md)
- [Reliquats de commission](../beheer/commissie-restanten.md)
