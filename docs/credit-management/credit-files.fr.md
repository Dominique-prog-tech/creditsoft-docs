# Dossiers de crédit

Le dossier de crédit est le cœur de CreditSoft. Tout ce qui se rapporte à une demande de crédit — les demandeurs, le bien, les contrats, les parties concernées et les documents demandés — figure au même endroit, sur une seule page.

## Ouvrir l'écran

Dans la barre latérale, cliquez sur **Crédit**, puis sur **Dossiers de crédit**.

## La liste

![La liste des dossiers de crédit : en haut les filtres par statut, par apporteur et par propriétaire avec le nombre de dossiers trouvés, en dessous le tableau indiquant par dossier une case à cocher, une flèche qui ouvre le dossier dans un nouvel onglet, le numéro de dossier, le statut, le montant du crédit, le demandeur, l'apporteur, l'institution, le propriétaire, la date de dépôt et la date de l'acte.](../images/kredietdossiers-lijst-fr.png "Tous les dossiers de crédit du bureau"){ .volle-breedte }

Par dossier, vous voyez qui en fait la demande, par qui il passe et où il en est :

| Colonne | Ce qu'elle affiche |
|---|---|
| **N° de dossier** | Le numéro interne du dossier |
| **Statut** | Où en est le dossier |
| **Type de crédit** | La nature du crédit, par exemple un crédit à la consommation ou un leasing ; uniquement pour un bureau sans liste de produits |
| **Montant du crédit** | Le montant effectivement accordé |
| **Demandeur** | Tous les demandeurs du dossier, à la suite |
| **Apporteur** | L'apporteur par lequel le dossier est arrivé |
| **Institution** | L'institution de crédit |
| **Propriétaire** | Le collaborateur qui suit le dossier |
| **Date d'introduction** | Quand le dossier a été introduit |
| **Date de l'acte** | Le jour où l'acte est passé |

Via **Choisir les colonnes**, vous en ajoutez six autres : *Sales*, *Crédit demandé*, *Investissement total*, *Apport propre*, *Quotité* et *Bien*. Elles sont masquées par défaut, car tous les bureaux ne les remplissent pas, et parce que la liste ne tiendrait plus à côté du journal. Votre choix est mémorisé pour la fois suivante.

### Créer un dossier

Avec **Nouveau dossier** en haut de la liste, vous créez un dossier vide. Le statut de départ varie d'un bureau à l'autre : CreditSoft le demande donc une fois plutôt que de le deviner. La liste ne propose que les statuts **en usage** ; ceux que vous avez retirés n'y figurent pas.

!!! tip "Configurez-le une fois et la question disparaît"
    Si vous fixez le statut de départ sous **Administration → Phases du tableau de bord**, il n'est plus demandé et un nouveau dossier s'ouvre directement comme fiche.

!!! note "Sans statuts, pas de dossier"
    Si votre bureau n'a pas encore de statuts de dossier, CreditSoft le signale et ne crée pas de dossier. ADM-Concept prépare cette liste pour vous ; contactez-nous.

!!! info "Le numéro de dossier"
    CreditSoft peut attribuer lui-même le numéro de dossier : un nouveau dossier reçoit alors automatiquement le numéro suivant de la série, et deux dossiers ne reçoivent jamais le même. Cette numérotation s'active par bureau ; demandez-la à ADM-Concept, avec le numéro auquel la série doit commencer. Si vous encodez malgré tout un numéro vous-même, il doit être libre : CreditSoft refuse, à l'enregistrement, un numéro qui figure déjà sur un autre dossier. Si la numérotation n'est pas activée, vous encodez le numéro vous-même et CreditSoft ne le vérifie pas.

### Rechercher et filtrer

- **Rechercher** — le champ de recherche porte sur toutes les colonnes **visibles**. Si vous activez une colonne via le sélecteur, la recherche s'y applique aussitôt.
- **Statut**, **Apporteur** et **Propriétaire** — les trois listes de choix du haut. Elles n'affichent que ce qui figure dans vos dossiers, donc aucun statut sans dossier. *Apporteur* n'affiche en outre que les apporteurs présents dans le statut et le propriétaire choisis : si vous choisissez d'abord un statut, un apporteur sans dossier dans ce statut n'y figure pas. Sous *Propriétaire* figure aussi **Sans propriétaire**, s'il y a de tels dossiers.
- **Par date** — les colonnes **Date d'introduction** et **Date de l'acte** se filtrent via l'entonnoir sur l'en-tête de colonne, ou via le constructeur de filtres pour une plage telle que « entre le 1er janvier et le 30 juin ». Voir [Filtrer et rechercher dans les listes](filteren-in-lijsten.md).
- **Depuis le tableau de bord** — si vous arrivez depuis une phase ou depuis les [Dossiers à l'arrêt](../getting-started/dashboard.md#dossiers-a-larret) du tableau de bord, la liste est déjà filtrée. Le filtre actif s'affiche en haut, avec un bouton **Effacer le filtre** à côté.
- **Exporter** — vers Excel ou CSV, avec les filtres actifs à ce moment-là. L'export suit la langue de votre écran.

**[Journal](../journaal/overzicht.md)** — cliquez à droite sur le rail **Journal** pour consulter les [tâches](../journaal/taken.md), [notes](../journaal/notities.md), les appels, [pièces jointes](../journaal/bijlagen.md), le [courrier](../journaal/mailverkeer.md), les schémas de commission et l'[historique](../journaal/logboek.md) du dossier sélectionné sans l'ouvrir.

**Double-cliquez** une ligne pour ouvrir le dossier.

Pour ouvrir le dossier dans un **nouvel onglet** de votre navigateur, maintenez **Ctrl** enfoncé (**Cmd** sur un Mac) en cliquant sur la ligne, cliquez avec la molette, ou cliquez sur la **flèche** en début de ligne. La liste reste affichée, ce qui vous permet de garder plusieurs dossiers ouverts côte à côte. Un clic droit sur la flèche ouvre le dossier dans une nouvelle fenêtre ou copie le lien. Voir [Plusieurs fiches côte à côte](../getting-started/navigatie.md#plusieurs-fiches-cote-a-cote).

### Transférer des dossiers

Un collègue s'en va, ou quelqu'un d'autre reprend ses clients : vous transférez ses dossiers en une fois.

1. Sous **Propriétaire** en haut, choisissez le collègue dont viennent les dossiers.
2. Cochez les dossiers. La case de l'en-tête coche **tous** les dossiers qui répondent à votre recherche et à vos filtres, sur toutes les pages ; en haut, vous voyez combien sont sélectionnés.
3. Cliquez sur **Transférer…** dans la bande au-dessus de la liste.
4. Choisissez **ce que** vous transférez — le *propriétaire* ou le *sales* — et **à qui**. Vous voyez aussitôt de qui viennent les dossiers ; ceux qui appartiennent déjà à ce collègue restent inchangés.
5. Laissez **Aussi les tâches ouvertes …** coché si les tâches ouvertes de ces dossiers doivent suivre. Seules les tâches attribuées à la personne précédente suivent.
6. Cliquez sur **Transférer**.

![La fenêtre Transférer des dossiers : en haut le choix de ce que vous transférez (propriétaire ou sales) et le collègue à qui, en dessous la case pour les tâches ouvertes et un aperçu de qui détient aujourd'hui les dossiers sélectionnés.](../images/kredietdossiers-overdragen-fr.png "Transférer des dossiers à un collègue")

!!! note "Un collègue sans compte"
    Une tâche est liée à un compte. Si le collègue à qui vous transférez n'a pas de compte, les dossiers sont bien transférés mais les tâches restent où elles sont. CreditSoft l'indique dans la fenêtre.

Un transfert ne change rien à la date de la dernière activité : un [dossier à l'arrêt](../getting-started/dashboard.md#dossiers-a-larret) reste à l'arrêt jusqu'à ce que quelqu'un s'en occupe. Qui a transféré quoi, de qui à qui, figure dans l'[historique](../journaal/logboek.md) de chaque dossier et dans le journal des actions.

### Envoyer un e-mail groupé

Pour écrire en une fois aux demandeurs d'une série de dossiers — le bureau ferme, une nouvelle façon de travailler :

1. Cochez les dossiers. La case de l'en-tête coche tout ce qui répond à votre recherche et à vos filtres, sur toutes les pages.
2. Cliquez sur **E-mail groupé…** dans la bande au-dessus de la liste.
3. Vérifiez qui reçoit l'e-mail, choisissez un modèle ou tapez un texte libre, puis cliquez sur **Aperçu**.
4. Cliquez sur **Envoyer** et confirmez.

Chaque demandeur ayant une adresse e-mail reçoit son propre e-mail, qui figure ensuite dans le courrier du dossier.
Qui est ignoré et pourquoi, et comment fonctionne le lien de désinscription : voir
[Courrier](../journaal/mailverkeer.md#un-e-mail-groupe). Le bouton requiert le droit **Envoyer un e-mail groupé**.

### Le tableau { #bord }

Avec le bouton **Tableau** dans la barre d'outils de la liste, à côté du nombre de dossiers, vous voyez les mêmes dossiers sous forme de cartes, en colonnes par étape. **Liste**, en haut à droite du tableau, vous ramène à la liste. CreditSoft retient votre choix pour la prochaine fois.

![Le tableau des Dossiers de crédit : en haut le champ de recherche, les filtres Tous les statuts, Tous les apporteurs et Tous les propriétaires, le nombre de dossiers et à droite le bouton Liste. En dessous, la phrase indiquant que le tableau suit le statut du dossier, avec le lien Modifier, puis les colonnes par statut de dossier sous leur phase : Nouveau dossier et Crédit en négociation sous En traitement, Crédit introduit, Crédit approuvé et Offre de crédit signée sous Introduit, chacune avec le nombre de dossiers. Chaque carte montre le numéro du dossier, les demandeurs, le montant, l'institution et le responsable, avec en haut à droite l'icône pour déplacer la carte.](../images/kredietdossiers-bord-fr.png "Le tableau : les dossiers en cartes, par statut sous leur phase"){ .volle-breedte }

**Ce que suit le tableau.** Dans certains bureaux, l'étape d'un dossier se trouve dans le statut du dossier, dans d'autres dans le statut du contrat de crédit. Votre bureau le choisit une fois, sous **Administration → Phases du tableau de bord** (voir [Le tableau des dossiers de crédit](../beheer/dashboard-fases.md#bord)). Tant que rien n'est choisi, le tableau le demande à la personne qui peut gérer les phases, avec une proposition tirée de vos dossiers.

- Si le tableau suit le **dossier**, chaque carte est un dossier et chaque colonne un statut de dossier, sous sa phase. Dans une phase, les statuts suivent l'**Ordre sur le tableau** que votre bureau a choisi dans les [Phases du tableau de bord](../beheer/dashboard-fases.md#rattacher-les-statuts-de-dossier-a-une-phase) ; à valeur égale, l'ordre de la liste de choix.
- Si le tableau suit le **contrat**, chaque carte est un contrat de crédit d'un dossier en cours, avec le numéro du contrat et celui du dossier, et chaque colonne un statut de contrat, sous sa signification (*À introduire*, *Introduit*). Les assurances solde restant dû n'y figurent pas.

**Les colonnes.**

- Une étape clôturée (une phase comme *Finalisé* ou *Sans suite*, ou la signification *Réalisé* ou *Sans suite*) ne montre que le nombre.
- Une colonne montre les 50 cartes modifiées en dernier. S'il y en a davantage, le nombre restant figure en bas. Si le tableau suit le dossier, un clic dessus ouvre la liste avec ce statut. Le tableau reste ensuite votre affichage habituel.
- Un statut qui n'est lié à aucune phase, ou qui n'a pas de signification pour un contrat, figure sous **Non classé**, dans sa propre colonne. Vous le classez sous [Phases du tableau de bord](../beheer/dashboard-fases.md). Cette colonne n'apparaît que lorsqu'une carte s'y trouve : un statut que personne n'utilise ne figure pas non plus dans Phases du tableau de bord.
- Un dossier sur un statut que votre bureau a archivé figure dans **Autres statuts**. Ouvrez le dossier pour choisir un statut.

**Une carte.** Le numéro, les demandeurs, le montant, l'institution, le responsable et la date de la dernière modification. Cliquez sur le numéro pour ouvrir le dossier.

**Filtres.** Les listes **Statut**, **Apporteur** et **Propriétaire** fonctionnent comme dans la liste. Le champ de recherche du tableau cherche sur le numéro, le demandeur, l'institution et le responsable.

**Déplacer une carte.** Cliquez sur l'icône aux deux flèches à droite de la carte, choisissez la nouvelle étape sous **Vers** et cliquez sur **Déplacer**. C'est la même chose que modifier le statut sur la fiche et enregistrer : les mêmes droits et les mêmes champs obligatoires. S'il manque un champ obligatoire, la fenêtre l'indique, avec un lien vers la fiche. L'icône n'apparaît que pour les personnes qui peuvent modifier les dossiers.

**Glisser.** Vous pouvez aussi faire glisser une carte avec la souris vers une autre colonne. Pendant le glissement, les colonnes où la carte peut aller reçoivent un contour en pointillé. Quand vous lâchez la carte, elle est déplacée comme avec l'icône. Si un e-mail peut partir, la fenêtre s'ouvre d'abord, avec la nouvelle étape déjà remplie ; vous choisissez vous-même de déplacer ou non. Si l'enregistrement échoue, la fenêtre s'ouvre avec la raison et la carte reste où elle était. Sur une tablette, utilisez l'icône.

!!! warning "Une nouvelle étape peut envoyer un e-mail"
    Si un [e-mail par moment](../beheer/mail-momenten.md) est lié au nouveau statut, la fenêtre le signale avant que vous déplaciez : soit l'e-mail part immédiatement, soit la fenêtre d'e-mail s'ouvre et vous l'envoyez vous-même. Voir [Un e-mail lors d'un nouveau statut](#un-e-mail-lors-dun-nouveau-statut).

## Le dossier

![Un dossier de crédit ouvert : en haut l'aperçu avec les demandeurs, les données clés, les cinq étapes du dossier et Requiert votre attention ; en dessous le bloc principal avec le statut, le numéro de dossier, le propriétaire et le responsable commercial sous forme de listes déroulantes, l'institution financière, l'apporteur, le montant du crédit, le montant de commission avec la case Retenir à côté et la date d'acte, et à droite les boutons Enregistrer, Annuler, Imprimer l'aperçu et Supprimer. En dessous, à gauche les dates de dépôt et d'approbation avec le type de dossier, la signature de l'offre à côté de la date limite de l'offre, les dates limites de l'acte et des conditions suspensives, À revoir le avec le motif à côté, le but, la valeur estimée et la quotité avec la case Offre signée envoyée ainsi que le champ Remarques internes. À droite les demandeurs de crédit avec, pour chacun, le nombre de revenus et de charges, en dessous les contrats et les onglets Parties, Remarques, Demandés, Prêts et charges et Patrimoine, chacun avec un compteur, ainsi que Fiche d'investissement & bien, Conseil, Signature et Factures.](../images/kredietdossier-fiche-fr.png "Le dossier de crédit : tout sur une seule page"){ .volle-breedte }

Le dossier tient sur une seule page. En haut figure un [aperçu](#overzicht) de tout le dossier, puis le bloc principal qui reprend les données dont vous avez le plus souvent besoin ; en dessous, les dates et le bien à gauche, les demandeurs de crédit et les contrats à droite, chacun aussi haut que son contenu. À côté du numéro de dossier, tout en haut, figure le statut, dans la couleur de sa phase, comme sur le [tableau de bord](../getting-started/dashboard.md). Une petite ligne grise indique quand le dossier ou l'un de ses contrats a été modifié pour la dernière fois et par qui ; un dossier qui n'a plus été modifié depuis le passage à CreditSoft n'affiche pas cette ligne. En bas à droite, **Parties**, **Remarques**, **Demandés** et **Prêts et charges** figurent côte à côte sous forme d'onglets — quatre listes qui partagent le même emplacement, pour que vous puissiez les atteindre toutes les quatre sans faire défiler la page.

### L'aperçu en haut { #overzicht }

![L'aperçu en haut d'un dossier de crédit : à gauche les noms des demandeurs, avec le montant du crédit, l'institution, la quotité, l'apporteur et le propriétaire ; en dessous les cinq étapes Introduit, Approuvé, Offre signée, Conditions suspensives et Acte, avec la date à laquelle une étape a été franchie ou la date limite ; à droite Requiert votre attention, avec les documents demandés qui ne sont pas encore en ordre et un délai dépassé.](../images/kredietdossier-overzicht-fr.png "Qui, combien, où en est le dossier et ce qui reste à faire"){ .volle-breedte }

En haut du dossier, vous voyez d'un coup d'œil qui, combien, où en est le dossier et ce qui reste à faire. Vous n'y modifiez rien : l'aperçu montre ce qui est enregistré dans les champs en dessous.

- **Les données clés** : les demandeurs et le but, le montant du crédit, l'institution financière, la quotité, l'apporteur et le propriétaire.
- **Les cinq étapes** : *Introduit*, *Approuvé*, *Offre signée*, *Conditions suspensives* et *Acte*. Une étape franchie est en vert, avec sa date. Une étape encore ouverte montre sa date limite : en orange si elle tombe dans la [fenêtre de votre bureau](../beheer/dashboard-fases.md), en rouge si elle est dépassée. Une date d'acte encore à venir figure comme *prévu*.
- **Requiert votre attention** : les documents demandés qui ne sont pas encore en ordre, une signature en attente, un délai qui approche ou qui est dépassé, un dossier à revoir et une révision du taux à venir. Une ligne sur les documents ou la signature ouvre l'onglet où vous le réglez. S'il n'y a rien, vous lisez *Rien d'urgent*.

Une étape compte aussi comme franchie lorsqu'une étape suivante l'est : une offre signée a été introduite et approuvée, même si ces dates sont vides. Aucune date n'apparaît alors. Si l'offre est signée (une *Date de signature de l'offre* ou la case *Offre signée envoyée*), la date limite de l'offre ne demande plus d'attention. Une fois l'acte passé, l'acte, les conditions suspensives et le certificat PEB ne demandent plus rien non plus. Le tableau de bord suit la même règle.

!!! tip "Replier"
    La flèche à gauche replie l'aperçu sur une seule ligne : les demandeurs, le but et le nombre de points qui demandent attention. Sur un écran plus petit, vous gardez ainsi plus de place pour les champs. CreditSoft retient votre choix, même sur un autre ordinateur.

L'aperçu suit ce qui est enregistré. Si vous modifiez une date, vous le voyez dans l'aperçu après **Enregistrer**.

### Données du dossier

Le bloc d'en-tête porte ce dont vous avez le plus souvent besoin : numéro interne, **propriétaire**, **sales**, **statut**, institution financière, apporteur, le montant du crédit avec la case *Retenir*, et la date de l'acte. Si votre bureau travaille sans liste de produits, **Type de crédit** y figure aussi : la nature du crédit, par exemple un crédit à la consommation ou un leasing.

Dans la carte en dessous à gauche figurent en haut les dates de dépôt et d'approbation, avec le type de dossier. En dessous, la signature de l'offre se trouve à côté de la date limite de l'offre, suivie des dates limites de l'acte et des conditions suspensives. Ces trois dates limites apparaissent sur le [tableau de bord](../getting-started/dashboard.md) parmi les délais. En dessous figure **À revoir le** avec un **motif** : la date à laquelle vous voulez réexaminer le dossier, même longtemps après l'acte. Si la date de l'acte est remplie, le lien **Un an après l'acte** complète la date pour vous. Le dossier apparaît alors sur le [tableau de bord](../getting-started/dashboard.md#le-suivi-des-credits-en-cours) sous *À revoir*, avec le motif. Le bas de la carte reprend le but, la valeur estimée et la quotité.

!!! tip "Un montant vide reste vide"
    Si vous laissez un montant non renseigné, il reste vide — il ne devient pas 0 €. La distinction compte : pour un dossier sans montant de crédit, vous voyez qu'il n'est pas encore connu, et non qu'il serait nul.

**Propriétaire** et **Sales** sont des listes déroulantes de vos collaborateurs. Vous pouvez y taper pour rechercher, et la croix vide à nouveau le champ.

Deux cases méritent votre attention :

- **Retenir** — à côté du montant de commission : détermine si la commission de ce dossier est retenue.
- **Offre signée envoyée** — vous avez transmis l'offre signée.

En bas du bloc figure **Remarques internes** : un champ de texte libre pour vos propres notes sur ce dossier. C'est autre chose que l'onglet *Remarques*, où chaque ligne porte l'auteur et la date.

### Proposition selon le barème { #proposition-selon-le-bareme }

Si votre bureau a un [barème des commissions](../beheer/commissiebarema.md) qui couvre ce dossier, une ligne figure sous les données du dossier : **Proposition selon le barème**, avec le montant que le barème calcule pour ce dossier. Si la compagnie ne figure pas dans le barème, ou si l'acte précède la première version, cette ligne n'apparaît pas — sauf si un remboursement anticipé est indiqué sur le dossier.

- **Reprendre** place le montant proposé dans le champ *Montant de commission*. Rien n'est encore enregistré : vous vérifiez et cliquez sur **Enregistrer**, comme pour toute modification. Si le montant y figure déjà, la mention *figure déjà dans le champ* apparaît.
- **détails ▸** déplie l'explication : par contrat (ou pour le dossier s'il n'y a pas de contrats) la compagnie, le pourcentage, le montant de calcul et la version du barème qui s'applique.

![La proposition selon le barème sur un dossier, dépliée : le montant avec le lien Reprendre, l'explication par contrat avec la compagnie, le pourcentage et le montant, la version du barème, la liste Renonciation à la commission et en bas le lien Remboursement anticipé ou exigibilité.](../images/kredietdossier-commissievoorstel-fr.png "La proposition selon le barème, dépliée"){ .volle-breedte }

S'il y a quelque chose à choisir, la ligne se déplie d'elle-même :

- **Choisissez la formule** — la compagnie a plusieurs formules et le produit ne décide pas laquelle. Choisissez celle de ce crédit. **autre formule** permet de choisir à nouveau.
- **Renonciation à la commission** — si la règle a des paliers de réduction de taux, vous choisissez ici combien de commission vous cédez. L'explication montre alors le calcul et la réduction de taux pour le client. Si vous choisissez ensuite une autre formule, la renonciation choisie tombe.

La proposition calcule avec les données **enregistrées** : le montant des contrats (ou le montant octroyé, sinon le montant demandé), la durée, le taux et la date d'acte. Si vous les modifiez, enregistrez d'abord.

#### Remboursement anticipé ou exigibilité

En bas de la proposition dépliée figure le lien **Remboursement anticipé ou exigibilité…**. Vous y indiquez la date à laquelle tout le dossier s'est terminé plus tôt, et s'il s'agit d'un remboursement ou d'une exigibilité. Une date future est refusée. Le dossier arrive alors sur la liste [Récupérations à confirmer](commission-clawback.md) ; tant qu'il n'y est pas traité, vous pouvez encore **modifier** ou **effacer** la date. Ensuite figure *récupération traitée le*.

### Motif d'abandon

Si le **statut** clôture le dossier sans acte — par exemple *Crédit refusé* ou *Sans suite* —, deux champs figurent sous le statut : **Motif d'abandon** et **Précision**. Indiquez si la banque a refusé ou si le client a renoncé, et pourquoi. Dans la précision, vous écrivez ce que le choix ne dit pas.

![Le bloc principal d'un dossier de crédit avec le statut Crédit refusé : sous le statut, le numéro de dossier et le propriétaire figurent le champ Motif d'abandon avec le choix Banque : quotité trop élevée et le champ Précision.](../images/kredietdossier-reden-afvallen-fr.png "Pourquoi ce dossier a été abandonné"){ .volle-breedte }

- Le champ apparaît dès que vous choisissez un tel statut. Les statuts qui clôturent un dossier se règlent dans les **Phases du tableau de bord** : un statut dans une phase finale qui ne compte pas comme *réussie*. Si votre bureau n'a pas encore réglé de phases, le champ figure sur chaque dossier.
- Un motif n'est pas obligatoire. L'onglet *Production* du [tableau de bord](../getting-started/dashboard.md#longlet-production) montre pourquoi vos dossiers sont abandonnés, et aussi pour combien un motif est rempli.
- Si vous rouvrez le dossier plus tard, le champ disparaît. Le motif reste enregistré, mais ne compte plus.
- Vous adaptez les motifs sous [Listes de choix](../beheer/keuzelijsten.md#le-motif-dabandon).
- Vos apporteurs voient le motif dans leur portail, mais ne peuvent pas le modifier.

### Bien

Sur la fiche elle-même figure la **valeur estimée**, avec la quotité à côté.

Le reste du bien se trouve dans l'onglet **Fiche d'investissement & bien**, en bas du dossier, à côté de
*Patrimoine*. Le bouton **Fiche d'investissement & bien**, en bas du bloc d'en-tête, ouvre cet onglet et l'amène à
l'écran. En haut de l'onglet figurent l'adresse du bien, le type de bien, la date de validité du PEB et la case
**Libre choix de l'assurance incendie**. En dessous, vous établissez le calcul d'investissement complet : achat,
construction neuve, rénovation, frais de notaire, inscription hypothécaire et tous les autres postes, avec en bas
l'**investissement total**, l'**apport propre** et le **crédit demandé**.

Les champs de l'onglet font partie du dossier : vous les enregistrez avec **Enregistrer** du dossier, comme tout autre
champ.

Vous ne saisissez pas vous-même l'**Investissement total** et le **Crédit demandé**. CreditSoft les calcule à partir
des montants au-dessus et de votre apport propre, et ils se mettent à jour immédiatement lorsque vous modifiez un
montant. Le crédit demandé est l'investissement total moins l'apport propre. Tant que vous ne modifiez rien dans
l'onglet, ce sont les montants enregistrés qui figurent.

Sous l'achat figurent deux champs qui déterminent ensemble les droits d'enregistrement : **Seule habitation
propre** (*Oui*, *Non* ou *Inconnu*) et la **Date du compromis**. Le taux réduit ne vaut que pour la seule
habitation propre. En Flandre, il est de 2 % pour un compromis jusqu'au 31 décembre 2026 inclus, et de 3 % pour un
compromis à partir du 1er janvier 2027. C'est la date du compromis qui compte, même si l'acte n'est passé que plus tard.
Si l'acheteur et le vendeur se sont seulement accordé une **option** (une option croisée), ce n'est pas encore un
compromis : c'est alors la date de l'acte qui compte. Indiquez dans ce cas cette date sous **Date du compromis**. Pour un
acte passé après le 30 avril 2027, l'administration fiscale flamande demande toujours une preuve de la date du compromis.

#### Estimer les frais d'achat

Sous l'achat figure **Estimer les frais d'achat…**. Ce bouton ouvre une fenêtre qui estime trois frais selon les
tarifs légaux et les montants fixes des notaires : les **droits d'enregistrement**, les **frais de notaire** (de
l'acte d'achat et de l'acte de crédit) et l'**inscription hypothécaire**. Rien n'est rempli tout seul.

En haut, vous choisissez avec quoi le calcul se fait :

- **Objet de l'estimation** : un achat, un crédit seul, un refinancement, une construction neuve ou un autre objet.
  CreditSoft le remplit à partir du but du dossier, si votre bureau l'a confirmé dans les
  [Listes de choix](../beheer/keuzelijsten.md#lobjet-pour-lestimation-dun-but-du-credit). Sinon, vous le choisissez
  ici, pour cette estimation uniquement.
- **Région du bien** : vous la choisissez toujours vous-même. CreditSoft ne la déduit pas de l'adresse.
- **Crédit** : proposé avec le crédit demandé de la fiche. Vous pouvez l'adapter.
- Trois cases pour un bien particulier : un **terrain** (bois, terre agricole, terrain), un **bien mixte** (pas
  uniquement habitation) et un bien **à l'étranger**.

Le prix d'achat, **Seule habitation propre** et le mandat hypothécaire viennent de la fiche ; la fenêtre les affiche
sur une ligne. En dessous figure la date utilisée pour le calcul : la date du compromis, sinon celle de l'acte,
sinon aujourd'hui.

L'estimation est présentée par champ de la fiche : **Frais d'achat du bien** (les droits d'enregistrement),
**Frais de notaire** et **Inscription hypothécaire**. Sous chaque champ figurent les postes, avec l'origine du tarif.
À côté de chaque champ, vous voyez ce que la fiche contient actuellement. **Reprendre** place le montant dans ce
champ ; ensuite, la fenêtre indique *repris*. Enregistrez ensuite le dossier.

![La fenêtre Estimation des frais d'achat d'un dossier. En haut, l'objet Achat (avec ou sans travaux) d'après le but du crédit, la région Région flamande, le crédit et trois cases pour un terrain, un bien mixte et un bien à l'étranger. En dessous, la ligne avec le prix d'achat, seule habitation propre oui et aucun mandat hypothécaire, et la date utilisée pour le calcul. Ensuite les trois champs Frais d'achat du bien, Frais de notaire et Inscription hypothécaire, chacun avec son montant, le contenu actuel de la fiche et le bouton Reprendre, et en dessous les postes avec leur origine. En bas, le total.](../images/kredietdossier-raming-fr.png "L'estimation des frais d'achat, par champ de la fiche d'investissement"){ .volle-breedte }

La reprise n'est possible que si l'estimation est complète. Pour un achat sans crédit, vous voyez déjà les frais de
l'achat, mais pas encore ceux du crédit ; saisissez alors d'abord le crédit.

S'il manque quelque chose, la fenêtre indique quoi et où le saisir. Parfois il n'y a pas d'estimation, et la fenêtre
dit pourquoi : pour une construction neuve (la TVA s'applique en partie), avec un mandat hypothécaire, pour un
terrain, pour un bien à l'étranger, pour un objet que l'estimation ne connaît pas, et pour une date antérieure à 2026
(CreditSoft n'a pas de tarifs pour cette période). Saisissez alors les frais vous-même.

!!! tip "Le crédit demandé augmente aussi"
    Le crédit demandé est l'investissement total moins l'apport propre. Si vous reprenez les frais, il augmente
    aussitôt de ces frais, et les frais du crédit augmentent donc un peu aussi. Si vous voulez que
    l'estimation calcule avec ce crédit plus élevé, adaptez le crédit dans la fenêtre.

!!! info "Le décompte du notaire fait foi"
    Ceci est une estimation de CreditSoft. Une remarque l'accompagne parfois. Pour une seule habitation propre en
    Flandre, elle indique par exemple si le calcul applique 2 % ou 3 %, et la différence avec l'autre taux.

### Demandeurs de crédit

Qui demande le crédit. Liez une relation existante avec **+ Lier un demandeur**. La liste indique, pour chaque demandeur, combien de **revenus** et combien de **charges** ont été saisis. Ouvrez un demandeur et cliquez sur **Données du client** pour ouvrir sa fiche de relation.

Si la personne que vous liez porte encore un **type de contact**, comme *Prospect*, CreditSoft demande après
l'enregistrement s'il peut être effacé. Elle disparaît ainsi de votre liste de prospects : elle est désormais
cliente. **Conserver** garde le type ; la question ne revient pas lorsque vous enregistrez plus tard le même
demandeur. Pour une entreprise comme demandeur, CreditSoft ne pose pas la question.

Double-cliquez un demandeur pour ouvrir sa fenêtre. Elle compte trois onglets :

- **Général** — la relation. Le bouton **Enregistrer** en bas porte sur cet onglet.
- **Revenus** — chaque revenu est une ligne : le type, le montant et si ce montant vaut **par mois** ou **par an**, avec l'employeur, la fonction, le type de contrat et la période pendant laquelle il court.
- **Prêts et charges** — les crédits que le demandeur rembourse aujourd'hui, et ses charges fixes. Voir [Prêts et charges](#prets-et-charges) ci-dessous.

![La fenêtre d'un demandeur de crédit sur l'onglet Revenus : en haut les onglets Général, Revenus et Prêts et charges, chacun avec un compteur, en dessous le bouton Ajouter un revenu et une liste indiquant pour chaque revenu le type, le montant, la période par mois ou par an, l'employeur et les dates de début et de fin ; en bas les boutons Enregistrer, Annuler et Supprimer.](../images/kredietdossier-aanvrager-inkomsten-fr.png "La fenêtre d'un demandeur, avec ses revenus")

Une ligne s'enregistre dans sa propre fenêtre : elle figure immédiatement sur le dossier, indépendamment du bouton **Enregistrer** du demandeur. Un demandeur que vous venez de rattacher, vous l'enregistrez donc d'abord ; ensuite vous ajoutez ses revenus et ses charges.

!!! tip "Le type propose la période"
    Si vous choisissez *Pécule de vacances* ou *Prime de fin d'année*, la période passe à **Par an** ; pour les autres types, à **Par mois**. Vous pouvez toujours la modifier.

Vous gérez vous-même les types de revenu sous **Administration → [Listes de choix](../beheer/keuzelijsten.md)**, dans la liste *Type de revenu*. Chaque bureau démarre avec les mêmes onze : revenu mensuel net, revenu étranger, pécule de vacances, prime de fin d'année, chèques-repas, allocations familiales, quatre types de revenus locatifs (privés ou professionnels, actuels ou futurs) et autre revenu.

!!! note "Pas de totaux"
    CreditSoft n'additionne pas les revenus et ne calcule pas de taux d'endettement. Un salaire mensuel et une prime annuelle ne s'additionnent pas simplement, et une somme inexacte se lit malgré tout comme une réponse.

### Prêts et charges

Pour une nouvelle ligne, vous choisissez d'abord le **type**. Ce que la fenêtre demande ensuite en dépend.

Un **prêt** — crédit hypothécaire, prêt à tempérament, vente à tempérament, ouverture de crédit ou leasing — demande l'organisme de crédit, le numéro de contrat, la durée, le montant initial, le solde, le remboursement mensuel, le taux d'intérêt, les dates de début et de fin, la régularité du remboursement (régulier, régularisé ou fiché) et une éventuelle indemnité de remploi.

- **Institution de crédit** propose vos institutions de crédit, mais vous pouvez aussi y taper un autre nom : un prêt en cours se trouve souvent auprès d'une banque avec laquelle vous ne travaillez pas.
- Cochez **Reprendre** lorsque le nouveau crédit reprend ce prêt.

Pour un **loyer**, une **pension alimentaire** ou une **autre charge**, la fenêtre ne demande que le montant par mois et la période, avec la case **Disparaît après le nouveau crédit** — par exemple le loyer qui s'arrête lorsque votre client emménage dans son nouveau logement.

Sur le dossier lui-même figure l'onglet **Prêts et charges**, à côté de *Parties*, *Remarques* et *Demandés* : les lignes de tous les demandeurs réunies, avec une colonne **Demandeur**. Vous voyez ainsi, à côté des contrats du nouveau crédit, ce que vos clients remboursent déjà aujourd'hui. La colonne **Après le crédit** indique quels prêts sont repris et quelles charges disparaissent. Vous pouvez aussi y ajouter directement une ligne ; vous choisissez alors d'abord le demandeur.

![Un dossier de crédit avec, en bas à droite, l'onglet Prêts et charges ouvert, à côté de Parties, Remarques et Demandés : pour chaque ligne le demandeur, le type, l'organisme de crédit, le solde, le montant par mois, la date de fin et, dans la colonne Après le crédit, si le prêt est repris ou si la charge disparaît. Au-dessus, les contrats du nouveau crédit.](../images/kredietdossier-leningen-lasten-fr.png "Ce que vos clients remboursent déjà aujourd'hui, à côté du nouveau crédit"){ .volle-breedte }

!!! tip "Dans la fiche d'investissement"
    Sous **Solde reprise de crédits**, la fiche d'investissement affiche la somme des soldes des prêts que vous avez cochés *Reprendre*. C'est une aide à la saisie : le montant du champ lui-même, c'est vous qui le fixez.

### Patrimoine

L'onglet **Patrimoine** affiche les biens que votre client possède déjà — à côté du bien que ce crédit finance,
qui reste sous *Fiche d'investissement & bien*. Pour chaque bien, vous voyez l'adresse, le type, le propriétaire,
la valeur, le solde restant dû et le loyer mensuel. En bas figure une **ligne de total** avec la valeur totale,
le solde restant dû total et le loyer mensuel total. Une colonne dans laquelle aucun bien ne porte de montant
affiche un tiret et non 0,00 €.

![Un dossier de crédit avec, en bas à droite, l'onglet Patrimoine ouvert, à côté de Parties, Remarques, Demandés et Prêts et charges : trois biens avec pour chaque ligne l'adresse, le type, le propriétaire, la valeur, le solde restant dû et le loyer mensuel ; en dessous la ligne Total avec la valeur, le solde restant dû et le loyer mensuel de l'ensemble des biens.](../images/kredietdossier-patrimonium-fr.png "Ce que votre client possède déjà, avec le total en dessous"){ .volle-breedte }

Cliquez sur **+ Ajouter un bien**, ou double-cliquez un bien pour le modifier :

| Champ | À quoi il sert |
|---|---|
| **Type** | La destination du bien — habitation familiale, appartement mis en location, commerce mis en location, … |
| **Propriétaire** | L'un des demandeurs, ou **Ensemble** |
| **Adresse** | Rue, numéro et boîte, avec le sélecteur de code postal et de commune comme pour les relations |
| **Valeur**, **Solde restant dû**, **Loyer mensuel** | Les montants que la ligne de total additionne |
| **Remarque** | Ce qui ne trouve pas sa place dans un champ, par exemple une vente prévue |

![La fenêtre Modifier le bien : en haut le type et le propriétaire, en dessous l'adresse avec la rue, le numéro, la boîte, le code postal, la commune et le pays, puis la valeur, le solde restant dû et le loyer mensuel avec l'indication que la mensualité d'un prêt figure sous Prêts et charges, et en bas une remarque.](../images/kredietdossier-pand-venster-fr.png "Modifier un bien du patrimoine"){ .volle-breedte }

Un bien a besoin au moins d'un type ou d'une adresse. Chaque bien s'enregistre séparément ; il n'est pas
nécessaire d'enregistrer le dossier pour cela.

!!! tip "Un prêt sur un bien"
    Le solde restant dû figure sur le bien. Si un prêt court sur ce bien, sa mensualité figure sous **Prêts et
    charges** — vous ne comptez ainsi pas la mensualité deux fois.

Le patrimoine figure aussi sur l'impression du dossier, avec la même ligne de total.

### Conseil

L'onglet **Conseil** résume le conseil donné au client : conseil ou pas de conseil, sur quelle base, combien d'offres vous avez comparées et quelles copies le client a reçues. **Enregistrer un conseil** ou **Ouvrir le conseil** mène à la [page de conseil](advice.md) du dossier. Un apporteur ne voit pas cet onglet.

Sous le résumé se trouve le bloc **Documents précontractuels**. **Créer la présentation du bureau** et **Créer la fiche d'intermédiation** créent ces documents dans la langue du premier demandeur ; ils sont conservés dans les pièces jointes du dossier. La fiche d'intermédiation reprend les demandeurs, leurs revenus, charges et crédits ainsi que le conseil. Si votre bureau figure comme courtier d'assurance sur la fiche d'entreprise, **Créer l'analyse assurance solde restant dû** crée aussi cette analyse ; vous choisissez d'abord si vous avez donné un conseil, le produit et votre motivation. Comment adapter le document à votre bureau est expliqué dans [Documents précontractuels](../administration/precontractual-documents.md#maken).

### Signature { #ondertekenen }

Dans l'onglet **Signature**, vous faites signer le **document de mission** par les demandeurs, de façon
électronique, avec OKSign. Chaque demandeur reçoit un e-mail avec son propre lien, et le document signé revient
automatiquement dans les pièces jointes du dossier. Votre bureau a besoin pour cela d'un contrat avec OKSign. Le
fonctionnement est expliqué dans [Signature électronique](ondertekenen.md). Un apporteur ne voit pas cet onglet.

### CrediMatch { #credimatch }

Si votre bureau est raccordé à CrediMatch, le bouton **Simuler dans CrediMatch** se trouve en haut du dossier et l'onglet **CrediMatch**
en bas. Vous envoyez le dossier, vous y simulez par banque, et vous retrouvez les simulations enregistrées dans l'onglet. Vous reprenez
le taux dans un contrat en un clic. Le fonctionnement est expliqué dans [Simuler dans CrediMatch](credimatch.md).

### Factures

L'onglet **Factures** montre la **charte** de ce dossier et les **factures** qui s'y rattachent. Vous le voyez avec le droit *Voir les factures*.

![Un dossier de crédit avec en bas l'onglet Factures ouvert : en haut la carte Charte avec la case Ce dossier a une charte, le montant de la charte et le bouton Enregistrer, puis les factures de ce dossier avec une facture et une note de crédit, et le bouton Créer une facture.](../images/kredietdossier-facturen-fr.png "La charte et les factures de ce dossier"){ .volle-breedte }

- **Charte** — cochez *Ce dossier a une charte* et indiquez le **montant de la charte**. Cliquez sur **Enregistrer** dans cette carte : la charte s'enregistre à part, pas avec le dossier. Un dossier avec charte apparaît dans [À facturer](../facturatie/te-factureren.md) jusqu'à ce que sa facture soit définitive.
- **Factures** — les factures et notes de crédit de ce dossier. Double-cliquez-en une pour l'ouvrir.
- **Créer une facture** ouvre une nouvelle [facture](../facturatie/facturen.md) avec le premier demandeur comme client et ce dossier rempli ; avec une charte, le montant de la charte y figure déjà comme ligne.

### Contrats

Les contrats de crédit rattachés à ce dossier. La liste affiche le numéro, le produit, le statut, le montant, la durée, le taux d'intérêt et l'institution ; la charge mensuelle et la date de début se trouvent sur le contrat lui-même.

Un nouveau contrat commence avec l'**institution financière** et le **montant du crédit** du dossier. Si le dossier compte plus d'un contrat, ramenez le montant de chaque contrat à sa propre part : la proposition de commission calcule avec les montants des contrats.

Un contrat a toujours un produit. Si votre bureau travaille sans liste de produits, vous ne pouvez pas ajouter de contrat et vous choisissez la nature du crédit avec **Type de crédit** en haut du dossier.

La fenêtre du contrat s'adapte au **type de produit** : pour un crédit ordinaire elle demande le type de produit, le taux, la variabilité et la charge mensuelle ; pour une assurance solde restant dû s'y ajoutent la prime, le type et la périodicité, ainsi que la désignation des personnes assurées. Pour une assurance solde restant dû, vous choisissez l'**assureur** au lieu de la banque et le montant est vide au départ : la banque et le montant du crédit du dossier appartiennent au crédit.

À côté du numéro de contrat figure le **n° de dossier provisoire** : le numéro attribué par l'institution tant qu'il n'y a pas encore de numéro de contrat définitif. Pour un crédit, vous complétez aussi la **date d'introduction** et la **date prêt pour l'acte**, sous la date de début.

Pour un crédit hypothécaire, la **Première révision** figure à côté de la variabilité : la date à laquelle le
taux est révisé pour la première fois. Si vous choisissez une variabilité dont votre bureau connaît les années,
et que le champ est encore vide, CreditSoft propose une date : la date de début du contrat — ou à défaut la date
de l'acte — plus le nombre d'années. Vous pouvez adapter cette date. Si elle diffère de la proposition — par exemple parce que vous
avez ensuite choisi une autre variabilité — la proposition s'affiche en dessous, avec **Utiliser la proposition** à côté. À partir de la première révision, le
[tableau de bord](../getting-started/dashboard.md#le-suivi-des-credits-en-cours) calcule lui-même les révisions
suivantes. Pour vos contrats existants, la première révision est déjà remplie lorsque la variabilité connaît ses
années et que la date de début ou d'acte est connue.

En dessous figurent quatre champs que vous reprenez de l'**offre de la banque**. Ils apparaissent pour une variabilité
avec des années de révision, et restent visibles tant qu'ils contiennent quelque chose :

| Champ | Ce que vous encodez |
|---|---|
| **Cap : hausse maximale (en points)** | De combien de points le taux peut au plus augmenter par an, par exemple 2 |
| **Floor : baisse maximale (en points)** | De combien de points il peut au plus baisser, en nombre positif, par exemple 2 |
| **Indice de départ (forme annuelle, %)** | La valeur de l'indice de référence que cite l'offre, par exemple 3,738. De 2019 à 2021, elle était négative |
| **Mois de l'indice de départ** | Le mois de cette valeur, par exemple 10/2026. Tapez l'année pour raccourcir la liste |

Sous les champs figure l'**indice de référence** que suit la variabilité, tel que votre bureau l'a confirmé dans
[Listes de choix](../beheer/keuzelijsten.md#lindice-de-reference). Si le cap est plus grand que le floor, un
avertissement apparaît : la loi n'admet pas une hausse plus grande que la baisse. Vous pouvez quand même enregistrer,
car l'offre reste ce que la banque a écrit, mais vérifiez-la. CreditSoft ne complète aucun des quatre champs lui-même.

Si l'indice de départ ne correspond pas à la [liste des indices de référence](../beheer/referte-indexen.md) pour ce mois
et cet indice, la fenêtre affiche la valeur de la liste, avec **Reprendre** à côté. Si votre valeur ressemble à la forme
mensuelle, trimestrielle ou semestrielle de l'indice, la fenêtre le signale : le champ demande la forme annuelle. Vous
pouvez quand même enregistrer comme l'offre l'écrit.

![La fenêtre Modifier le contrat d'un contrat hypothécaire réalisé : en haut l'avis que le contrat est finalisé, en dessous notamment Montant, Durée et Taux d'intérêt, et la Variabilité Variable 5/5/5 avec à côté la Première révision au 23/04/2031. Sous ce champ figure la proposition : 23/04/2031 — début ou acte + 5 ans. En dessous, les quatre champs de l'offre : Cap 2, Floor 2, Indice de départ 2,59 et le mois 03/2026, avec en dessous la phrase indiquant que la variabilité suit l'indice de référence E. En dessous, le bloc Révision : calculé à partir du taux initial de 4,02 % du contrat avec l'indice E, la révision du 23/04/2031 à 4,74 % à titre indicatif avec l'indice de 09/2026 comme liste la plus récente et 03/2031 comme mois qui compte, et la mensualité avec celle au cap et au floor. En dessous, la mensualité avec le lien Tableau d'amortissement.](../images/kredietdossier-contract-herziening-fr.png "La première révision du taux à côté de la variabilité, avec en dessous le cap, le floor et l'indice de départ de l'offre et le bloc Révision"){ .volle-breedte }

#### La révision

Pour une variabilité avec des années de révision, le bloc **Révision** figure sous les quatre champs. Il calcule comme
la loi le prévoit (art. VII.143 CDE) : avec le taux du contrat comme taux initial, avec le cap, le floor et l'indice de
départ, avec l'indice de référence de la variabilité, et avec la liste des indices de référence que CreditSoft récupère
chaque jour.

- **La prochaine révision** : la date, le nouveau taux indicatif et la mensualité, ainsi que la mensualité au cap et au
  floor. Vous voyez ainsi ce que cela peut devenir. L'indice qui compte est celui du mois qui précède la révision. Si
  cette liste n'existe pas encore, le bloc calcule avec la liste la plus récente et indique le mois qui compte.
- **Une révision déjà passée** : le taux actuel, recalculé à partir des indices, avec l'indice de cette fois-là. Ce que
  CreditSoft ne peut pas savoir est indiqué : un remboursement anticipé, un écart minimum ou une réduction prévue au
  contrat.
- **Une limite appliquée** : le cap, le floor, ou la limite légale de la deuxième ou de la troisième année.
- S'il manque quelque chose, le bloc dit quoi : l'indice de référence de la variabilité, le cap, le floor, l'indice de
  départ ou son mois, la date de début ou de l'acte, la première révision, le montant, la durée ou le taux. Si la liste
  des indices de référence n'est pas à jour, il le dit aussi.

![Le bloc Révision d'un contrat à révision annuelle : calculé à partir du taux initial de 3,00 % du contrat avec l'indice de référence A, le taux depuis le 30/04/2026 de 1,98 %, recalculé à partir des indices et limité par le floor, avec ce que CreditSoft ne peut pas savoir. En dessous, la révision du 30/04/2027, à 2,32 % à titre indicatif, avec la liste la plus récente et le mois qui compte, et la mensualité avec celle au cap et au floor.](../images/kredietdossier-herziening-voorbij-fr.png "Après une révision passée : le taux actuel, recalculé à partir des indices")

!!! info "Indicatif : le courrier de la banque fait foi"
    Le bloc n'enregistre rien et recalcule chaque fois que vous ouvrez la fenêtre, avec la liste du moment. Ce n'est pas
    un courrier de la banque : le taux que la banque communique est le bon.

#### Refinancement

Sous la révision, pour chaque contrat, figure ce qu'un **refinancement** rapporterait aujourd'hui au client au taux du marché de votre bureau : *Un refinancement rapporte aujourd'hui ± … € net au client*. Cliquez sur **Comment c'est calculé** pour le détail : le taux actuel et le taux du marché, le solde restant dû, la durée restante, la mensualité actuelle et la nouvelle, l'économie brute, l'indemnité de remploi, les frais fixes et l'économie nette. Sous les seuils de votre bureau, le montant apparaît en gris.

![Le bloc Refinancement dans un contrat : Un refinancement rapporte aujourd'hui un montant net au client, avec en dessous Comment c'est calculé déplié : Taux actuel → taux du marché, Solde restant dû, Durée restante, Mensualité actuelle → nouvelle, Économie brute, Indemnité de remploi, Frais fixes et Économie nette.](../images/kredietdossier-herfinanciering-fr.png "Ce qu'un refinancement de ce contrat rapporte aujourd'hui")

S'il n'y a pas de taux du marché, ou s'il date de plus de 60 jours, rien n'apparaît. Voir [Refinancement](herfinanciering.md) pour la liste sur tous les dossiers.

#### Le tableau d'amortissement

À côté de la mensualité figure **Tableau d'amortissement…**. Il ouvre le tableau d'amortissement de ce contrat, avec les
montants tels qu'ils figurent maintenant dans la fenêtre, même avant d'enregistrer.

- La première année figure par mois, avec un sous-total. Suit ensuite une ligne par année, et en bas le total. Chaque
  ligne indique le montant de l'échéance, les intérêts, le capital remboursé et le capital restant dû.
- Au-dessus figure le mode de calcul, par exemple *Mensualité constante ; taux mensuel 0,3266 % issu de 3,99 % par an*.
  Le taux mensuel découle du taux annuel comme la loi le prévoit.
- Si une mensualité figure sur le contrat, vous la voyez à côté de la première échéance du tableau. Une petite
  différence est possible : la banque arrondit parfois autrement.
- Si le contrat a une variabilité avec une première révision encore à venir, la fenêtre indique que le taux peut
  changer à partir de cette date, et que le tableau calcule jusqu'à la fin avec le taux actuel.
- Si une révision est déjà passée, vous choisissez en haut entre **Tel qu'il court aujourd'hui** et **Initial**. *Tel
  qu'il court aujourd'hui* applique chaque révision passée au capital restant dû à ce moment, avec au-dessus une ligne
  par révision. Une révision à venir n'est pas appliquée : elle figure à titre indicatif dans le bloc Révision.
  *Initial* est le tableau au taux du contrat. Le pdf suit votre choix.

![La fenêtre Tableau d'amortissement d'un contrat avec des révisions passées : en haut le montant, la durée, le taux et le type de produit, le mode de calcul et la mensualité du contrat. En dessous le choix Tel qu'il court aujourd'hui, qui est sélectionné, et Initial, deux lignes pour les révisions du 30/04/2025 et du 30/04/2026, chacune à 1,98 % recalculé à partir des indices, et la phrase indiquant que le tableau applique les révisions passées. En dessous, les échéances de la première année à la mensualité initiale, et à partir de l'année 2 une échéance plus basse par année.](../images/kredietdossier-aflossingstabel-herziening-fr.png "Tel que le crédit court aujourd'hui : les révisions passées appliquées"){ .volle-breedte }
- **Imprimer (pdf)** en fait un pdf à télécharger. Il n'est pas conservé dans le dossier.

![La fenêtre Tableau d'amortissement d'un contrat hypothécaire : en haut le montant, la durée, le taux et le type de produit Mensualités, en dessous le mode de calcul Mensualité constante avec le taux mensuel, la phrase indiquant que la mensualité du contrat est égale à la première échéance, et la phrase sur la première révision. En dessous le tableau avec les colonnes Échéance, Montant, Intérêts, Capital et Capital restant dû : les échéances 1 à 12, le sous-total de l'année 1, puis une ligne par année.](../images/kredietdossier-aflossingstabel-fr.png "Le tableau d'amortissement d'un contrat"){ .volle-breedte }

CreditSoft ne calcule un tableau que s'il sait comment le crédit est remboursé : le mode de remboursement du **type de
produit**, tel que votre bureau l'a confirmé dans les
[Listes de choix](../beheer/keuzelijsten.md#le-mode-de-remboursement-dun-type-de-produit). Pour une mensualité
constante, un remboursement in fine et un amortissement fixe du capital, vous obtenez un tableau. Pour des mensualités
croissantes, non : le pourcentage d'augmentation n'est pas connu. S'il manque quelque chose (le type de produit, un
mode confirmé, le montant, la durée ou le taux), la fenêtre dit ce qui manque et où le compléter.

!!! info "Le tableau de la banque fait foi"
    Ceci est un calcul de CreditSoft, sans frais ni assurances dans l'échéance. Le tableau d'amortissement que la
    banque joint à son offre est celui qui compte.

#### Un e-mail lors d'un nouveau statut

Si votre bureau a configuré des [e-mails par moment](../beheer/mail-momenten.md), l'enregistrement d'un contrat ou du dossier peut entraîner un e-mail au client — par exemple lorsqu'un contrat reçoit le statut *Introduit*.

- Si le moment est en mode **Proposer**, un e-mail déjà complété s'ouvre après *Enregistrer*, avec tous les demandeurs comme destinataires. Vous le relisez, l'adaptez si vous le souhaitez, et l'envoyez — ou vous fermez la fenêtre.
- S'il est en mode **Automatique**, l'e-mail part tout de suite ; un message vous le signale.

Un moment part au maximum une fois par contrat ou dossier. Vous retrouvez l'e-mail dans le **courrier** du dossier.

### Parties

Les professionnels concernés — agence immobilière, notaire, expert ou comptable. Pour chaque partie, vous suivez si elle est **désignée** et si le **rapport a été reçu**, avec les dates et coordonnées correspondantes.

Avec **E-mail…** sur la ligne d'une partie, vous lui écrivez directement. La fenêtre d'envoi complète l'adresse : celle de la personne de contact sur la partie, sinon celle de la fiche du notaire, de l'expert ou de l'agence immobilière. L'e-mail est rédigé dans la langue de ce professionnel, avec une formule d'appel neutre. Si la partie n'a d'adresse e-mail nulle part, *À* reste vide et la fenêtre explique pourquoi : vous tapez alors l'adresse vous-même, ou vous la complétez sur la partie. L'e-mail figure ensuite dans le **courrier** du dossier.

Si votre bureau a configuré un [e-mail lors d'une désignation](../beheer/mail-momenten.fr.md#lors-dune-designation), cocher **Désigné** peut entraîner un e-mail, par exemple une demande d'expertise à l'expert. Si le moment est en mode *Proposer*, la fenêtre d'envoi s'ouvre après *Enregistrer*, déjà complétée.

### Garants, ASRD & réductions

Derrière le bouton **Cautions, ASRD & réductions…**, trois listes sont réunies : les garants et prêteurs, les assurances solde restant dû (avec l'assureur, le pourcentage de capital assuré, le volet fiscal et fumeur) et les réductions accordées.

### Documents demandés

Le troisième onglet, à côté de *Parties* et *Remarques* : la liste des pièces que vous attendez de ce client.

Le titre porte **deux chiffres** — *Demandés (3/6)* signifie trois validés sur les six que vous demandez. Vous voyez ainsi l'état d'avancement du dossier sans ouvrir l'onglet. Le chiffre de gauche indique ce qui est **validé**, pas ce qui est arrivé : une pièce qu'il vous reste à contrôler ne compte pas comme en ordre.

La colonne **Statut** indique en un mot où en est chaque pièce : *Demandé* (rien reçu), *Reçu* (fourni, en attente de votre contrôle), *En ordre* (approuvé) ou *À renvoyer* (refusé, avec le motif à côté).

**Double-cliquez** une ligne pour l'évaluer. Vous voyez les fichiers envoyés par votre client, avec leur taille et l'heure ; la **loupe** ouvre un PDF sans devoir le télécharger. Ensuite, vous choisissez :

- **Approuver** — la pièce est en ordre et compte dans le compteur en haut.
- **Refuser** — vous indiquez un motif. Il est obligatoire : votre client le lit dans son portail et sait ainsi ce qui ne va pas. Par défaut, un e-mail part également avec un **nouveau lien vers le portail**, afin qu'il puisse fournir à nouveau immédiatement. Ce qu'il avait envoyé est conservé.

Si la pièce est une fiche de paie, cliquez sur **Lire comme fiche de paie** à côté d'un fichier. L'IA propose l'emploi et les revenus du demandeur, et vous choisissez ce que vous reprenez. Voir [Faire lire une fiche de paie par l'IA](ai-loonfiche.md). Un prêt en cours ou une offre de la banque se lit de la même manière, avec **comme prêt** et **comme offre**. Voir [Faire lire un prêt ou une offre par l'IA](ai-lening-offerte.md).

Si finalement vous ne demandez pas une pièce, **Supprimer** dans cette même fenêtre la retire de la liste. Elle ne va pas dans la [corbeille](../administration/recycle-bin.md) : si vous en avez besoin plus tard, demandez-la à nouveau. Le compteur en haut en décompte une aussitôt.

#### Pièces déjà fournies par le client

Si un demandeur a déjà fourni une pièce sur sa [fiche relation](../crm/relations.md) — par exemple avant qu'il y ait un dossier —, il ne doit pas la renvoyer. Si une pièce du même type est encore ouverte dans ce dossier, la ligne affiche **Déjà fourni par Jan Peeters le 12/06/2026** avec un bouton **Lier**. Au-dessus de la liste figure **Lier toutes les pièces déjà fournies** s'il y en a plusieurs.

![L'onglet Demandés d'un dossier : au-dessus de la liste, le message qu'une pièce déjà fournie par le demandeur correspond à une ligne ouverte, avec le bouton pour tout lier ; sur cette ligne, le nom du demandeur, la date de fourniture et le bouton Lier.](../images/kredietdossier-reeds-aangeleverd-fr.png "Lier une pièce déjà fournie par le client")

Après la liaison, la ligne passe à *Reçu*, avec *via Jan Peeters, fourni le 12/06/2026* en dessous. Quelques points à savoir :

- **Le fichier reste un seul fichier, chez le client.** Rien n'est déplacé ni copié : si un dossier suivant demande la même pièce, vous la liez à nouveau.
- **Vous l'évaluez à nouveau, pour ce dossier.** Même une pièce déjà approuvée sur la relation commence ici sans évaluation — une fiche de paie d'il y a huit mois peut être trop ancienne pour ce dossier. Regardez donc la date.
- **Délier** est possible dans la fenêtre d'évaluation tant que vous ne l'avez pas approuvée ; la ligne est alors de nouveau ouverte.
- Si le client envoie malgré tout un nouveau fichier via son portail, c'est ce nouveau fichier qui compte.
- Dans le portail client, votre client lit sur cette ligne qu'il a déjà fourni la pièce.

### Le journal de ce dossier

Le bouton **Journal** en haut à droite, sur la ligne du numéro de dossier, ouvre un panneau à sept onglets : **Tâches**, **Notes**, **Appels**, **Pièces jointes**, **Schémas de commission**, **Courrier** et l'**Historique** — le tout pour ce dossier. Le panneau s'ouvre sur **Tâches** : ce qu'il reste à faire sur ce dossier.

#### Schémas de commission

Cet onglet indique, par apporteur, ce qui a été convenu pour ce dossier : le montant, la forme — étalé, par échéances ou montant fixe — et l'état. Si un dossier porte de nombreux schémas, ils sont regroupés par apporteur ; cliquez sur un nom pour déplier les schémas en dessous. Sous chaque nom figure ce que cet apporteur a **reçu** sur ce dossier (les lignes qui figurent sur un bordereau, récupérations déduites) et ce qu'il a **encore à recevoir**. C'est ce qui a réellement été payé, même si des schémas ont été arrêtés ou contre-passés.

![Le panneau Journal d'un dossier de crédit sur l'onglet Schémas de commission : en haut le nombre de schémas, un champ de recherche, le bouton Ajouter et un menu pour exporter ; en dessous le groupe par apporteur avec le nombre de schémas et ce que cet apporteur a reçu et a encore à recevoir, et à l'intérieur un schéma avec son montant, l'état Actif, la forme et la date de début, ainsi que les boutons Modifier, Recalculer et Arrêter.](../images/commissieschemas-journaal-fr.png "Les schémas de commission d'un dossier de crédit"){ .volle-breedte }

Au-dessus de la liste se trouve le bouton **Ajouter**. Il crée un nouveau schéma pour ce dossier : vous choisissez l'apporteur, le montant total de la commission, la date de début et la forme de paiement. Si vous choisissez *Étalé*, vous complétez la part payée immédiatement et le nombre de mois sur lequel le reste est réparti. Si la part immédiate est inférieure à 100 %, le nombre de mois est obligatoire : sans mois, le reste ne serait jamais payé, et un tel schéma n'est pas non plus activé. Si vous choisissez *Paiements planifiés*, vous fixez vous-même les échéances : par échéance, combien de mois après la date de début et quel pourcentage de la commission totale. Un schéma peut porter jusqu'à 24 échéances, et leur somme ne doit pas nécessairement atteindre 100 %. Remplissez toutefois **les deux** champs par échéance : une échéance qui ne porte qu'un pourcentage ou qu'un mois est refusée, avec l'indication de la ligne concernée. Une ligne que vous avez ajoutée mais laissée vide peut rester : elle est ignorée.

CreditSoft remplit deux champs pour vous. L'**apporteur** est celui du dossier, ou le bureau au-dessus de lui si celui-ci
[règle lui-même ses apporteurs](../crm/contributors.md#commission) ; les apporteurs de ce bureau ne figurent alors pas dans
la liste. La **date de début** est la date de l'acte, ou aujourd'hui s'il n'y a pas encore d'acte.

Un nouveau schéma est d'abord un *brouillon* : rien n'est encore comptabilisé. Ce n'est qu'à l'activation que CreditSoft prépare les montants mensuels.

![La fiche d'un schéma de commission : en haut le numéro de dossier avec, à côté, l'état Actif ; en dessous la section Données générales avec l'apporteur, la commission totale et la date de début, et le choix du paiement entre étalé, paiements planifiés et montant fixe. Étalé est sélectionné, de sorte que figurent en dessous Immédiat (%) et Nombre de mois avec l'explication que la part qui n'est pas payée immédiatement est répartie également sur ce nombre de mois, ainsi qu'un champ pour une remarque.](../images/commissieschema-fiche-fr.png "Un schéma de commission avec un paiement étalé"){ .volle-breedte }

En haut de la fiche, à côté du nom du dossier ou de l'apporteur, figure l'état du schéma : **Actif**,
**Arrêté** (avec la date) ou **Pas encore activé**. Vous voyez ainsi immédiatement si ce schéma rapporte
encore aujourd'hui.

À côté d'**Ajouter** se trouvent un champ de recherche — pratique sur un dossier qui porte de nombreux schémas — et un menu pour **exporter** la liste vers Excel ou CSV.

Ce que vous pouvez faire ensuite dépend de l'état du schéma :

- **Brouillon** — vous pouvez le **modifier** ou l'**activer**. CreditSoft prépare alors tous les montants mensuels en une fois, jusqu'à la fin de la durée. Tant que rien n'est payé, vous pouvez aussi le **supprimer**.
- **Actif** — vous pouvez le **modifier**, le **recalculer** ou l'**arrêter**. Si vous modifiez un schéma actif, CreditSoft recalcule immédiatement les mois qui ne sont pas encore payés. Le recalcul montre d'abord ce qui changerait : par mois l'ancien et le nouveau montant, combien de mois déjà payés restent inchangés, et le total après. Cela ne se produit qu'après votre confirmation.
- **Arrêté** — seule la date reste affichée ; la modification n'est plus possible. À l'arrêt, vous indiquez vous-même à partir de quelle date le schéma s'arrête, et pourquoi. À partir de ce mois, les mois non encore payés disparaissent ; ce qui précède ce mois reste. Si votre bureau a un [e-mail lors de l'arrêt](../beheer/mail-momenten.md#lors-dune-commission), la case **Prévenir le bureau** apparaît aussi : le bénéficiaire de la commission reçoit alors un e-mail avec la date d'arrêt et votre motif.

!!! tip "Un rappel lors de l'enregistrement"
    Si vous enregistrez un dossier dont l'apporteur n'a pas encore de schéma de commission, un message vous
    le rappelle. Le dossier est enregistré normalement — c'est un rappel, pas un blocage. Si vous ne voyez pas ce
    message et souhaitez l'avoir, demandez à votre administrateur de l'activer ; il est désactivé par défaut, car
    tous les bureaux ne travaillent pas avec des schémas de commission.

!!! note "Ce qui est payé reste"
    Un mois qui a figuré sur un bordereau n'est plus modifié par aucune de ces actions — pas même lors d'un recalcul. Le total après un recalcul peut donc différer du montant du schéma. Ce n'est pas une erreur : le passé a été payé et rapporté.

    Pour la même raison, un schéma ne peut plus être supprimé dès qu'un mois a été payé. Si vous voulez malgré tout l'arrêter, utilisez **Arrêter**.

Sous *Courrier*, vous retrouvez l'invitation envoyée à votre client ainsi que l'e-mail concernant les pièces refusées, chacun avec son statut de livraison. Vous pouvez aussi y rédiger un e-mail : le destinataire est alors déjà rempli avec le premier demandeur du dossier.

Le panneau flotte au-dessus de la fiche et la masque temporairement. Sur un écran large, cliquez l'**épingle** en haut à droite du panneau : la fiche se décale et les deux s'affichent côte à côte. Ce choix est mémorisé.

### Inviter votre client

Le bouton **Inviter le client**, au-dessus de la liste, envoie à votre client un e-mail contenant un **lien personnel**. Il y voit les pièces que vous demandez et les téléverse — sans mot de passe, sans compte.

Vous choisissez le destinataire parmi les demandeurs du dossier ; leur nom et leur adresse sont indiqués, et vous pouvez aussi saisir une autre adresse. L'e-mail provient de votre modèle *Invitation portail client* et est **conservé dans le courrier de ce dossier**, afin que vous puissiez retrouver quand et à qui vous l'avez envoyé.

Si votre client n'a pas d'adresse e-mail, utilisez **Créer uniquement le lien** : le lien s'affiche et vous le transmettez vous-même, par téléphone par exemple.

Si l'e-mail ne peut pas partir, par exemple parce que votre bureau n'a pas encore d'[adresse d'envoi](../administration/sender-addresses.md), la fenêtre le dit aussitôt. Aucun lien n'est alors créé.

Dans la même fenêtre, **Liens émis** reprend toutes les invitations de ce dossier, avec la date d'envoi, si elles ont été *envoyées par e-mail* ou créées comme *lien uniquement*, et **la dernière fois que le client a ouvert le lien** — ou *pas encore ouvert*. Vous voyez ainsi si votre client a déjà regardé. Cette date change chaque fois qu'il clique sur le lien ; s'il reste connecté et revient plus tard sans cliquer à nouveau, elle ne bouge pas.

Avec **Voir comme le client** à côté, vous ouvrez le portail dans un nouvel onglet, exactement tel que votre client le voit. Pratique pour vérifier ce que vous demandez avant d'envoyer l'invitation. Ce que vous y déposez arrive réellement sur le dossier : un bandeau jaune en haut vous le rappelle. Dans cet aperçu, le bouton de langue **NL · FR** ne change que la langue de l'aperçu ; votre propre écran reste dans votre langue.

!!! warning "Le lien est nouveau à chaque fois"
    Une invitation n'est pas conservée et ne peut pas être récupérée — seule une empreinte l'est. Si vous en envoyez une deuxième, votre client reçoit un nouveau lien ; l'ancien continue de fonctionner jusqu'à son expiration.

### Rappels à votre client

S'il manque encore des pièces, votre client reçoit automatiquement un **rappel par e-mail** : la liste de ce qui manque — avec le motif pour une pièce refusée — et un nouveau lien vers son portail. Cela se fait si vous avez activé les rappels sous [Administration → Types de documents](../beheer/documenttypes.md#rappel-au-client), et uniquement pour un client qui a reçu une **invitation par e-mail** pour ce dossier. Avec *Créer uniquement le lien*, aucun rappel ne part. Si vous avez entre-temps modifié l'adresse e-mail sur la fiche du client, le rappel part vers la nouvelle adresse.

Au-dessus de la liste, vous voyez où en est le dossier : quand part le prochain rappel, et combien ont déjà été envoyés. Un dossier en reçoit au maximum trois. Ils s'arrêtent d'eux-mêmes dès qu'il ne manque plus rien ou que le dossier est clôturé.

![L'onglet Demandés d'un dossier de crédit, avec en haut la ligne Rappels : aucun, car le dossier n'est plus en cours, avec 1 sur 3 envoyé et le dernier le 26/08, avec les boutons Rappeler maintenant et Plus de rappels, et en dessous la liste des pièces demandées.](../images/kredietdossier-herinnering-fr.png "L'état des rappels pour ce dossier")

- **Rappeler maintenant** en envoie un tout de suite. Le prochain rappel automatique compte alors à partir d'aujourd'hui.
- **Plus de rappels** les arrête pour ce dossier. Avec **Reprendre**, vous les réactivez ; ce qui a déjà été envoyé continue de compter.

!!! note "Ce qui compte comme manquant"
    Une pièce au statut *Demandé* ou *À renvoyer*. Une pièce que votre client a déjà fournie et qui attend votre évaluation (*Reçu*) ne compte pas : c'est alors lui qui vous attend.

Les rappels partent les jours ouvrables, à 6 h du matin. Si le jour tombe un week-end, un jour férié ou un jour de fermeture de votre bureau, le rappel part le premier jour ouvrable suivant. Le texte provient du modèle d'e-mail *Rappel pièces manquantes (portail client)*, et l'e-mail figure ensuite dans le courrier du dossier. Si un apporteur a invité le client depuis son portail, les rappels partent de l'adresse de cet apporteur.

Le bouton **Fichiers** vous permet de gérer les pièces jointes vous-même — pratique lorsqu'un document arrive par courrier ou par e-mail plutôt que via le portail. Le bouton **Ajouter un document** ajoute une pièce demandée à la liste. Cette liste de choix est groupée par **catégorie** : une même pièce existe souvent pour plusieurs types de dossiers — *Données du notaire* séparément pour Achat, Succession, Refinancement et cinq autres — et l'en-tête indique chaque fois de laquelle il s'agit.

!!! tip "Tout sur une seule liste"
    Si vous ne voulez pas vérifier dossier par dossier ce qui est arrivé, utilisez [Documents à valider](document-validation.md) : les mêmes actions, mais tous dossiers confondus, avec un compteur dans le menu.

!!! tip "Les documents que vous pouvez demander, c'est vous qui les déterminez"
    La liste dans laquelle vous choisissez se gère sous [Administration → Types de documents](../beheer/documenttypes.md). Chaque bureau demande d'autres pièces : cette liste est la vôtre.

### Remarques

L'onglet à côté de *Parties*. Vous y notez tout ce qui a été dit ou convenu sur ce dossier — un appel avec le client, un rendez-vous à la banque, une pièce que vous attendez encore. Chaque ligne porte son auteur et sa date. Une remarque a besoin d'une date et d'un contenu ; la date est celle du jour par défaut.

### Supprimer un dossier

**Supprimer**, à l'écart à droite dans le bloc d'en-tête, supprime le dossier après confirmation. Il faut pour cela le
droit **Supprimer les dossiers de crédit** (voir [Rôles et droits](../administration/roles.md)). Le dossier part dans
la [Corbeille](../administration/recycle-bin.md) et n'est donc pas définitivement effacé.

S'il reste quelque chose en cours, la question l'indique au préalable :

- **une demande de signature encore ouverte auprès du client** — CreditSoft la retire en même temps, de sorte que le
  client ne peut plus rien signer. Si cela échoue, CreditSoft demande si vous voulez quand même supprimer le dossier ;
- **des lignes de commission qui ne figurent sur aucun bordereau** — elles seront tout de même décomptées après la
  suppression. Si ce n'est pas voulu, arrêtez d'abord le schéma de commission à partir du mois de la
  plus ancienne ligne ouverte.

Une demande de signature retirée ne revient pas si vous restaurez le dossier : vous envoyez alors une nouvelle demande.

Les **tâches** du dossier l'accompagnent dans la Corbeille : elles disparaissent de la [liste des tâches](tasks.md) et
ne comptent plus dans la cloche. Si vous restaurez le dossier, ces tâches reviennent avec lui. Une tâche que vous
aviez déjà supprimée séparément reste dans la Corbeille.

## Impression

Le bouton **Imprimer l'aperçu** génère un pdf de ce dossier, surmonté de votre propre en-tête. Il reprend, dans cet ordre : les données du dossier, les demandeurs de crédit, leurs revenus, leurs prêts et charges, le bien, la fiche d'investissement, les contrats, les parties et les remarques. Vous pouvez télécharger ce pdf ou l'envoyer directement par e-mail. **Envoyer par e-mail** ne figure que pour qui peut envoyer des e-mails.

- L'impression montre ce qui est **enregistré**. Si vous venez de modifier quelque chose, enregistrez-le d'abord.
- Pour le bien et la fiche d'investissement, seul ce qui est complété apparaît. La fiche d'investissement se termine par l'investissement total, l'apport propre et le crédit demandé.
- Les revenus et les charges ne sont pas additionnés, comme à l'écran.
- Un bloc sans contenu reste présent, avec une courte phrase. Vous voyez ainsi qu'il n'y a rien, et non qu'il manque quelque chose.
- Si un bloc s'étend sur plus d'une page, ses en-têtes de colonnes figurent aussi en haut de la page suivante.

Vous cherchez des chiffres portant sur **plusieurs** dossiers — par statut, par prêteur, par apporteur ou par responsable commercial ? Vous les trouverez sous [Rapports](reports.md).
