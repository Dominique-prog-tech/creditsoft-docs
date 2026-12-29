# Utilisateurs

L'écran **Utilisateurs** vous permet de gérer qui, dans votre bureau, a accès à CreditSoft : ajouter un collègue, modifier sa fiche, réinitialiser un mot de passe ou supprimer une connexion.

## Ouvrir l'écran

Dans la barre latérale, cliquez sur **Administration**, puis sur la tuile **Utilisateurs** (sous *Accès*). En haut, le lien **← Retour à l'administration** vous ramène à l'aperçu.

## Ajouter un collègue

Au-dessus de la liste, cliquez sur **Nouvel utilisateur**. Dans la fenêtre, complétez le nom d'utilisateur (avec lequel le collègue se connecte, généralement son adresse e-mail) et le nom affiché, et choisissez son rôle : **Utilisateur** fait le travail quotidien (dossiers, clients, notes, tâches, e-mails), **Administrateur** peut tout faire, y compris l'administration, les utilisateurs et les rôles. Vous modifiez le rôle plus tard dans la liste ; cela s'applique immédiatement. Si quelqu'un doit pouvoir faire un peu plus sans devenir administrateur, donnez-lui un rôle supplémentaire sous [Rôles](roles.md) : un rôle ajoute des droits, il n'en retire pas. Choisissez ensuite comment il obtient un mot de passe :

- **Inviter par e-mail** : le collègue reçoit un e-mail pour choisir lui-même un mot de passe. Choisissez la langue de l'e-mail. Le lien est valable 7 jours et ne fonctionne qu'une fois. Le nom d'utilisateur doit pour cela être une adresse e-mail.
- **Définir le mot de passe moi-même** : vous tapez un mot de passe temporaire et vous le transmettez vous-même, de préférence par un autre canal que le nom d'utilisateur. Le collègue le modifie à la première connexion.

Cliquez sur **Créer l'utilisateur**. Le collègue apparaît dans la liste. Ouvrez ensuite sa **Fiche** et cliquez sur **Enregistrer** : ce n'est qu'alors qu'il peut être choisi comme propriétaire d'un dossier ou pour un rendez-vous. Tant que ce n'est pas fait, un message au-dessus de la liste mentionne son nom.

!!! tip "L'invitation n'arrive pas"
    Vérifiez l'adresse et demandez au collègue de chercher dans son courrier indésirable. Envoyez ensuite une nouvelle
    invitation, ou transmettez un mot de passe temporaire ([Donner un nouveau mot de passe](#donner-un-nouveau-mot-de-passe)).

## Modifier la fiche

À côté d'un utilisateur, cliquez sur **Fiche**. Vous y complétez les données propres à CreditSoft :

![La fenêtre Fiche d'un collaborateur : en haut son nom et son identifiant, avec la note indiquant que le nom, l'e-mail et la fonction sont gérés par ADM One ; en dessous les champs Téléphone, GSM et Représentation, la liste Couleur dans l'agenda, la case Afficher dans les listes de choix avec son explication, et en bas la Signature d'e-mail mise en forme avec sa barre d'outils.](../images/gebruikers-fiche-fr.png "La fiche d'un collaborateur, avec ses coordonnées et sa signature d'e-mail"){ .volle-breedte }

- **Téléphone** et **GSM**
- **Représentation**
- **Signature d'e-mail** — une signature mise en forme (texte et éventuellement une image) utilisée dans les e-mails sortants.

!!! note "Nom, e-mail et fonction"
    ADM les modifie pour vous. Si un collègue a reçu une autre adresse e-mail ou un autre nom, envoyez-nous un message de support.

Cliquez sur **Enregistrer**.

## Donner un nouveau mot de passe

À côté d'un utilisateur, cliquez sur les trois points. Vous y trouvez ces possibilités :

- **Inviter…** envoie une nouvelle invitation par e-mail. Une nouvelle invitation annule la précédente.
- **Donner un mot de passe temporaire…** crée un mot de passe temporaire lisible que vous transmettez vous-même. L'utilisateur le modifie à la première connexion.
- **Mot de passe** vous permet de taper vous-même un mot de passe. Il est lui aussi temporaire : l'utilisateur choisit ensuite le sien.
- **Lien de réinit.** donne un lien que vous copiez et transmettez vous-même. Il ne fonctionne qu'une fois.

!!! note "Un mot de passe temporaire ne fonctionne pas dans l'application mobile ni dans Outlook"
    L'utilisateur se connecte d'abord une fois dans le navigateur et y choisit son propre mot de passe. Il peut ensuite
    se connecter aussi dans l'[application mobile](../getting-started/mobiele-app.md) et dans
    [Outlook](../getting-started/outlook.md).

## Désactiver la vérification en deux étapes d'un collègue

La colonne **2FA** montre qui a activé la [vérification en deux étapes](../getting-started/tweestapsverificatie.md). Si un
collègue a perdu son téléphone et ses codes de récupération, il ne peut plus se connecter. Vous l'aidez ainsi :

1. Vérifiez que la demande vient bien de ce collègue, par exemple en l'appelant vous-même.
2. À côté de l'utilisateur, cliquez sur les trois points et choisissez **Désactiver la vérification en deux étapes…**.
3. Lisez la question en bas et cliquez sur **Désactiver la vérification en deux étapes**.

Le collègue se connecte ensuite avec son seul mot de passe. Le lien avec son téléphone, ses codes de récupération et ses
clés d'accès sont supprimés. Il en est informé par e-mail. Demandez-lui de réactiver aussitôt la vérification en deux
étapes.

## Un collègue quitte le bureau

Sous les trois points, choisissez **Désactiver** et confirmez. Le collègue ne peut plus se connecter, et s'il est connecté, il est déconnecté dans les cinq minutes. Il disparaît des listes de choix, mais ses dossiers gardent son nom.

Transmettez ensuite ses dossiers en cours à un collègue : cochez-les dans la liste et utilisez [Transférer des dossiers](../credit-management/credit-files.md#transferer-des-dossiers). Les tâches ouvertes de ces dossiers suivent. Vous modifiez vous-même les tâches liées à une relation et les rendez-vous.

Au-dessus de la liste figure le nombre de dossiers en cours, de leads ouverts, de tâches ouvertes et de rendez-vous à venir qui sont encore à son nom.

S'il revient plus tard, choisissez **Activer**. Son mot de passe, ses rôles et ses dossiers sont toujours là.

## Supprimer un utilisateur

N'utilisez **Supprimer** que pour un compte créé par erreur. Cette action est irréversible. Son nom reste toutefois sur ses dossiers.
