# Apporteurs

Vos apporteurs figurent dans une **arborescence** : un apporteur principal, en dessous ses bureaux, et en dessous les collaborateurs individuels. Vous voyez ainsi immédiatement qui relève de qui.

## Ouvrir l'écran

Dans la barre latérale, cliquez sur **CRM**, puis sur **Apporteurs**.

## La liste

![L'écran Apporteurs dans CreditSoft : une arborescence avec les apporteurs principaux et les bureaux en dessous, avec les colonnes nom, type, qualité, groupement et e-mail (les autres colonnes sont à droite, hors de l'image), et en haut les filtres Groupement et FSMA et les boutons Fusionner, Nouvel apporteur et Exporter.](../images/aanbrengers-lijst-fr.png "Aperçu des apporteurs, organisés en arborescence")

Le tableau affiche par apporteur : **nom**, **type**, **qualité**, **groupement**, **e-mail**, **numéro d'agent**, **commune**, **GSM**, **actif**, **FSMA en ordre** et le **numéro FSMA**.

- **Déplier et replier** — cliquez sur le triangle devant une ligne pour afficher ou masquer un niveau.
- **Rechercher** — le champ de recherche cherche dans toutes les colonnes à la fois, y compris sur le nom d'un groupe.
- **Filtrer par groupement** — si vous avez des [groupes](groups.md), le filtre **Groupement** figure au-dessus de la liste. Choisissez un groupe et vous ne voyez que les apporteurs qui le portent ; avec **Sans groupement**, vous voyez ceux qui ne sont encore classés nulle part. Un apporteur principal ou un bureau n'y figure que s'il porte lui-même le groupement : celui-ci ne s'étend pas automatiquement à ceux qui en dépendent.
- **Filtrer par FSMA** — avec le filtre **FSMA** au-dessus de la liste, vous voyez qui est **en ordre**, ou quels apporteurs ne sont **pas en ordre**. Ce second choix ne montre que ceux qui sont encore actifs : un apporteur arrêté ne demande plus de travail.
- **Choisir les colonnes** — affichez ou masquez des colonnes ; les largeurs que vous réglez sont également conservées pour la prochaine fois.
- **Exporter** — vers Excel ou CSV, avec toutes les colonnes.
- **Fusionner** — si deux fiches existent pour le même apporteur, vous les fusionnez ; voir ci-dessous.
- **Nouveau / modifier** — cliquez sur **Nouvel apporteur**, ou **double-cliquez** une ligne pour ouvrir la fiche.

### Journal

À droite de l'écran se trouve le tiroir **Journal**. Sélectionnez un apporteur et ouvrez-le : vous y trouvez ce
qui se passe autour de cette fiche — les **schémas de commission libres**, les [tâches](../journaal/taken.md), les
[notes](../journaal/notities.md), les [pièces jointes](../journaal/bijlagen.md), le [courrier](../journaal/mailverkeer.md),
les [connexions au portail](#portaalaanmeldingen) et l'[historique](../journaal/logboek.md) des modifications.

#### Schémas de commission libres

Cet onglet reprend les commissions de cet apporteur qui ne sont **pas liées à un dossier de crédit** — par exemple une
indemnité mensuelle pour des dossiers antérieurs à une affiliation, ou une correction. Vous les reconnaissez à leur
**description** : elle figure en tête de chaque bloc, avec en dessous le montant, la forme de paiement et la date de début.

Ajouter, modifier, activer, recalculer et arrêter y fonctionnent exactement comme pour les schémas d'un dossier de
crédit — [Dossiers de crédit](../credit-management/credit-files.md) les décrit en détail. Deux différences : vous
saisissez vous-même une description au lieu de choisir un dossier, et l'apporteur est fixé puisque vous êtes sur sa fiche.

!!! note "Un montant peut être négatif"
    Une commission que vous reprenez — parce que l'apporteur l'a déjà perçue lui-même, par exemple — s'encode comme un
    montant **négatif**. Cela vaut ici comme pour les schémas liés à un dossier.

Pour un bureau qui règle lui-même ses apporteurs, vous voyez aussi en dessous **Indemnités libres payées par ce bureau** :
une indemnité mensuelle ou une prime que le bureau a accordée dans le portail à l'un de ses apporteurs, avec le nom de
celui-ci. Vous pouvez les consulter et les retrouver dans l'export, mais pas les modifier. Elles figurent sur le bordereau
de ce bureau, pas sur le vôtre. Si le bureau ne règle plus lui-même, ou si l'apporteur n'en dépend plus, le bureau ne peut
plus arrêter l'indemnité. Le bouton **Arrêter** apparaît alors pour vous à côté de cette indemnité.

Lorsque vous ouvrez la fiche, les schémas de commission libres et la perspective y ont leur propre
**onglet**, et le reste figure sous l'onglet **Journal** — vous ne devez donc pas revenir à la liste pour les
consulter. Le tiroir et la fiche affichent la même chose et fonctionnent de manière identique sur chaque
écran ; [Le journal](../journaal/overzicht.md) explique comment.

## La fiche d'un apporteur

**Nouvel apporteur** et un double-clic ouvrent tous deux la **fiche sur une page entière**, avec cinq blocs — Identité, Agrément et statut, Contact et adresse, Commission et Remarques — et, en bas, une barre de boutons qui reste visible.

![La fiche d'un apporteur sur toute la page, avec les cinq blocs Identité (y compris le groupement), Agrément et statut, Contact et adresse, Commission et Remarques, et en bas les boutons Enregistrer, Portail, Voir comme l'apporteur, Annuler et Supprimer.](../images/aanbrengers-fiche-fr.png "La fiche complète d'un apporteur, avec l'identité, l'agrément, le contact et la commission"){ .volle-breedte }

### Identité

Qui est cet apporteur et quel rôle il joue : **type d'apporteur** (principal, bureau ou sous-agent), **rattaché à** — l'apporteur sous lequel il se trouve dans l'arborescence —, **forme juridique**, **relation**, **formule d'appel**, **qualité**, le nom ou la **raison sociale** avec le **type d'entreprise**, le **numéro d'entreprise**, le **numéro d'agent**, la **langue des documents** (obligatoire) et le **groupement** — le groupe auquel appartient cet apporteur, issu de votre liste sous [Groupes](groups.md).

!!! tip "Récupérer automatiquement les données d'entreprise"
    Saisissez le **numéro d'entreprise** et cliquez sur **Récupérer** : CreditSoft reprend le nom, la forme juridique
    et l'adresse directement depuis la Banque-Carrefour des Entreprises.

### Agrément et statut

Cet apporteur peut-il exercer, et la collaboration est-elle toujours en cours ? Le **numéro FSMA** avec une case indiquant si l'inscription est en ordre, et s'il est **actif** — avec la date depuis laquelle — ou **arrêté**, avec la date correspondante. Avec **Pas d'e-mail groupé**, cet apporteur ne reçoit pas d'[e-mails groupés](../journaal/mailverkeer.md#un-e-mail-groupe) ; la case est aussi cochée lorsqu'il a cliqué lui-même sur le lien de désinscription en bas d'un e-mail groupé, avec la date. Avec **E-mails par moment**, il reçoit les [e-mails par moment](../beheer/mail-momenten.fr.md#a-lapporteur) destinés à l'apporteur — par exemple lorsque son dossier est introduit ou que la date de l'acte est connue. Cette case est décochée par défaut.

### Contact et adresse

Téléphone, GSM, e-mail, site web et l'adresse.

!!! tip "Code postal et commune"
    Dans le champ **Code postal**, tapez un code postal ou un nom de commune ; la commune se complète. Si vous
    videz la commune — avec la croix ou avec **Retour arrière** — le code postal est vidé lui aussi.

### Commission

L'**IBAN** sur lequel sa commission est versée, le **pourcentage standard** et le **mode de paiement**.

!!! info "L'IBAN et le numéro d'entreprise sont vérifiés"
    L'IBAN doit être un numéro de compte valide. Un numéro d'entreprise belge doit être correct : dix chiffres
    avec le bon nombre de contrôle, avec ou sans *BE*, *BTW* ou *TVA* devant. Un numéro étranger commence par un
    code pays existant, comme *NL* ou *FR*. Si l'un des deux est mal tapé, la fiche le signale et n'est pas
    enregistrée. Un numéro qui figurait déjà sur la fiche et que vous ne modifiez pas n'empêche pas
    l'enregistrement.

Le mode de paiement détermine les champs qui apparaissent ensuite :

- **Paiement récurrent** — le pourcentage versé immédiatement, et sur combien de mois le solde est étalé.
- **Montant fixe** — le montant lui-même.
- **Paiement planifié** — un tableau de 24 lignes où vous indiquez, par ligne, le mois et le pourcentage.

**Règle lui-même les apporteurs qui dépendent de lui.** Cochez cette case pour un bureau qui paie ses propres apporteurs.
Sur un dossier d'un apporteur qui dépend de ce bureau, votre bureau paie alors le **bureau**, et le bureau reverse
lui-même une commission à son apporteur, via [Reverser une commission](../portaal/afrekeningen.md#reverser-une-commission)
dans le portail. Le bureau et ses apporteurs règlent eux-mêmes ce qu'ils conviennent entre eux. Concrètement :

- lors d'un nouveau schéma de commission, CreditSoft propose le bureau, et les apporteurs de ce bureau ne figurent pas dans
  la liste ;
- dans la [répartition selon le barème](../beheer/commissie-instellingen.md#bureau-principal-pour-la-repartition-des-commissions),
  le bureau reçoit la part du bureau apporteur ;
- le bureau gère lui-même les fiches de ces apporteurs, dans [Mes courtiers](../portaal/makelaars.md) dans le portail.
  Elles ne figurent ni dans la liste *Apporteurs*, ni dans la recherche, ni dans la corbeille, et la fiche ne s'ouvre pas.
  Vous voyez bien leur nom et les montants sur les dossiers et dans les rapports ;
- les [indemnités libres](../portaal/makelaars.md#indemnites-libres) que le bureau accorde à ses apporteurs sont visibles
  sur la fiche du bureau, sous [Schémas de commission libres](#schemas-de-commission-libres). Vous ne pouvez pas les modifier.

Laissez la case vide pour un bureau dont vous payez vous-même les apporteurs. Un schéma qui existait déjà reste tel quel.

## La production d'un apporteur

L'onglet **Production** de la fiche montre ce que cet apporteur représente pour votre bureau : combien de dossiers il apporte, combien aboutissent à un acte, et comment cela se compare à votre bureau dans son ensemble. L'onglet apparaît dès que l'apporteur est enregistré.

![L'onglet Production sur la fiche d'un apporteur : en haut, le choix de la période et l'interrupteur pour les apporteurs sous-jacents ; en dessous, des tuiles avec les dossiers, les actes, le taux de conversion, les abandons, le crédit moyen, le délai, les dossiers en cours et la commission, chacune avec le chiffre du bureau à côté ; puis des graphiques par mois et par année d'introduction.](../images/aanbrengers-productie-fr.png "L'onglet Production d'un apporteur"){ .volle-breedte }

### Choisir ce que vous voyez

- **Période** — *Tout*, *Cette année*, *L'an dernier* ou *12 derniers mois*.
- **Type** — par exemple uniquement le crédit hypothécaire. Ce choix n'apparaît que si votre bureau utilise plus d'un type de produit.
- **Avec les apporteurs sous-jacents** — inclut aussi les apporteurs rattachés à cet apporteur, sur toute l'arborescence. L'interrupteur n'apparaît que s'il existe des apporteurs sous-jacents.

Un autre choix affiche immédiatement les chiffres ; rien n'est rechargé.

### Les chiffres clés

Chaque tuile affiche le chiffre de cet apporteur. La petite mention à côté le compare à votre bureau.

- **Dossiers** — introduits dans la période, avec la part dans le bureau.
- **Actes** — passés dans la période, avec le volume de crédit et la part dans le bureau.
- **Taux de conversion** — parmi les dossiers introduits dans la période et déjà clôturés : quel pourcentage est devenu un acte.
- **Abandonnés** — quel pourcentage de ces mêmes dossiers s'est terminé sans acte.
- **Crédit moyen** — le montant moyen des actes.
- **Introduction à l'acte** — combien de jours s'écoulent en général entre l'introduction et l'acte. CreditSoft prend la médiane, pour qu'un seul dossier resté longtemps en attente ne fausse pas l'image.
- **En cours** — les dossiers encore en cours aujourd'hui, et le nombre d'actes prévus.
- **Commission** — ce que votre bureau a attribué à cet apporteur dans la période. Vous ne voyez cette tuile que si vous pouvez consulter les commissions, et seulement si votre bureau comptabilise des commissions.

!!! note "Quand un dossier compte-t-il comme acte, et quand comme abandonné ?"
    - Une **date d'acte** jusqu'à aujourd'hui compte comme acte. Une date d'acte dans le futur compte comme *prévue*.
    - Un dossier réalisé mais sans date d'acte compte dans le taux de conversion, mais dans aucune période ni
      aucun mois — le *quand* manque. L'onglet indique combien de dossiers sont dans ce cas.
    - Un dossier sans date d'acte dont le statut se trouve dans une **phase de clôture** compte comme abandonné.
      Le motif est le [motif d'abandon](../credit-management/credit-files.md#motif-dabandon) du dossier ; à défaut, le nom de cette phase. Exception : une phase cochée comme **réussie** sous
      [Phases du tableau de bord](../beheer/dashboard-fases.md) — un dossier qui s'y trouve n'est jamais abandonné.

### Les graphiques et le tableau

- **Dossiers et actes par mois** — toujours les 24 derniers mois, indépendamment de la période choisie.
- **Conversion par année d'introduction** — parmi les dossiers introduits cette année-là : combien sont devenus un acte, pour cet apporteur et pour le bureau. Sous chaque année figure entre parenthèses le nombre de dossiers introduits cette année-là : sans cela, une année avec un seul dossier apparaît comme une barre de 100 %. Une année marquée d'un **\*** a encore des dossiers en cours ; ce chiffre peut encore augmenter.
- **Actes par prêteur** — les huit plus importants ; le reste figure ensemble sous *Autres*.
- **Motifs d'abandon** — les dossiers abandonnés par motif. Un dossier sans motif y figure sous sa phase, avec *aucun motif indiqué* ; s'il y a plus de huit sortes, les plus petites sont regroupées sous *Autres motifs*. En dessous, vous lisez pour combien de dossiers abandonnés un motif est rempli.

En dessous figurent les mêmes chiffres **par prêteur** — pour cet apporteur, comme sur le [tableau de bord](../getting-started/dashboard.md#par-preteur) pour tout le bureau. En bas, un tableau par année reprend les dossiers, les actes, le volume de crédit et, si vous pouvez la voir, la commission.

!!! tip "Un apporteur qui s'arrête"
    Si cet apporteur n'a introduit aucun nouveau dossier depuis trois mois complets ou plus, l'onglet affiche en
    haut un message avec la date de son dernier dossier.

!!! warning "Des tirets pour la conversion, les abandons et les dossiers en cours"
    Votre bureau n'a alors encore lié aucun statut de dossier à une **phase de clôture**, et CreditSoft ne sait
    pas quels dossiers sont abandonnés. Configurez-le dans **Administration → Phases du tableau de bord** — voir [Phases du tableau de bord](../beheer/dashboard-fases.md).
    En attendant, l'onglet affiche un tiret plutôt qu'un chiffre inexact.

## Envoyer un e-mail groupé

Cochez les apporteurs dans l'arborescence et cliquez sur **E-mail groupé…** dans la bande au-dessus de la liste — par
exemple pour annoncer une nouvelle façon de travailler ou un nouveau bordereau. La case de l'en-tête coche tous les
apporteurs, y compris ceux d'une branche repliée ; cocher un bureau ne coche pas ses sous-apporteurs. Chaque apporteur
reçoit son propre e-mail, qui figure ensuite dans son courrier. La fenêtre montre d'abord qui reçoit l'e-mail et qui ne
le reçoit pas, et pourquoi ; voir [Courrier](../journaal/mailverkeer.md#un-e-mail-groupe). Le bouton requiert le droit
**Envoyer un e-mail groupé**.

Pour un e-mail groupé à **un seul groupe**, choisissez d'abord ce groupe dans le filtre **Groupement**, puis cochez toutes
les lignes avec la case de l'en-tête. Si vous choisissez un autre filtre, ce qui était coché est décoché : l'e-mail ne
part qu'à ceux que vous voyez cochés à ce moment-là.

## Fusionner deux fiches

Si le même apporteur figure deux fois dans la liste, fusionnez les fiches avec le bouton **Fusionner** en
haut. Sélectionnez d'abord la fiche que vous voulez **conserver**, cliquez sur le bouton, puis choisissez dans
la fenêtre celle qui doit y être absorbée.

Si un champ est encore **vide** sur la fiche conservée, CreditSoft le complète avec ce que contient l'autre fiche, y
compris le numéro chez BLUE. CreditSoft ne reprend jamais la commission par défaut ni la date d'arrêt : c'est vous qui les choisissez.

Avant que vous confirmiez, la fenêtre affiche les **données qui seront perdues** : ce qui diffère de la fiche conservée.
Le nom, les coordonnées, le numéro d'entreprise et la commission par défaut y figurent avec leur valeur ; les autres
champs sont cités par leur nom sous **Également rempli autrement**. Vous voyez ainsi d'emblée s'il s'y trouve quelque
chose que vous préférez reprendre au préalable.

**Après** la fusion, vous obtenez un aperçu de **ce qui a été déplacé**, par type : dossiers, commissions,
tâches, notes, pièces jointes et courriers. Les bureaux et collaborateurs situés en dessous dans
l'arborescence, les comptes bancaires, les paiements planifiés, les documents demandés, les appels, les leads apportés
et les absences suivent également.

Une [page de réservation en ligne](online-afspraken.md) suit aussi, avec le même lien. Si la fiche conservée en a déjà
une, l'autre est fermée. La fenêtre signale au préalable qu'il y a une page.

!!! warning "Ce qui figure sur la fiche conservée y reste"
    Si une donnée diffère, c'est celle de la fiche **conservée** qui compte. Si vous préférez celle de l'autre fiche, une
    adresse plus récente ou son accord de commission par exemple, reprenez-la **d'abord**. Après la fusion, elle est perdue.

    Une fusion ne peut pas être annulée.

Si quelqu'un ouvre plus tard un ancien lien vers la fiche disparue, une mention en haut renvoie vers la fiche dans laquelle elle a été intégrée.

Ensuite, la fenêtre indique précisément ce qui a été déplacé, par catégorie. Si cette liste est vide, c'est
que rien n'était rattaché à la fiche disparue.

## Donner accès au portail

Avec le bouton **Portail** en bas à droite, vous donnez à un apporteur son propre accès. Il y voit :

- **Mes dossiers** — les dossiers qu'il a apportés, avec leur statut.
- **Mes commissions** — ce qui est comptabilisé pour lui.

Vous déterminez par apporteur s'il voit l'onglet des commissions et celui des documents. Vous pouvez ainsi ouvrir le portail sans montrer d'emblée tous les chiffres.

!!! warning "Ce que CreditSoft contrôle avant d'accorder l'accès"
    L'**adresse e-mail est le nom d'utilisateur** du portail. Par conséquent :

    - sans adresse e-mail sur la fiche, vous ne pouvez pas accorder l'accès ;
    - l'adresse doit avoir une forme valide ;
    - **deux apporteurs ne peuvent pas porter la même adresse** — si un autre apporteur la porte déjà,
      CreditSoft indique lequel et refuse d'accorder l'accès.

!!! warning "Un apporteur ne voit que ses propres données"
    Le portail est cloisonné par apporteur. Un bureau voit les dossiers de ses propres collaborateurs, mais jamais ceux d'un autre bureau.
    Si vous rattachez un courtier à un autre bureau, ses dossiers le suivent. Le nouveau bureau ne voit pas ce que le bureau précédent lui a payé.

## Voir le portail comme l'apporteur

Avec le bouton **Voir comme l'apporteur** à côté de **Portail**, vous ouvrez le portail apporteur tel que cet apporteur le voit, dans un
nouvel onglet. Vous n'avez pas besoin de l'accès de l'apporteur, et vous restez vous-même connecté à CreditSoft. Pratique pour guider
un apporteur dans son portail, ou pour montrer lors d'une démo ce que voit un intermédiaire.

- Vous voyez **son** aperçu, **ses** dossiers (le dossier lui-même aussi), ses clients apportés, ses commissions et ses documents,
  exactement comme il les voit.
- Une bande en haut indique qu'il s'agit d'un aperçu. Avec **Fermer l'aperçu**, vous revenez à la fiche de l'apporteur.
- Dans l'aperçu, **vous ne pouvez rien modifier** : rien enregistrer, ne transmettre aucun client, ne démarrer aucun dossier, ne
  comptabiliser aucun décompte. Si vous essayez malgré tout, CreditSoft indique qu'il s'agit d'un aperçu.
- Vos autres onglets dans CreditSoft continuent de fonctionner comme d'habitude.

Le bouton est présent pour qui peut gérer l'accès au portail. Il est désactivé pour un apporteur sans numéro de l'application
précédente : pour lui, il n'existe pas encore de portail. Chaque aperçu laisse une ligne dans le **Journal des actions**, avec qui a
regardé et en tant que quel apporteur.

!!! note "Un aperçu dure deux heures"
    Ensuite, ou après un redémarrage de CreditSoft, vous l'ouvrez à nouveau avec le bouton.

## Voir quand un apporteur s'est connecté { #portaalaanmeldingen }

Sous **Journal** sur la fiche se trouve le sous-onglet **Connexions au portail**. Il montre quand cet apporteur s'est connecté à son
portail.

![Le sous-onglet Connexions au portail sous Journal sur la fiche d'un apporteur : en haut « Dernière connexion le » avec la date et l'heure, puis chaque connexion avec la date et l'heure, la plus récente d'abord, et en bas le délai de conservation de deux ans.](../images/aanbrengers-portaalaanmeldingen-fr.png "Quand l'apporteur s'est connecté à son portail")

- En haut figure la **dernière connexion**, puis chaque connexion avec la date et l'heure, la plus récente d'abord. Vous y voyez les
  200 dernières ; s'il y en a davantage, le total figure en bas.
- Si l'apporteur a **plus d'un accès**, chaque connexion indique avec quelle adresse e-mail il s'est connecté.
- Uniquement les connexions **réussies**. Une tentative échouée, avec l'adresse IP, se trouve dans le [Journal des actions](../administration/activity-log.md).
- Si l'apporteur n'a pas d'accès au portail, le sous-onglet le dit. S'il a un accès mais ne s'est encore jamais connecté, c'est
  indiqué aussi.

!!! note "Qui le voit, et combien de temps"
    Qui peut voir le Journal des actions voit aussi ce sous-onglet : il en est une partie. Les connexions sont conservées pendant
    **deux ans**. Les connexions dans l'application précédente ne sont pas reprises ici.

## Définir un remplacement

Si un apporteur dépend d'un bureau, le bloc **Remplacement** figure en bas de sa fiche. Vous y permettez à un autre apporteur du même
bureau de voir et de traiter temporairement ses dossiers dans le portail, par exemple en cas de maladie : choisissez le **Remplaçant**,
remplissez **À partir du** et éventuellement **Jusqu'au**, puis cliquez sur **Définir le remplacement**. Le remplaçant ne voit rien de la
commission de l'absent, et l'absent reste l'apporteur de ses dossiers. Un bureau qui gère lui-même ses courtiers fait de même dans le
portail.

## Enregistrer

La barre de boutons du bas reste visible. Les boutons se trouvent à droite : **Enregistrer**, **Portail**,
**Voir comme l'apporteur** et **Annuler**, avec **Supprimer** à distance, tout au bout — il est mis à l'écart, car on le clique
rarement et jamais volontiers par erreur.

S'il manque quelque chose, comme le nom ou la langue des documents, ou si une donnée n'est pas correcte, la bande en haut de la fiche indique ce qu'il reste à vérifier : *Encore 1 point à vérifier :* avec le champ concerné. Rien n'est enregistré tant que tout n'est pas en ordre. Une **adresse e-mail invalide** est signalée en direct sous le champ pendant que vous tapez. Les **numéros de téléphone sont mis en forme** dans la notation officielle : si vous tapez `09/3724829`, vous lirez `09 372 48 29` après l'enregistrement.

**Supprimer** demande d'abord confirmation, en rappelant le nom de l'apporteur. La fiche part alors à la corbeille, où vous pouvez au besoin la récupérer.

Si un bureau paie lui-même ses courtiers et que des commissions restent ouvertes, la question indique le montant. Sans ce bureau, plus personne ne décompte ces lignes : faites-les d'abord décompter ou arrêter.

Si l'apporteur a une [page de réservation en ligne](online-afspraken.md), elle est fermée en même temps : les clients ne peuvent plus y réserver. La question l'annonce, avec le nombre de rendez-vous à venir ; ceux-ci restent dans votre agenda. Si CreditSoft ne peut pas fermer la page à ce moment, l'apporteur n'est pas supprimé et l'écran vous le dit. Réessayez alors après quelques minutes.
