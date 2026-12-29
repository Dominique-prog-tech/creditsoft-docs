---
search:
  boost: 2
---
# Bordereau

<p class="trefwoorden" hidden>borderau bordereaux</p>

Pour chaque dossier de crédit, CreditSoft calcule la commission qui revient à votre apporteur et la comptabilise par mois. Sur cet écran, vous passez à l'étape suivante : vous **décomptez**. Par apporteur, vous créez un bordereau, vous l'imprimez ou vous l'envoyez, et vous enregistrez la date de paiement.

!!! info "Les commissions peuvent être désactivées par bureau"
    Si votre bureau n'utilise pas les commissions, ADM désactive ce module à votre demande. Les écrans de commission et la commission sur les dossiers, les apporteurs et les organismes de crédit disparaissent alors pour tout le monde dans votre bureau, aussi dans le portail. Rien n'est supprimé : le réactiver affiche tout comme avant.

## Ouvrir l'écran

Dans le menu de gauche, cliquez sur **Bordereau**, sous *Crédit*.

![L'écran Bordereau sur l'onglet Aperçu : par ligne un apporteur avec l'année, le mois, le statut En attente, le nombre d'écritures et le montant total, avec en haut les filtres Statut et Toutes les années.](../images/borderel-overzicht-fr.png "Ce qui reste à payer par apporteur"){ .volle-breedte }

En haut se trouvent trois onglets :

| Onglet | Ce que vous voyez |
|---|---|
| **Aperçu** | Ce qui est **comptabilisé**, par apporteur et par période. Cela évolue : si vous modifiez un schéma de commission et le recalculez, cet aperçu change |
| **Bordereaux** | Ce qui est **décompté**. Un bordereau est un document — il reste tel qu'il était à ce moment-là |
| **Séries de bordereaux** | Les mêmes bordereaux **par série**, pour les envoyer, les imprimer ou les payer [tous ensemble](#traiter-une-serie-entiere) |

## Onglet Aperçu : ce qui reste à payer

Chaque ligne correspond à un apporteur pour un mois, avec le nombre d'écritures et le total.

Le filtre **Statut** en tête est sur **En attente** : uniquement ce qui ne figure pas encore sur un bordereau. C'est presque toujours ce que vous voulez voir — le montant qu'il vous reste à payer.

- **Décompté** montre ce qui figure déjà sur un bordereau.
- **Tout** montre les deux ensemble. La colonne **Statut** mérite alors votre attention : si elle indique **Partiellement décompté**, une partie de ce mois est déjà payée et une autre non, avec le montant ouvert à côté. Cela se produit lorsqu'une commission s'ajoute sur une période que vous aviez déjà décomptée.

Le second filtre vous permet de choisir une **année**.

!!! info "Ce qu'un apporteur verse lui-même n'apparaît pas ici"
    Si un apporteur reverse des commissions à ses propres courtiers, il les décompte lui-même dans son [portail](../portaal/afrekeningen.md). Ces montants n'apparaissent ni dans cet aperçu ni dans les bordereaux ci-dessous : vous ne les payez pas, et vous ne pouvez pas non plus les décompter ici.

## Onglet Bordereaux : ce qui est décompté

Vous y trouvez chaque bordereau que vous avez créé : numéro, date du document, apporteur, montant et statut de paiement.

![L'onglet Bordereaux : une liste reprenant par ligne le numéro, la date du document, l'apporteur, le montant et le statut, avec en haut le bouton Créer une nouvelle série.](../images/borderel-borderellen-fr.png "Chaque bordereau créé, avec son statut"){ .volle-breedte }

!!! info "Le numéro"
    Les bordereaux que vous créez dans CreditSoft reçoivent un numéro par année — *2026-0001*, *2026-0002*, et ainsi de suite. Les bordereaux plus anciens portent un numéro précédé d'un dièse, comme *#6127* : c'est la référence qui permet de les retrouver dans vos données.

    Un apporteur qui décompte ses propres courtiers a sa propre série. Ses bordereaux ne prennent donc aucun numéro dans la vôtre.

### Créer une série

Cliquez en haut sur **Créer une nouvelle série**. Vous choisissez trois éléments :

- l'**année** ;
- la **période** — un mois, ou un trimestre si votre bureau décompte par trimestre ;
- la **date du document**, celle qui figurera sur le bordereau. Aujourd'hui par défaut. Si vous décomptez le mois de décembre début janvier, vous pouvez librement l'adapter ici. Une date dans une année dont les fiches 281.50 sont [définitives](fiche-281-50.md#rendre-une-annee-definitive) est refusée.

![La fenêtre Créer une nouvelle série avec les champs Année, Mois et Date du document remplis, et les boutons Afficher l'aperçu et Annuler en dessous.](../images/borderel-nieuwe-ronde-fr.png "Choisir l'année, la période et la date du document"){ .volle-breedte }

S'il reste des commissions ouvertes pour un mois **antérieur** à la période choisie, la fenêtre indique ce mois et le montant. C'est le cas, par exemple, si vous traitez une [récupération](commission-clawback.md) alors que ce mois était déjà décompté. Un tel montant ne figure sur un bordereau que si vous choisissez ce mois ici.

Cliquez ensuite sur **Afficher l'aperçu**. Vous voyez par apporteur combien de lignes sont reprises et pour quel montant, avec le total en bas. **Rien n'est encore enregistré** — vous pouvez tout à fait choisir une autre période et regarder à nouveau.

Rien ne s'affiche ? CreditSoft vous le dit : *aucune commission non décomptée dans cette période*. Cela signifie le plus souvent que vous aviez déjà décompté cette période.

Ce n'est qu'en cliquant sur **Créer les bordereaux** que quelque chose se passe : chaque apporteur reçoit son bordereau, et les lignes de commission qui y figurent sont dès lors **protégées**. Vous arrivez aussitôt sur la page de la nouvelle série.

!!! warning "Ce que « protégées » signifie"
    Une ligne portée sur un bordereau ne change plus. Si vous modifiez ensuite le schéma de commission de ce dossier et le recalculez, cette ligne reste telle qu'elle était. C'est voulu : vous avez décompté ce montant, et un décompte dont le montant change après coup n'est pas un décompte.

Vous pouvez décompter une période à nouveau : une deuxième série ne reprend que ce qui s'est ajouté depuis la précédente, par exemple une commission comptabilisée plus tard sur ce mois. S'il n'y a plus rien d'ouvert, CreditSoft indique qu'il n'y a aucune commission non décomptée.

### Un solde négatif

Une [récupération pour remboursement anticipé](commission-clawback.md) figure en ligne négative chez l'intermédiaire. Si elle dépasse ce qui s'ajoute pendant la période, il n'y a **pas de bordereau négatif** :

- l'aperçu montre chez cet intermédiaire le montant négatif avec **reporté**, et le total en bas est ce qui est réellement payé ;
- son bordereau s'établit à **0,00 €**, avec la ligne *Solde reporté au bordereau suivant* ;
- le manque figure en ligne *Solde reporté du bordereau …* sur son bordereau suivant, et y est compensé avec ce qui s'ajoute alors.

Si rien ne s'ajoute la période suivante, le solde avance d'une période, sans bordereau.

## Traiter une série entière

L'onglet **Séries de bordereaux** reprend chaque série avec sa période, le nombre de bordereaux, le total, et combien sont déjà envoyés et payés. Ouvrez une série : vous voyez tous ses bordereaux avec le montant, l'adresse e-mail et le numéro de compte de l'apporteur. En bas se trouvent quatre boutons.

!!! warning "Une série de plus de trois mois"
    S'il reste quelque chose en attente dans une telle série, CreditSoft vous demande, pour **Tout envoyer** et pour **Fichier de paiement**, de vérifier d'abord auprès de votre banque si elle a déjà été payée. Cela concerne surtout d'anciennes séries que vous avez payées sans les marquer comme payées dans CreditSoft : elles sont encore en attente. Si elle est payée, choisissez **Tout marquer payé** et ne créez pas de fichier de paiement.

### Tout imprimer

Réunit tous les bordereaux dans un seul pdf, triés par nom. Chaque bordereau commence sur une nouvelle page et garde sa propre numérotation, afin que vous puissiez les envoyer séparément.

### Tout envoyer

Envoie à chaque apporteur son propre bordereau. La fenêtre indique d'avance combien d'e-mails partiront et **qui n'en recevra pas** parce que l'adresse manque ou n'est pas valable. Cliquez sur un nom pour compléter la fiche.

Les apporteurs qui ont déjà reçu leur bordereau sont ignorés. Pour le leur envoyer à nouveau, cochez **Les renvoyer également**.

Si le serveur de messagerie n'a pas répondu, le bordereau porte la mention **Incertain** : l'e-mail est peut-être quand même parti. Demandez à l'apporteur s'il l'a reçu. Sinon, cochez **Renvoyer quand même**.

Laissez la page ouverte jusqu'à la fin de l'envoi. Si vous la fermez, l'envoi s'arrête ; cliquez plus tard à nouveau sur **Tout envoyer** et CreditSoft continue avec ceux qui n'ont encore rien reçu.

### Fichier de paiement

Crée un **fichier SEPA** avec un virement par bordereau, que vous chargez et approuvez vous-même auprès de votre banque. Vous choisissez le compte à débiter (de votre [fiche d'entreprise](../administration/company-profile.md)) et la date d'exécution.

- Le versement se fait sur le **premier compte** de la fiche de l'apporteur.
- Les bordereaux de 0,00 € n'y figurent pas. Dans la liste, ils portent la mention **Rien à payer** et ne gardent pas la série ouverte.
- Si un numéro de compte manque ou n'est pas valable, l'apporteur est **mentionné séparément** avec son montant. Complétez la fiche et créez un deuxième fichier : il ne reprend que ce qui ne figurait encore dans aucun fichier.

Le fichier reste auprès de la série, avec le bouton **Télécharger**. Si un fichier porte la mention **Plus d'actualité**, vous ne pouvez plus le télécharger : ses paiements ne sont plus corrects. Cela arrive par exemple si vous en retirez un bordereau, ou si le numéro de compte sur la fiche d'un apporteur a changé entre-temps. Le motif figure auprès du fichier et, dans la liste, ces bordereaux portent la mention **Fichier plus d'actualité**.

Vérifiez alors **d'abord auprès de votre banque** si vous avez déjà chargé le fichier :

- **Pas encore chargé ?** Créez un nouveau fichier en cochant **Les reprendre quand même**. Seuls les bordereaux du fichier qui n'est plus d'actualité y figurent ; ce qui se trouve dans un autre fichier valable y reste.
- **Déjà chargé ?** Ne créez pas de nouveau fichier, sinon vous payez deux fois. Vérifiez ce qui a été payé et choisissez **Tout marquer payé**.

!!! warning "Ne chargez un fichier qu'une seule fois"
    CreditSoft ne sait pas ce que votre banque fait du fichier. Un bordereau qui figure déjà dans un fichier n'est donc pas repris automatiquement dans le suivant. Ne cochez **Les reprendre quand même** que si vous n'avez pas utilisé le fichier précédent.

### Tout marquer payé

Marque comme payés les bordereaux en attente qui figurent dans un fichier de paiement, à la date que vous choisissez. **Cela ne se fait jamais automatiquement**, pas même après la création d'un fichier de paiement : vous le faites lorsque votre banque a exécuté le paiement. Les bordereaux déjà payés gardent leur propre date.

Les bordereaux qui ne figurent pas dans un fichier de paiement valable sont mentionnés à part, avec leur montant. Cela vaut aussi pour les bordereaux d'un fichier marqué **Plus d'actualité**, par exemple parce que vous en avez retiré un autre bordereau : CreditSoft ne sait alors pas si vous avez déjà chargé ce fichier. S'ils sont payés, cochez **Oui, les marquer payés également**. En cas d'erreur, vous annulez le paiement sur le bordereau même.

## Ouvrir un bordereau

Double-cliquez une ligne dans la liste. Pour garder la liste affichée, ouvrez la ligne dans un [nouvel onglet](../getting-started/lijsten.md#dans-un-nouvel-onglet) : avec **Ctrl-clic** (Cmd sur un Mac), la molette ou la **flèche** en début de ligne.

![La fiche d'un bordereau : en haut les données générales avec le numéro, la date du document, l'apporteur et le montant, en dessous les lignes de commission avec l'acte, le numéro de dossier, le client, le bien, le prêteur, le crédit et la commission, et en bas le lien Toute la série et les boutons Imprimer, Envoyer, Marquer payé et Retour aux bordereaux, avec Retirer à l'écart sur la droite.](../images/borderel-fiche-fr.png "Un bordereau, avec ses lignes et ses actions"){ .volle-breedte }

En haut figurent les **données générales** : numéro, date du document, apporteur et montant, ainsi que la date d'**envoi** et d'**impression**. En dessous se trouvent les **lignes de commission**, avec les mêmes données que sur l'impression : date d'acte, votre référence, client, bien, prêteur, montant du crédit et commission, triées par date d'acte. Si une ligne n'est rattachée à aucun dossier, la mention **libre** apparaît : il s'agit d'une commission libre, par exemple une indemnité mensuelle ou une correction, et sa description figure dans la colonne Client.

Un montant ne correspond pas selon l'apporteur ? **Double-cliquez** la ligne : son dossier s'ouvre. Sous **Journal → Schémas de commission** figure le schéma dont provient le montant, avec ce qui a déjà été reçu et ce qui suit encore.

En bas se trouve la barre de boutons : **Imprimer**, **Envoyer**, **Marquer payé** et **Retour aux
bordereaux**. **Retirer** est à l'écart, avec un espace et en rouge — ce bouton annule un bordereau, et
il n'a pas sa place à côté d'un bouton que vous utilisez tous les jours.

### Imprimer

Ouvre l'**aperçu avant impression** : un pdf en format paysage, avec votre en-tête — logo, adresse, coordonnées et numéro FSMA issus de votre fiche d'entreprise — et à droite l'adresse de l'apporteur avec son numéro d'entreprise, de sorte que le document se lise comme un décompte qui lui est adressé.

Le bordereau est établi dans la **langue des documents** de la fiche de l'apporteur, pas dans la langue de votre écran : un apporteur néerlandophone reçoit un bordereau en néerlandais. Si sa fiche ne porte pas de langue des documents, CreditSoft prend la vôtre. Cela vaut aussi pour le pdf et le texte de l'e-mail sous [Envoyer](#envoyer).

Chaque ligne de commission indique la **date d'acte**, **votre référence**, le **client**, le **bien**, le **prêteur**, le **montant du crédit** et la **commission**. Les lignes sont triées par date d'acte. Une commission libre n'a pas de dossier : vous y lisez la description à la place. Le total figure en bas, et les en-têtes de colonnes se répètent sur chaque page avec un numéro de page.

Depuis cette fenêtre, vous pouvez **télécharger** le fichier ou l'**envoyer par e-mail** à qui vous voulez. C'est autre chose que le bouton *Envoyer* voisin : celui-ci adresse le bordereau à l'apporteur lui-même, accompagné de votre texte type.

CreditSoft retient la date d'impression — vous la relisez sous *Imprimé le*.

### Envoyer

Envoie ce même pdf à l'apporteur, avec le texte du modèle d'e-mail **Bordereau de commission**. Ce texte, vous l'adaptez vous-même dans les modèles d'e-mail.

Deux choses peuvent empêcher l'envoi, et dans les deux cas CreditSoft dit ce qui ne va pas plutôt que de ne rien faire en silence :

- l'apporteur n'a **pas d'adresse e-mail** — complétez d'abord sa fiche ;
- le **modèle d'e-mail n'existe pas encore** — le bordereau l'indique déjà, avec un lien vers Modèles d'e-mail, et **Envoyer** n'est alors pas utilisable.

Imprimer et envoyer restent possibles à tout moment, même sur un bordereau déjà payé. Un apporteur qui a égaré son décompte doit pouvoir le recevoir à nouveau.

Un bordereau payé garde le **nom, l'adresse et la langue** du dernier exemplaire parti avant le paiement, même si l'apporteur a déménagé depuis. Si aucun exemplaire n'était parti, c'est sa fiche au moment du paiement qui compte. Si aucun destinataire n'a été conservé pour un bordereau payé, il affiche les données actuelles de la fiche. Tant que le bordereau n'est pas payé, il suit la fiche : si vous corrigez une adresse, l'exemplaire suivant est exact.

### Marquer payé

Vous indiquez la **date de paiement** et vous confirmez. Le bordereau figure dès lors comme payé dans la liste, avec cette date. En cas d'erreur, **Annuler le paiement** le remet en attente.

### Retirer

Retire le bordereau dans son entièreté. Les lignes de commission redeviennent disponibles et réapparaissent sous *En attente* dans l'aperçu, ce qui vous permet de décompter cette période à nouveau.

C'est possible **tant que le bordereau n'est pas payé**. S'il l'est, le bouton disparaît : annulez d'abord le paiement. S'il figure sur les fiches d'une année [définitive](fiche-281-50.md#rendre-une-annee-definitive), CreditSoft le refuse : rouvrez d'abord cette année.

Si le bordereau retiré était le dernier de sa série, la série disparaît aussi : cette période est alors considérée comme
non décomptée. Une série qui contient encore un autre bordereau reste en place.

!!! info "La colonne Votre référence"
    Il s'agit de la **référence que l'apporteur a lui-même donnée au dossier** — pas d'un numéro attribué par CreditSoft. Si un bureau ne travaille pas avec des références, cette colonne reste vide pour tous ses dossiers. Ce n'est pas une information manquante.

!!! tip "À quoi sert le retrait"
    Le plus souvent à une période mal choisie, ou lorsque vous constatez qu'un schéma de commission manquait encore. Retirez, complétez, et recréez la série.

## Par mois ou par trimestre

Par défaut, une série reprend un mois. Si votre bureau décompte par trimestre, une série reprend trois mois à la fois et vous choisissez un trimestre plutôt qu'un mois lors de la création. Ce choix vaut pour tout votre bureau et se règle sous [Paramètres de commission](../beheer/commissie-instellingen.md), dans l'**Administration**.
