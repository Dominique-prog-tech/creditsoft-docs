# Simuler dans CrediMatch

CrediMatch vérifie un crédit selon les règles de chaque banque. Depuis un dossier de crédit, vous envoyez les données en un clic,
vous simulez dans CrediMatch, et les simulations enregistrées apparaissent ensuite sur le dossier dans CreditSoft.

!!! note "Uniquement si la connexion est activée pour votre bureau"
    ADM-Concept active la connexion par bureau. Si vous ne voyez pas le bouton **Simuler dans CrediMatch**, demandez à
    ADM-Concept si votre bureau est raccordé. Il vous faut aussi le droit de modifier les dossiers de crédit.

## Envoyer un dossier

Ouvrez le dossier de crédit et cliquez en haut sur **Simuler dans CrediMatch**. Si vous avez modifié quelque chose, enregistrez
d'abord : CrediMatch reçoit les données enregistrées. CreditSoft envoie le dossier et ouvre CrediMatch dans un nouvel onglet de votre
navigateur, sur ce dossier. Vous ne devez pas vous y connecter à nouveau.

Ce qui vient de CreditSoft est uniquement lisible dans CrediMatch. Ce que CreditSoft ne connaît pas, vous le complétez dans
CrediMatch. Ces compléments restent si le dossier est envoyé à nouveau plus tard.

Tout n'est pas transmis :

- un demandeur qui est une **société**, car CrediMatch calcule avec des personnes ;
- une charge qui **disparaît** après le crédit et que vous ne reprenez pas.

L'onglet *CrediMatch* le signale sous les simulations. Si une donnée est incorrecte, comme une date de naissance dans le futur, le
dossier n'est pas envoyé et une fenêtre énumère ce que vous devez corriger.

## L'onglet CrediMatch { #tabblad }

Dans CrediMatch, cliquez auprès d'une banque sur **Enregistrer comme simulation**. La simulation apparaît ensuite dans CreditSoft,
dans l'onglet **CrediMatch** du dossier.

<!-- AFBEELDING: een kredietdossier met rechts het tabblad CrediMatch geopend, met vier simulaties, waarvan een met oudere gegevens -->

Pour chaque simulation, vous voyez :

- la **banque**, avec la formule en dessous si elle porte un nom propre ;
- l'**avis de CrediMatch** : positif, positif sous conditions, appréciation humaine, pas entièrement vérifié ou refus ;
- le **taux annuel**, le **montant** et la **durée** ;
- le jour où elle a été **enregistrée**.

L'avis découle des règles de la banque telles que CrediMatch les connaît. Ce n'est pas une décision de la banque. La règle
déterminante se consulte dans CrediMatch.

À l'ouverture de l'onglet, CreditSoft récupère à nouveau les simulations. Cela se fait aussi chaque matin, et lorsque CrediMatch
signale une nouveauté. Avec **Actualiser**, vous le faites vous-même.

### Données antérieures { #oudere-gegevens }

Si vous modifiez le dossier après l'avoir envoyé, les nouvelles données partent automatiquement : à l'ouverture de l'onglet, à
l'enregistrement si l'onglet est ouvert, et chaque matin. Une simulation antérieure à cette modification reste visible, avec la mention **données antérieures**. Elle a calculé avec ce que
le dossier contenait à ce moment-là. Simulez à nouveau pour calculer avec les données actuelles.

## Reprendre le taux { #rente }

Cliquez sous le taux d'une simulation sur **Reprendre**. Si le dossier a un seul contrat, celui-ci s'ouvre avec le taux complété.
S'il y a plusieurs contrats, vous choisissez d'abord dans quel contrat reprendre le taux.

En haut du contrat, vous lisez de quelle banque vient le taux et quel taux y figurait. Rien n'est encore enregistré : vérifiez aussi la
mensualité et cliquez sur **Enregistrer**, ou sur **Annuler** pour tout laisser en l'état. CreditSoft reprend uniquement le taux, pas le
montant, la durée ni la commission.

Si le taux du contrat est verrouillé, CreditSoft le signale et rien ne change.

## Retour à CreditSoft

En haut du dossier dans CrediMatch se trouve **Modifier dans CreditSoft**. Ce bouton ouvre le dossier de crédit dans CreditSoft. Si vous
travaillez comme apporteur, il ouvre le dossier dans votre portail.

## Si quelque chose ne fonctionne pas

- **CrediMatch ne répond pas pour le moment** : vous voyez les simulations que CreditSoft avait déjà. Réessayez plus tard avec *Actualiser*.
- **CrediMatch n'est pas encore ouvert pour votre bureau** : contactez ADM-Concept.
- **Le dossier a été modifié, mais il n'a pas pu être envoyé à CrediMatch** : chaque simulation porte alors la mention *données
  antérieures*. Cliquez sur *Simuler dans CrediMatch* pour voir ce que vous devez corriger.
- **La récupération des simulations a échoué** : vous voyez les simulations que CreditSoft avait déjà. Cliquez plus tard à nouveau sur
  *Actualiser*.
- **Votre bureau est en lecture seule** : vous voyez les simulations déjà présentes, avec la raison. CreditSoft ne récupère alors rien.
- **Le dossier se trouve dans la corbeille de CrediMatch** : restaurez-le d'abord là-bas.
- **Le dossier a été effacé définitivement dans CrediMatch** : les simulations disparaissent aussi dans CreditSoft, et vous ne pouvez plus
  simuler sur ce dossier. Le dossier de crédit lui-même reste dans CreditSoft.

## Voir aussi

- [Dossiers de crédit](credit-files.md)
- [Simulation](simulation.md) : calculer un crédit sans dossier
