# Leads

Quelqu'un remplit votre formulaire de contact, téléphone, ou est recommandé par un client satisfait. C'est un **lead** : une demande émanant de quelqu'un qui n'est pas encore client. L'écran *Leads* retient qui a frappé à la porte, depuis combien de temps il attend, et qui assure le suivi.

## Ouvrir l'écran

Dans la barre latérale, cliquez sur **CRM**, puis sur **Leads**.

## La liste

![L'écran Leads dans CreditSoft : une liste avec les colonnes nom, statut, attend depuis, source, apporteur, e-mail, téléphone, montant et suivi — un lead est arrivé via l'application mobile et porte le nom de son apporteur — avec en haut un filtre par statut et le bouton Nouveau lead.](../images/leads-lijst-fr.png "La liste de travail de vos entrées, celui qui attend le plus longtemps en tête")

La liste s'ouvre sur **celui qui attend le plus longtemps**, et non sur la dernière arrivée. Pour chaque lead, vous voyez : **nom**, **statut**, **attend depuis**, **source**, **apporteur**, **e-mail**, **téléphone**, **montant** et **suivi**.

- **Attend depuis** — le temps écoulé depuis l'arrivée de la demande, tant qu'il n'y a pas eu de contact. À partir de deux jours, la valeur passe au rouge. S'il y a eu contact, un tiret s'affiche : le chronomètre est arrêté.
- **Apporteur** — l'apporteur qui a transmis ce lead depuis l'application mobile ou le portail apporteurs. Vide pour un lead arrivé via votre site web ou saisi à la main.
- **Doublon possible** — cette étiquette à côté du nom signifie qu'un lead ouvert existait déjà pour la même personne à son arrivée. Voir [Leads d'un apporteur](#leads-dun-apporteur).
- **Suivi** — le collaborateur qui assure le suivi. Si **personne** apparaît en rouge, ce lead n'appartient à personne et il va rester en plan.
- **Filtre par statut** — en haut, vous choisissez tous les statuts ou un seul.
- **Rechercher** — le champ de recherche parcourt toutes les colonnes à la fois.
- **Choisir les colonnes** — affichez ou masquez des colonnes ; votre choix est mémorisé.
- **Exporter** — vers Excel ou CSV, avec les filtres actifs à ce moment-là.
- **Nouveau / modifier** — cliquez sur **Nouveau lead**, ou **double-cliquez** une ligne pour ouvrir la fiche.
- **Dans un nouvel onglet** — avec **Ctrl-clic** (Cmd sur un Mac), la molette ou la **flèche** en début de ligne ; la liste reste affichée. Voir [Travailler avec les listes](../getting-started/lijsten.md#dans-un-nouvel-onglet).
- **Supprimer** — un lead est **archivé**, jamais effacé définitivement. Vous le récupérez via la [Corbeille](../administration/recycle-bin.md).

Si votre bureau a activé la liste [Anciens leads](../beheer/oude-leads.md), un message au-dessus de la liste indique avec combien de leads vous n'avez plus eu de contact depuis longtemps.

À côté de *Leads* dans le menu figure un compteur : le nombre de leads qui attendent encore un premier contact.

## Les cinq statuts

| Statut | Ce que cela signifie |
|---|---|
| **Nouveau** | Arrivé, personne n'a encore pris contact. |
| **Contacté** | Il y a eu contact. À partir d'ici, le chronomètre du temps d'attente s'arrête. |
| **Qualifié** | Une vraie demande avec une vraie chance — cela vaut la peine d'y consacrer du temps. |
| **Gagné** | Devenu client. |
| **Perdu** | Cela n'a rien donné. Notez pourquoi ; à la longue, cela se lit comme une tendance. |

Il n'y a délibérément pas davantage d'états. Un bureau de cinq personnes n'a pas besoin d'un entonnoir de vente à huit phases ; il a besoin que rien ne reste en plan.

## La fiche

Double-cliquez un lead pour ouvrir sa fiche. En haut figurent son nom, son statut et depuis combien de temps il attend.

![La fiche d'un lead dans CreditSoft : en haut le nom avec le statut Nouveau et depuis combien de temps il attend, en dessous les blocs Qui, La demande (avec la source, le montant, la langue du prospect et la demande) et Suivi, et en bas les boutons Enregistrer, En faire un client, Planifier un rendez-vous, Annuler et Supprimer.](../images/lead-fiche-fr.png "La fiche d'un lead : qui, ce qu'il a demandé, et qui assure le suivi"){ .volle-breedte }

La fiche comporte trois blocs.

### Qui

**Prénom**, **Nom**, **Société**, **E-mail** et **Téléphone**. Aucun de ces champs n'est obligatoire en soi, mais **au moins un** doit être complété — sans identification, un lead ne peut pas être suivi.

### La demande

- **Source** — d'où vient ce lead : *site web*, *téléphone*, *recommandation*, *Facebook*, ce que vous utilisez. Le champ propose ce que vous avez déjà saisi auparavant, afin que l'orthographe reste constante, mais vous pouvez saisir librement. Ainsi, la liste des sources reste celle de **votre** bureau, et non celle que nous aurions imaginée.
- **Montant** — le montant dont il est question, pour autant que vous le sachiez déjà.
- **Langue du prospect** — néerlandais ou français. Vide signifie *la langue du bureau*. L'e-mail de suivi mensuel part dans cette langue, et **En faire un client** la reprend comme langue des documents.
- **Provenance** — par quelle voie ce lead est arrivé : *Application mobile*, *Portail apporteurs*, *Saisi manuellement*, ou pour une connexion la page ou la référence d'où il provient. Ce champ n'est pas modifiable : c'est un constat, pas une saisie.
- **Source UTM**, **Support UTM** et **Campagne UTM** — uniquement pour un lead de votre site web arrivé avec des étiquettes de campagne. Non modifiables. Voir [Suivre vos campagnes avec les étiquettes UTM](leads-webformulier.md#suivre-vos-campagnes-avec-les-etiquettes-utm).
- **Apporté par** — uniquement pour un lead d'un apporteur : qui l'a transmis, avec un lien vers sa fiche. Non modifiable.
- **Consentement du client confirmé** — le moment où l'apporteur a confirmé que le client accepte d'être contacté par vous. Sans cette confirmation, il ne peut pas transmettre de client.
- **Demande** — la demande telle qu'elle est arrivée, en texte libre. Pour un lead d'un apporteur, le type de demande figure en premier (par exemple *Crédit logement*), avec sa remarque en dessous.

### Suivi

- **Statut** — l'un des cinq ci-dessus.
- **Suivi par** — le collaborateur qui appelle. Si vous laissez ce champ vide, la liste affiche **personne** en rouge.
- **Premier contact** — dès qu'il y a eu contact, l'heure s'affiche ici. S'il n'y a pas encore eu de contact, un bouton **Contact établi** apparaît : un clic fixe l'heure *et* met le statut sur *Contacté*, sans devoir passer par une liste de choix.
- **Motif de la perte** — apparaît dès que vous mettez le statut sur *Perdu*.
- **E-mail de suivi mensuel** — avec la case **Suivre chaque mois**, le lead reçoit chaque mois un court e-mail : voir [Suivre chaque mois](#suivre-chaque-mois).

**Planifier un rendez-vous** — le bouton en haut de la fiche ouvre l'[agenda](meetings.md) avec un nouveau rendez-vous déjà prêt pour ce lead : l'heure pleine suivante, le nom du lead comme objet et le lead renseigné. Vous adaptez l'heure et enregistrez. Le bouton apparaît tant que le lead est en cours (ni gagné ni perdu) et si vous pouvez créer des rendez-vous.

## Du lead au client

Si cela aboutit, cliquez sur la fiche sur **En faire un client**.

![La fenêtre En faire un client dans CreditSoft : des listes de choix pour Type et Langue des documents, avec le message indiquant que le nom, l'e-mail et le téléphone proviennent du lead.](../images/lead-klant-maken-fr.png "Ce que le lead ignore, CreditSoft le demande ici")

CreditSoft ne demande que ce que le lead ignore :

- **Type** — particulier ou société. Si le lead porte un nom de société, ce champ est déjà sur *Société*.
- **Langue des documents** — obligatoire sur toute fiche client : elle détermine dans quelle langue ce client reçoit ses courriers et ses e-mails. Elle est déjà remplie avec la langue du lead, ou avec celle de votre bureau si le lead n'en a pas.
- **Forme juridique** — uniquement pour une société.

Le nom, l'e-mail et le téléphone proviennent du lead. Vous complétez le reste sur la fiche client, vers laquelle vous êtes dirigé immédiatement.

**Les appels, les notes et les e-mails du lead passent** dans le journal du client, même si vous rattachez le lead à un client existant. Les tâches et les pièces jointes restent sur la fiche du lead.

!!! warning "Cette personne existe-t-elle déjà ?"
    Si CreditSoft reconnaît une relation portant le même nom, la même adresse e-mail ou le même numéro de téléphone, la fenêtre change : cette relation s'affiche et le bouton devient **Rattacher**. Le lead est alors rattaché au client existant, sans deuxième fiche. Vous pouvez malgré tout en créer un nouveau — mais c'est délibérément le second choix.

**Le lead ne disparaît pas.** Il reste dans la liste en *Gagné*, avec en haut de sa fiche un lien vers son client. Un an plus tard, vous voyez ainsi toujours quel canal a apporté des clients et lequel n'a apporté que du bruit — c'est toute la raison de tenir les leads à part.

Vous démarrez ensuite un dossier de crédit depuis la fiche de ce client, avec le bouton **Nouveau dossier de crédit** : le client y figure immédiatement comme demandeur. Si le lead venait d'un apporteur, celui-ci est aussi déjà rempli — voir ci-dessous.

## Ajouter un lead

Cliquez sur **Nouveau lead**, complétez ce que vous savez, puis cliquez sur **Enregistrer**.

!!! info "La même personne se manifeste deux fois"
    Si quelqu'un remplit deux fois votre formulaire, ou téléphone après avoir écrit, cela devient **un seul lead**. Cela ne vaut pas pour un lead d'un apporteur : voir [Leads d'un apporteur](#leads-dun-apporteur). CreditSoft le reconnaît à son adresse e-mail ou à son numéro de téléphone et rattache la nouvelle demande à celle qui existe, avec sa date. Si elle a indiqué autre chose cette fois, par exemple un autre nom, une autre adresse e-mail ou un autre montant, cela figure aussi en dessous. Les champs du lead restent tels quels : c'est vous qui décidez ce qui est correct. Vous recevez alors le message indiquant que la personne figurait déjà.

    Un lead **gagné ou perdu** n'entre pas dans ce calcul. Celui qui revient un an plus tard représente une nouvelle demande, et non la réouverture d'un dossier clôturé.

!!! tip "Pourquoi le temps d'attente et non la date"
    Une date, il faut la convertir ; un temps d'attente, non. Et pour un lead, c'est le seul chiffre qui compte : celui qui attend deux jours a entre-temps appelé le bureau suivant.

## Leads d'un apporteur

Les apporteurs peuvent transmettre un client depuis l'application mobile CreditSoft ou depuis leur [portail apporteurs](../portaal/aangebracht.md). Il arrive ici comme lead avec la source **Application mobile** ou **Portail apporteurs** — **Mobiele app** ou **Aanbrengersportaal** si votre bureau travaille en néerlandais —, avec l'apporteur dans la colonne **Apporteur** et sur la fiche sous **Apporté par**. L'apporteur suit dans son application et dans son portail où en est la demande : *nouveau*, *en cours*, *devenu client* ou *sans suite*. Il ne voit pas qui assure le suivi ni pourquoi une demande n'a pas abouti.

!!! warning "Deux apporteurs, la même personne"
    Un lead d'un apporteur n'est **jamais fusionné** avec un lead existant. Si deux apporteurs transmettent la même personne — ou si cette personne était déjà arrivée via votre site web — il y a deux leads. Le second porte l'étiquette **doublon possible**, et un lien vers le premier figure en haut de sa fiche. **C'est vous qui décidez qui assure le suivi du client**, et donc à quel apporteur il revient. CreditSoft ne le choisit pas pour vous, car une commission y est liée.

    L'apporteur n'en voit rien. Ni son application ni son portail n'indiquent que la personne était déjà connue : sinon, il pourrait découvrir par essais qui est déjà votre client.

Si vous faites d'un tel lead un client, la fiche de ce client indique, dans l'onglet **Général**, **Apporté par** avec le nom de l'apporteur. Cliquez-y sur **Nouveau dossier de crédit** et l'apporteur est déjà rempli sur le dossier. Si le client est arrivé via plusieurs apporteurs, CreditSoft ne remplit rien et vous le choisissez vous-même sur le dossier.

## L'avis quotidien

La colonne **En attente depuis** passe au rouge, mais cela n'aide que tant que quelqu'un ouvre la liste. Qui est débordé ne l'ouvre pas, et ce sont précisément les jours où des leads arrivent. CreditSoft peut donc vous envoyer chaque matin un seul e-mail sur ce qui reste en plan.

Vous l'activez sous **Administration → Communication → Notifications de leads** : indiquez-y après combien de jours un lead doit se signaler. Si vous laissez ce champ vide, aucun message n'est envoyé. Il part vers les mêmes adresses que l'avis d'arrivée d'un lead. Si l'une d'elles n'accepte pas l'e-mail, un bandeau au-dessus de la liste des leads indique quelle adresse vérifier.

Cet e-mail comporte trois groupes :

| Groupe | Quand un lead s'y trouve |
|---|---|
| **Pas encore contacté** | Il attend depuis plus longtemps que le nombre de jours réglé et aucun premier contact n'a eu lieu. |
| **Sans responsable** | Personne ne figure sous *Suivi*. |
| **Qualifié, mais sans tâche ni rendez-vous** | Il est au statut *Qualifié*, mais rien n'est planifié. |

!!! info "Pourquoi un lead sans responsable est signalé immédiatement"
    Pour le premier groupe, CreditSoft attend le nombre de jours réglé. Pour celui-ci, non : un lead qui n'appartient à personne n'est repris par personne. Attendre n'y change rien.

Le troisième groupe est le plus silencieux des trois. Un tel lead paraît sain dans la liste — contacté, avec un responsable, et jugé prometteur — et c'est justement pour cela qu'on ne remarque pas que plus rien ne s'est passé depuis. Une tâche ou un rendez-vous **à venir** l'en retire. Un rendez-vous du mois dernier, non : c'est précisément quelqu'un qui s'est arrêté en chemin.

Si un groupe compte plus de dix leads, l'e-mail cite les dix qui attendent le plus longtemps et indique en dessous combien il en reste. Soixante lignes dans un e-mail n'aident personne ; le lien vers la liste se trouve juste en dessous.

!!! tip "Pas de message est une bonne nouvelle"
    S'il n'y a rien à signaler, aucun e-mail ne part. Un avis quotidien qui répète chaque matin que *tout va bien* devient une règle de filtrage en une semaine — et vous manquez alors aussi le message qui compte vraiment.

Le contenu de cet e-mail se modifie dans les [modèles d'e-mail](../administration/mail-templates.md), sous le modèle *Aperçu quotidien des leads*.

## Suivre automatiquement les nouveaux leads

Quand quelqu'un pose une question via votre site web, CreditSoft peut lui répondre tout de suite et rappeler à votre
collaborateur de l'appeler. Vous l'activez sous **Administration → Communication → Suivi des nouveaux leads**. Par défaut,
c'est désactivé.

Vous commencez avec une proposition de cinq étapes, que vous adaptez comme vous le souhaitez (six étapes au maximum) :

| Jour | Ce qui se passe |
|---|---|
| 0 | Un e-mail au prospect : *Nous avons bien reçu votre demande* |
| 1 | Une tâche pour votre collaborateur : appeler ce lead |
| 3 | Un deuxième e-mail |
| 7 | Une tâche : dernière tentative |
| 14 | Un dernier e-mail |

Le premier e-mail part tout de suite, à toute heure. Les autres étapes se font à 6 h du matin, uniquement un jour ouvrable :
si une étape tombe un week-end, un jour férié ou un jour de fermeture, elle est reportée.

**Le suivi s'arrête de lui-même** dès qu'il y a un contact : un appel, un e-mail d'un collaborateur, un rendez-vous, une tâche
terminée, un autre statut ou **Contact établi**. Il s'arrête aussi si le prospect se désinscrit ou si un e-mail revient. Sur
la fiche du lead, le bloc *Suivi* montre les étapes déjà passées et la raison de l'arrêt. Avec **Arrêter le suivi**, vous
l'arrêtez vous-même.

!!! warning "Le prospect répond par e-mail ?"
    Cette réponse arrive dans votre propre boîte, et CreditSoft ne la voit pas. Cliquez alors sur **Contact établi** sur la
    fiche du lead, sinon il reçoit encore l'e-mail suivant.

- **Les e-mails suivants** ne sont envoyés qu'aux personnes qui ont coché, sur votre formulaire, une case pour être suivies.
  Demandez au constructeur de votre site d'envoyer cette case comme champ `consentement_suivi`, avec la valeur `oui`. Sans
  cette case, le prospect ne reçoit que le premier e-mail ; les tâches pour votre collaborateur restent créées.
- **La tâche** va à la personne qui suit le lead. Si le lead n'a pas encore de responsable, elle va au collaborateur que vous
  choisissez sur cet écran.
- **Chaque formulaire participe**, sauf si vous le décochez.
- **La langue** des e-mails est celle dans laquelle le visiteur a vu votre site, si votre site la transmet. Sinon, c'est la
  langue de votre bureau.
- **Après la dernière étape**, une personne qui a coché la case passe à [Suivre chaque mois](#suivre-chaque-mois), si votre
  bureau envoie ces e-mails.
- **Les leads existants** au moment de l'activation ne reçoivent rien.

Vous adaptez les textes dans les [modèles d'e-mail](../administration/mail-templates.md) : *Nouveau lead : réponse à sa
demande*, *Nouveau lead : deuxième e-mail* et *Nouveau lead : dernier e-mail*. Chaque e-mail porte un lien de désinscription.

## Suivre chaque mois

Tous les leads ne sont pas prêts tout de suite. Celui qui dit *« peut-être l'an prochain »*, vous l'oubliez après quelques
semaines — et lui vous oublie aussi. Avec **Suivre chaque mois**, un tel lead reçoit chaque mois un court e-mail lui
demandant s'il souhaite encore être aidé.

- La case se trouve sur la fiche, dans le bloc **Suivi**. Elle agit **immédiatement**, sans *Enregistrer*.
- Elle n'est possible que pour un lead **ouvert** (ni gagné ni perdu) avec une **adresse e-mail**.
- Le **premier e-mail** part un mois après avoir coché, ensuite chaque mois, toujours à 6 h du matin. Si ce jour
  tombe un week-end, un jour férié ou un jour de fermeture, l'e-mail part le premier jour ouvrable suivant. Sous la case
  figure la date du prochain.
- Une série dure **douze mois au maximum**. Après le dernier e-mail, la case se décoche d'elle-même, et la date de ce
  dernier figure sous la case. Si vous souhaitez continuer à suivre le lead, recochez la case : une nouvelle série commence.
- Cela **s'arrête de lui-même** dès que le lead est gagné ou perdu, et aussi lorsqu'un e-mail de suivi **est revenu** parce
  que l'adresse n'existe pas : la case se décoche alors.
- Chaque e-mail porte en bas un **lien de désinscription**. Si le lead clique dessus, la fiche indique *Désinscrit le …* et
  la case ne peut plus être cochée : une désinscription ne se reprend pas.
- L'e-mail figure ensuite dans le **courrier** du lead.

Le bureau active d'abord les e-mails de suivi sous **Administration → Communication → Notifications de leads**, bloc
*E-mail de suivi mensuel aux leads*. Si c'est désactivé, la case sur la fiche reste enregistrée, mais rien ne part — la
fiche le signale alors.

Le texte se modifie dans les [modèles d'e-mail](../administration/mail-templates.md), sous le modèle *E-mail de suivi
mensuel à un lead*. Si vous retirez le lien de désinscription du texte, CreditSoft le remet lui-même en dessous : un
e-mail de suivi ne part jamais sans lui.
