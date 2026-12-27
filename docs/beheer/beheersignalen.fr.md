# Signaux de gestion

Un crédit dont l'acte est passé demande encore de l'attention par la suite : une révision du taux qui approche, l'anniversaire de l'acte, un acte qui atteint cinq ans, un dossier que vous vouliez revoir. Sur cet écran, vous déterminez pour lesquelles de ces occasions CreditSoft **crée lui-même une tâche** pour le responsable du dossier. Cela se fait chaque matin à 6 h, une seule fois par occasion.

![L'écran Signaux de gestion : en haut la carte Ce que la tournée ferait aujourd'hui avec le nombre de nouvelles tâches pour une révision du taux, les contrôles annuels du jour, les actes qui ont leur anniversaire dans les 30 prochains jours, les actes qui ont cinq ans, le nombre de dossiers à revoir et les nouvelles opportunités de refinancement. En dessous une carte par signal avec une case Activé et l'état : Révision du taux à venir avec le champ Combien de jours à l'avance, Contrôle annuel, Cinq ans après l'acte, À revoir le, et Opportunité de refinancement avec les Seuils et le Taux du marché. En bas le choix du responsable pour un dossier sans responsable.](../images/beheersignalen-fr.png "Quels signaux deviennent une tâche, et ce que cela donnerait aujourd'hui"){ .volle-breedte }

## Ouvrir l'écran

En bas à gauche, cliquez sur **Administration**, puis sur la tuile **Signaux de gestion**, dans le groupe *Tableau de bord*. Vous voyez la tuile si vous pouvez aussi gérer les [Phases du tableau de bord](dashboard-fases.md).

## Ce que la tournée ferait aujourd'hui

La carte du haut calcule ce que la tournée du jour donnerait :

- combien de **nouvelles tâches pour une révision du taux** ;
- combien de **contrôles annuels** il y a aujourd'hui, et combien d'actes ont leur anniversaire dans les 30 prochains jours ;
- combien d'actes ont **cinq ans** aujourd'hui, et combien dans les 30 prochains jours ;
- combien de dossiers sont **à revoir** ;
- combien de nouvelles **opportunités de refinancement** il y a. S'il n'y a pas de taux du marché, ou s'il date de plus de 60 jours, la carte indique qu'elles ne sont **pas calculées**, et non « 0 » : sans taux du marché récent, CreditSoft ne le sait pas.

C'est un calcul : rien n'est créé. Un signal désactivé compte aussi, pour que vous voyiez ce qu'il donnerait avant de l'activer.

Si un avertissement jaune figure en dessous, certains signaux n'ont ni responsable avec un compte, ni responsable par défaut. Ils ne deviennent pas une tâche. La solution se trouve sous [Qui reçoit la tâche](#qui-recoit-la-tache).

## Les cinq signaux

Chaque signal a une case **Activé**. En dessous figure l'état :

- *Activé dès la première tournée (par défaut)* : vous n'avez jamais touché à la case, et le signal est activé par défaut.
- *Activé depuis le* suivi d'une date : à partir de ce jour. Ce qui tombait avant ce jour ne reçoit pas de tâche.
- *Désactivé*.

Si vous activez un signal, il vaut **à partir d'aujourd'hui**. Une révision ou un anniversaire déjà passé ne reçoit pas de tâche après coup.

### Révision du taux à venir

Une tâche un certain nombre de jours avant la prochaine **révision du taux** d'un contrat à taux variable. C'est la même révision que celle du bloc [Le suivi des crédits en cours](../getting-started/dashboard.md#le-suivi-des-credits-en-cours) sur le tableau de bord : uniquement pour un dossier avec un acte qui se trouve dans une phase finale réussie, et uniquement pour un contrat avec la signification *Réalisé*. Voir [Quels dossiers comptent](#quels-dossiers-comptent).

Dans le champ **Combien de jours à l'avance**, vous choisissez combien de temps à l'avance la tâche apparaît : de 1 à 366 jours, 90 par défaut. Cliquez ensuite sur **Enregistrer**. L'échéance de la tâche est le jour de la révision.

La tâche n'indique pas de nouveau taux : un chiffre dans une tâche est dépassé dès qu'un nouvel indice paraît. Elle renvoie au bloc [Révision](../credit-management/credit-files.md#la-revision) du contrat, où le chiffre est toujours à jour, et demande de reprendre le cap, le floor et l'indice de départ de l'offre de la banque s'ils n'y figurent pas encore.

Ce signal est **activé** par défaut.

### Contrôle annuel

Une tâche à l'**anniversaire de l'acte**, tant que le crédit court, pour un dossier dans une phase finale réussie. C'est le moment de revoir avec le client le taux, l'assurance solde restant dû et l'assurance incendie.

Ce signal est **désactivé** par défaut : il crée des tâches chaque mois, pour chaque dossier dont l'acte est passé. Si vous l'activez, CreditSoft demande d'abord une confirmation et indique combien d'actes ont leur anniversaire dans les 30 prochains jours.

Quand le contrôle annuel est activé, le tableau de bord lui consacre sa propre carte, à côté de *À revoir* et *Révision du taux*.

### Cinq ans après l'acte

Une seule tâche quand l'**acte a cinq ans** et que le crédit court encore, pour un dossier dans une phase finale réussie. C'est un moment de contact : la situation du client a-t-elle changé, son prêt et ses assurances lui conviennent-ils toujours, a-t-il de nouveaux projets ? Aucun e-mail ne part vers le client.

Ce signal est **désactivé** par défaut. Si vous l'activez, CreditSoft demande d'abord une confirmation et indique combien d'actes atteignent cinq ans dans les 30 prochains jours. Un acte qui a déjà plus de cinq ans le jour où vous l'activez ne reçoit pas de tâche.

Si le contrôle annuel est aussi activé, cette tâche le remplace ce jour-là : un seul entretien, pas deux tâches.

### À revoir le

Une tâche à la date **À revoir le** que quelqu'un a placée sur un [dossier de crédit](../credit-management/credit-files.md#donnees-du-dossier). Le motif figure sur la fiche du dossier.

Un dossier abandonné, resté sans suite ou refusé ne reçoit pas de tâche : il se trouve dans une phase finale sans la case *Réussi*. Un dossier en cours garde sa date.

Ce signal est **activé** par défaut.

### Opportunité de refinancement

Une tâche quand un crédit en cours ferait économiser assez en net au client au **taux du marché de votre bureau**. Le calcul de cette économie est expliqué dans [Refinancement](../credit-management/herfinanciering.md#comment-leconomie-nette-est-calculee). Au plus une tâche par contrat et par trimestre, et pas de nouvelle tant que la précédente est encore ouverte. La tâche échoit le jour où elle est créée. Cette tâche ne cite pas non plus de montant : il vieillit avec le taux du marché. Elle renvoie au contrat et à la liste *Refinancement*.

Ce signal est **désactivé** par défaut.

**Seuils.** Un crédit est une opportunité si l'**écart de taux** (en points de pourcentage, 0,50 par défaut) et l'**économie nette** (3 000 € par défaut) sont tous deux atteints. Les **frais fixes** (2 000 € par défaut) regroupent l'acte, la mainlevée et les frais de dossier. Dans **Comparer avec**, vous choisissez avec quelle période fixe du taux du marché la comparaison se fait, par défaut *Fixe pour toute la durée*. Cliquez ensuite sur **Enregistrer**.

**Taux du marché.** Par période fixe et durée, le taux qu'un client obtient à peu près aujourd'hui. Cliquez sur **Ajouter une ligne**, choisissez la période fixe, indiquez la durée (jusqu'à tant d'années) et le taux, puis enregistrez. Une ligne vaut jusqu'à sa durée incluse : pour un crédit qui a encore 17 ans, la plus petite ligne de 17 ans ou plus compte. S'il n'y a pas de ligne qui couvre la durée, ce crédit n'est pas calculé. Chaque combinaison de période fixe et de durée n'apparaît qu'une fois : si elle existe déjà, CreditSoft n'enregistre rien et indique de quelle ligne il s'agit. Modifiez alors cette ligne, ou supprimez-la d'abord.

!!! warning "Un ancien taux du marché ne donne pas d'opportunités"
    Si le taux du marché date de plus de **60 jours**, CreditSoft ne calcule plus : un taux d'il y a des mois donne de fausses opportunités. Cela vaut ligne par ligne : si vous mettez une ligne à jour, les autres gardent leur âge. Une ligne de plus de 60 jours porte à l'écran l'étiquette **périmé**, et un contrat qui en relève n'est pas calculé tant que vous ne la mettez pas à jour. L'écran indique la date de la dernière mise à jour du tableau et le nombre de lignes périmées. Dans un environnement de démonstration figurent les taux d'exemple de la démo : ils ne vieillissent pas, et l'écran précise qu'il s'agit de taux d'exemple.

Sous le taux du marché figure ce que le calcul n'a pas pu calculer et pourquoi : voir [Ce qui n'est pas calculé](../credit-management/herfinanciering.md#ce-qui-nest-pas-calcule).

## Quels dossiers comptent

Un signal ne va qu'à un dossier qui en a encore l'utilité. CreditSoft se base pour cela sur les [Phases du tableau de bord](dashboard-fases.md#les-phases) de votre bureau :

| Signal | Uniquement pour |
|---|---|
| **Révision du taux à venir** | un dossier avec un acte, dans une phase finale cochée **Réussi**, et un contrat avec la [signification](dashboard-fases.md#que-signifie-chaque-statut-de-contrat) **Réalisé** |
| **Contrôle annuel** et **Cinq ans après l'acte** | un dossier avec un acte, dans une phase finale cochée **Réussi** |
| **À revoir le** | tout dossier, sauf un dossier dans une phase finale **sans** la case *Réussi* |

Le bloc [Le suivi des crédits en cours](../getting-started/dashboard.md#le-suivi-des-credits-en-cours) du tableau de bord et *Requiert votre attention* en haut d'un [dossier de crédit](../credit-management/credit-files.md) suivent la même règle.

!!! info "Rien encore configuré dans les Phases du tableau de bord ?"
    Si, dans votre bureau, aucun statut n'est encore lié à une phase finale, CreditSoft ne tient pas compte de la phase pour la révision du taux et le contrôle annuel : tout dossier avec un acte compte alors. Il en va de même si aucune phase finale ne porte la case *Réussi* : un dossier abandonné ne se distingue alors pas d'un dossier réalisé, donc le dossier abandonné compte aussi, et *À revoir le* reste sur chaque dossier. L'écran [Phases du tableau de bord](dashboard-fases.md#les-phases) le signale. Un dossier dont le statut n'est lié à aucune phase compte également. Si aucun statut de contrat ne porte encore la signification *Réalisé*, tout contrat compte pour la révision du taux. Ainsi, aucun signal ne disparaît parce qu'un réglage manque.

## Qui reçoit la tâche

Une tâche va au **responsable du dossier**, s'il peut se connecter à CreditSoft. Si le responsable n'a pas de compte, ou si le dossier n'a pas de responsable, la tâche va au collaborateur que vous choisissez sous **Responsable pour un dossier sans responsable**. Cliquez ensuite sur **Enregistrer**.

Si vous ne choisissez personne, un tel dossier ne reçoit pas de tâche. Une révision du taux, un contrôle annuel activé ou une date *À revoir le* reste toutefois visible sur le tableau de bord.

## Les tâches elles-mêmes

Une tâche issue d'un signal de gestion est rattachée au dossier de crédit. Vous la trouvez dans le journal du dossier et dans la liste [Tâches](../credit-management/tasks.md). Le titre dit de quoi il s'agit, suivi du numéro de dossier :

- *Révision du taux le* suivi d'une date ;
- *Contrôle annuel* ;
- *Cinq ans après l'acte* ;
- *À revoir*.

La description dit ce qu'il y a à faire. Comme auteur figure *CreditSoft (beheersignalen)*.

Chaque occasion donne **une seule tâche**. Si vous la clôturez ou la supprimez, elle ne revient pas. La révision suivante ou l'anniversaire suivant donne bien une nouvelle tâche.

## Contrats sans prochaine révision

Parfois, une carte apparaît encore en bas : **Contrats sans prochaine révision**. Elle compte les contrats d'un crédit en cours qui ont déjà eu leur première révision, mais dont la variabilité ne dit pas tous les combien d'années le taux est ensuite révisé. Ces contrats ne reçoivent plus jamais de signal.

Pour un taux fixe, c'est correct. Pour un taux variable, complétez les années sous [Listes de choix → Variabilité](keuzelijsten.md#la-variabilite-quand-le-taux-est-revise). Le lien **Vers les listes de choix** vous y mène.

## Un e-mail au client

Les signaux ci-dessus créent une **tâche pour votre collaborateur**. Vous souhaitez aussi envoyer un e-mail au client lui-même avant une révision du taux, à l'anniversaire de l'acte ou quelques semaines après l'acte ? Configurez-le sous [E-mails par moment](mail-momenten.md#pendant-la-duree-du-credit). Un tel e-mail suit les mêmes règles (uniquement pour un crédit en cours, au maximum une fois par révision ou anniversaire), part vers chaque demandeur séparément et porte un lien de désinscription. Par défaut, il n'y en a aucun.

## Erreurs fréquentes

!!! warning "Pas de tâche pour un dossier sans responsable"
    S'il n'y a pas de responsable par défaut, un signal sur un dossier sans responsable ne devient pas une tâche. Regardez l'avertissement jaune dans la carte du haut : s'il est affiché, choisissez un responsable.

!!! warning "Un contrat sans première révision"
    CreditSoft ne connaît une révision du taux que si le contrat porte une date de **Première révision**. Le [contrat](../credit-management/credit-files.md#contrats) la propose à partir des années de la variabilité. Si ces années manquent dans les [Listes de choix](keuzelijsten.md#la-variabilite-quand-le-taux-est-revise), ce signal reste muet pour un tel contrat.

## Voir aussi

- [Tableau de bord : le suivi des crédits en cours](../getting-started/dashboard.md#le-suivi-des-credits-en-cours)
- [Phases du tableau de bord](dashboard-fases.md)
- [Tâches](../credit-management/tasks.md)
- [Listes de choix](keuzelijsten.md)
- [E-mails par moment](mail-momenten.md)
