# Le complément Outlook

Avec le complément CreditSoft dans Outlook, vous placez un e-mail, ou uniquement ses pièces jointes, dans CreditSoft
sans devoir le télécharger puis le recharger. Vous ouvrez l'e-mail dans Outlook, choisissez le dossier ou la relation,
et cliquez sur **Lier**.

<!-- Source : adm-creditsoft src/Host/CreditSoft.Host.Web/Outlook/CreditSoftOutlookDoelen.cs et le volet d'Adm.AppKit.Outlook
     (AppKit 0.524.0, CS-6). Testé dans Outlook sur le web, 11-12/12/2026. -->

## Pour qui

Le complément est destiné aux **collaborateurs du bureau**. Vous vous connectez avec votre **compte CreditSoft
habituel**, le même que sur l'ordinateur et dans l'[application mobile](mobiele-app.md). Les apporteurs ne voient ni
dossiers ni relations dans le complément.

## Ajouter le complément

Vous le faites une seule fois. Ensuite, **CreditSoft** figure parmi les applications d'Outlook, sur chaque ordinateur
où vous travaillez avec le même compte Microsoft 365.

1. Dans Outlook, ouvrez **Applications** et choisissez **Obtenir des compléments** (*Get Add-ins*).
2. Choisissez **Mes compléments** puis, en bas, **Ajouter un complément personnalisé** → **Ajouter à partir d'une URL**.
3. Saisissez cette adresse et confirmez :

    ```
    https://creditsoft.digitalcloud.be/outlook/manifest.xml
    ```

<!-- Les noms des menus sont ceux de Microsoft (Outlook sur le web et le nouvel Outlook, 12/2026) ; Microsoft les modifie parfois. -->

Votre administrateur Microsoft 365 peut aussi ajouter le complément en une fois pour tout le bureau, avec la même
adresse.

## Se connecter

La première fois que vous ouvrez **CreditSoft** dans Outlook, le volet demande votre **nom d'utilisateur ou e-mail** et votre **mot
de passe** CreditSoft. Cliquez sur **Se connecter**. Si vous avez reçu un **mot de passe temporaire**, connectez-vous d'abord
une fois dans le navigateur et choisissez-y votre propre mot de passe.

Si vous avez activé la [vérification en deux étapes](tweestapsverificatie.md), le volet demande ensuite un **code** :
celui de votre application d'authentification, ou le code que CreditSoft envoie par e-mail (avec **Envoyer un nouveau
code**, vous en demandez un nouveau). Cliquez sur **Confirmer**. Si vous n'avez ni l'application ni votre messagerie
sous la main, cliquez sur **J'utilise un code de récupération** et saisissez l'un de vos
[codes de récupération](tweestapsverificatie.md#codes-de-recuperation).

Vous restez ensuite connecté. Le volet indique avec quel compte vous êtes connecté ; **Se déconnecter** vous
déconnecte.

## Lier un e-mail

1. Ouvrez l'e-mail dans Outlook.
2. Cliquez sur **Applications** → **CreditSoft**. Le volet s'ouvre à droite.
3. Sous **Que voulez-vous lier ?**, choisissez :
    - **L'e-mail complet** — l'e-mail arrive dans le [courrier](../journaal/mailverkeer.md) du dossier ou de la
      relation, avec ses pièces jointes, comme avec **Ajouter un courrier**.
    - **Uniquement les pièces jointes** — les fichiers arrivent dans les [pièces jointes](../journaal/bijlagen.md).
      Vous cochez lesquelles.
    - **L'e-mail et les pièces jointes** — les deux. Si vous ne cochez aucune pièce jointe, seul l'e-mail est lié.
4. Sous **Où va-t-il ?**, choisissez le dossier ou la relation. En haut figurent les éléments **suggérés** : la
   relation qui a l'adresse e-mail de l'expéditeur, et les dossiers de crédit dont cette relation est demandeur. Si vous
   ouvrez un e-mail que vous avez **envoyé vous-même**, par exemple dans *Éléments envoyés*, CreditSoft regarde les
   destinataires : d'abord ceux du champ **À**, puis ceux en **Cc**, sans vos collègues. Si le bon n'y est pas,
   recherchez par nom ou par numéro de dossier.
5. Cliquez sur **Lier**.

Le volet indique ensuite ce qui s'est passé, par exemple *Lié à …* ou *2 pièces jointes liées à …*. Le lien en dessous
ouvre le dossier ou la relation dans CreditSoft.

### Un dossier ou une relation ?

Si l'e-mail concerne une demande en cours, choisissez le **dossier**. S'il n'y a pas encore de dossier, par exemple parce
que le client envoie ses premières pièces, choisissez la **relation**. Ce qui figure sur la relation, vous le verrez plus
tard aussi sur chaque dossier dont elle est demandeur, sous **Pièces jointes des demandeurs**. Vous n'avez rien à
transférer.

### Déjà lié

Si vous ouvrez un e-mail déjà lié, le volet indique sous **Déjà lié :** où il se trouve. Si vous liez le même e-mail
une nouvelle fois au même dossier ou à la même relation, il indique *Cet e-mail était déjà lié à …* et ne l'ajoute pas
une deuxième fois.

Si les pièces jointes de l'e-mail sont déjà liées au dossier ou à la relation que vous choisissez, elles ne sont pas
cochées, et le volet indique *Les pièces jointes de cet e-mail sont déjà liées à …*. Si vous les cochez quand même,
elles sont ajoutées à nouveau.

## Qui voit et peut quoi

| Pour… | il vous faut… |
|---|---|
| voir et rechercher des dossiers | **Voir les dossiers de crédit** |
| voir et rechercher des relations | **Voir les relations** |
| lier l'e-mail complet | **Envoyer un courrier** |
| lier des pièces jointes | **Gérer les pièces jointes** |

Si vous pouvez voir un dossier mais rien y ajouter, le volet indique *Vous ne pouvez rien ajouter ici.* Le
[Journal des actions](../administration/activity-log.md) note chaque liaison, avec *via Outlook*.

## Erreurs fréquentes

!!! warning "L'e-mail est trop volumineux"
    Une pièce jointe peut faire au maximum **25 Mo**. Pour **l'e-mail complet**, c'est l'e-mail avec toutes ses pièces
    jointes qui compte, et un e-mail grossit d'environ un tiers lors de la transmission. Un e-mail avec plus d'environ
    18 Mo de pièces jointes se lie donc avec **Uniquement les pièces jointes**.

!!! warning "Une image ou un lien vers le cloud"
    Les images dans le texte de l'e-mail et les liens vers un fichier dans OneDrive ou SharePoint ne sont pas joints. Le
    volet l'indique à côté de cette pièce jointe.

!!! warning "CreditSoft n'apparaît pas parmi les applications"
    Si vous ne voyez pas **CreditSoft** parmi les applications, vérifiez d'abord que le complément a été ajouté (voir
    plus haut). Si vous travaillez dans le navigateur, essayez un autre navigateur.

## Voir aussi

- [Courrier](../journaal/mailverkeer.md) — ajouter un e-mail d'Outlook en le faisant glisser
- [Pièces jointes](../journaal/bijlagen.md)
- [Vérification en deux étapes (2FA)](tweestapsverificatie.md)
- [L'application mobile](mobiele-app.md)
