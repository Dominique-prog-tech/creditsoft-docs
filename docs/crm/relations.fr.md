---
search:
  boost: 2
---
# Relations

<p class="trefwoorden" hidden>client clients</p>

Toutes les personnes et entreprises avec lesquelles vous êtes en contact figurent dans une seule liste : clients, garants, propriétaires et personnes de contact — un seul écran avec un filtre.

## Ouvrir l'écran

Dans la barre latérale, cliquez sur **CRM**, puis sur **Relations**.

## La liste

![L'écran Relations dans CreditSoft : une liste de particuliers et d'entreprises avec les colonnes nom, prénom, type, date de naissance, e-mail et téléphone — les autres colonnes se trouvent à droite, hors de l'écran —, la barre pour grouper, avec en haut un filtre par type, les boutons Fusionner, Nouvelle relation et Exporter ainsi qu'un champ de recherche.](../images/relaties-lijst-fr.png "Aperçu de toutes les relations du bureau")

Le tableau affiche par relation : **nom**, **prénom**, **type**, **date de naissance**, **e-mail**, **téléphone**, **commune**, **GSM**, **numéro interne**, **type de contact** et **responsable**. Si votre écran est plus étroit que la liste, elle défile sur le côté ; le nom et l'adresse e-mail restent toujours lisibles.

Par défaut, la liste est triée sur **Nom**. Pour une personne, cette colonne contient le nom de famille, et **Prénom** le prénom. Pour une entreprise, **Nom** contient la raison sociale et **Prénom** reste vide. Si le nom de famille d'une personne n'est pas rempli, **Nom** contient le nom complet.

- **Filtrer par type** — en haut, choisissez tout, uniquement les particuliers ou uniquement les entreprises.
- **Rechercher** — le champ de recherche cherche dans toutes les colonnes à la fois.
- **Trier et filtrer** — cliquez sur un en-tête pour trier ; sous chaque en-tête se trouve un champ de filtre.
- **Choisir les colonnes** — affichez ou masquez des colonnes ; votre choix est mémorisé.
- **Exporter** — vers Excel ou CSV, avec les filtres actifs à ce moment-là.
- **Nouveau / modifier** — cliquez sur **Nouvelle relation**, ou **double-cliquez** une ligne pour ouvrir la fiche.
- **Dans un nouvel onglet** — avec **Ctrl-clic** (Cmd sur un Mac), la molette ou la **flèche** en début de ligne ; la liste reste affichée. Voir [Travailler avec les listes](../getting-started/lijsten.md#dans-un-nouvel-onglet).
- **Fusionner** — fusionner deux fiches de la même partie ; voir ci-dessous.
- **Supprimer** — une relation est **archivée** (suppression douce), pas définitivement effacée. Si elle est demandeur
  dans un dossier de crédit, ou figure comme partenaire de quelqu'un, la question préalable indique dans combien de
  dossiers et chez qui. Elle mentionne aussi les factures à ce nom (elles sont conservées) et une déclaration de
  confidentialité encore en attente de signature (elle est retirée en même temps).
- **Grouper par colonne** — faites glisser un en-tête de colonne dans la barre au-dessus de la liste. Vous voyez
  ainsi, par exemple, les prospects suivis par chaque collègue : filtrez sur le type de contact de vos prospects
  et groupez par **Responsable**. Faites glisser l'en-tête en retour pour annuler le groupement.

### Journal

À droite de l'écran se trouve le tiroir **Journal**. Sélectionnez une relation et ouvrez-le : vous y trouvez ce
qui se passe autour de cette fiche — les [dossiers de crédit](../journaal/kredietdossiers.md) de ce client,
les [tâches](../journaal/taken.md), [notes](../journaal/notities.md),
[pièces jointes](../journaal/bijlagen.md), [courrier](../journaal/mailverkeer.md) et l'[historique](../journaal/logboek.md)
des modifications.

La rubrique **Dossiers de crédit** ne figure que sur une relation : elle affiche les dossiers dans lesquels
cette personne est demandeur, le plus récent en haut. Quand un client appelle, vous passez de sa fiche
directement à son dossier.

Lorsque vous ouvrez la fiche, les dossiers de crédit et les factures y ont leur propre **onglet**, et le
reste figure sous l'onglet **Journal** — vous ne devez donc pas revenir à la liste pour les consulter. Le
tiroir et la fiche affichent la même chose et fonctionnent de manière identique sur chaque écran ; [Le journal](../journaal/overzicht.md) explique comment.

## Envoyer un e-mail groupé

Cochez les relations dans la liste — la case de l'en-tête coche tout ce qui répond à votre recherche et à vos filtres, cherchez donc par exemple une commune — et cliquez sur **E-mail groupé…** dans la bande au-dessus de la liste. Chaque
relation reçoit son propre e-mail, qui figure ensuite dans son courrier. La fenêtre montre d'abord qui reçoit
l'e-mail et qui ne le reçoit pas, et pourquoi ; voir [Courrier](../journaal/mailverkeer.md#un-e-mail-groupe). Le
bouton requiert le droit **Envoyer un e-mail groupé**.

## Fusionner deux fiches

Si la même personne ou la même entreprise figure deux fois dans la liste, fusionnez les fiches avec le bouton
**Fusionner** en haut. Sélectionnez d'abord la fiche que vous voulez **conserver**, cliquez sur le bouton,
puis choisissez dans la fenêtre celle qui doit y être absorbée.

Si un champ est encore **vide** sur la fiche conservée, CreditSoft le complète avec ce que contient l'autre fiche : un
numéro de téléphone, le lieu de naissance, l'employeur, le partenaire. Ce qui est déjà rempli ne change pas.

Avant que vous confirmiez, la fenêtre affiche les **données qui seront perdues** : ce qui est rempli sur les deux fiches,
mais autrement. Le nom, le numéro de registre national, l'adresse, les numéros de téléphone et le numéro de TVA y figurent
avec leur valeur ; les autres champs sont cités par leur nom sous **Également rempli autrement**. Vous voyez ainsi
d'emblée s'il s'y trouve quelque chose que vous préférez reprendre au préalable.

**Après** la fusion, vous obtenez un aperçu de **ce qui a été déplacé**, par type : dossiers de crédit,
adresses, adresses e-mail supplémentaires, contacts liés, rendez-vous, tâches, notes, pièces jointes et courriers.
Une adresse e-mail supplémentaire que la fiche conservée possède déjà n'est pas reprise en double.

Si la case **Pas d'e-mail groupé** était cochée sur l'une des deux fiches, elle l'est aussi sur la fiche conservée.

!!! warning "Ce qui figure sur la fiche conservée y reste"
    Si une donnée diffère, c'est celle de la fiche **conservée** qui compte. Si vous préférez celle de l'autre fiche, une
    adresse plus récente par exemple, reprenez-la **d'abord**. Après la fusion, elle est perdue.

    Une fusion ne peut pas être annulée.

Si quelqu'un ouvre plus tard un ancien lien vers la fiche disparue, une mention en haut renvoie vers la fiche dans laquelle elle a été intégrée.

Ensuite, la fenêtre indique précisément ce qui a été déplacé, par catégorie. Si cette liste est vide, c'est que
rien n'était rattaché à la fiche disparue.

## Particulier ou entreprise

Une relation est soit un **particulier**, soit une **entreprise**. Vous le choisissez en haut de la fiche et cela détermine les champs affichés : pour un particulier la date de naissance et l'état civil, pour une entreprise la forme juridique et le numéro de TVA.

!!! tip "Récupérer automatiquement les données d'entreprise"
    Si vous renseignez le **numéro de TVA** d'une entreprise et cliquez sur **Récupérer**, CreditSoft reprend
    le nom, la forme juridique et l'adresse directement depuis la Banque-Carrefour des Entreprises. Vous n'avez
    rien à retaper et aucune faute de frappe ne s'y glisse.

!!! info "Le numéro de TVA est vérifié"
    Un numéro de TVA belge doit être correct : dix chiffres avec le bon nombre de contrôle, avec ou sans *BE*,
    *BTW* ou *TVA* devant. Un numéro étranger commence par un code pays existant, comme *NL* ou *FR*. Un numéro
    mal tapé est refusé avec un message, et la fiche n'est pas enregistrée. Un numéro qui figurait déjà sur la
    fiche et que vous ne modifiez pas n'empêche pas l'enregistrement.

## La fiche d'une relation

**Nouvelle relation** et un double-clic ouvrent tous deux la **fiche sur une page entière**. En haut figure un bouton de
retour vers la liste, suivi du type et du nom. Une petite ligne grise indique quand la fiche a été modifiée pour la
dernière fois et par qui, comme dans l'[historique](../journaal/logboek.md). Une fiche qui n'a plus été modifiée depuis
le passage à CreditSoft n'affiche pas cette ligne.

![La fiche du particulier Alain Adriaenssens sur toute la page : l'onglet Général avec à gauche le type, la civilité, le nom, le prénom, le téléphone, le GSM et la langue des documents, à droite le numéro interne, l'e-mail et le site web, en dessous le début de l'adresse principale, et en bas une barre avec les boutons Enregistrer, Nouveau dossier de crédit, Télécharger toutes les données, Annuler et Supprimer.](../images/relaties-fiche-fr.png "La fiche complète d'une relation, avec les données générales et les remarques"){ .volle-breedte }

Les données de la relation figurent sur **deux onglets**, à côté desquels se trouvent *Dossiers de crédit*,
*Factures* et l'onglet [Journal](../journaal/overzicht.md). Chacun des deux se termine par un bloc **Remarques** — il s'agit chaque
fois du même champ — et la barre de boutons reste visible en bas.

### Onglet « Général » (particulier)

- **Nom** (obligatoire) et **prénom**
- **Langue des documents** (obligatoire) — voir ci-dessous
- **Contact** — téléphone, GSM, e-mail, site web
- **E-mail invalide** — une case à cocher pour signaler qu'une adresse ne fonctionne plus, sans la supprimer. Un e-mail groupé ignore cette adresse.
- **Pas d'e-mail groupé** — cette relation ne reçoit pas d'[e-mails groupés](../journaal/mailverkeer.md#un-e-mail-groupe), mais bien les e-mails ordinaires concernant son dossier. La case est aussi cochée lorsqu'elle a cliqué elle-même sur le lien de désinscription en bas d'un e-mail groupé ; la date de désinscription figure en dessous.
- **Adresses e-mail supplémentaires** — en plus de l'adresse principale, une relation peut avoir d'autres
  adresses, chacune avec un type : *Privé*, *Professionnel*, *Facturation* ou *Autre*. Cliquez sur
  **+ Ajouter une adresse e-mail** ; *Modifier* et *Supprimer* figurent à côté de chaque adresse, et ce que vous y
  faites est enregistré aussitôt. Les e-mails, le portail client et les e-mails groupés partent vers l'**adresse
  principale** du champ *E-mail*. Une [facture](../facturatie/facturen.md#envoyer-par-e-mail) que vous envoyez par
  e-mail part vers l'adresse du type *Facturation*, s'il y en a une ; il ne peut y en avoir qu'une. Pour une nouvelle
  relation, enregistrez d'abord la fiche.
- **Formule d'appel** et **N° interne**
- **Adresse principale** — rue, numéro, boîte, code postal, commune, pays
- **Adresse future** (uniquement pour un particulier) : où le client habitera après l'achat. Cliquez sur **+ Ajouter une
  adresse future** sous l'adresse principale et complétez-la ; avec **Retirer** puis *Enregistrer*, elle disparaît. Les
  documents et les listes reprennent toujours l'adresse principale. Une fois le client déménagé, complétez vous-même
  l'adresse principale avec la nouvelle adresse.

### Onglet « Complémentaire » (particulier)

Tout ce dont vous avez besoin pour un dossier de crédit — mais pas tout à l'écran en même temps.

**Par défaut, vous voyez** la **date** et le **lieu de naissance**, le **numéro de registre national**, la
**nationalité**, l'**état civil**, la **profession**, le **type de contact**, le **responsable**, la **source de
contact** et la date du premier contact. S'y ajoute **Source (lead)** : d'où vient ce prospect.

Le bouton **Plus de champs** déploie le reste : pays de naissance, sexe, langue, **carte d'identité** avec ses
dates de validité, régime et date de mariage, **partenaire**, enfants et personnes à charge, employeur, en
service depuis, type de contrat, fonction et, pour un indépendant, l'**activité**, la date de début et le
**numéro d'entreprise**. **Moins de champs** les replie.

Le **responsable** est le collègue qui suit cette relation. Vous choisissez parmi les collaborateurs auxquels
vous pouvez attribuer du travail. Si la relation vient de l'ancien CreditSoft, la conversion reprend le collègue
auquel elle y était attribuée. Pour une **entreprise**, le responsable figure sur l'onglet **Général**.

!!! tip "Pourquoi pas tout d'un coup"
    La plupart des fiches n'ont pas besoin de cette seconde série. Elle est bien là, mais hors écran, pour que
    vous n'ayez pas à faire défiler vingt champs vides avant d'atteindre l'onglet suivant.

### Lire la carte d'identité { #identiteitskaart-inlezen }

Pour un **particulier**, vous lisez les données de la carte d'identité belge directement dans la fiche, au lieu
de les recopier. Cela fonctionne sur une nouvelle fiche comme sur une fiche existante.

<!-- Bron: adm-creditsoft RelationDetail.razor (LeesIdentiteitskaart), EidKaart.cs (EidInvulling) en
     tools/CreditSoft.EidLezer. Beproefd op Windows in Edge, 12/2026. -->

**Ce qu'il vous faut :** un PC Windows avec un lecteur de carte et le programme **CreditSoft eID-lezer** (voir
[plus bas](#het-programma-creditsoft-eid-lezer)). Ce n'est pas possible sur un Mac, une tablette ou un smartphone.

1. Insérez la carte d'identité dans le lecteur, puce vers le haut.
2. En haut de l'onglet **Général**, cliquez sur **Lire la carte d'identité**.
3. CreditSoft remplit les champs et affiche un cadre bleu indiquant les champs qu'il a remplis ou modifiés. Les
   champs sous **Plus de champs** se déploient en même temps, pour que vous voyiez aussi le sexe, le numéro de
   carte et la validité.
4. Vérifiez les champs et cliquez sur **Enregistrer**. Jusque-là, rien n'est enregistré : si vous cliquez sur
   **Annuler**, la fiche reste telle qu'elle était.

<!-- AFBEELDING: het tabblad Général van een particulier, net na het inlezen, met het blauwe vak "Lu depuis la carte d'identité" (demo-tenant, verzonnen persoon, Franse interface) -->

**Ce que la carte remplit :** nom, prénom, date de naissance, lieu de naissance, sexe, nationalité, numéro de
registre national, numéro de carte eID, **Valable du** et **Valable jusqu'au**, et l'**adresse principale**.
L'adresse de la carte est le domicile en Belgique ; le pays est donc toujours la Belgique.

**Ce qui arrive aux données existantes :**

- Ce qui figure sur la carte **remplace** ce qui figurait sur la fiche.
- Ce qui ne figure pas sur la carte, ou n'était pas lisible, **est conservé**. Si un champ figurait sur la carte
  mais était illisible, le cadre le signale, pour qu'un champ vide ne se lise pas comme « absent de la carte ».
- CreditSoft recherche la **nationalité** et le **sexe** dans vos listes de choix. S'il ne trouve pas de valeur
  correspondante, la valeur existante est conservée et le cadre indique le texte qui figurait sur la carte. C'est
  notamment le cas pour une carte en allemand.
- L'**appellation** suit le sexe indiqué sur la carte (*Monsieur* ou *Madame*), mais **uniquement si elle était encore
  vide**. Une appellation déjà présente, comme *Mademoiselle*, est conservée : la carte ne fait pas cette distinction.

!!! warning "Cette personne existe-t-elle déjà ?"
    Si une autre relation porte déjà le même **numéro de registre national**, le cadre l'indique en rouge, avec un
    lien vers sa fiche. Ouvrez cette fiche au lieu d'en créer une deuxième. S'il y en a déjà deux, fusionnez-les
    avec [Fusionner deux fiches](#fusionner-deux-fiches).

Le fait que vous ayez lu une carte figure dans le [Journal des actions](../administration/activity-log.md) : qui,
quand et pour quelle relation, sans les données elles-mêmes. Les champs modifiés n'entrent dans l'**historique**
de la fiche qu'au moment où vous enregistrez.

#### Si la lecture échoue

| Message | Ce que vous faites |
|---|---|
| *Le programme CreditSoft eID-lezer ne tourne pas sur ce PC, ou votre navigateur a refusé l'accès.* | Lancez le programme. Si le navigateur a demandé l'accès et que vous avez cliqué sur **Bloquer**, remettez-le sur **Autoriser** (l'icône à gauche de l'adresse dans le navigateur). |
| *Aucun lecteur de carte n'a été trouvé.* | Branchez le lecteur et réessayez. |
| *Aucune carte d'identité dans le lecteur.* | Insérez la carte dans le lecteur. |
| *La carte ne répond pas.* | Insérez la carte entièrement dans le lecteur, puce vers le haut. |
| *La lecture a pris trop de temps.* ou *La carte n'a pas pu être lue.* | Retirez la carte du lecteur, réinsérez-la et réessayez. |

#### Le programme CreditSoft eID-lezer { #het-programma-creditsoft-eid-lezer }

Le navigateur ne peut pas accéder lui-même à un lecteur de carte. C'est pourquoi un petit programme tourne sur le
PC : il lit la carte et transmet les données à CreditSoft. Il ne lit que les données ci-dessus : **ni la photo, ni
le code PIN**. Il ne conserve rien, et seul CreditSoft peut s'y adresser.

Vous l'installez une seule fois par PC :

1. Branchez le lecteur de carte. Windows reconnaît lui-même un lecteur eID ordinaire ; aucun logiciel des pouvoirs
   publics n'est nécessaire.
2. Placez le fichier **CreditSoft.EidLezer.exe**, que vous recevez d'ADM-Concept, sur le PC, par exemple dans
   `C:\CreditSoft\`. Il n'y a rien à installer : c'est un seul fichier.
3. Double-cliquez dessus. Si Windows affiche la première fois *Windows a protégé votre ordinateur*, cliquez sur
   **Informations complémentaires**, puis sur **Exécuter quand même**. Windows ne le demande qu'une seule fois.
4. Une fenêtre noire s'ouvre avec *CreditSoft eID-lezer — actief op http://127.0.0.1:5252*. **Laissez-la
   ouverte** pendant que vous travaillez. Si vous la fermez, CreditSoft ne peut pas lire la carte.
5. La première fois, cliquez dans CreditSoft sur **Lire la carte d'identité**. Edge ou Chrome demande alors si
   *creditsoft.digitalcloud.be* peut utiliser les appareils de votre réseau local. Cliquez sur **Autoriser** :
   c'est le programme sur votre propre PC.

<!-- NAKIJKEN na het ondertekenen (Azure Artifact Signing, 12/2026): toont Windows dan nog SmartScreen, of de uitgever ADM-Concept? Stap 3 aanpassen. -->

!!! tip "Le lancer automatiquement"
    Si vous ne voulez pas lancer le programme vous-même chaque jour, placez-en un raccourci dans le dossier
    Démarrage : appuyez sur la touche Windows + R, tapez `shell:startup` et appuyez sur Entrée.

### Pour une entreprise

Les onglets s'appellent alors **Général** et **Divers**. Le premier porte la raison sociale, la **forme
juridique**, le numéro de TVA avec le bouton **Récupérer**, le numéro interne, la langue des documents et les
coordonnées ; sur le second, vous indiquez si l'entreprise est un **client** et/ou un **fournisseur**.

### La langue des documents

Chaque fiche porte une **langue des documents**. Elle détermine la langue dans laquelle cette relation reçoit ses courriers et e-mails — indépendamment de la langue dans laquelle vous travaillez vous-même. Un client francophone reçoit donc des documents en français, même si votre écran est en néerlandais.

Ce champ est **obligatoire**. S'il est encore vide sur une fiche plus ancienne, les e-mails partent dans la langue de votre bureau.
S'il est encore vide sur une fiche existante, un avertissement en haut de la fiche le signale, et vous pouvez quand
même enregistrer ; voir [Ce qui n'était déjà pas correct sur une fiche existante](#bestaand-gebrek).

!!! tip "Code postal et commune"
    Tapez dans le champ **Code postal** : la liste affiche à la fois le code postal et la commune, vous
    pouvez donc chercher sur les deux — également sur *Gent* ou *Liège*. Lorsque vous choisissez un code
    postal, la **commune est toujours complétée**. Si vous videz la commune — avec la croix ou avec **Retour
    arrière** sur le texte sélectionné — le code postal est vidé lui aussi.

    Pour une **adresse à l'étranger**, avec un autre pays que la Belgique, le code postal est un simple champ de
    texte : saisissez-le tel quel (par exemple *8121 DM*).

### Onglet « Signature » (particulier) { #tabblad-ondertekenen }

Pour une **personne**, l'onglet **Signature** apparaît dès que la fiche est enregistrée. Vous y faites signer la
**déclaration de confidentialité** de façon électronique, avec OKSign. La date à laquelle la personne l'a signée
figure en haut. Votre bureau a besoin pour cela d'un contrat avec OKSign. Le fonctionnement est expliqué dans
[Signature électronique](../credit-management/ondertekenen.md).

## Documents demandés

La fiche comporte l'onglet **Demandés** : les pièces que vous attendez de cette personne. Vous
n'avez **pas besoin d'un dossier** pour cela — un prospect peut fournir ses fiches de paie et sa carte
d'identité avant qu'il soit question d'une demande de crédit.

Le titre affiche deux nombres. *Demandés (2/5)* signifie deux validés sur les cinq demandés.

![L'onglet Demandés sur la fiche d'Alain Adriaenssens : en haut les boutons Ajouter un document, Inviter le client et Voir comme le client, en dessous un tableau avec les colonnes Document, Statut et Motif, avec trois lignes : une En ordre, une Reçu et une Demandé.](../images/relaties-gevraagde-documenten-fr.png "Les pièces que vous attendez de cette relation, avec leur statut"){ .volle-breedte }

- **Ajouter un document** — choisissez un type de document dans la liste et il rejoint la checklist. La
  liste est groupée par **catégorie**, avec le nom de la catégorie en en-tête. C'est nécessaire, car une
  même pièce existe pour plusieurs types de dossiers : *Données du notaire* existe séparément pour Achat,
  Succession, Refinancement et cinq autres. Tapez une partie du nom et chaque résultat reste sous sa
  propre catégorie, de sorte que vous voyez laquelle il vous faut.
- **Inviter le client** — envoie un e-mail avec un lien vers le **portail client**,
  où cette personne dépose ses pièces. Si elle n'a pas d'adresse e-mail, vous créez uniquement le lien et le
  transmettez vous-même. Sous **Liens délivrés**, dans cette fenêtre, vous voyez pour chaque invitation si elle a été
  *envoyée par e-mail* ou créée comme *lien uniquement*, et quand elle a ouvert le lien pour la dernière fois, ou
  *pas encore ouvert*. Si vous révoquez le lien qui vient de s'afficher dans la fenêtre, il disparaît et la
  fenêtre indique qu'il ne fonctionne plus.
- **Voir comme le client** — ouvre dans un nouvel onglet ce que votre client voit. Votre fiche reste
  ouverte, ce qui vous permet de comparer les deux côte à côte. Dans cet aperçu, le bouton de langue **NL · FR**
  ne change que la langue de l'aperçu ; votre propre écran reste dans votre langue.

**Double-cliquez** une ligne pour l'évaluer : vous voyez les fichiers reçus et les approuvez ou les refusez,
comme [sur un dossier de crédit](../credit-management/credit-files.md). Si finalement
vous ne demandez pas une pièce, **Supprimer** la retire de la liste. Elle ne va pas dans la
[corbeille](../administration/recycle-bin.md) : si vous en avez besoin plus tard, demandez-la à nouveau.

## Contacts liés

La fiche d'une **personne** comporte l'onglet **Liés** : les autres personnes auxquelles elle est liée — un
partenaire, un ex-partenaire, un membre de la famille. Le nombre dans le titre est le nombre de liens.

![L'onglet Liés sur la fiche d'un particulier : en haut le bouton Lier un contact, en dessous un tableau avec les colonnes Nom, Type et Description, avec le nom sous forme de lien et, sur chaque ligne, le bouton Supprimer.](../images/relaties-gelinkt-fr.png "Les personnes auxquelles cette relation est liée"){ .volle-breedte }

- **Lier un contact** — choisissez une personne, un **type** (*Est lié à* ou *Ex-partenaire*) et éventuellement une
  courte **description**. Seules les personnes qui ne sont pas encore liées sont proposées.
- Cliquez sur un **nom** pour ouvrir la fiche de cette personne.
- **Supprimer** retire le lien, après confirmation.

Un lien vaut **dans les deux sens** : si vous liez An à Bert, Bert figure sur la fiche d'An et An sur celle de Bert.
Si vous le supprimez d'un côté, il disparaît des deux. Un lien supprimé ne va pas dans la
[corbeille](../administration/recycle-bin.md) — pour le retrouver, recréez-le.

Sur une **entreprise**, cet onglet n'apparaît pas ; pour la personne de contact d'une entreprise, il y a le lien
entre la personne et l'entreprise.

## Télécharger toutes les données d'un client { #alle-gegevens }

Un client peut demander quelles données vous conservez à son sujet. Vous devez répondre dans le mois. Cliquez au bas de
sa fiche sur **Télécharger toutes les données** et confirmez. Vous recevez un zip avec :

- un **aperçu dans Excel** : sa fiche, ses dossiers de crédit, ses leads, rendez-vous, e-mails, notes, appels et
  tâches, ses factures, et les anciennes valeurs de sa fiche et de ses adresses ;
- tous les **fichiers** liés à sa fiche et à ses dossiers, avec un répertoire par dossier.

Si un dossier compte deux demandeurs, l'aperçu ne reprend que les revenus, les charges et les biens de ce client. S'il
est caution ou personne assurée dans le dossier de quelqu'un d'autre, seuls le numéro du dossier et son rôle y figurent.

!!! warning "Relisez le zip avant de le transmettre"
    Les notes, les e-mails et les fichiers d'un dossier peuvent aussi concerner quelqu'un d'autre, par exemple un
    partenaire ou un vendeur. CreditSoft ne peut pas le voir. Retirez ce qui ne concerne pas votre client.

La première feuille de l'aperçu indique ce qui n'est pas repris. Si votre compte ne peut pas voir les e-mails, par
exemple, ils n'y figurent pas, et la mention **INCOMPLET** apparaît sur cette feuille et dans le nom du zip. Demandez
alors à un collègue qui peut tout voir de faire le téléchargement. La même feuille indique aussi où vous devez encore
regarder vous-même, comme dans la boîte mail de vos collaborateurs.

## Enregistrer

La barre de boutons du bas reste visible pendant que vous faites défiler la fiche. Les boutons se trouvent à
droite : **Enregistrer**, **Nouveau dossier de crédit**, **Télécharger toutes les données** et **Annuler**, avec **Supprimer** à distance, tout
au bout — il est mis à l'écart, car vous l'utilisez rarement et jamais volontiers par erreur.

Si ce client est arrivé comme lead d'un apporteur, l'onglet **Général** indique **Apporté par**, et
**Nouveau dossier de crédit** remplit cet apporteur à l'avance sur le dossier — voir
[Leads d'un apporteur](leads.md#leads-dun-apporteur).

À l'enregistrement, les **champs obligatoires manquants**, une **adresse e-mail invalide** et un **numéro de
téléphone invalide** sont signalés, et la fiche n'est pas enregistrée. Sur une fiche existante, cela ne vaut que pour
ce que vous modifiez vous-même ; voir [Ce qui n'était déjà pas correct sur une fiche existante](#bestaand-gebrek).
Les **numéros de téléphone sont mis en forme** dans la notation officielle : si vous tapez
`09/3724829`, vous lirez `09 372 48 29` après l'enregistrement.

!!! warning "Cette relation existe peut-être déjà"
    S'il existe déjà une relation portant **le même nom ou la même adresse e-mail**, CreditSoft vous montre
    laquelle et vous demande si vous voulez tout de même enregistrer. C'est un avertissement, pas un blocage —
    les homonymes existent. Cela évite de créer une deuxième fois ce qui existe déjà.

### Ce qui n'était déjà pas correct sur une fiche existante { #bestaand-gebrek }

Sur une relation existante, il peut déjà manquer quelque chose ou une donnée peut être incorrecte : pas de langue des
documents, pas de forme juridique pour une entreprise, ou une adresse e-mail, un numéro de téléphone ou de GSM non
valide. Cela apparaît alors sous forme d'**avertissement jaune** en haut de la fiche, par exemple : *Sur cette fiche,
il manque ou n'est pas encore correct : la langue des documents, une adresse e-mail valide. Vous pouvez quand même
enregistrer ; complétez-le quand vous le pouvez.*

Vous pouvez donc enregistrer la fiche sans corriger cela d'abord, par exemple lorsque vous adaptez seulement
l'adresse. Seule une valeur que vous **modifiez vous-même** en quelque chose de manquant ou d'incorrect empêche
l'enregistrement. Pour une nouvelle relation, tout doit être en ordre d'emblée.
