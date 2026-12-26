# Rôles et droits

L'écran **Rôles et droits** vous permet de définir quels rôles existent dans votre bureau et quels droits y sont associés, et d'attribuer ces rôles à vos utilisateurs. Un rôle est un **ensemble de droits** : celui qui reçoit le rôle obtient tous les droits de cet ensemble.

![L'écran Rôles et droits dans CreditSoft : en haut une liste déroulante pour le tenant et en dessous trois colonnes — à gauche les rôles avec le rôle système « Administrateur du client » et un champ pour ajouter un rôle, au centre l'explication des droits de ce rôle, et à droite la liste des utilisateurs ayant ce rôle.](../images/rollen-fr.png "Les rôles d'un bureau, avec les droits et les utilisateurs attribués")

## Ouvrir l'écran

Dans la barre latérale, cliquez sur **Administration**, puis sur la tuile **Rôles** (sous *Accès*). En haut, le lien **← Retour à l'administration** vous ramène à l'aperçu.

## Le rôle système « Administrateur du client »

Il existe un rôle fixe : **Administrateur du client**. Il possède **automatiquement tous les droits** pouvant être attribués au sein de votre bureau — les nouveaux droits s'y ajoutent d'office. Ce rôle ne peut être ni modifié ni supprimé. Attribuez-le à la personne autorisée à gérer entièrement votre bureau.

!!! tip "Ne déléguer qu'une partie de la gestion ?"
    Pour n'accorder qu'une partie des compétences à quelqu'un, créez un **rôle personnalisé** avec exactement les droits voulus (voir ci-dessous).

## Créer un rôle

En bas, sous **Nouveau rôle**, saisissez un nom et cliquez sur **Ajouter**. Le rôle apparaît dans la liste.

## Attribuer des droits

Cliquez sur un rôle pour l'ouvrir. À droite, cochez les **droits** associés au rôle. Les modifications sont enregistrées immédiatement.

## Consulter et modifier sont deux droits distincts

Pour la plupart des écrans, deux droits vont de pair : l'un pour **consulter** l'écran, l'autre pour y
**modifier**. Si vous n'accordez à un rôle que le droit de consultation, la personne ouvre l'écran normalement,
mais les boutons pour enregistrer, ajouter ou supprimer n'y sont pas. Dans l'agenda, elle ne peut alors ni
déplacer ni redimensionner un rendez-vous.

Pour le dossier de crédit, cela va un peu plus loin : **Supprimer les dossiers de crédit** est un droit distinct.
Celui qui peut mettre les dossiers à jour ne doit pas pour autant pouvoir les faire disparaître. Les croix
*à l'intérieur* d'un dossier — une partie, un contrat, une remarque — relèvent bien de *modifier*.

Pour les [factures](../facturatie/facturen.md), il y en a trois : **Voir les factures**, **Préparer des factures** et
**Rendre définitives et envoyer les factures**. Un utilisateur ordinaire peut consulter et préparer des factures. Le
troisième droit s'attribue par un rôle à qui peut l'exercer : une facture définitive reçoit un numéro qui ne disparaît
jamais, et part vers votre client.

Sur le [tableau de bord](../getting-started/dashboard.md#par-collaborateur), un droit n'appartient pas à un utilisateur ordinaire :
**Voir les performances de tous les collaborateurs**. Il permet de voir, dans le tableau *Par collaborateur*, les chiffres de tous
les collègues. Sans ce droit, chaque collaborateur n'y voit que sa propre ligne. Attribuez-le par un rôle à qui peut l'exercer.

**Gérer les objectifs des collaborateurs** est un droit distinct : il permet de fixer les
[objectifs par collaborateur](../getting-started/dashboard.md#objectifs-par-collaborateur), et de voir sur cet écran les objectifs
de tous. Un utilisateur ordinaire n'a pas non plus ce droit.

## Attribuer un rôle à des utilisateurs

Lorsqu'un rôle est ouvert, vous voyez la liste **Utilisateurs ayant ce rôle**. Cochez les utilisateurs qui doivent recevoir le rôle (ou décochez pour le retirer).
