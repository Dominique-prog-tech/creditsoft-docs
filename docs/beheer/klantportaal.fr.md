# Apparence des portails

Vos clients déposent leurs documents via un portail qui leur est propre. Cet écran détermine l'aspect de ce portail — c'est ce qu'ils voient de vous : autant qu'il porte votre nom et vos couleurs.

## Ouvrir l'écran

En bas à gauche, cliquez sur **Administration**, puis sur la tuile **Apparence des portails**, dans le groupe *Données*.

![L'écran Portail client : à gauche le formulaire avec le nom, la couleur principale, le style du bandeau, le logo, le titre et le texte d'accueil en néerlandais et en français, et les coordonnées ; à droite un aperçu du portail qui suit aussitôt vos choix.](../images/klantportaal-vormgeving-fr.png "À gauche vous réglez, à droite vous voyez le résultat"){ .volle-breedte }

## Vous n'avez rien à remplir

C'est le principe. Chaque champ laissé vide est repris de votre **fiche d'entreprise** : votre nom, votre logo, votre courriel et votre numéro de téléphone. Ce qui n'y figure pas non plus se rabat sur le standard CreditSoft. Votre portail est donc soigné sans le moindre réglage — et tout ce que vous remplissez prend le dessus.

## Ce que vous pouvez adapter

| Champ | À quoi cela sert |
|---|---|
| **Nom tel que le client le voit** | Le nom dans le bandeau et en bas de page. Vide = le nom de votre fiche d'entreprise |
| **Couleur principale** | Une seule couleur suffit : les tons plus clairs et plus foncés en sont déduits |
| **Bandeau** | Dégradé, uni, ou clair avec un liseré |
| **Logo** | Un logo propre au portail. Vide = le logo de votre fiche d'entreprise |
| **Titre et texte d'accueil** | Les premières phrases que lit votre client avec les documents d'un dossier, en néerlandais et en français |
| **Contact** | À qui le client peut s'adresser. Vide = les données de votre fiche d'entreprise |

À droite, un **aperçu** suit aussitôt vos choix. Vous ne devez donc pas enregistrer pour voir le résultat.

!!! tip "Une couleur, pas une palette"
    Vous ne choisissez que la couleur principale. Les fonds, bordures et boutons en sont calculés, afin qu'ils s'accordent et restent lisibles.

Le bouton **Tout par défaut** efface vos choix et rétablit votre fiche d'entreprise.

## Ce que voit votre client

Une seule page, avec les documents que vous lui demandez. Pour chaque pièce, il voit si elle est encore **demandée**, **reçue**, **en ordre**, ou **à renvoyer** — dans ce dernier cas avec votre motif. Il glisse son fichier dans la zone en dessous ; vous le retrouvez aussitôt sur le document concerné dans le dossier de crédit.

![Le portail avec en haut le bandeau jaune Aperçu et le bouton Fermer l'aperçu, le texte d'accueil, le numéro de dossier et une barre de progression en deux teintes : documents reçus 4 sur 6, dont 3 vérifiés et en ordre. En dessous, une pièce reçue avec le nom du fichier en lien, le champ pour une remarque et la zone de dépôt, et trois pièces en ordre.](../images/klantportaal-klant-fr.png "Le portail tel que vous le voyez via Voir comme le client"){ .volle-breedte }

Cette image provient de **Voir comme le client**, d'où le bandeau jaune en haut et le bouton *← Fermer l'aperçu*. Votre client ne voit ni l'un ni l'autre, mais obtient la même page avec un bouton de déconnexion.

### Ouvrir, retirer ou commenter son propre fichier

Sous chaque pièce figurent les fichiers qu'il a envoyés. Il clique sur un nom de fichier pour l'**ouvrir** et vérifier qu'il a choisi le bon.

Tant que vous n'avez ni approuvé ni refusé la pièce, **Retirer** figure à côté de son propre fichier. Il confirme, et le fichier disparaît de sa liste et du dossier de crédit. S'il s'agissait de son seul fichier pour cette pièce, elle redevient **demandée**. Si vous avez déjà évalué la pièce, il ne peut plus retirer : après un refus, il envoie simplement un nouveau fichier. Il en va de même si vous avez déjà approuvé ce fichier pour une autre pièce, par exemple dans un second dossier. S'il retire son nouveau fichier après un refus, la pièce redevient **demandée**.

Au-dessus de la zone de dépôt, il peut taper une **remarque**, par exemple *la page 2 suit demain*. Cette remarque accompagne chaque fichier qu'il dépose à ce moment-là, et vous la lisez sous le nom du fichier lorsque vous [évaluez](../credit-management/document-validation.md#evaluer-une-piece) la pièce.

S'il choisit plusieurs **photos** à la fois, par exemple une par page, CreditSoft en fait **un seul pdf**, avec une page par photo. Un pdf ou un fichier Word envoyé en même temps reste un fichier distinct. Une photo que CreditSoft ne peut pas convertir, comme une photo HEIC d'un iPhone, arrive telle quelle.

Si un pdf ou un fichier Word ou Excel est vide ou endommagé au point de ne pas être reconnu, le portail le signale aussitôt. La pièce ne compte alors pas comme fournie.

!!! info "Un fichier retiré n'est pas perdu"
    CreditSoft ne le supprime pas vraiment : il reste conservé, et le journal des actions note que le client l'a retiré.

Dans cet aperçu, le bouton de langue **NL · FR** du bandeau ne change que la langue de l'aperçu. Votre propre écran dans CreditSoft reste dans votre langue.

Votre **titre et texte d'accueil** n'apparaissent en haut que lorsque vous demandez les documents sur un **dossier de crédit**. Si vous demandez des documents sur une [relation](../crm/relations.md#documents-demandes) sans dossier, votre client voit le titre standard *Vos documents* et le texte standard *Vous trouverez ci-dessous les pièces dont nous avons besoin.* Votre propre texte peut en effet parler d'un dossier ou d'une demande de crédit, qui n'existe pas encore à ce moment-là.

!!! info "Votre client n'a pas besoin de mot de passe"
    Il entre par un lien personnel que vous lui transmettez. Ce lien vaut pour **un seul dossier** et expire après trente jours.
