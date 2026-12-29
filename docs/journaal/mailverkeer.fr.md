# Courrier

Sous **Courrier** figure la correspondance au sujet de cette fiche : ce qui est parti de CreditSoft (qui a reçu
quoi et quand, et si le message est bien arrivé) et les e-mails que vous ajoutez vous-même depuis Outlook. Vous
pouvez aussi y rédiger immédiatement un nouveau message.

![La partie Courrier avec deux messages sortants, chacun portant l'étiquette Sortant, le statut de remise, l'expéditeur, le destinataire et le début du texte.](../images/journaal-mailverkeer-fr.png "Le courrier lié à une relation")

## Envoyer un message

Cliquez sur **Nouvel e-mail**. Dans la fenêtre qui s'ouvre :

- **À** — l'adresse e-mail du destinataire. Obligatoire.
- **Cc** — qui reçoit une copie. Séparez plusieurs adresses par une virgule ou un point-virgule. Si une adresse
  n'est pas correcte, cela s'affiche aussitôt sous le champ.
- **Adresse d'envoi** — depuis quelle adresse le message part. Si vous laissez ce champ vide, CreditSoft utilise
  l'adresse par défaut. Les adresses proposées ici se gèrent sous
  [Adresses d'envoi](../administration/sender-addresses.md).
- **Objet** — obligatoire.
- **Message** — le texte lui-même.
- **Pièces jointes** — vous cochez parmi les [pièces jointes](bijlagen.md) de cette fiche, et vous pouvez en
  outre ajouter des fichiers isolés qui n'ont pas à rester dans le dossier.

CreditSoft demande une confirmation avant le départ du message, avec toutes les adresses, y compris celles en copie. Ensuite, il est parti
— un e-mail ne revient pas.

## Un e-mail groupé

Un e-mail groupé vous permet d'écrire en une fois à un groupe de clients — le bureau ferme, une nouvelle façon
de travailler, des conditions qui changent. Vous partez d'une liste : cochez les lignes dans
[Dossiers de crédit](../credit-management/credit-files.md#envoyer-un-e-mail-groupe),
[Relations](../crm/relations.md#envoyer-un-e-mail-groupe) ou [Apporteurs](../crm/contributors.md#envoyer-un-e-mail-groupe) et cliquez sur **E-mail groupé…** dans la bande au-dessus de la liste.
Il vous faut le droit **Envoyer un e-mail groupé**.

![La fenêtre E-mail groupé depuis Relations avec trois relations cochées : en haut 2 destinataires et 1 ignoré pour la raison pas d'e-mail groupé, en dessous la liste dépliée avec pour chaque relation le nom, l'adresse e-mail et la raison, puis Texte sur Texte libre, l'Expéditeur, l'Objet et le Message avec la variable de la formule d'appel, et en bas l'aperçu pour le premier destinataire avec la formule d'appel complétée et le lien de désinscription.](../images/groepsmail-venster-fr.png "Un e-mail groupé : d'abord qui le reçoit, puis le texte et l'aperçu"){ .volle-breedte }

**Chaque destinataire reçoit son propre e-mail.** Personne ne voit l'adresse d'un autre, et les variables comme
`{{recipient.greeting}}` ou `{{file.number}}` sont complétées par destinataire. Pour un dossier de crédit, chaque
demandeur ayant une adresse e-mail reçoit un e-mail ; si deux demandeurs partagent la même adresse, un seul part.

La fenêtre montre d'abord **qui reçoit l'e-mail et qui ne le reçoit pas**, avec la raison :

- **pas d'adresse e-mail** ou une **adresse non valide** — aussi lorsque *E-mail invalide* est coché sur la fiche ;
- **ne souhaite pas d'e-mail groupé à cette adresse** — quelqu'un s'est désinscrit avec cette adresse, ou *Pas d'e-mail
  groupé* est coché sur une fiche qui porte cette adresse. Si deux partenaires partagent une adresse, cela vaut pour les deux ;
- **adresse en double** — cette adresse reçoit déjà l'e-mail par une autre ligne ;
- **supprimé** — la fiche se trouve entre-temps dans la corbeille.

Ensuite, vous choisissez le **texte** :

- un **modèle** — le message général ou un texte propre du bureau, sous [Modèles d'e-mail](../administration/mail-templates.md).
  Chaque destinataire le reçoit dans sa propre langue de documents, néerlandais ou français.
- un **texte libre** — vous tapez vous-même l'objet et le message. Il part dans votre propre langue vers tout le monde, formule d'appel comprise.

**Aperçu** montre l'e-mail tel que le premier destinataire le reçoit. **Envoyer** demande une confirmation avec le
nombre d'e-mails. En bas de chaque e-mail groupé figure un **lien de désinscription** : qui clique dessus et confirme
ne reçoit plus d'e-mails groupés. Les e-mails ordinaires concernant son propre dossier continuent d'arriver.

Chaque e-mail figure ensuite dans le courrier de son dossier, de sa relation ou de son apporteur. La fenêtre indique combien sont
partis, combien ont été ignorés et, si le serveur de messagerie en a refusé un, lequel et pourquoi.

!!! info "Le serveur de messagerie ne répond pas ?"
    L'e-mail groupé s'arrête alors et la fenêtre indique combien d'e-mails sont **incertains** : ils sont peut-être quand
    même partis. Laissez la fenêtre ouverte et cliquez un peu plus tard sur **Réessayer**. Qui a déjà reçu l'e-mail n'en
    reçoit pas un second. Entre-temps, le courrier indique *Incertain : pas de réponse du serveur* pour un tel e-mail.

## Ajouter un e-mail depuis Outlook

Un e-mail que vous avez reçu ou envoyé dans Outlook se conserve sur la fiche avec **Ajouter un e-mail**. Il figure
ensuite dans la liste comme tout autre e-mail : vous pouvez l'ouvrir, y répondre, le transférer et le supprimer.

<!-- Na de proef op een Windows-pc met Outlook (25/11/2026, beslissing 1 in adm-creditsoft/docs/mail-toevoegen-structuuroverzicht.md):
     lukt rechtstreeks slepen uit Outlook naar het venster, dan wordt stap 1 overbodig en past de tekst in de zone mee aan. -->
1. Enregistrez l'e-mail comme fichier. Dans Outlook, faites-le glisser vers votre bureau ou vers un dossier. Vous
   obtenez un fichier avec l'extension `.msg` ; un autre programme de messagerie donne un `.eml`.
2. Cliquez sur **Ajouter un e-mail**.
3. Glissez un ou plusieurs fichiers dans la fenêtre, ou cliquez dans la zone pour les choisir. Jusqu'à 20 fichiers
   à la fois, de 25 Mo maximum chacun.

<!-- AFBEELDING: het venster "Ajouter un e-mail depuis Outlook" na het neerzetten van vier bestanden, met per bestand de uitkomst;
     tenant_demo, een dossier met Courrier, recht Envoyer un courrier aan. Bestandsnaam journaal-mail-toevoegen-fr.png. -->

La fenêtre indique pour chaque fichier ce qui s'est passé :

- **ajouté** — l'e-mail figure dans la liste.
- **figurait déjà, pas ajouté une seconde fois** — le même e-mail (même moment d'envoi, même expéditeur et même
  objet) figure déjà sur cette fiche.
- **pas un courrier lisible** — le fichier n'est pas un e-mail ou il est endommagé. Une lettre en PDF a sa place
  dans les [Pièces jointes](bijlagen.md).
- **trop volumineux** — le fichier dépasse 25 Mo.
- **échec, veuillez réessayer**.

CreditSoft reprend l'expéditeur, les destinataires, la date, l'objet, le texte et les pièces jointes de l'e-mail
lui-même. Si l'e-mail vient d'une adresse de votre bureau, il figure dans la liste comme **Sortant** ; sinon comme
**Entrant**. Une adresse de votre bureau est l'adresse de la [fiche d'entreprise](../administration/company-profile.md),
votre propre adresse, une [adresse d'envoi](../administration/sender-addresses.md), ou une autre adresse sur le
domaine d'une adresse d'envoi.

Le bouton est disponible pour qui dispose du droit **Envoyer un courrier**. Le
[Journal des actions](../administration/activity-log.md) note qui a ajouté quel e-mail.

## Ce que la liste affiche

Chaque message porte une étiquette **Sortant** ou **Entrant**, l'objet, et en dessous l'**expéditeur** et le
**destinataire**. Les messages sans objet reçoivent un texte de remplacement, afin qu'il y ait toujours quelque
chose de cliquable.

!!! note "CreditSoft ne récupère pas le courrier entrant"
    CreditSoft enregistre ce qu'il envoie lui-même. Le courrier entrant n'est pas récupéré depuis votre boîte
    aux lettres : il reste où il est. Un e-mail reçu se conserve sur la fiche avec
    [Ajouter un e-mail](#ajouter-un-e-mail-depuis-outlook).

## Ouvrir un message

**Cliquez sur le message** pour le lire intégralement : expéditeur, destinataires, statut de la remise et le
texte tel qu'il a été envoyé. Cette fenêtre comporte ces boutons :

- **Imprimer** — crée un PDF du message.
- **Répondre** — ouvre un nouveau message à l'expéditeur (pour un e-mail reçu) ou au destinataire (pour un e-mail envoyé), avec *Re:* devant l'objet et le texte d'origine cité en dessous. Vous écrivez au-dessus.
- **Transférer** — ouvre un nouveau message avec *Fwd:* devant l'objet et l'en-tête et le texte de l'e-mail d'origine ; vous indiquez vous-même le destinataire. Les pièces jointes ne suivent que pour un e-mail conservé sous forme de fichier (voir ci-dessous) : CreditSoft ne conserve pas les pièces jointes d'un e-mail qu'il a envoyé, et la fenêtre le dit.
- **Déplacer** — place l'e-mail sur une autre fiche ; voir [Déplacer un courrier vers une autre fiche](#deplacer-un-courrier-vers-une-autre-fiche).
- **Supprimer** — le retire de la liste ; il part vers la [Corbeille](../administration/recycle-bin.md). Le [Journal des actions](../administration/activity-log.md) note qui a supprimé l'e-mail, avec son objet et sa date.
- **Fermer**.

### Un e-mail conservé sous forme de fichier

Certains e-mails figurent dans la liste avec leur expéditeur, leur objet et leur date, alors que l'e-mail lui-même
est conservé sous forme de fichier dans l'archive de votre bureau. C'est aussi le cas de chaque e-mail que vous
avez conservé avec **Ajouter un e-mail**. Lorsque vous ouvrez un tel e-mail, CreditSoft le récupère dans cette
archive. La fenêtre indique brièvement que l'e-mail est en cours de chargement, puis affiche
l'expéditeur, les destinataires, la date, le texte et les pièces jointes, comme pour un e-mail dans les
[Pièces jointes](bijlagen.md#ouvrir-une-piece-jointe). Une pièce jointe d'un tel e-mail se télécharge d'un clic.

Si le fichier ne se trouve pas dans l'archive, ou s'il ne s'agit pas d'un e-mail lisible, la fenêtre l'indique.
L'e-mail reste toutefois dans la liste, avec son expéditeur, son objet et sa date.

## Déplacer un courrier vers une autre fiche

Si un e-mail se trouve sur la mauvaise fiche, par exemple sur le client alors qu'il concerne l'un de ses dossiers,
vous le déplacez vers la bonne.

1. Dans la liste, cliquez sur l'icône du dossier avec la flèche, à droite de la corbeille. Dans un e-mail ouvert,
   c'est le bouton **Déplacer**.
2. Choisissez le type de fiche : **Relation**, **Dossier de crédit** ou **Apporteur**. Sur un dossier, *Relation*
   est déjà choisi ; sur les autres fiches, *Dossier de crédit*.
3. Tapez un nom ou un numéro. La recherche fonctionne comme le champ de recherche en haut de l'écran : un dossier se
   trouve aussi par le nom du client.
4. Cliquez sur la bonne fiche dans la liste, puis sur **Déplacer**.

L'e-mail disparaît de cette liste et rejoint le courrier de la fiche choisie, avec ses pièces jointes. Le
[Journal des actions](../administration/activity-log.md) note qui a déplacé l'e-mail, depuis quelle fiche et vers laquelle.

!!! note "Bon à savoir"
    - La fiche où se trouve l'e-mail n'apparaît pas dans la liste.
    - Vous ne trouvez que des fiches d'un type que vous pouvez ouvrir.
    - Si le même e-mail figure déjà sur la fiche choisie, rien n'est déplacé : ainsi, il n'y a pas de doublon.
    - Déplacer demande le même droit qu'envoyer ou supprimer un e-mail.

## Le statut d'un message

Un e-mail n'est pas arrivé du seul fait qu'il est parti. À côté d'un message figure donc un **statut**, et un
petit bouton pour l'**actualiser** lorsque vous voulez savoir où en sont les choses à l'instant.

Trois statuts indiquent qu'un message n'est **pas parti**, même s'il figure dans la liste :

- **Version d'essai — non envoyé** — vous travaillez dans un environnement d'essai ; aucun e-mail n'en sort.
- **Pas encore libéré — non envoyé** — l'envoi d'e-mails de votre bureau n'est pas encore libéré. Le message est prêt,
  mais le destinataire ne l'a pas reçu.
- **Retenu — non envoyé** — la plateforme d'envoi a retenu le message.

L'écran le dit aussi au moment de l'envoi : il indique alors *est prêt* au lieu de *envoyé*.

Si un e-mail n'a pas atteint le destinataire, par exemple parce que l'adresse n'existe pas, c'est indiqué **en haut de
la fiche** du client, du dossier, du lead, de l'apporteur ou de la facture. Corrigez l'adresse e-mail et renvoyez
l'e-mail si nécessaire. Le rappel automatique des documents attend tant que la fiche ne porte pas une autre adresse.

Si vous préférez la vue d'ensemble sur tous les messages plutôt que par fiche, utilisez le
[Suivi des e-mails](../administration/mail-monitoring.md) dans l'Administration.

## Rechercher et exporter

Le **champ de recherche** filtre la liste au fur et à mesure de la frappe. Le bouton à côté exporte vers
**Excel** ou **CSV**.
