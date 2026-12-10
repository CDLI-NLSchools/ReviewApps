Créateur d'évaluations du CDLI : à propos de ce dossier
========================================================

Ce dossier contient des banques de questions pour le Créateur
d'évaluations du CDLI. Il contient des questions, des réponses
et des solutions détaillées, alors traitez-le comme un classeur
de tests avec les corrigés à l'intérieur.

Ce qui se trouve ici
--------------------

- Les fichiers de banque (les noms qui se terminent en .js) :
  les questions elles-mêmes, avec leurs réponses et leurs
  solutions détaillées. La plupart des questions font de
  nouveaux nombres chaque fois qu'elles sont utilisées.
- manifest.json : la liste des cours dans ce dossier. Il dit
  quels fichiers de banque forment chaque cours, comment chaque
  cours s'appelle, et si c'est une banque sommative sans
  partage.
- local-registry.json : les évaluations enregistrées depuis ce
  dossier, chacune avec son code de six caractères et sa
  description. Il paraît la première fois que quelqu'un
  enregistre une évaluation.
- bank-check-rulings.json : les décisions des enseignants de
  Vérifier cette banque, un seul fichier pour tous les cours du
  dossier. Chaque point qu'un enseignant a lu est marqué correct
  tel quel ou à corriger, avec sa note et la date, alors la
  prochaine vérification s'en souvient et une question qui a
  changé depuis la décision se rouvre pour une décision fraîche.
  Il paraît la première fois que quelqu'un juge un point. Il ne
  contient aucun renseignement sur les élèves et aucun nom, mais
  les notes parlent des questions, alors il appartient à ce
  dossier et nulle part de plus large.
- Ce README, si votre groupe le garde ici.

Les codes enregistrés sont des recettes, pas des copies figées
---------------------------------------------------------------

Un code enregistré ne garde pas une image du test. Il garde une
recette : quelles questions, dans quel ordre, avec quels
nombres. Quand vous ouvrez le code, le créateur lit cette
recette contre les fichiers de banque tels qu'ils sont
aujourd'hui. C'est habituellement ce que vous voulez, car une
banque corrigée corrige chaque évaluation enregistrée qui
l'utilise. Cela veut aussi dire qu'une évaluation rouverte peut
différer de la copie que les élèves ont écrite le trimestre
passé.

Gardez donc les PDF de chaque évaluation que vous donnez
vraiment, la copie de l'élève et le corrigé ensemble. Le PDF est
la trace de ce que les élèves ont écrit. Le code sert à
retrouver l'évaluation pour continuer à y travailler.

Quand changer un fichier de banque sur place
--------------------------------------------

Remplacez ou modifiez le fichier de banque ici même, dans ce
dossier, quand chaque code enregistré devrait recevoir le
changement :

- Un corrigé erroné, une solution détaillée erronée, ou une
  question qui peut distribuer une version brisée d'elle-même.
- Une formulation plus claire, une meilleure figure, ou une
  question améliorée que vous voudriez partout à partir de
  maintenant.
- De nouvelles questions ajoutées à un cours.

Dites au groupe ce qui a changé, brièvement, pour que personne
ne soit surpris au milieu de la composition d'un test. Laissez
le dossier finir de se synchroniser avant et après un gros
changement, et faites faire la chirurgie du dossier par une
seule personne à la fois.

Quand copier tout le dossier d'abord
------------------------------------

Faites une copie datée de tout le dossier ailleurs, puis
changez la copie (ou gardez la copie intacte), quand :

- Un test a déjà été donné, ou est sur le point de l'être, et il
  doit rester exactement comme il est pendant que la banque
  avance.
- Une nouvelle année scolaire commence et vous voulez garder le
  dossier de l'an passé tel qu'il était.
- Vous voulez essayer des choses avec une banque sans risquer
  celle dont le département dépend.
- Vous êtes sur le point de faire un gros ménage de quelque
  sorte que ce soit.

Une copie est un dossier comme un autre, alors le créateur peut
être pointé directement dessus si vous en avez besoin. Gardez au
moins une copie datée quelque part qui n'est pas ce dossier,
rafraîchie après les grosses mises à jour.

Les fichiers de sauvegarde datés
--------------------------------

Les fichiers nommés comme manifest.backup-2026-12-10.json,
local-registry.backup-2026-12-10.json ou
bank-check-rulings.backup-2026-12-10.json sont des copies de
secours. Si le manifeste, le registre ou le fichier de décisions
devient illisible, par
exemple un accident de synchronisation ou une modification à la
main qui a mal tourné, le créateur copie le fichier endommagé
dans une sauvegarde datée avant que tout enregistrement le
remplace, alors rien n'est détruit. Elles ne sont pas faites
pendant le travail ordinaire et elles ne sont pas un historique
du dossier. Si vous en trouvez une, quelque chose est arrivé à
ce fichier, et la personne qui s'occupe de la banque devrait y
jeter un coup d'œil avant la prochaine ronde de changements.

Qui devrait avoir ce dossier
----------------------------

Quiconque peut lire ce dossier a les questions et les réponses.
Quiconque peut y écrire peut changer ce que le créateur de
chaque enseignant charge, et enregistrer une évaluation demande
l'accès en écriture. Gardez donc le cercle délibéré : des
enseignants nommés qui enseignent ces cours, jamais les élèves,
pas même brièvement et pas même en lecture seule, et aucun lien
que n'importe qui peut ouvrir. Retirez les gens du dossier quand
ils partent, et vérifiez la liste de partage une fois par année,
en septembre. Un dossier par cercle de confiance : si quelqu'un
devrait voir un cours mais pas un autre, cela fait deux
dossiers.

Les identifiants de cours
-------------------------

Chaque cours dans manifest.json a un identifiant en plus d'un
nom affiché. Polissez le nom affiché n'importe quand. Ne
renommez pas l'identifiant à la légère : les évaluations
enregistrées dans le registre pointent vers lui, alors le
changer rend orpheline chaque évaluation enregistrée sous
l'ancien. Utilisez l'assistant de manifeste dans le créateur
plutôt que de modifier manifest.json à la main, et laissez les
nouveaux cours sommatifs, sans codes d'ensemble, à moins que la
banque soit vraiment du matériel de pratique.
