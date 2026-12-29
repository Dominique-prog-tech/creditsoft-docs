# Décomptes à mes courtiers

Si des courtiers travaillent sous votre bureau, vous leur attribuez vous-même leur commission et vous la
décomptez vous-même.

!!! info "Pour qui ?"
    Uniquement pour un bureau ayant ses propres courtiers. Si vous travaillez seul, cette rubrique ne
    s'affiche pas — il ne s'agit pas d'un réglage manquant.

## Reverser une commission

Le reversement se fait **sur un dossier**, pas sur cet écran. Sous **Mes dossiers**, ouvrez un dossier sur
lequel vous percevez vous-même une commission. À droite, dans le volet sous **Contrats**, se trouve l'onglet
**Reverser une commission**. C'est le dernier onglet de la rangée ; sur un écran plus étroit, il passe à la ligne.

Si cet onglet n'apparaît pas, c'est que vous ne percevez aucune commission sur ce dossier — il n'y a donc
rien à reverser.

L'onglet indique ce que vous percevez vous-même sur ce dossier et ce que vous y avez déjà reversé, avec un tableau par
courtier. Cliquez en haut sur **+ Reverser une commission**. Dans la fenêtre qui s'ouvre, vous complétez :

| Champ | Signification |
|---|---|
| **Courtier** | La personne que vous voulez payer. La liste reprend les courtiers rattachés à votre bureau. Si le dossier est lié à l'un de vos courtiers, il est déjà sélectionné. |
| **Déduire de cette proposition** | Apparaît si vous avez déjà reversé à quelqu'un d'autre sur ce dossier, par exemple un bureau immobilier ou d'assurances qui a apporté le client. Ce que vous cochez est déduit du montant proposé ; le calcul figure sous les champs. Si vous choisissez le courtier du dossier, tout est déjà coché. |
| **Pourcentage de votre commission (%)** | Le pourcentage de votre propre commission sur ce dossier que ce courtier reçoit. Dès que vous quittez le champ, CreditSoft calcule le montant. Vous pouvez aussi laisser ce champ vide et saisir directement un montant. Si la fiche du courtier porte un [accord](makelaars.md#laccord), le pourcentage, la part directe et l'étalement sont déjà remplis. |
| **Montant** | Ce que ce courtier reçoit. Si vous saisissez vous-même un montant, la fenêtre indique le pourcentage correspondant. |
| **Date de début** | À partir de quand la comptabilisation commence. CreditSoft remplit la date de l'acte ; s'il n'y a pas encore d'acte, vous la choisissez vous-même. |
| **Payé directement (%)** | La part payée immédiatement. À 100, vous payez la totalité en une fois. |
| **Étalé sur (mois)** | Sur combien de mois le solde est réparti. Obligatoire dès que vous payez moins de 100 % immédiatement. |

Cliquez sur **Reverser**. S'il manque encore quelque chose, la fenêtre l'indique. Si tout est en ordre, la fenêtre se
ferme et le courtier figure dans le tableau. Ce que vous percevez vous-même est indiqué à titre informatif : la commission
du dossier multipliée par le pourcentage standard de la fiche de votre bureau, avec le calcul à côté, par exemple
*€ 1.117,75 (85 % de € 1.315,00)*. Le pourcentage d'un courtier se calcule sur ce montant. C'est une aide, pas une limite :
la décision vous appartient.

!!! warning "Enregistré, mais pas encore comptabilisé"
    Si CreditSoft indique que le schéma est enregistré mais qu'aucune échéance n'a été comptabilisée, ne recommencez pas : sinon, le montant y figure deux fois. Demandez au backoffice de votre bureau d'activer ou de supprimer le schéma. Si, en modifiant une rétrocession, vous lisez que les échéances n'ont pas été recalculées, cliquez une nouvelle fois sur **Enregistrer la modification**.

!!! note "C'est le montant qui est enregistré"
    Le pourcentage vous aide uniquement à calculer au moment où vous reversez. Si votre propre commission change par la suite, le montant de votre courtier ne suit pas. Si le dossier n'a pas de montant de commission, ou si la fiche de votre bureau n'a pas de pourcentage standard, vous ne pouvez pas saisir de pourcentage, mais bien un montant. Le pourcentage standard de votre bureau est rempli par le backoffice.

!!! warning "La première comptabilisation tombe le mois suivant la date de début"
    Si vous indiquez le 15 janvier, la première ligne de commission se situe en **février**. C'est la même
    règle que pour votre propre commission.

Ce que vous reversez apparaît immédiatement chez le courtier sous *Mes commissions*.

### Modifier ou arrêter un reversement

Dans le tableau, chaque reversement en cours porte **Modifier** et **Arrêter**.

- **Modifier** ouvre la même fenêtre, avec le courtier fixé. Vous adaptez le montant, la date de début, la part directe
  ou l'étalement. Sous les champs, vous voyez à l'avance ce qui se passe : ce qui est déjà réglé reste acquis ; le reste
  est recalculé. Si quelqu'un d'autre doit recevoir l'argent, arrêtez le reversement et reversez à nouveau.
- **Arrêter** demande une date d'arrêt et éventuellement un motif. Ce qui est déjà réglé reste acquis. Les échéances à
  partir du mois de la date d'arrêt qui ne sont pas encore réglées sont supprimées. Un reversement arrêté reste dans le
  tableau, avec sa date, et n'est plus compté dans *Déjà reversé*.

Si le backoffice a configuré un reversement autrement, par exemple avec des dates de paiement fixes, c'est lui qui le
modifie ; vous pouvez toutefois l'arrêter.

Si vous ne percevez plus vous-même de commission sur un dossier, vous ne pouvez plus rien y reverser. L'onglet reste affiché tant que l'un de vos reversements est en cours, afin que vous puissiez l'arrêter.


## Décompter

Dans le portail, cliquez en haut sur **Décomptes**. Cette rubrique apparaît dès que vous avez reversé
quelque chose.

En haut figure **Encore à décompter** : le total et le nombre de lignes concernées.

En dessous, vous choisissez une **période** dans la liste. Seules les périodes contenant réellement un
montant vous sont proposées — vous ne devez donc pas chercher dans quel mois une somme se situe. Le montant
et le nombre de lignes sont indiqués pour chaque période. L'écran s'ouvre sur la période ouverte la **plus
ancienne** : un arriéré se résorbe en commençant par le début.

Dès que vous choisissez une période, un **aperçu** s'affiche : par courtier, le nombre de lignes et le
montant, avec le total en dessous. Si cela correspond, cliquez sur **Décompter**.

!!! info "Les mois à venir n'y figurent pas"
    La commission est comptabilisée à l'avance : un barème de 24 mois inscrit d'emblée 24 lignes. Vous ne
    pouvez pas décompter des mois qui doivent encore venir — vous paieriez votre courtier pour une
    commission que votre bureau n'a lui-même pas encore perçue. Si un tel montant est en attente, vous le
    lisez sous le total.

!!! info "Votre décompte est distinct de celui du bureau"
    Votre clôture ne concerne que la commission que **vous** avez reversée. Ce que le bureau vous doit est
    décompté séparément et n'apparaît pas ici.

## Mes clôtures

En bas figure ce que vous avez déjà décompté : la période, la date du document, le nombre de bordereaux et
le montant. Vous pouvez rechercher, trier et exporter la liste.

**Cliquez sur une clôture** et son contenu apparaît en dessous : par courtier, son bordereau, avec le
numéro et le montant. Vos bordereaux ont leur propre série de numéros par année, *2026-0001*, *2026-0002*
et ainsi de suite, distincte de celle du bureau. **Consulter** ouvre ce bordereau à l'écran — pas en téléchargement. Pour le conserver
ou le transmettre, utilisez le bouton d'enregistrement de votre navigateur.
