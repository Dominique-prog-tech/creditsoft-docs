# Faire lire un prêt ou une offre par l'IA

Un demandeur envoie un document sur un prêt encore en cours, ou la banque envoie son offre. CreditSoft peut aussi faire lire ces deux documents par l'IA, de la même manière qu'une [fiche de paie](ai-loonfiche.md). Vous recevez une proposition, vous vérifiez chaque champ et vous choisissez vous-même ce que vous reprenez. Sans votre clic sur **Reprendre**, rien n'est enregistré.

Ce que votre bureau active pour cela dans ADM One, quels fichiers conviennent et ce qu'il advient des données : tout se trouve sur la page [Faire lire une fiche de paie par l'IA](ai-loonfiche.md). Cela vaut également ici.

## Faire lire le fichier

1. Ouvrez la pièce depuis le [dossier de crédit](credit-files.md), dans l'onglet **Demandés**, ou dans [Documents à valider](document-validation.md).
2. À côté du fichier figurent les boutons **Lire comme fiche de paie**, **comme prêt** et **comme offre**. Cliquez sur le type qui correspond au document.
3. Après quelques secondes, la proposition apparaît sous les fichiers.

**comme prêt** et **comme offre** ne figurent que pour une pièce d'un dossier. Ils n'apparaissent pas sur la fiche relation : les prêts et les contrats appartiennent à un dossier.

Chaque clic est une lecture sur l'abonnement IA de votre bureau. Si vous faites ensuite lire le même fichier comme autre chose, la proposition précédente disparaît.

## Un prêt en cours

Il s'agit par exemple d'une confirmation de solde, d'un tableau d'amortissement ou d'un relevé annuel de la banque. Si un fichier contient plusieurs prêts, vous obtenez un bloc par prêt.

**Pour qui** : CreditSoft cherche le demandeur d'après le nom dans le document. Si deux emprunteurs y figurent et qu'ils sont tous deux demandeurs, vous choisissez vous-même à qui attribuer le prêt. Il ne compte ainsi qu'une seule fois.

À côté de chaque prêt, vous choisissez ce qu'il faut en faire :

- **Ajouter un nouveau prêt** : une ligne s'ajoute dans l'onglet **Prêts et charges**. C'est le choix par défaut si le demandeur n'a pas encore de prêt qui pourrait être le même.
- **Mettre à jour** : un prêt existant reçoit les champs cochés. C'est le choix par défaut si le numéro de contrat est identique. Les espaces et les tirets ne comptent pas.
- **Ne rien faire**, avec **à choisir** à côté : il existe déjà un prêt sans numéro de contrat, ou aucun numéro n'a pu être lu. Il peut donc s'agir du même prêt. Vérifiez et choisissez vous-même.

Ces champs peuvent figurer dans la proposition : type, organisme de crédit, numéro de contrat, montant, solde, remboursement mensuel, taux d'intérêt, durée, date de début et date de fin. La date à laquelle le solde était valable figure à côté du solde. Elle est affichée, mais pas enregistrée.

Si le document ne mentionne pas le type de crédit, vous le choisissez vous-même avant de reprendre un nouveau prêt.

La reprise du prêt, sa disparition, la régularité et l'indemnité de remploi se remplissent dans l'onglet **Prêts et charges**.

## Une offre de la banque

Une offre **complète un contrat qui figure déjà dans le dossier**. Elle ne crée jamais de contrat et ne modifie jamais le **produit** : vous le choisissez vous-même, car il détermine la commission. Si le dossier n'a pas encore de contrat, le bloc l'indique. Ajoutez le contrat et faites relire l'offre.

- **Sur le dossier** figure la **date limite de l'offre**, si cette date est mentionnée dans l'offre. CreditSoft ne convertit pas un délai exprimé en jours.
- Pour chaque **partie de crédit**, vous voyez le contrat correspondant. CreditSoft ne le choisit que si la banque figure parmi vos organismes de crédit et qu'il n'y a aucun doute : une partie de crédit et un contrat, ou un montant qui n'apparaît qu'une seule fois. Sinon, le bloc affiche *Choisissez le contrat…*

Ces champs peuvent figurer dans la proposition : organisme de crédit, numéro de dossier provisoire (la référence de la banque), montant, durée, taux d'intérêt, mensualité et variabilité. Un champ qui ne correspond pas au type de produit n'apparaît pas.

Un champ **verrouillé** sur le contrat reste inchangé. Après **Reprendre**, le bloc indique de quel champ il s'agit.

## Qu'est-ce qui est coché ?

La même chose que pour une fiche de paie : uniquement un champ encore **vide** dans CreditSoft. Un champ avec une autre valeur porte la mention **diffère** et n'est jamais coché. Si quelqu'un d'autre a modifié un champ après la lecture du fichier, ce champ n'est pas écrasé.

## Ce que le bloc peut signaler

| Message | Ce qu'il signifie | Ce que vous faites |
|---|---|---|
| *Ceci ne semble pas être un document sur un prêt en cours.* ou *Ceci ne semble pas être une offre d'une banque.* | L'IA a reconnu un autre type de document | Choisissez le bon bouton. Si une proposition s'affiche malgré tout, vérifiez-la avec une attention particulière |
| *N° … : un prêt avec ce numéro de contrat figure déjà chez …* | Le prêt figure déjà chez un autre demandeur de ce dossier | Rien, ou modifiez-le chez ce demandeur. Il n'est ainsi compté qu'une seule fois |
| *… figurait, mais n'était pas lisible.* | Quelque chose figurait, mais pas de montant utilisable, pas de date, ou une durée sans « mois » ou « ans » | Remplissez le champ vous-même |
| *… ne figure pas dans vos organismes de crédit.* | Le nom de la banque n'apparaît pas dans votre liste | Choisissez vous-même le contrat |
| *La variabilité … ne figure pas dans votre liste.* | La formule de la banque n'apparaît pas, ou plus d'une fois | Choisissez-la vous-même sur le contrat |
| *Le solde dépasse le montant initial.* | L'un des deux montants a peut-être été mal lu | Comparez avec le document |
| *La date de fin lue précède la date de début.* | Aucune des deux dates n'est proposée | Remplissez-les vous-même |

## Erreurs fréquentes

!!! warning "Le même prêt deux fois"
    Si **à choisir** figure à côté d'un prêt, vérifiez d'abord dans l'onglet **Prêts et charges** s'il y est déjà. Dans ce cas, choisissez **Mettre à jour** et non **Ajouter un nouveau prêt**.

!!! warning "Une offre n'est pas encore un contrat signé"
    Le numéro de contrat définitif et le statut ne changent pas lorsque vous reprenez une offre. Vous les remplissez quand la banque les confirme.

## Voir aussi

- [Faire lire une fiche de paie par l'IA](ai-loonfiche.md)
- [Documents à valider](document-validation.md)
- [Dossiers de crédit](credit-files.md)
