// Math 9 (French) Unit 9 Probability and Statistics question bank
// Cut verbatim from the standalone bank source
// (math-9-review-fr/bank-src.js, lines 5251 to 6042).
// CRMARKS: u9-combined-decision=3
// CRMARKS: u9-collection-problem=3
// CRMARKS: u9-collection-biggest-threat=3
// CRMARKS: u9-match-influence=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u9-prob-in-media=2
// CRMARKS: u9-same-number-two-sides=3
// CRMARKS: u9-use-whole-population=2
// CRMARKS: u9-population-limitation=2
// BIMODAL: u9-collection-biggest-threat=b
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u9-prob-in-media=b
// BIMODAL: u9-same-number-two-sides=b
// BIMODAL: u9-use-whole-population=b
// BIMODAL: u9-population-limitation=b
// Level 2 lane build, December 4, 2026 (post-midterm queue, Unit 9
// deepening: French mirrors of the seven new Level 2 entries).
// CRMARKS: u9-media-convert=2
// CRMARKS: u9-assumption-check=2
// CRMARKS: u9-two-sides-percent=3
// CRMARKS: u9-influence-pair=3
// CRMARKS: u9-sample-share=2
// CRMARKS: u9-population-plan=2
// CRMARKS: u9-limitation-cost=2
// BIMODAL: u9-media-convert=b
// BIMODAL: u9-assumption-check=b
// BIMODAL: u9-two-sides-percent=b
// BIMODAL: u9-influence-pair=b
// BIMODAL: u9-sample-share=b
// BIMODAL: u9-population-plan=b
// BIMODAL: u9-limitation-cost=b
// Unit 9: Probability and Statistics (Math 9, NL). Entries only; helpers prefixed u9.

E("u9-prob-in-media", 9, ["12.1"], 1, "var", varset([
  function(){
    return mcq("Quatre courts textes paraissent dans un bulletin scolaire. Lequel utilise la probabilité ?",
      {t:"Il y a 70 % de chances de neige pour la fête de patinage extérieur vendredi", fb:"Exact : un pourcentage de chances dit à quel point la neige est probable. C'est la probabilité en usage."},
      [{t:"La fête de patinage commencera à midi vendredi au gymnase", fb:"Ce texte donne une heure et un lieu, sans rien dire sur la probabilité d'un événement."},
       {t:"L'hiver dernier, l'école a tenu trois fêtes de patinage pour les élèves et le personnel", fb:"Ce texte rapporte un nombre passé, sans énoncé sur le hasard."},
       {t:"Les élèves ont voté le patinage comme leur activité d'hiver préférée cette année scolaire", fb:"Ce texte rapporte un résultat de vote, sans rien dire sur la probabilité d'un événement."}],
      "On utilise la probabilité quand un énoncé dit à quel point un événement est probable. Le texte qui utilise la probabilité est <b>les 70 % de chances de neige pour la fête de patinage</b>.",
      {mode:"media-weather"});
  },
  function(){
    return mcq("Quatre courts textes paraissent sur une page sportive. Lequel utilise la probabilité ?",
      {t:"Les prévisionnistes donnent à l'équipe locale 3 chances sur 5 de gagner samedi", fb:"Exact : 3 chances sur 5 disent à quel point une victoire est probable. C'est la probabilité en usage."},
      [{t:"L'équipe locale a marqué deux buts tardifs pour gagner le match samedi", fb:"Ce texte rapporte ce qui s'est déjà passé, sans énoncé sur le hasard."},
       {t:"Les billets pour le match de samedi coûtent huit dollars à la porte", fb:"Ce texte donne un prix, sans rien dire sur la probabilité d'un événement."},
       {t:"L'équipe s'entraînera mardi et jeudi soir cette semaine sur le terrain de l'école", fb:"Ce texte donne un horaire, sans rien dire sur la probabilité d'un événement."}],
      "On utilise la probabilité quand un énoncé dit à quel point un événement est probable. Le texte qui utilise la probabilité est <b>les 3 chances sur 5 de gagner samedi</b>.",
      {mode:"media-sports"});
  },
  function(){
    return mcq("Quatre courts textes paraissent sur un babillard de clinique. Lequel utilise la probabilité ?",
      {t:"Une affiche de santé dit qu'environ 1 adolescent sur 4 attrapera un rhume cet hiver", fb:"Exact : 1 sur 4 dit à quel point attraper un rhume est probable. C'est la probabilité en usage."},
      [{t:"La clinique est ouverte en semaine de neuf heures le matin à cinq heures", fb:"Ce texte donne les heures d'ouverture, sans rien dire sur la probabilité d'un événement."},
       {t:"Se laver les mains avec du savon aide à enlever les germes ramassés pendant la journée", fb:"Ce texte donne un conseil de santé, sans énoncé sur le hasard."},
       {t:"Deux infirmières et un médecin travaillent à la clinique la plupart des jours de semaine", fb:"Ce texte rapporte un nombre d'employés, sans rien dire sur la probabilité d'un événement."}],
      "On utilise la probabilité quand un énoncé dit à quel point un événement est probable. Le texte qui utilise la probabilité est <b>environ 1 adolescent sur 4 qui attrape un rhume cet hiver</b>.",
      {mode:"media-health"});
  },
  function(){
    return mcq("Quatre courts textes paraissent dans un rapport du conseil étudiant. Lequel utilise la probabilité ?",
      {t:"Un sondage donne à un candidat 55 % de chances de gagner le vote du conseil", fb:"Exact : 55 % de chances dit à quel point une victoire est probable. C'est la probabilité en usage."},
      [{t:"Le vote pour le conseil étudiant aura lieu dans le gymnase à l'heure du dîner", fb:"Ce texte donne un lieu et une heure, sans énoncé sur le hasard."},
       {t:"Trois candidats se présentent à la présidence du conseil étudiant", fb:"Ce texte donne un nombre de candidats, sans rien dire sur la probabilité d'un événement."},
       {t:"L'an dernier, le conseil a amassé de l'argent avec une vente de pâtisseries à l'automne", fb:"Ce texte rapporte un événement passé, sans rien dire sur la probabilité d'un événement."}],
      "On utilise la probabilité quand un énoncé dit à quel point un événement est probable. Le texte qui utilise la probabilité est <b>les 55 % de chances de gagner le vote du conseil</b>.",
      {mode:"media-election"});
  },
  function(){
    return mcq("Quatre courts textes paraissent sur des affiches à une foire scolaire. Lequel utilise la probabilité ?",
      {t:"Une affiche de jeu dit que les joueurs ont 1 chance sur 6 de gagner un prix", fb:"Exact : 1 chance sur 6 dit à quel point gagner est probable. C'est la probabilité en usage."},
      [{t:"Le jeu de lancer d'anneaux coûte deux dollars pour trois essais à la foire", fb:"Cette affiche donne un prix, sans rien dire sur la probabilité d'un événement."},
       {t:"Les prix des jeux sont gardés sur l'étagère du haut du kiosque de jeux de la foire", fb:"Cette affiche donne un lieu, sans énoncé sur le hasard."},
       {t:"La foire scolaire ouvre à six heures le soir et ferme à neuf heures", fb:"Cette affiche donne les heures d'ouverture, sans rien dire sur la probabilité d'un événement."}],
      "On utilise la probabilité quand un énoncé dit à quel point un événement est probable. Le texte qui utilise la probabilité est <b>1 chance sur 6 de gagner un prix</b>.",
      {mode:"media-fair"});
  },
  function(){
    return mcq("Quatre courts textes paraissent dans un reportage de radio communautaire. Lequel utilise la probabilité ?",
      {t:"Le reportage dit qu'il y a 40 % de chances de pluie pour la fin de semaine du festival", fb:"Exact : 40 % de chances dit à quel point la pluie est probable. C'est la probabilité en usage."},
      [{t:"Le festival du port se tiendra du vendredi soir au dimanche soir", fb:"Ce texte donne des dates, sans rien dire sur la probabilité d'un événement."},
       {t:"L'été dernier, quarante bateaux ont participé à la parade de bateaux du festival du port", fb:"Ce texte rapporte un nombre passé, sans énoncé sur le hasard."},
       {t:"On peut acheter les billets du festival au bureau municipal pendant la semaine", fb:"Ce texte dit où acheter les billets, sans rien dire sur la probabilité d'un événement."}],
      "On utilise la probabilité quand un énoncé dit à quel point un événement est probable. Le texte qui utilise la probabilité est <b>les 40 % de chances de pluie pour la fin de semaine du festival</b>.",
      {mode:"media-festival"});
  }
]), ["La probabilité se présente comme une chance, une cote ou un pourcentage de chance qu'un événement arrive.", "Cherche dans les quatre textes des mots comme chance, 1 sur 4 ou pour cent, liés à un événement futur."]);

E("u9-assumption-limit", 9, ["12.2"], 1, "var", varset([
  function(){
    return mcq("Un élève dit que la probabilité d'obtenir face au lancer d'une pièce est \\(\\frac{1}{2}\\). Quelle option énonce l'hypothèse derrière cette probabilité et sa limite ?",
      {t:"Elle suppose que la pièce et le lancer sont équitables ; elle échoue si la pièce est pliée ou lancée de façon inégale", fb:"Exact : des chances égales demandent une pièce équitable, et un dommage ou un lancer inégal brise cette hypothèse."},
      [{t:"Elle suppose que face est sorti la moitié du temps avant ; elle échoue si la pièce est lancée seulement peu de fois de suite", fb:"Les résultats de la semaine dernière décrivent la probabilité expérimentale, mais la valeur énoncée vient de résultats égaux."},
       {t:"Elle suppose que l'élève veut obtenir face ; elle échoue si l'élève espère pile plutôt que face", fb:"Vouloir un résultat est un sentiment personnel, mais la valeur énoncée vient des deux côtés égaux."},
       {t:"Elle suppose que la pièce est tombée sur face souvent ; elle échoue si elle tombe de façon égale", fb:"Une pièce équitable appuie la valeur plutôt qu'elle ne la limite, et les lancers passés ne sont pas l'hypothèse."}],
      "La valeur \\(\\frac{1}{2}\\) repose sur des résultats également probables, donc elle suppose une pièce équitable et un lancer équitable. L'énoncé exact est <b>elle suppose que la pièce et le lancer sont équitables ; elle échoue si la pièce est pliée ou lancée de façon inégale</b>.",
      {mode:"assume-coin"});
  },
  function(){
    return mcq("Une feuille de jeu dit que la probabilité d'obtenir un 6 avec un dé est \\(\\frac{1}{6}\\). Quelle option énonce l'hypothèse derrière cette probabilité et sa limite ?",
      {t:"Elle suppose que les six faces sont également probables ; elle échoue si le dé est ébréché ou lesté", fb:"Exact : la valeur compte six faces égales, et un dommage ou un lestage rend les faces inégales."},
      [{t:"Elle suppose qu'un 6 est sorti une fois dans les six derniers lancers ; elle échoue si le prochain lancer est aussi un 6", fb:"Les lancers récents décrivent des résultats expérimentaux, mais la valeur énoncée vient du comptage de faces égales."},
       {t:"Elle suppose que le joueur se sent chanceux d'obtenir un 6 ; elle échoue si le joueur se sent malchanceux", fb:"Un sentiment est un jugement subjectif, mais la valeur énoncée vient des six faces égales."},
       {t:"Elle suppose que le dé est lancé sur une table dure ; elle échoue si le dé est lancé sur un tapis", fb:"La surface de lancer ne fixe pas la valeur ; les faces égales la fixent, et le dommage est la vraie limite."}],
      "La valeur \\(\\frac{1}{6}\\) repose sur six faces également probables, donc elle suppose un dé équitable. L'énoncé exact est <b>elle suppose que les six faces sont également probables ; elle échoue si le dé est ébréché ou lesté</b>.",
      {mode:"assume-die"});
  },
  function(){
    return mcq("Un sondage de 400 électeurs dit qu'un maire a 52 % de chances de gagner l'élection municipale. Quelle option énonce l'hypothèse derrière cette probabilité et sa limite ?",
      {t:"Elle suppose que les électeurs sondés représentent tous les électeurs ; elle échoue si des groupes entiers ont été laissés de côté", fb:"Exact : un sondage parle pour tout le monde seulement quand l'échantillon correspond à toute la population électorale."},
      [{t:"Elle suppose que chaque électeur de la ville a répondu au sondage ; elle échoue si le gagnant obtient moins de la moitié des votes", fb:"Seulement 400 électeurs ont été sondés, donc l'affirmation repose sur cet échantillon qui représente les autres."},
       {t:"Elle suppose que le maire est le candidat le plus fort ; elle échoue si un autre candidat fait campagne plus fort", fb:"La force d'un candidat est un jugement, mais la chance énoncée vient de l'échantillon du sondage."},
       {t:"Elle suppose que l'élection utilise une pièce équitable pour briser les égalités ; elle échoue si aucun vote ne donne une égalité", fb:"Le bris d'égalité ne joue aucun rôle ici ; la chance vient des électeurs échantillonnés dans le sondage."}],
      "La probabilité d'un sondage repose sur l'échantillon qui représente toute la population des électeurs. L'énoncé exact est <b>elle suppose que les électeurs sondés représentent tous les électeurs ; elle échoue si des groupes entiers ont été laissés de côté</b>.",
      {mode:"assume-poll"});
  },
  function(){
    return mcq("Une prévision dit qu'il y a 80 % de chances de pluie pour une sortie scolaire demain. Quelle option énonce l'hypothèse derrière cette probabilité et sa limite ?",
      {t:"Elle suppose que le modèle météo correspond aux conditions locales ; elle échoue quand le temps côtier change vite", fb:"Exact : le pourcentage vient d'un modèle, et des conditions côtières qui changent vite peuvent dépasser le modèle."},
      [{t:"Elle suppose que la pluie est tombée lors de 8 des 10 dernières sorties ; elle échoue si la classe reste à l'intérieur toute la journée", fb:"Les sorties passées seraient des données expérimentales, mais un pourcentage de prévision vient d'un modèle météo."},
       {t:"Elle suppose que l'enseignant s'attend à de la pluie lors de la sortie ; elle échoue si l'enseignant s'attend à du soleil", fb:"L'attente d'un enseignant est un jugement personnel, mais le pourcentage énoncé vient du modèle de prévision."},
       {t:"Elle suppose que chaque élève apporte un imperméable ; elle échoue si certains élèves oublient leur imperméable", fb:"L'équipement des élèves ne fixe pas le pourcentage de prévision ; le modèle météo et ses limites le fixent."}],
      "La probabilité d'une prévision repose sur un modèle météo qui correspond aux conditions locales à venir. L'énoncé exact est <b>elle suppose que le modèle météo correspond aux conditions locales ; elle échoue quand le temps côtier change vite</b>.",
      {mode:"assume-forecast"});
  },
  function(){
    return mcq("Une feuille de cartes dit que la probabilité de piger un as dans un jeu complet est \\(\\frac{4}{52}\\). Quelle option énonce l'hypothèse derrière cette probabilité et sa limite ?",
      {t:"Elle suppose que le jeu est complet et bien mélangé ; elle échoue si des cartes manquent ou sont mal mélangées", fb:"Exact : le comptage demande les 52 cartes présentes, et des cartes manquantes ou un mauvais mélange le brisent."},
      [{t:"Elle suppose qu'un as a été pigé 4 fois en 52 piges passées ; elle échoue si le jeu est complet et mélangé", fb:"Les piges passées décrivent des résultats expérimentaux, et un jeu complet et mélangé appuie le comptage."},
       {t:"Elle suppose que le joueur croit qu'un as est dû bientôt ; elle échoue si le joueur croit le contraire", fb:"Une croyance qu'un as est dû est subjective, mais la valeur énoncée vient du comptage du jeu."},
       {t:"Elle suppose que les cartes sont distribuées face visible sur la table ; elle échoue si les cartes sont distribuées face cachée", fb:"Face visible ou face cachée ne change pas le comptage ; les cartes manquantes ou non mélangées sont la vraie limite."}],
      "La valeur \\(\\frac{4}{52}\\) repose sur le comptage d'un jeu complet où chaque carte est également probable d'être pigée. L'énoncé exact est <b>elle suppose que le jeu est complet et bien mélangé ; elle échoue si des cartes manquent ou sont mal mélangées</b>.",
      {mode:"assume-cards"});
  },
  function(){
    return mcq("Un enseignant dit que la probabilité de piger une bille rouge dans un sac avec 3 billes rouges et 3 billes bleues est \\(\\frac{1}{2}\\). Quelle option énonce l'hypothèse derrière cette probabilité et sa limite ?",
      {t:"Elle suppose que les billes se ressemblent au toucher et sont bien mélangées ; elle échoue si les tailles diffèrent ou si le mélange est mauvais", fb:"Exact : une pige à l'aveugle est égale seulement quand on ne peut pas distinguer les billes et qu'elles sont bien mélangées."},
      [{t:"Elle suppose qu'une bille rouge a été pigée la moitié du temps avant ; elle échoue si le sac contient des couleurs en nombres tout à fait égaux partout dans le sac", fb:"Les piges précédentes décrivent des résultats expérimentaux, et des couleurs égales appuient le comptage énoncé."},
       {t:"Elle suppose que l'élève espère piger une bille rouge ; elle échoue si l'élève espère une bleue plutôt", fb:"Espérer est un sentiment personnel, mais la valeur énoncée vient des nombres égaux de couleurs."},
       {t:"Elle suppose que le sac est placé sur le bureau de l'enseignant ; elle échoue si le sac est placé sur une étagère", fb:"L'endroit où le sac se trouve ne fixe pas la valeur ; des billes égales et bien mélangées sont ce qui compte."}],
      "La valeur \\(\\frac{1}{2}\\) repose sur une pige à l'aveugle dans des nombres égaux de billes semblables et bien mélangées. L'énoncé exact est <b>elle suppose que les billes se ressemblent au toucher et sont bien mélangées ; elle échoue si les tailles diffèrent ou si le mélange est mauvais</b>.",
      {mode:"assume-marbles"});
  }
]), ["Chaque probabilité énoncée repose sur une hypothèse : demande-toi ce qui doit être vrai pour que le nombre tienne.", "Nomme d'abord ce que le nombre compte ou sur quoi il repose, puis demande-toi ce qui pourrait invalider cette base."]);

E("u9-same-number-two-sides", 9, ["12.3"], 2, "var", varset([
  function(){
    return mcq("Une clinique rapporte qu'un traitement a aidé 7 patients sur 10. Les partisans disent que la plupart des patients se sont améliorés. Comment les personnes qui s'opposent au traitement pourraient-elles utiliser le même résultat pour défendre leur côté ?",
      {t:"Elles peuvent dire qu'il n'a pas aidé 3 patients sur 10, donc presque un tiers n'a vu aucun bienfait", fb:"Exact : le même résultat laisse 3 patients sur 10 sans aide, et ce nombre appuie l'autre côté."},
      [{t:"Elles peuvent dire qu'il a aidé seulement 7 patients sur 20, donc moins de la moitié des patients se sont améliorés", fb:"Cela change le total de 10 à 20, ce qui invente un nouveau résultat au lieu de réutiliser le même."},
       {t:"Elles peuvent dire qu'il a aidé 10 patients sur 7, donc le rapport a dû mal compter les patients", fb:"Un compte de 10 sur 7 est impossible, et il ne reformule pas du tout le résultat rapporté."},
       {t:"Elles peuvent dire que les patients n'aimaient pas la salle d'attente, donc le traitement devrait être arrêté", fb:"Les opinions sur la salle d'attente sont un autre sujet ; le cas opposé doit réutiliser le même 7 sur 10."}],
      "Une probabilité ou un taux peut appuyer des positions opposées en insistant sur le résultat opposé : 7 sur 10 aidés veut aussi dire 3 sur 10 non aidés. L'usage opposé est <b>il n'a pas aidé 3 patients sur 10</b>.",
      {mode:"twosides-treatment"});
  },
  function(){
    return mcq("Un rapport dit que 8 élèves sur 10 ont réussi un cours de sécurité à l'école. Les dirigeants disent que le cours fonctionne bien. Comment les critiques pourraient-ils utiliser le même résultat pour dire que le cours a besoin de changements ?",
      {t:"Ils peuvent dire que 2 élèves sur 10 n'ont pas réussi, donc un élève sur cinq a été laissé de côté", fb:"Exact : le même résultat laisse 2 élèves sur 10 sans réussite, et ce nombre appuie les critiques."},
      [{t:"Ils peuvent dire que seulement 8 élèves sur 100 ont réussi, donc le cours a échoué pour presque chaque élève", fb:"Cela change le total de 10 à 100, ce qui invente un nouveau résultat au lieu de réutiliser le même."},
       {t:"Ils peuvent dire que le cours a duré dix semaines au trimestre d'automne, donc l'horaire a besoin de changements", fb:"La durée du cours est un autre sujet ; le cas des critiques doit réutiliser le même résultat de 8 sur 10."},
       {t:"Ils peuvent dire que 10 élèves sur 8 ont réussi le cours, donc la correction a dû être trop facile", fb:"Un compte de 10 sur 8 est impossible, et il ne reformule pas du tout le résultat rapporté."}],
      "Un résultat peut appuyer des positions opposées en insistant sur le résultat opposé : 8 sur 10 qui réussissent veut aussi dire 2 sur 10 qui ne réussissent pas. L'usage des critiques est <b>2 élèves sur 10 n'ont pas réussi</b>.",
      {mode:"twosides-course"});
  },
  function(){
    return mcq("Un magasin rapporte que 75 % des clients étaient contents d'une nouvelle caisse libre-service. Les gestionnaires disent que les clients adorent le changement. Comment les opposants pourraient-ils utiliser le même résultat pour s'opposer au changement ?",
      {t:"Ils peuvent dire que 25 % des clients étaient mécontents, donc un client sur quatre a eu une mauvaise expérience", fb:"Exact : 75 % contents laisse 25 % mécontents, et cette part appuie le côté opposé."},
      [{t:"Ils peuvent dire que 75 % des clients étaient mécontents, donc trois clients sur quatre n'aimaient pas le changement", fb:"Cela échange les parts contentes et mécontentes, ce qui déforme le résultat rapporté."},
       {t:"Ils peuvent dire que le magasin est ouvert 75 % de la journée, donc les caisses restent inactives trop souvent", fb:"Les heures d'ouverture sont un autre sujet ; le cas opposé doit réutiliser le même résultat de satisfaction."},
       {t:"Ils peuvent dire que seulement 7,5 clients étaient contents, donc le changement a plu à très peu de gens", fb:"Un compte de 7,5 clients n'a aucun sens ; le résultat est un pourcentage de tous les clients."}],
      "Un pourcentage peut appuyer des positions opposées en insistant sur la part opposée : 75 % contents veut aussi dire 25 % mécontents. L'usage opposé est <b>25 % des clients étaient mécontents</b>.",
      {mode:"twosides-checkout"});
  },
  function(){
    return mcq("Une équipe scolaire a gagné 6 de ses 10 matchs cette saison. Les partisans disent que l'équipe a eu une forte saison. Comment les critiques pourraient-ils utiliser le même résultat pour dire que la saison était faible ?",
      {t:"Ils peuvent dire que l'équipe n'a pas gagné 4 de ses 10 matchs, donc elle a perdu du terrain dans la plupart des matchs serrés", fb:"Exact : gagner 6 sur 10 veut aussi dire ne pas gagner 4 sur 10, et ce nombre appuie les critiques."},
      [{t:"Ils peuvent dire que l'équipe a gagné seulement 6 de ses 20 matchs, donc elle a gagné moins d'un tiers de ses matchs", fb:"Cela change le total de 10 à 20, ce qui invente un nouveau résultat au lieu de réutiliser le même."},
       {t:"Ils peuvent dire que l'équipe s'est entraînée 10 fois par mois, donc les joueurs se sont entraînés trop peu pendant la saison de jeu", fb:"Les nombres d'entraînements sont un autre sujet ; le cas des critiques doit réutiliser le même résultat de 6 sur 10."},
       {t:"Ils peuvent dire que l'équipe a gagné 10 de ses 6 matchs, donc le livre des records doit être faux", fb:"Un compte de 10 sur 6 est impossible, et il ne reformule pas du tout le résultat rapporté."}],
      "Un bilan peut appuyer des positions opposées en insistant sur le résultat opposé : gagner 6 sur 10 veut aussi dire ne pas gagner 4 sur 10. L'usage des critiques est <b>l'équipe n'a pas gagné 4 de ses 10 matchs</b>.",
      {mode:"twosides-team"});
  },
  function(){
    return mcq("À un test de goût, 4 élèves sur 5 ont aimé une nouvelle boisson de cafétéria. La cafétéria dit que la boisson est un succès. Comment les élèves qui veulent une autre boisson pourraient-ils utiliser le même résultat pour défendre leur côté ?",
      {t:"Ils peuvent dire que 1 élève sur 5 n'a pas aimé la boisson, donc un cinquième des élèves veulent un changement", fb:"Exact : 4 sur 5 qui aiment laisse 1 sur 5 qui n'a pas aimé, ce qui appuie l'autre côté."},
      [{t:"Ils peuvent dire que seulement 4 élèves sur 50 ont aimé la boisson, donc presque personne ne l'a aimée du tout", fb:"Cela change le total de 5 à 50, ce qui invente un nouveau résultat au lieu de réutiliser le même."},
       {t:"Ils peuvent dire que la boisson vient en 5 saveurs au magasin, donc la cafétéria a choisi la mauvaise", fb:"Les saveurs au magasin sont un autre sujet ; le cas opposé doit réutiliser le même résultat de 4 sur 5."},
       {t:"Ils peuvent dire que 5 élèves sur 4 ont aimé la boisson, donc le test de goût a été mal compté", fb:"Un compte de 5 sur 4 est impossible, et il ne reformule pas du tout le résultat rapporté."}],
      "Un résultat peut appuyer des positions opposées en insistant sur le résultat opposé : 4 sur 5 qui aiment une boisson veut aussi dire 1 sur 5 qui ne l'a pas aimée. L'usage opposé est <b>1 élève sur 5 n'a pas aimé la boisson</b>.",
      {mode:"twosides-drink"});
  }
]), ["Le même nombre peut être présenté par son résultat opposé : ce qui ne s'est pas produit, sur le même total.", "Soustrais le nombre énoncé du total pour trouver le nombre que l'autre côté mettra en avant."]);

E("u9-combined-decision", 9, ["12.4"], 1, "var", varset([
  function(){
    return mcq("Un entraîneur doit choisir un tireur pour un lancer franc final. La chance du tableau compte des résultats également probables, les essais d'entraînement montrent que le tireur a réussi 18 de ses 20 lancers cette semaine, et l'entraîneur sent que ce joueur reste calme sous pression. Quelle option décrit comment les trois sortes de probabilité se combinent dans cette décision ?",
      {t:"Le tableau donne la probabilité théorique, le bilan d'entraînement donne la probabilité expérimentale, et le sentiment de calme est un jugement subjectif", fb:"Exact : les résultats égaux sont théoriques, les résultats d'essais sont expérimentaux, et un sentiment est subjectif."},
      [{t:"Le tableau donne la probabilité expérimentale, le bilan d'entraînement donne la probabilité théorique, et le sentiment de calme est un jugement subjectif", fb:"Le tableau compte des résultats fixés, ce qui est théorique, tandis que les lancers d'entraînement comptés sont expérimentaux."},
       {t:"Le tableau donne la probabilité théorique, le bilan d'entraînement donne un jugement subjectif, et le sentiment de calme est une probabilité expérimentale", fb:"Les lancers d'entraînement comptés sont des données d'essais, et un sentiment est un jugement, donc ces deux sont échangés."},
       {t:"Le tableau donne un jugement subjectif, le bilan d'entraînement donne la probabilité expérimentale, et le sentiment de calme est une probabilité théorique", fb:"Un tableau de résultats égaux n'est pas un sentiment, et un sentiment n'est pas un comptage de résultats égaux."}],
      "Les décisions combinent souvent les trois sortes : la probabilité théorique des résultats également probables, la probabilité expérimentale des essais, et le jugement subjectif d'un sentiment personnel. Ici, la description exacte est <b>le tableau est théorique, le bilan d'entraînement est expérimental, et le sentiment de calme est un jugement subjectif</b>.",
      {mode:"combine-coach"});
  },
  function(){
    return mcq("Un joueur de jeu de société décide s'il risque un coup. Le dé donne six faces également probables, le joueur se souvient d'avoir obtenu de nombreux petits nombres dans les parties passées, et le joueur sent qu'un grand lancer est dû ce tour. Quelle option décrit comment les trois sortes de probabilité se combinent dans cette décision ?",
      {t:"Les faces du dé donnent la probabilité théorique, les lancers passés donnent la probabilité expérimentale, et le sentiment d'être dû est un jugement subjectif", fb:"Exact : les faces égales sont théoriques, les résultats dont on se souvient sont expérimentaux, et un sentiment d'être dû est subjectif."},
      [{t:"Les faces du dé donnent un jugement subjectif, les lancers passés donnent la probabilité théorique, et le sentiment d'être dû est une probabilité expérimentale", fb:"Les faces égales sont comptées, pas senties, et les lancers dont on se souvient sont des résultats d'essais plutôt que de la théorie."},
       {t:"Les faces du dé donnent la probabilité théorique, les lancers passés donnent un jugement subjectif, et le sentiment d'être dû est une probabilité expérimentale", fb:"Les lancers dont on se souvient sont des bilans d'essais, et un sentiment d'être dû est un jugement, donc ceux-ci sont échangés."},
       {t:"Les faces du dé donnent la probabilité expérimentale, les lancers passés donnent un jugement subjectif, et le sentiment d'être dû est une probabilité théorique", fb:"Aucune partie n'est bien associée ici : les faces sont comptées, les lancers sont des essais, et les sentiments sont des jugements."}],
      "Les décisions combinent souvent les trois sortes : la probabilité théorique des résultats également probables, la probabilité expérimentale des essais passés, et le jugement subjectif d'un sentiment personnel. Ici, la description exacte est <b>les faces du dé sont théoriques, les lancers passés sont expérimentaux, et le sentiment d'être dû est un jugement subjectif</b>.",
      {mode:"combine-boardgame"});
  },
  function(){
    return mcq("Une agricultrice de la vallée décide quand planter. Un modèle de prévision donne 60 % de chances de pluie cette semaine, ses propres champs ont donné de bonnes récoltes lors de 4 des 5 derniers printemps humides, et elle juge que son sol semble prêt quand elle le vérifie à la main. Quelle option décrit comment les trois sortes de probabilité se combinent dans cette décision ?",
      {t:"Le modèle de prévision donne la probabilité théorique, ses bilans de champs donnent la probabilité expérimentale, et son impression du sol est un jugement subjectif", fb:"Exact : une estimation de modèle est théorique, ses printemps notés sont expérimentaux, et la vérification à la main est subjective."},
      [{t:"Le modèle de prévision donne la probabilité expérimentale, ses bilans de champs donnent un jugement subjectif, et son impression du sol est une probabilité théorique", fb:"Ses propres printemps passés sont des bilans d'essais, pas des sentiments, et une vérification à la main est un jugement, pas un modèle."},
       {t:"Le modèle de prévision donne un jugement subjectif, ses bilans de champs donnent la probabilité expérimentale, et son impression du sol est une probabilité théorique", fb:"La prévision vient d'un modèle plutôt que d'un sentiment, et la vérification du sol est le jugement personnel."},
       {t:"Le modèle de prévision donne la probabilité théorique, ses bilans de champs donnent un jugement subjectif, et son impression du sol est une probabilité expérimentale", fb:"Les bilans de champs sur cinq printemps sont des données d'essais, tandis que l'impression du sol est la partie jugement."}],
      "Les décisions combinent souvent les trois sortes : la probabilité théorique d'un modèle, la probabilité expérimentale d'essais notés, et le jugement subjectif d'un sentiment personnel. Ici, la description exacte est <b>la prévision est théorique, les bilans de champs sont expérimentaux, et l'impression du sol est un jugement subjectif</b>.",
      {mode:"combine-farmer"});
  },
  function(){
    return mcq("Un capitaine de pêche décide s'il part à l'aube. Un modèle de prévision donne 30 % de chances de vents forts, son journal montre une mer agitée lors de 2 de ses 10 dernières sorties à l'aube, et il juge que le ciel semble calme quand il l'étudie au quai. Quelle option décrit comment les trois sortes de probabilité se combinent dans cette décision ?",
      {t:"Le modèle de prévision donne la probabilité théorique, le journal donne la probabilité expérimentale, et le jugement sur le ciel est un jugement subjectif", fb:"Exact : le modèle est théorique, les sorties notées sont expérimentales, et lire le ciel est subjectif."},
      [{t:"Le modèle de prévision donne un jugement subjectif, le journal donne la probabilité théorique, et le jugement sur le ciel est une probabilité expérimentale", fb:"Un journal est un bilan d'essais, pas de la théorie, et lire le ciel est un jugement, pas un essai."},
       {t:"Le modèle de prévision donne la probabilité théorique, le journal donne un jugement subjectif, et le jugement sur le ciel est une probabilité expérimentale", fb:"Les sorties passées notées sont des données d'essais, et une lecture personnelle du ciel est la partie jugement."},
       {t:"Le modèle de prévision donne la probabilité expérimentale, le journal donne un jugement subjectif, et le jugement sur le ciel est une probabilité théorique", fb:"L'estimation du modèle n'est pas des données d'essais, et ni le journal ni la lecture du ciel ne sont un comptage théorique."}],
      "Les décisions combinent souvent les trois sortes : la probabilité théorique d'un modèle, la probabilité expérimentale d'essais notés, et le jugement subjectif d'un sentiment personnel. Ici, la description exacte est <b>la prévision est théorique, le journal est expérimental, et le jugement sur le ciel est un jugement subjectif</b>.",
      {mode:"combine-captain"});
  },
  function(){
    return mcq("Un élève choisit à quel jeu de carnaval jouer. Un jeu gagne sur 2 des 8 sections également probables d'une roulette, l'élève a regardé 30 parties à un autre jeu et a vu 6 victoires, et l'élève sent que le troisième jeu est le plus chanceux de la rangée. Quelle option décrit comment les trois sortes de probabilité se combinent dans cette décision ?",
      {t:"Le comptage de la roulette donne la probabilité théorique, les parties regardées donnent la probabilité expérimentale, et le sentiment de chance est un jugement subjectif", fb:"Exact : les sections égales sont théoriques, les parties regardées sont expérimentales, et un sentiment de chance est subjectif."},
      [{t:"Le comptage de la roulette donne la probabilité expérimentale, les parties regardées donnent un jugement subjectif, et le sentiment de chance est une probabilité théorique", fb:"Compter des sections égales est de la théorie, les parties regardées sont des données d'essais, et la chance est un sentiment, donc les trois changent."},
       {t:"Le comptage de la roulette donne un jugement subjectif, les parties regardées donnent la probabilité expérimentale, et le sentiment de chance est une probabilité théorique", fb:"Un comptage de sections égales n'est pas un sentiment, et un sentiment de chance n'est pas un comptage de résultats."},
       {t:"Le comptage de la roulette donne la probabilité théorique, les parties regardées donnent un jugement subjectif, et le sentiment de chance est une probabilité expérimentale", fb:"Les parties regardées fournissent de vrais résultats d'essais, et le sentiment de chance est le jugement, donc ces deux sont échangés."}],
      "Les décisions combinent souvent les trois sortes : la probabilité théorique des résultats également probables, la probabilité expérimentale d'essais observés, et le jugement subjectif d'un sentiment personnel. Ici, la description exacte est <b>le comptage de la roulette est théorique, les parties regardées sont expérimentales, et le sentiment de chance est un jugement subjectif</b>.",
      {mode:"combine-carnival"});
  }
]), ["Trie la décision en trois parties : les résultats égaux comptés, les résultats d'essais et un sentiment personnel.", "Associe chaque détail dans l'ordre : les résultats égaux d'abord, les résultats d'essais ensuite, les sentiments à la fin."]);

E("u9-classify-probability", 9, ["12.4"], 1, "var", varset([
  function(){
    return mcq("Maya a lancé une pièce 50 fois et elle est tombée sur face 28 fois. Elle dit que sa chance d'obtenir face est de 28 sur 50. Quelle option classe ce jugement correctement ?",
      {t:"Probabilité expérimentale, parce qu'elle repose sur les résultats d'essais qui ont été faits", fb:"Exact : la valeur vient du comptage de ce qui s'est passé dans 50 essais réels."},
      [{t:"Probabilité théorique, parce qu'elle repose sur les résultats d'essais qui ont été faits", fb:"La raison nomme des essais, ce qui est expérimental ; la théorique compte plutôt des résultats également probables."},
       {t:"Jugement subjectif, parce qu'elle repose sur les résultats d'essais qui ont été faits", fb:"La raison nomme des résultats d'essais comptés, ce sont des données, tandis que le jugement subjectif repose sur un sentiment."},
       {t:"Probabilité théorique, parce qu'elle repose sur le comptage des côtés également probables d'une pièce", fb:"Maya a utilisé ses résultats de lancers, pas les deux côtés égaux, donc cette raison décrit un autre jugement."}],
      "Une probabilité construite à partir des résultats d'essais qui ont été faits est une probabilité expérimentale. Le classement exact est <b>probabilité expérimentale, parce qu'elle repose sur les résultats d'essais</b>.",
      {mode:"classify-flips"});
  },
  function(){
    return mcq("Liam compte les cartes d'un jeu complet et dit que sa chance de piger un cœur est de 13 sur 52, ou \\(\\frac{1}{4}\\). Quelle option classe ce jugement correctement ?",
      {t:"Probabilité théorique, parce qu'elle repose sur le comptage des cartes également probables d'un jeu", fb:"Exact : la valeur vient du comptage des résultats dans un jeu complet où chaque carte est également probable."},
      [{t:"Probabilité expérimentale, parce qu'elle repose sur le comptage des cartes également probables d'un jeu", fb:"La raison nomme le comptage de résultats égaux, ce qui est théorique ; l'expérimentale demande des résultats d'essais."},
       {t:"Jugement subjectif, parce qu'elle repose sur le comptage des cartes également probables d'un jeu", fb:"La raison nomme un comptage de résultats, ce qui est calculé, tandis que le jugement subjectif repose sur un sentiment."},
       {t:"Probabilité expérimentale, parce qu'elle repose sur les résultats de cartes pigées dans des parties précédentes", fb:"Liam a compté le jeu lui-même et n'a pigé aucune carte, donc aucun résultat de partie précédente n'est en jeu ici."}],
      "Une probabilité construite en comptant des résultats également probables est une probabilité théorique. Le classement exact est <b>probabilité théorique, parce qu'elle repose sur le comptage des cartes également probables</b>.",
      {mode:"classify-deck"});
  },
  function(){
    return mcq("Une enseignante regarde une nouvelle liste de classe et dit qu'elle sent qu'environ deux tiers de la classe aimeront la leçon extérieure, avant de rencontrer aucun des élèves. Quelle option classe ce jugement correctement ?",
      {t:"Jugement subjectif, parce qu'il repose sur un sentiment personnel sans comptages ni essais", fb:"Exact : sans résultats comptés et sans essais faits, l'estimation repose sur le sentiment personnel seul."},
      [{t:"Probabilité théorique, parce qu'il repose sur un sentiment personnel sans comptages ni essais", fb:"La raison nomme un sentiment sans comptages, ce qui est subjectif ; la théorique demande des résultats égaux comptés."},
       {t:"Probabilité expérimentale, parce qu'il repose sur un sentiment personnel sans comptages ni essais", fb:"La raison nomme un sentiment sans essais, ce qui est subjectif ; l'expérimentale demande des résultats d'essais."},
       {t:"Probabilité théorique, parce qu'il repose sur le comptage des noms de la liste", fb:"L'enseignante n'a rien compté sur la liste ; elle a donné un sentiment avant même de rencontrer la classe."}],
      "Une probabilité qui repose sur un sentiment personnel, sans comptages et sans essais, est un jugement subjectif. Le classement exact est <b>jugement subjectif, parce qu'il repose sur un sentiment personnel</b>.",
      {mode:"classify-teacher-feel"});
  },
  function(){
    return mcq("Une roulette a 8 sections égales et 2 d'entre elles sont rouges. Noah dit que la chance de tomber sur rouge est \\(\\frac{2}{8}\\), ou \\(\\frac{1}{4}\\). Quelle option classe ce jugement correctement ?",
      {t:"Probabilité théorique, parce qu'elle repose sur le comptage des sections également probables d'une roulette", fb:"Exact : la valeur vient du comptage des sections rouges parmi des sections égales, sans tours nécessaires."},
      [{t:"Probabilité expérimentale, parce qu'elle repose sur le comptage des sections également probables d'une roulette", fb:"La raison nomme le comptage de sections égales, ce qui est théorique ; l'expérimentale demande des résultats de tours."},
       {t:"Jugement subjectif, parce qu'elle repose sur le comptage des sections également probables d'une roulette", fb:"La raison nomme un comptage de sections, ce qui est calculé, tandis que le jugement subjectif repose sur un sentiment."},
       {t:"Probabilité expérimentale, parce qu'elle repose sur les résultats de tours que l'élève a faits plus tôt", fb:"Noah a compté les sections et n'a fait aucun tour, donc aucun résultat de tour précédent n'est en jeu ici."}],
      "Une probabilité construite en comptant des résultats également probables est une probabilité théorique : \\(\\frac{2}{8} = \\frac{1}{4}\\). Le classement exact est <b>probabilité théorique, parce qu'elle repose sur le comptage des sections également probables</b>.",
      {mode:"classify-spinner"});
  },
  function(){
    return mcq("Sofia a fait 20 lancers d'entraînement à un panier et a marqué lors de 11 d'entre eux. Elle dit que sa chance de marquer au prochain lancer est de 11 sur 20. Quelle option classe ce jugement correctement ?",
      {t:"Probabilité expérimentale, parce qu'elle repose sur les résultats d'essais qui ont été faits", fb:"Exact : la valeur vient du comptage des points dans 20 essais d'entraînement réels."},
      [{t:"Probabilité théorique, parce qu'elle repose sur les résultats d'essais qui ont été faits", fb:"La raison nomme des essais, ce qui est expérimental ; la théorique compte plutôt des résultats également probables."},
       {t:"Jugement subjectif, parce qu'elle repose sur les résultats d'essais qui ont été faits", fb:"La raison nomme des résultats d'essais comptés, ce sont des données, tandis que le jugement subjectif repose sur un sentiment."},
       {t:"Jugement subjectif, parce qu'elle repose sur la confiance que la joueuse sent à l'entraînement", fb:"Sofia a utilisé ses points comptés, pas sa confiance, donc cette raison décrit un autre jugement."}],
      "Une probabilité construite à partir des résultats d'essais qui ont été faits est une probabilité expérimentale. Le classement exact est <b>probabilité expérimentale, parce qu'elle repose sur les résultats d'essais</b>.",
      {mode:"classify-shots"});
  },
  function(){
    return mcq("Un vieux marin de la communauté regarde le ciel du soir et dit qu'il sent qu'il y a une bonne chance de tempête demain, sans vérifier aucune prévision ni aucun registre. Quelle option classe ce jugement correctement ?",
      {t:"Jugement subjectif, parce qu'il repose sur un sentiment personnel sans comptages ni essais", fb:"Exact : sans prévision comptée et sans registres vérifiés, l'estimation repose sur le sentiment personnel."},
      [{t:"Probabilité théorique, parce qu'il repose sur un sentiment personnel sans comptages ni essais", fb:"La raison nomme un sentiment sans comptages, ce qui est subjectif ; la théorique demande des résultats égaux comptés."},
       {t:"Probabilité expérimentale, parce qu'il repose sur un sentiment personnel sans comptages ni essais", fb:"La raison nomme un sentiment sans essais, ce qui est subjectif ; l'expérimentale demande des résultats d'essais."},
       {t:"Probabilité expérimentale, parce qu'il repose sur les registres météo du marin", fb:"Le marin n'a vérifié aucun registre pour cet appel ; il a donné un sentiment en regardant le ciel."}],
      "Une probabilité qui repose sur un sentiment personnel, sans comptages et sans essais, est un jugement subjectif. Le classement exact est <b>jugement subjectif, parce qu'il repose sur un sentiment personnel</b>.",
      {mode:"classify-sailor"});
  }
]), ["Demande-toi d'où vient le nombre : des résultats égaux comptés, des résultats d'essais ou un sentiment personnel.", "Cherche dans l'histoire des essais qui ont vraiment été faits ; leur présence pointe vers la probabilité expérimentale."]);
// TRANSLATOR NOTES
// - Termes absents du glossaire, choix retenus partout dans le morceau : use of language = le langage; privacy = la vie privée; time and timing = le temps et le moment; cultural sensitivity = la sensibilité culturelle; ethics = l'éthique; cost = le coût; rubric = grille d'évaluation; question for investigation = question de recherche; generalization = généralisation; self assessment = autoévaluation; findings = résultats.
// - Aucun appel fmt(, fmtF( ou .toFixed dans ce morceau : aucun remplacement fmtD/fmtDF et aucune ligne /* FMT-GEOM */.
// - Nombres formatés littéraux écrits dans le texte statique, pour la réconciliation avec les guides : "4 000" (1 fois, les 4 000 ménages) et "2 000" (2 fois, l'envoi de 2 000 piles), tous deux avec une espace insécable. Aucun autre nombre formaté littéral dans le texte : pas de décimale, pas de %, pas de $. Les codes d'indicateurs ("11.1" à "11.10") restent inchangés, comme exigé.
// - Bay Street gardé comme nom de rue; le prénom Jordan reste inchangé. "Grade 4 / Grade 9" rendus par "4e année / 9e année" selon l'usage scolaire.

E("u9-collection-problem", 9, ["11.1"], 1, "var", varset([
  function(){
    return mcq("Pour savoir ce que toute une ville pense de la construction d'un nouvel aréna, un journaliste interroge seulement des partisans qui sortent d'un match de hockey dans l'ancien aréna. Quel est le principal problème de cette collecte de données ?",
      {t:"Biais, parce que les partisans à un seul match ne représentent pas toute la ville étudiée", fb:"Exact : le groupe interrogé est d'un seul côté, donc les résultats favorisent les partisans et oublient les autres résidents."},
      [{t:"Le langage, parce que la question posée au match était formulée pour pousser vers une réponse", fb:"Aucune formulation n'est décrite ici; le problème est qui a été interrogé, pas comment la question était posée."},
       {t:"La vie privée, parce que les partisans devaient donner leur nom avec leurs réponses", fb:"Les noms ne sont jamais mentionnés ici; le problème est que seuls des partisans ont été interrogés sur une question pour toute la ville."},
       {t:"Le coût, parce qu'interroger des partisans au match coûte plus cher qu'envoyer un sondage par la poste aux maisons", fb:"Le coût n'est jamais soulevé ici; le problème est qu'un groupe d'un seul côté parle pour toute la ville."}],
      "Interroger seulement des partisans sur une question pour toute la ville donne un échantillon biaisé, parce que le groupe interrogé ne représente pas la population. Le principal problème est le <b>biais, parce que les partisans à un seul match ne représentent pas toute la ville</b>.",
      {mode:"problem-fans"});
  },
  function(){
    return mcq("Un sondage scolaire sur un nouvel autobus tardif demande aux élèves : « Êtes-vous d'accord que tout le monde a besoin de notre merveilleux nouvel autobus tardif ? » Quel est le principal problème de cette collecte de données ?",
      {t:"Le langage, parce que la formulation pousse les élèves à être d'accord avec l'autobus", fb:"Exact : les mots de louange et la pression pour être d'accord mènent les élèves vers une réponse avant qu'ils réfléchissent."},
      [{t:"Biais, parce que seuls les élèves qui prennent l'autobus tardif ont reçu le sondage à l'école", fb:"Le sondage est allé aux élèves en général; le problème est la formulation qui oriente, pas qui l'a reçu."},
       {t:"Éthique, parce que les élèves recevaient un prix pour remplir le sondage à l'école", fb:"Aucun prix n'est mentionné ici; le problème est une formulation qui pousse les élèves vers une réponse."},
       {t:"Le temps et le moment, parce que le sondage a été distribué pendant la semaine d'examens la plus chargée", fb:"Le moment n'est jamais mentionné ici; le problème est la formulation orientée de la question elle-même."}],
      "Une formulation qui loue un choix et pousse à être d'accord est un problème de langage, parce qu'elle oriente les réponses au lieu de les mesurer. Le principal problème est le <b>langage, parce que la formulation pousse les élèves à être d'accord</b>.",
      {mode:"problem-latebus"});
  },
  function(){
    return mcq("En juin, une ville envoie par la poste un sondage qui demande aux résidents à quel point ils étaient satisfaits du déneigement de leurs rues l'hiver passé. Quel est le principal problème de cette collecte de données ?",
      {t:"Le temps et le moment, parce que les souvenirs d'hiver se sont effacés quand juin arrive", fb:"Exact : demander des mois plus tard donne des souvenirs effacés et des opinions changées, ce qui gâche les réponses."},
      [{t:"Biais, parce que seuls les résidents avec une entrée de cour ont reçu le sondage en juin", fb:"Le sondage est allé aux résidents en général; le problème est le moment tardif, pas qui l'a reçu."},
       {t:"Sensibilité culturelle, parce que le sondage ignore comment les différentes familles soulignent l'hiver", fb:"La façon de souligner l'hiver n'est pas le problème ici; le problème est de demander longtemps après la saison."},
       {t:"Vie privée, parce que les résidents devaient signer leur nom sur le formulaire envoyé par la poste", fb:"Les noms ne sont jamais mentionnés ici; le problème est de demander au sujet de l'hiver bien après sa fin."}],
      "Demander au sujet d'un service d'hiver en juin est un problème de temps et de moment, parce que les souvenirs s'effacent et les conditions changent. Le principal problème est le <b>temps et le moment, parce que les souvenirs d'hiver se sont effacés en juin</b>.",
      {mode:"problem-snow"});
  },
  function(){
    return mcq("Un sondage de classe sur le revenu familial demande à chaque élève d'écrire son nom en haut, et l'enseignant lit les sondages remplis à voix haute pour les vérifier. Quel est le principal problème de cette collecte de données ?",
      {t:"Vie privée, parce que les noms lient des réponses sensibles sur le revenu à chaque élève de la classe", fb:"Exact : le revenu est sensible, et les noms plus la lecture à voix haute exposent des renseignements privés."},
      [{t:"Coût, parce qu'imprimer une ligne pour le nom sur chaque sondage utilise plus d'encre et de papier qu'avant", fb:"Le coût d'impression est minime ici; le problème est d'exposer des réponses sensibles liées à des noms."},
       {t:"Le langage, parce que la question sur le revenu était formulée pour pousser vers une réponse", fb:"Aucune formulation orientée n'est décrite ici; le problème est les noms liés à des réponses sensibles."},
       {t:"Biais, parce que seuls les élèves présents ce jour-là pouvaient faire le sondage de la classe", fb:"La présence n'est pas le problème soulevé ici; le problème est des réponses privées liées aux noms des élèves."}],
      "Recueillir des réponses sensibles avec les noms, puis les lire à voix haute, est un problème de vie privée. Le principal problème est la <b>vie privée, parce que les noms lient des réponses sensibles sur le revenu à chaque élève</b>.",
      {mode:"problem-income"});
  },
  function(){
    return mcq("Un sondage de cafétéria sur les repas préférés liste seulement des aliments d'une seule tradition culturelle et demande à tous les élèves pourquoi ils ne mangent pas les aliments que leurs familles servent à la maison. Quel est le principal problème de cette collecte de données ?",
      {t:"Sensibilité culturelle, parce que le sondage traite une tradition comme la norme pour tout le monde", fb:"Exact : les choix et la question rejettent les traditions alimentaires de beaucoup de familles de l'école."},
      [{t:"Le temps et le moment, parce que le sondage a été distribué juste avant la cloche du dîner de l'école", fb:"Le moment n'est jamais mentionné ici; le problème est de traiter une tradition alimentaire comme la norme."},
       {t:"Coût, parce qu'imprimer une liste de menu plus longue pour le sondage coûterait trop cher à l'école", fb:"Le coût n'est jamais soulevé ici; le problème est un sondage bâti autour d'une seule tradition culturelle."},
       {t:"Éthique, parce que les élèves recevaient un dîner gratuit pour remplir le formulaire du sondage", fb:"Aucune promesse n'est mentionnée ici; le problème est le manque de respect envers les traditions des familles."}],
      "Un sondage qui traite une tradition culturelle comme la norme pour tout le monde montre un problème de sensibilité culturelle. Le principal problème est la <b>sensibilité culturelle, parce que le sondage traite une tradition comme la norme</b>.",
      {mode:"problem-cafeteria"});
  },
  function(){
    return mcq("Pour un projet sur les règles familiales, une classe interroge des élèves de 4e année dans le corridor sans d'abord demander la permission de leurs enseignants ou de leurs parents. Quel est le principal problème de cette collecte de données ?",
      {t:"Éthique, parce que de jeunes élèves ont été interrogés sans la permission des adultes responsables", fb:"Exact : interroger de jeunes enfants sans consentement traite les participants injustement, ce qui est un problème d'éthique."},
      [{t:"Biais, parce que seuls les élèves de 4e année qui passent dans ce corridor ont été interrogés ce jour-là", fb:"Le groupe du corridor est un détail secondaire; le problème central est d'interroger des enfants sans permission."},
       {t:"Vie privée, parce que les élèves devaient dire leur adresse à la maison dans le corridor", fb:"Les adresses ne sont jamais mentionnées ici; le problème est la permission manquante pour interroger de jeunes élèves."},
       {t:"Le langage, parce que les questions utilisaient des mots que les plus jeunes élèves trouvaient confus", fb:"Des mots confus ne sont pas décrits ici; le problème est d'interroger des enfants sans consentement."}],
      "Interroger de jeunes élèves sans la permission des adultes responsables d'eux est un problème d'éthique. Le principal problème est l'<b>éthique, parce que de jeunes élèves ont été interrogés sans permission</b>.",
      {mode:"problem-permission"});
  }
]), ["Nomme l'influence à l'œuvre : qui a été interrogé, comment c'était formulé, quand ça s'est passé, ou comment les gens ont été traités.", "Vérifie d'abord qui a été interrogé; un groupe d'un seul côté pointe vers le biais avant tout autre facteur."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. 11.1 names analyzing a case study and identifying the potential problems; each scenario spotlights one canonical flaw of its category and the ranking follows from its taught severity.
// LEVELBASIS: u9-collection-biggest-threat=identify the data collection problem that most threatens validity (11.1)
E("u9-collection-biggest-threat", 9, ["11.1"], 2, "var", varset([
  function(){
    return mcq("Un sondage sur le site Web d'une ville au sujet d'une nouvelle piscine permet à n'importe qui de voter aussi souvent qu'il le veut, et il reste ouvert pendant une semaine. Des partisans partagent le lien partout dès le premier jour. Quel problème menace le plus la validité des résultats ?",
      {t:"Biais, parce que les votes répétés et les liens partagés laissent un groupe motivé inonder les résultats", fb:"Exact : des votes répétés sans limite brisent tout lien entre les résultats et la ville au complet."},
      [{t:"Le temps et le moment, parce qu'une période d'une semaine peut manquer des résidents absents cette semaine-là", fb:"Une courte période compte, mais le flot de votes répétés peut noyer le compte bien au-delà d'un écart de moment."},
       {t:"Coût, parce que faire fonctionner un sondage Web pendant une semaine complète ajoute des frais de plus", fb:"Le coût d'hébergement touche le budget, pas si les votes comptés reflètent toute la ville."},
       {t:"Le langage, parce que la question du sondage est écrite en mots courts et simples que tous comprennent", fb:"Une formulation simple est une force ici; la menace est qui peut voter et combien de fois."}],
      "Deux influences sont présentes, mais les votes répétés plus le partage du lien créent un biais qui peut dépasser tout autre souci, parce que les résultats cessent de représenter la ville. La plus grande menace est le <b>biais, parce que les votes répétés laissent un groupe motivé inonder les résultats</b>.",
      {mode:"threat-repeatpoll"});
  },
  function(){
    return mcq("Un sondage sur les heures de début d'école utilise une formulation un peu orientée, et il est donné seulement à la capitaine de l'équipe et à quatre de ses amies pour répondre pour les 300 élèves de l'école. Quel problème menace le plus la validité des résultats ?",
      {t:"Biais, parce que cinq amies ne peuvent pas parler pour l'opinion des 300 élèves de l'école", fb:"Exact : même une formulation parfaite ne peut pas corriger des réponses venues de cinq amies pour toute une école."},
      [{t:"Le langage, parce qu'une formulation un peu orientée peut pousser les élèves vers une réponse", fb:"La formulation orientée compte, mais elle touche cinq réponses ici, pendant que le petit groupe décide de tout."},
       {t:"Éthique, parce que la capitaine devait parler pour ses amies sans leur consentement", fb:"Le consentement est un souci secondaire ici; les résultats échouent surtout parce que le groupe est petit et d'un seul côté."},
       {t:"Vie privée, parce que les cinq amies pouvaient voir les réponses des autres en remplissant le sondage", fb:"Voir les réponses des autres est mineur à côté du problème central : cinq amies qui remplacent 300 élèves."}],
      "Deux influences sont présentes, mais un échantillon de cinq amies pour 300 élèves crée un biais qu'aucune correction de formulation ne peut réparer, parce que le groupe ne peut pas représenter l'école. La plus grande menace est le <b>biais, parce que cinq amies ne peuvent pas parler pour les 300 élèves</b>.",
      {mode:"threat-fivefriends"});
  },
  function(){
    return mcq("Un sondage sur la santé coûte cher à imprimer et à livrer, et les formulaires remplis, avec les noms des élèves à côté de réponses sensibles sur la santé, sont affichés sur un tableau de classe pour que la classe les lise. Quel problème menace le plus la validité des résultats ?",
      {t:"Vie privée, parce que les noms et les réponses sur la santé exposés empêcheront les élèves de répondre honnêtement", fb:"Exact : quand les réponses sont publiques, les élèves cachent la vérité, donc les données elles-mêmes deviennent peu fiables."},
      [{t:"Coût, parce qu'imprimer et livrer le sondage utilise une grande part du budget prévu pour le projet de la classe au complet", fb:"Un coût élevé limite le nombre de sondages, mais des réponses exposées corrompent les réponses déjà données."},
       {t:"Biais, parce que seuls les élèves de cette classe ont reçu le sondage sur la santé à l'école", fb:"Une seule classe limite la portée, mais l'exposition publique change ce que les élèves osent écrire."},
       {t:"Le temps et le moment, parce que le sondage est resté affiché pendant une semaine complète de classes", fb:"La durée d'affichage est un détail secondaire; la menace est des réponses sensibles liées à des noms, à la vue de tous."}],
      "Deux influences sont présentes, mais afficher des réponses nominatives sur la santé en public est un échec de vie privée qui change l'honnêteté des réponses, donc on ne peut pas se fier aux résultats. La plus grande menace est la <b>vie privée, parce que les noms et les réponses sur la santé exposés empêcheront des réponses honnêtes</b>.",
      {mode:"threat-board"});
  },
  function(){
    return mcq("Un sondage sur le dîner se déroule pendant une semaine d'examens chargée, et ses questions traitent une tradition alimentaire culturelle comme normale tout en décrivant les aliments d'autres familles comme des choix inhabituels. Beaucoup de familles sautent le sondage au complet. Quel problème menace le plus la validité des résultats ?",
      {t:"Sensibilité culturelle, parce que les familles offensées sautent le sondage, donc des groupes entiers manquent", fb:"Exact : quand des groupes entiers refusent, les réponses manquantes déforment les résultats plus qu'une semaine chargée."},
      [{t:"Le temps et le moment, parce que la semaine d'examens laisse peu de temps aux familles pour répondre à la maison", fb:"Une semaine chargée réduit les réponses, mais les familles offensées manquent pour une raison liée aux questions."},
       {t:"Coût, parce que réimprimer le sondage avec de meilleures questions coûterait plus cher pour le budget de l'école", fb:"Le coût de réimpression est une question de budget, pas la raison de l'absence de groupes entiers de familles."},
       {t:"Éthique, parce que les familles recevaient une petite chance à un tirage pour retourner le sondage rempli", fb:"Un tirage est un détail secondaire ici; les résultats échouent parce que les questions éloignent des groupes."}],
      "Deux influences sont présentes, mais des questions qui rejettent les traditions alimentaires des familles créent un échec de sensibilité culturelle qui retire des groupes entiers des résultats. La plus grande menace est la <b>sensibilité culturelle, parce que les familles offensées sautent le sondage et des groupes entiers manquent</b>.",
      {mode:"threat-lunchsurvey"});
  },
  function(){
    return mcq("Un intervieweur utilise des questions simples et claires, et offre aux élèves une collation gratuite seulement s'ils disent qu'ils aiment un nouveau jus à l'essai. La plupart des élèves louent le jus. Quel problème menace le plus la validité des résultats ?",
      {t:"Éthique, parce que récompenser seulement les louanges pousse les élèves à donner des réponses malhonnêtes", fb:"Exact : lier une récompense à une seule réponse traite les élèves injustement et remplit les données de fausses louanges."},
      [{t:"Le langage, parce que des questions simples et claires peuvent quand même guider les réponses des élèves", fb:"Une formulation simple est une force dans ce cas; la pression vient de la récompense, pas des mots."},
       {t:"Biais, parce que les élèves qui aiment les collations sont plus portés à accepter l'entrevue proposée", fb:"Aimer les collations joue un petit rôle; la récompense pour les louanges achète directement les réponses notées."},
       {t:"Coût, parce qu'acheter des collations pour les entrevues ajoute beaucoup au coût de l'étude menée par les élèves", fb:"Le coût des collations touche le budget, pas si on peut croire les louanges notées."}],
      "Deux influences sont présentes, mais récompenser seulement les réponses positives est un échec d'éthique qui pousse les élèves vers des réponses malhonnêtes, donc on ne peut pas se fier aux louanges. La plus grande menace est l'<b>éthique, parce que récompenser seulement les louanges pousse les élèves à donner des réponses malhonnêtes</b>.",
      {mode:"threat-snack"});
  }
]), ["Deux influences peuvent apparaître ensemble : juge laquelle fait le plus de dommage à la confiance qu'on peut avoir dans les résultats.", "Demande-toi quel problème change les réponses elles-mêmes, pas seulement le coût ou l'horaire de l'étude."]);

E("u9-match-influence", 9, ["11.2"], 1, "var", varset([
  function(){
    return mcq("Une ville veut sonder chaque ménage au sujet des réparations de routes. Imprimer et poster un long sondage aux 4 000 ménages, avec du personnel pour lire les réponses, utiliserait tout le budget annuel des sondages. Quelle influence cette situation illustre-t-elle ?",
      {t:"Coût, parce que joindre toute la population dépenserait tout le budget des sondages", fb:"Exact : l'argent est l'influence qui limite, car une couverture complète coûte plus que ce que la ville peut dépenser."},
      [{t:"Biais, parce que les ménages avec une boîte aux lettres répondraient plus souvent que les autres", fb:"L'accès aux boîtes aux lettres n'est pas soulevé ici; la limite énoncée est le prix pour joindre tout le monde."},
       {t:"Vie privée, parce que les ménages devraient partager des détails sur leurs routes", fb:"Les détails de réparation de routes sont des renseignements de travaux publics; la limite énoncée est le budget de l'envoi."},
       {t:"Le temps et le moment, parce que lire des milliers de réponses prendrait des semaines au personnel", fb:"Le temps de lecture est plausible, mais la situation insiste sur le budget dépensé au complet, ce qui est le coût."}],
      "Quand l'argent nécessaire pour joindre tout le monde est le facteur qui limite, l'influence est le coût. Cette situation illustre le <b>coût, parce que joindre toute la population dépenserait tout le budget</b>.",
      {mode:"match-cost"});
  },
  function(){
    return mcq("Une coopérative agricole sonde ses membres au sujet de l'aide aux récoltes pendant la semaine de récolte la plus chargée, quand les membres travaillent de longues journées dans les champs. Très peu de membres répondent. Quelle influence cette situation illustre-t-elle ?",
      {t:"Le temps et le moment, parce que le sondage est arrivé quand les membres n'avaient pas le temps d'y répondre", fb:"Exact : le moment choisi pour le sondage entre en conflit avec la semaine la plus chargée de l'année agricole."},
      [{t:"Le langage, parce que les questions du sondage étaient écrites en termes agricoles techniques du domaine", fb:"La formulation des questions n'est pas décrite ici; le problème énoncé est la semaine d'arrivée du sondage."},
       {t:"Sensibilité culturelle, parce que le sondage ignorait comment les familles membres soulignent le temps des récoltes", fb:"Les coutumes de récolte ne sont pas soulevées ici; le problème énoncé est que les membres n'ont pas de temps libre."},
       {t:"Éthique, parce que les membres subissaient de la pression pour répondre pendant leur semaine de travail la plus chargée", fb:"La pression n'est pas décrite ici; l'influence montrée est le mauvais moment du sondage lui-même."}],
      "Quand le moment choisi pour un sondage entre en conflit avec la vie des gens interrogés, l'influence est le temps et le moment. Cette situation illustre le <b>temps et le moment, parce que le sondage est arrivé quand les membres n'avaient pas le temps de répondre</b>.",
      {mode:"match-timing"});
  },
  function(){
    return mcq("Un sondage sur les activités de fin de semaine liste seulement les événements d'un groupe communautaire comme choix de réponses, donc les élèves d'autres milieux ne trouvent aucune de leurs activités habituelles dans la liste. Quelle influence cette situation illustre-t-elle ?",
      {t:"Sensibilité culturelle, parce que les choix laissent de côté les activités de beaucoup de milieux", fb:"Exact : des choix de réponses bâtis autour d'un groupe oublient les traditions de l'école au complet."},
      [{t:"Biais, parce que seuls les élèves de ce groupe communautaire ont reçu le sondage en classe", fb:"Le sondage est allé aux élèves en général; le problème est la liste de choix, pas qui a reçu le formulaire."},
       {t:"Coût, parce qu'ajouter plus de choix de réponses rendrait le sondage plus long à imprimer pour tous", fb:"La longueur d'impression n'est pas soulevée ici; le problème énoncé est des choix qui excluent beaucoup d'élèves."},
       {t:"Vie privée, parce que les élèves doivent révéler leurs activités de fin de semaine à leurs camarades", fb:"Les activités de fin de semaine ici sont des choix ordinaires; le problème énoncé est une liste qui oublie des groupes entiers."}],
      "Quand les choix de réponses sont bâtis autour d'un groupe et en oublient d'autres, l'influence est la sensibilité culturelle. Cette situation illustre la <b>sensibilité culturelle, parce que les choix laissent de côté beaucoup de milieux</b>.",
      {mode:"match-cultural"});
  },
  function(){
    return mcq("Une station de radio tient un sondage par appels qui demande aux auditeurs si son émission du matin est la meilleure en ville. Seuls les auditeurs motivés appellent, beaucoup d'entre eux des partisans quotidiens de l'émission. Quelle influence cette situation illustre-t-elle ?",
      {t:"Biais, parce que les partisans motivés qui choisissent d'appeler ne représentent pas tous les auditeurs de la ville", fb:"Exact : des volontaires qui aiment déjà l'émission penchent les résultats dans une direction dès le départ."},
      [{t:"Le langage, parce que la question du sondage loue l'émission du matin dans sa formulation même", fb:"La formulation ici est simple; le problème est que seuls des partisans qui se choisissent eux-mêmes participent."},
       {t:"Le temps et le moment, parce que le sondage se déroule tôt le matin, quand beaucoup de gens travaillent à cette heure", fb:"L'heure compte moins que qui appelle : les appelants sont des partisans, pas un reflet de la ville."},
       {t:"Coût, parce que tenir un sondage par téléphone chaque matin ajoute à la facture de téléphone de la station", fb:"Le coût du téléphone n'est pas soulevé ici; le problème énoncé est un groupe d'un seul côté qui répond à la question."}],
      "Quand les gens qui répondent sont des partisans qui se choisissent eux-mêmes plutôt qu'un reflet de tous, l'influence est le biais. Cette situation illustre le <b>biais, parce que les partisans motivés qui appellent ne représentent pas tous les auditeurs</b>.",
      {mode:"match-bias"});
  },
  function(){
    return mcq("Un sondage de bibliothèque demande aux visiteurs : « À quel point aimez-vous notre nouvelle salle de lecture incroyable et primée ? » La plupart des visiteurs choisissent la réponse du haut. Quelle influence cette situation illustre-t-elle ?",
      {t:"Le langage, parce que les mots de louange dans la question poussent les visiteurs vers la réponse du haut", fb:"Exact : des louanges chargées dans la formulation orientent les réponses avant que les visiteurs jugent la salle eux-mêmes."},
      [{t:"Biais, parce que seuls les visiteurs qui utilisent la salle de lecture ont reçu la question du sondage", fb:"Interroger les usagers de la salle est raisonnable ici; le problème est une formulation de louange qui dirige leurs réponses."},
       {t:"Éthique, parce que les visiteurs recevaient un signet de la bibliothèque pour répondre à la question du sondage", fb:"Aucune offre n'est mentionnée ici; le problème énoncé est une formulation pleine de louanges pour la salle."},
       {t:"Sensibilité culturelle, parce que la question suppose que tous les visiteurs lisent de la même façon", fb:"Les habitudes de lecture selon les cultures ne sont pas soulevées ici; le problème est des louanges orientées dans la formulation."}],
      "Quand la formulation loue une réponse et pousse les répondants vers elle, l'influence est le langage. Cette situation illustre le <b>langage, parce que les mots de louange poussent les visiteurs vers la réponse du haut</b>.",
      {mode:"match-language"});
  },
  function(){
    return mcq("Un sondage scolaire sur la santé demande aux élèves d'écrire leur nom et les médicaments qu'ils prennent sur le même formulaire, et les camarades de classe passent les formulaires remplis vers l'avant de la classe. Quelle influence cette situation illustre-t-elle ?",
      {t:"Vie privée, parce que les noms et les détails sur les médicaments peuvent être vus par les camarades qui manipulent les formulaires", fb:"Exact : des détails sensibles sur la santé liés à des noms sont exposés quand les formulaires passent entre beaucoup de mains."},
      [{t:"Coût, parce qu'imprimer une ligne pour le nom et une ligne pour les médicaments rend chaque formulaire plus long à remplir pour chaque élève de la classe", fb:"La longueur du formulaire est minime ici; le problème énoncé est des détails sensibles exposés aux camarades."},
       {t:"Le temps et le moment, parce que passer les formulaires vers l'avant prend beaucoup de temps à la fin du cours", fb:"Le temps pour passer les formulaires est un détail secondaire; l'influence montrée est des renseignements privés visibles par d'autres."},
       {t:"Biais, parce que les élèves qui prennent des médicaments peuvent choisir de laisser le sondage complètement vide", fb:"Des formulaires vides pourraient suivre, mais l'influence illustrée est des détails privés vus par les camarades."}],
      "Quand des détails personnels sensibles peuvent être vus par d'autres pendant la collecte, l'influence est la vie privée. Cette situation illustre la <b>vie privée, parce que les noms et les détails sur les médicaments peuvent être vus par les camarades de classe</b>.",
      {mode:"match-privacy"});
  }
]), ["Associe la situation à l'influence qu'elle montre le plus clairement : l'argent, le moment, la formulation, qui répond, ou les détails privés.", "Souligne le détail de l'histoire qui fait le dommage, puis nomme l'influence à laquelle ce détail appartient."]);

E("u9-sample-or-population", 9, ["11.3"], 1, "var", varset([
  function(){
    return mcq("Une population, c'est tout le monde dans le groupe étudié, et un échantillon, c'est une partie de ce groupe. Un directeur interroge chaque élève de l'école au sujet des choix de dîner pour la cafétéria. Quelle option classe cela correctement ?",
      {t:"Une population, parce que tout le monde dans le groupe étudié a été inclus dans les questions", fb:"Exact : chaque élève de l'école a été interrogé, donc tout le groupe étudié a participé."},
      [{t:"Un échantillon, parce que tout le monde dans le groupe étudié a été inclus dans les questions", fb:"La raison décrit tout le monde qui participe, ce qui est une population, donc l'étiquette et la raison se contredisent."},
       {t:"Une population, parce que seulement une partie du groupe étudié a été incluse dans les questions", fb:"La raison décrit seulement une partie qui participe, ce qui est un échantillon, donc l'étiquette et la raison se contredisent."},
       {t:"Un échantillon, parce que les élèves interrogés ont été choisis en tirant des noms au hasard", fb:"Aucun nom n'a été tiré ici; le directeur a interrogé chaque élève de l'école directement."}],
      "Quand tout le monde dans le groupe étudié est inclus, l'étude utilise une population. La bonne classification est <b>une population, parce que tout le monde dans le groupe a été inclus</b>.",
      {mode:"sampop-school"});
  },
  function(){
    return mcq("Une population, c'est tout le monde dans le groupe étudié, et un échantillon, c'est une partie de ce groupe. Une usine teste 20 piles d'un envoi de 2 000 pour vérifier la durée de vie des piles. Quelle option classe cela correctement ?",
      {t:"Un échantillon, parce que seulement une partie du groupe étudié a été incluse dans les tests", fb:"Exact : 20 piles sur 2 000, c'est une partie de l'envoi, donc l'usine a testé un échantillon."},
      [{t:"Une population, parce que seulement une partie du groupe étudié a été incluse dans les tests", fb:"La raison décrit seulement une partie qui participe, ce qui est un échantillon, donc l'étiquette et la raison se contredisent."},
       {t:"Un échantillon, parce que tout le monde dans le groupe étudié a été inclus dans les tests", fb:"La raison décrit tout le monde qui participe, ce qui est une population, donc l'étiquette et la raison se contredisent."},
       {t:"Une population, parce que les piles testées ont été choisies en les tirant au hasard", fb:"Un choix au hasard teste quand même seulement une partie de l'envoi, et une partie est toujours un échantillon."}],
      "Quand seulement une partie du groupe étudié est incluse, l'étude utilise un échantillon. La bonne classification est <b>un échantillon, parce que seulement une partie du groupe a été incluse</b>.",
      {mode:"sampop-batteries"});
  },
  function(){
    return mcq("Une population, c'est tout le monde dans le groupe étudié, et un échantillon, c'est une partie de ce groupe. Le président d'un club interroge les 12 membres d'un petit club d'échecs au sujet d'un nouveau jour de rencontre. Quelle option classe cela correctement ?",
      {t:"Une population, parce que tout le monde dans le groupe étudié a été inclus dans les questions", fb:"Exact : les 12 membres ont été interrogés, donc tout le groupe étudié a participé au complet."},
      [{t:"Un échantillon, parce que tout le monde dans le groupe étudié a été inclus dans les questions", fb:"La raison décrit tout le monde qui participe, ce qui est une population, donc l'étiquette et la raison se contredisent."},
       {t:"Une population, parce que seulement une partie du groupe étudié a été incluse dans les questions", fb:"La raison décrit seulement une partie qui participe, ce qui est un échantillon, donc l'étiquette et la raison se contredisent."},
       {t:"Un échantillon, parce que les membres interrogés ont été choisis en tirant des noms au hasard", fb:"Aucun nom n'a été tiré ici; le président a interrogé les 12 membres du club directement."}],
      "Quand tout le monde dans le groupe étudié est inclus, l'étude utilise une population. La bonne classification est <b>une population, parce que tout le monde dans le groupe a été inclus</b>.",
      {mode:"sampop-chess"});
  },
  function(){
    return mcq("Une population, c'est tout le monde dans le groupe étudié, et un échantillon, c'est une partie de ce groupe. Un épicier vérifie 25 pommes d'un envoi de 500 pommes pour des meurtrissures. Quelle option classe cela correctement ?",
      {t:"Un échantillon, parce que seulement une partie du groupe étudié a été incluse dans la vérification", fb:"Exact : 25 pommes sur 500, c'est une partie de l'envoi, donc l'épicier a vérifié un échantillon."},
      [{t:"Une population, parce que seulement une partie du groupe étudié a été incluse dans la vérification", fb:"La raison décrit seulement une partie qui participe, ce qui est un échantillon, donc l'étiquette et la raison se contredisent."},
       {t:"Un échantillon, parce que tout le monde dans le groupe étudié a été inclus dans la vérification", fb:"La raison décrit tout le monde qui participe, ce qui est une population, donc l'étiquette et la raison se contredisent."},
       {t:"Une population, parce que les pommes vérifiées ont été choisies en les tirant au hasard", fb:"Un choix au hasard vérifie quand même seulement une partie de l'envoi, et une partie est toujours un échantillon."}],
      "Quand seulement une partie du groupe étudié est incluse, l'étude utilise un échantillon. La bonne classification est <b>un échantillon, parce que seulement une partie du groupe a été incluse</b>.",
      {mode:"sampop-apples"});
  },
  function(){
    return mcq("Une population, c'est tout le monde dans le groupe étudié, et un échantillon, c'est une partie de ce groupe. Une ville qui étudie tous ses ménages sonde chaque ménage d'une seule rue, Bay Street, et aucun autre. Quelle option classe cela correctement ?",
      {t:"Un échantillon, parce que seulement une partie du groupe étudié a été incluse dans le sondage", fb:"Exact : le groupe étudié est tous les ménages de la ville, et une rue n'est qu'une partie de ce groupe."},
      [{t:"Une population, parce que seulement une partie du groupe étudié a été incluse dans le sondage", fb:"La raison décrit seulement une partie qui participe, ce qui est un échantillon, donc l'étiquette et la raison se contredisent."},
       {t:"Un échantillon, parce que tout le monde dans le groupe étudié a été inclus dans le sondage", fb:"La raison décrit tout le monde qui participe, mais les ménages des autres rues ont été laissés de côté."},
       {t:"Une population, parce que chaque ménage de la rue choisie a répondu au sondage au complet", fb:"Des réponses complètes sur une rue couvrent quand même seulement une partie de tous les ménages de la ville."}],
      "Le groupe étudié est tous les ménages de la ville, et une rue n'en est qu'une partie, donc l'étude utilise un échantillon. La bonne classification est <b>un échantillon, parce que seulement une partie du groupe a été incluse</b>.",
      {mode:"sampop-street"});
  },
  function(){
    return mcq("Une population, c'est tout le monde dans le groupe étudié, et un échantillon, c'est une partie de ce groupe. Un entraîneur de natation chronomètre chacun des 14 nageurs de l'équipe pendant un entraînement. Quelle option classe cela correctement ?",
      {t:"Une population, parce que tout le monde dans le groupe étudié a été inclus dans le chronométrage", fb:"Exact : les 14 nageurs de l'équipe ont été chronométrés, donc tout le groupe étudié a participé."},
      [{t:"Un échantillon, parce que tout le monde dans le groupe étudié a été inclus dans le chronométrage", fb:"La raison décrit tout le monde qui participe, ce qui est une population, donc l'étiquette et la raison se contredisent."},
       {t:"Une population, parce que seulement une partie du groupe étudié a été incluse dans le chronométrage", fb:"La raison décrit seulement une partie qui participe, ce qui est un échantillon, donc l'étiquette et la raison se contredisent."},
       {t:"Un échantillon, parce que les nageurs chronométrés ont été choisis en tirant des noms au hasard", fb:"Aucun nom n'a été tiré ici; l'entraîneur a chronométré chaque nageur de l'équipe directement."}],
      "Quand tout le monde dans le groupe étudié est inclus, l'étude utilise une population. La bonne classification est <b>une population, parce que tout le monde dans le groupe a été inclus</b>.",
      {mode:"sampop-swim"});
  }
]), ["Nomme d'abord le groupe étudié, puis demande-toi si tout le groupe ou seulement une partie a participé.", "Compare le groupe nommé dans la question avec le groupe qui a vraiment participé."]);

E("u9-use-whole-population", 9, ["11.4"], 1, "var", varset([
  function(){
    return mcq("Quelle situation est le mieux répondue en utilisant toute la population ?",
      {t:"Une classe de 24 élèves qui choisit un thème pour sa propre fête de classe ce trimestre", fb:"Exact : la classe est petite et tout le monde est facile à joindre, donc interroger tout le monde a du sens."},
      [{t:"Tous les conducteurs de la province qui évaluent l'état des routes dans la région en hiver", fb:"Les conducteurs d'une province sont bien trop nombreux à interroger un par un pour une seule question de classe."},
       {t:"Chaque poisson d'un port vérifié pour connaître la taille moyenne de la prise du jour", fb:"Attraper et vérifier chaque poisson est impossible en pratique, donc on utilise un échantillon à la place."},
       {t:"Chaque pile d'un entrepôt vidée jusqu'au bout pour tester sa durée de vie utile", fb:"Vider chaque pile détruit le stock testé, donc on utilise un échantillon à la place."}],
      "Utiliser toute une population a du sens quand le groupe est petit, peu coûteux à joindre, et que tout le monde peut participer. La meilleure situation est <b>une classe de 24 élèves qui choisit le thème de sa propre fête de classe</b>.",
      {mode:"wholepop-class"});
  },
  function(){
    return mcq("Quelle situation est le mieux répondue en utilisant toute la population ?",
      {t:"Un club d'échecs de 10 membres qui choisit quel soir tenir ses parties hebdomadaires", fb:"Exact : avec seulement 10 membres, tous faciles à joindre, interroger tout le monde est rapide et complet."},
      [{t:"Tous les acheteurs d'une ville qui évaluent un nouveau plan de stationnement au centre-ville pour le conseil", fb:"Les acheteurs d'une ville entière sont bien trop nombreux à interroger un par un pour cette question."},
       {t:"Chaque ampoule d'une usine brûlée jusqu'à ce qu'elle cesse de fonctionner pour tester sa durée de vie", fb:"Brûler chaque ampoule jusqu'à sa fin détruit le stock testé, donc on utilise un échantillon."},
       {t:"Tous les résidents d'une province qui évaluent le déneigement hivernal", fb:"Les résidents d'une province sont bien trop nombreux à joindre pour un seul sondage de ce genre."}],
      "Utiliser toute une population a du sens quand le groupe est petit, peu coûteux à joindre, et que tout le monde peut participer. La meilleure situation est <b>un club d'échecs de 10 membres qui choisit son soir de parties</b>.",
      {mode:"wholepop-chess"});
  },
  function(){
    return mcq("Quelle situation est le mieux répondue en utilisant toute la population ?",
      {t:"Un enseignant qui demande aux 18 élèves d'une classe quelle sortie scolaire ils préfèrent", fb:"Exact : la classe est petite et ensemble, donc l'enseignant peut interroger chaque élève facilement."},
      [{t:"Tous les adolescents du pays qui évaluent une nouvelle campagne publicitaire nationale en ligne", fb:"Les adolescents d'un pays sont bien trop nombreux à interroger un par un pour cette question."},
       {t:"Chaque chandelle d'un envoi brûlée jusqu'au bout pour mesurer le temps de combustion", fb:"Brûler chaque chandelle jusqu'au bout détruit l'envoi testé, donc on utilise un échantillon."},
       {t:"Tous les agriculteurs d'une région qui évaluent un changement proposé aux règles agricoles provinciales", fb:"Les agriculteurs d'une région entière sont trop nombreux et trop dispersés pour être interrogés un par un ici."}],
      "Utiliser toute une population a du sens quand le groupe est petit, peu coûteux à joindre, et que tout le monde peut participer. La meilleure situation est <b>un enseignant qui interroge les 18 élèves d'une classe au sujet d'une sortie</b>.",
      {mode:"wholepop-fieldtrip"});
  },
  function(){
    return mcq("Quelle situation est le mieux répondue en utilisant toute la population ?",
      {t:"Une petite boulangerie qui demande à ses 6 employés quelle heure d'ouverture du matin leur convient", fb:"Exact : avec seulement 6 employés, tous faciles à joindre, la boulangerie peut interroger tout le monde directement."},
      [{t:"Tous les clients d'une chaîne nationale de magasins qui évaluent un nouveau plan de magasin", fb:"Les clients d'une chaîne nationale sont bien trop nombreux à interroger un par un pour cette question."},
       {t:"Chaque bouteille d'eau d'une usine écrasée pour tester la force qu'elle peut supporter sans se briser", fb:"Écraser chaque bouteille détruit les produits testés, donc on utilise un échantillon à la place."},
       {t:"Tous les propriétaires d'une ville qui évaluent une nouvelle taxe proposée qui touche la province", fb:"Les propriétaires d'une ville sont trop nombreux à interroger un par un pour une question provinciale."}],
      "Utiliser toute une population a du sens quand le groupe est petit, peu coûteux à joindre, et que tout le monde peut participer. La meilleure situation est <b>une petite boulangerie qui interroge ses 6 employés au sujet de l'heure d'ouverture</b>.",
      {mode:"wholepop-bakery"});
  },
  function(){
    return mcq("Quelle situation est le mieux répondue en utilisant toute la population ?",
      {t:"Un club de lecture de 15 membres qui choisit quel roman le club lira le mois prochain", fb:"Exact : le club est petit et se rencontre ensemble, donc chaque membre peut être interrogé facilement."},
      [{t:"Tous les téléspectateurs du pays qui évaluent un nouvel horaire d'émissions de télévision du soir", fb:"Les téléspectateurs d'un pays sont bien trop nombreux à interroger un par un pour cette question."},
       {t:"Chaque casque d'un entrepôt soumis à un test de collision pour vérifier sa protection", fb:"Tester chaque casque par collision détruit les casques testés, donc on utilise un échantillon."},
       {t:"Tous les travailleurs d'une province qui évaluent un changement proposé aux règles de sécurité au travail", fb:"Les travailleurs d'une province sont bien trop nombreux et trop dispersés pour être interrogés un par un ici."}],
      "Utiliser toute une population a du sens quand le groupe est petit, peu coûteux à joindre, et que tout le monde peut participer. La meilleure situation est <b>un club de lecture de 15 membres qui choisit son prochain roman</b>.",
      {mode:"wholepop-bookclub"});
  }
]), ["Toute une population fonctionne quand le groupe est petit, tout le monde est facile à joindre, et les tests ne détruisent rien.", "Élimine toute option où le groupe est énorme ou où les tests détruiraient les objets."]);

E("u9-population-limitation", 9, ["11.5"], 1, "var", varset([
  function(){
    return mcq("Un fabricant veut savoir combien d'heures ses chandelles brûlent. Brûler une chandelle pour la mesurer l'utilise au complet. Quelle limite explique le mieux pourquoi on utilise un échantillon au lieu de toute la population ?",
      {t:"Tester toute la population détruirait chaque chandelle du stock étudié", fb:"Exact : chaque test consume la chandelle, donc tester toutes les chandelles ne laisse rien à vendre ou à utiliser."},
      [{t:"Le coût d'envoyer des sondages par la poste aux acheteurs de chandelles d'autres villes serait bien trop élevé", fb:"Aucun sondage n'est prévu ici; la limite est que le test lui-même utilise chaque chandelle testée."},
       {t:"Il n'y a pas assez de temps avant l'ouverture du magasin pour interroger chaque acheteur de chandelles", fb:"Les questions aux acheteurs ne font pas partie de cette étude; la limite est le test de combustion destructif lui-même."},
       {t:"Les acheteurs de chandelles du pays sont trop nombreux à joindre", fb:"Les acheteurs ne sont pas le groupe testé ici; les chandelles le sont, et les tests détruisent chacune d'elles."}],
      "Quand les tests détruisent l'objet testé, toute la population ne peut pas être utilisée, donc on teste un échantillon à la place. La limite est que <b>tester toute la population détruirait chaque chandelle</b>.",
      {mode:"limit-candles"});
  },
  function(){
    return mcq("Une région de santé veut l'opinion de chaque ménage de la province sur les heures des cliniques. Imprimer, poster et doter en personnel un sondage pour chaque ménage prendrait la plus grande part du budget de la région pour l'année. Quelle limite explique le mieux pourquoi on utilise un échantillon au lieu de toute la population ?",
      {t:"Le coût de joindre chaque ménage de la province est trop élevé pour le budget", fb:"Exact : une couverture complète consumerait la plus grande part d'un budget annuel, donc le coût écarte la population."},
      [{t:"Tester chaque formulaire de sondage de ménage détruirait les formulaires avant leur lecture", fb:"Lire des formulaires ne les détruit pas; la limite énoncée est l'argent qu'un envoi complet prend."},
       {t:"La région a seulement deux ordinateurs pour noter les réponses", fb:"L'équipement n'est pas mentionné ici; la limite énoncée est le budget qu'un envoi complet utiliserait."},
       {t:"Les ménages ont besoin des résultats avant la fin de semaine, ce qui laisse trop peu de temps pour répondre", fb:"Une échéance de fin de semaine n'est pas mentionnée ici; la limite énoncée est le coût pour joindre tout le monde."}],
      "Quand joindre tout le monde coûte plus que le budget disponible, le coût est la limite qui écarte toute la population. La limite est que <b>le coût de joindre chaque ménage est trop élevé</b>.",
      {mode:"limit-clinic"});
  },
  function(){
    return mcq("Une école doit décider lundi si elle tient une journée de sports extérieurs, et veut d'abord l'opinion des élèves. Interroger les 900 élèves et compter les réponses prendrait toute la semaine. Quelle limite explique le mieux pourquoi on utilise un échantillon au lieu de toute la population ?",
      {t:"Il n'y a pas assez de temps pour interroger tout le monde avant que la décision doive être prise", fb:"Exact : l'échéance de la décision arrive avant qu'un compte complet puisse finir, donc le temps l'écarte."},
      [{t:"Le coût d'imprimer un sondage d'une question pour l'école utiliserait tout le budget", fb:"Un sondage d'une question à l'école coûte peu; la limite énoncée est la semaine qu'un compte complet prendrait."},
       {t:"Poser la question à chaque élève détruirait les formulaires du sondage après un usage", fb:"Poser une question ne détruit rien; la limite énoncée est l'échéance de la décision elle-même."},
       {t:"L'école possède seulement deux crayons que les élèves pourraient utiliser pour marquer leurs réponses", fb:"Les crayons ne sont pas la limite décrite ici; la limite énoncée est le temps avant la décision de lundi."}],
      "Quand l'échéance d'une décision arrive avant qu'on puisse interroger tout le monde, le temps est la limite qui écarte toute la population. La limite est qu'<b>il n'y a pas assez de temps pour interroger tout le monde avant la décision</b>.",
      {mode:"limit-sportsday"});
  },
  function(){
    return mcq("Une région veut tester la qualité de l'eau à chaque puits du secteur. Le laboratoire possède seulement deux trousses de test, et chaque trousse peut tester un puits par jour. Quelle limite explique le mieux pourquoi on utilise un échantillon au lieu de toute la population ?",
      {t:"Les outils et le personnel disponibles pour les tests sont trop limités pour couvrir chaque puits", fb:"Exact : deux trousses qui testent un puits par jour ne peuvent pas couvrir chaque puits, donc les ressources l'écartent."},
      [{t:"Le coût d'acheter le terrain autour de chaque puits de la région serait bien trop élevé", fb:"L'achat de terrain ne fait pas partie de cette étude; la limite énoncée est le petit nombre de trousses de test."},
       {t:"Tester un échantillon d'un puits utilise tout le puits, ce qui laisse le propriétaire sans eau", fb:"Un échantillon d'eau ne vide pas un puits; la limite énoncée est le peu de trousses disponibles pour les tests."},
       {t:"Les propriétaires de puits ont besoin de leurs résultats vite, ce qui laisse trop peu de temps pour tester", fb:"Une échéance d'une heure n'est pas mentionnée ici; la limite énoncée est l'équipement de test limité."}],
      "Quand l'équipement et les gens disponibles ne peuvent pas couvrir tout le groupe, des ressources limitées écartent toute la population. La limite est que <b>les outils et le personnel disponibles sont trop limités</b>.",
      {mode:"limit-wells"});
  },
  function(){
    return mcq("Un chercheur veut l'opinion de tous les adultes du Canada au sujet d'un nouveau laissez-passer pour les parcs nationaux. Il y a des millions d'adultes dispersés dans tout le pays. Quelle limite explique le mieux pourquoi on utilise un échantillon au lieu de toute la population ?",
      {t:"La population est trop grande et trop dispersée pour que chaque adulte soit joint et interrogé", fb:"Exact : des millions de gens dans un pays ne peuvent pas tous être contactés, donc la taille l'écarte."},
      [{t:"Tester l'opinion de chaque adulte détruirait les laissez-passer de parcs que l'étude examine", fb:"Les opinions ne détruisent rien, et les laissez-passer ne sont pas testés ici; la limite énoncée est la taille de la population."},
       {t:"Le chercheur possède seulement deux planchettes pour noter les réponses pendant les entrevues", fb:"Les planchettes ne sont pas la limite décrite ici; la limite énoncée est la population énorme et dispersée."},
       {t:"Les adultes doivent répondre avant le souper ce soir, ce qui laisse trop peu de temps pour répondre", fb:"Une échéance de souper n'est pas mentionnée ici; la limite énoncée est le nombre d'adultes."}],
      "Quand une population est si grande et dispersée que tout le monde ne peut pas être joint, sa taille écarte l'usage de toute la population. La limite est que <b>la population est trop grande et trop dispersée pour être jointe</b>.",
      {mode:"limit-parkpass"});
  }
]), ["Un échantillon remplace une population quand quelque chose bloque une couverture complète : l'argent, le temps, les ressources, la destruction, ou la taille pure.", "Trouve d'abord le détail qui bloque dans l'histoire, puis associe-le à la limite qu'il nomme."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. 11.6 names identifying and critiquing a generalization; the scenarios are the canonical sampling flaws and the key is the taught critique recognized among options that fail on their face.
// LEVELBASIS: u9-generalization-critique=recognize the sound critique of a generalization from a sample (11.6)
E("u9-generalization-critique", 9, ["11.6"], 2, "var", varset([
  function(){
    return mcq("Jordan interroge 5 amis proches au dîner, puis affirme que tous les adolescents de la ville aiment un nouveau magasin de planches. Quelle option donne la critique la plus solide de cette généralisation à partir d'un échantillon ?",
      {t:"L'échantillon est trop petit et fait seulement d'amis, donc il ne peut pas parler pour tous les adolescents de la ville", fb:"Exact : cinq amis partagent des goûts et manquent la plupart des adolescents, donc l'affirmation va bien au-delà de l'échantillon."},
      [{t:"L'affirmation est solide, parce que les amis savent habituellement ce que les autres adolescents de la ville vont aimer", fb:"Les amis partagent le même cercle, donc leurs goûts sont un mauvais guide pour chaque adolescent de la ville."},
       {t:"L'échantillon est trop grand pour une étude à l'heure du dîner, donc moins d'élèves auraient dû être interrogés", fb:"Cinq est un très petit échantillon, pas un grand; la taille dans l'autre direction est le problème."},
       {t:"L'affirmation est solide, parce que la question a été posée directement plutôt que par un formulaire de sondage", fb:"Poser la question directement ne corrige pas un petit groupe d'amis qui remplace toute une ville d'adolescents."}],
      "Une généralisation vaut seulement ce que vaut l'échantillon derrière elle : une affirmation sur toute une population a besoin d'un échantillon assez grand et assez représentatif pour la soutenir. La critique solide est que <b>l'échantillon est trop petit et fait seulement d'amis</b>.",
      {mode:"critique-friends"});
  },
  function(){
    return mcq("Un rapport sonde les membres d'un seul gymnase, puis affirme que la plupart des adultes de la ville font de l'exercice chaque jour. Quelle option donne la critique la plus solide de cette généralisation à partir d'un échantillon ?",
      {t:"Les membres d'un gymnase font plus d'exercice que la plupart des adultes, donc l'échantillon ne représente pas toute la ville", fb:"Exact : les gens qui se joignent à un gymnase diffèrent de la population générale exactement dans l'habitude mesurée."},
      [{t:"L'affirmation est solide, parce que les membres d'un gymnase sont des adultes et l'affirmation parle des adultes de la ville", fb:"Être des adultes ne suffit pas; les membres d'un gymnase sont des adultes atypiques pour une question sur les habitudes d'exercice."},
       {t:"L'échantillon est trop petit à utiliser, parce qu'un seul gymnase peut contenir seulement une poignée de membres", fb:"La taille du gymnase n'est pas donnée ici; le problème est que les membres diffèrent de la ville, pas le nombre de personnes."},
       {t:"L'affirmation est solide, parce qu'un sondage dans un gymnase est une façon directe d'étudier les habitudes d'exercice des gens", fb:"Le contact direct ne corrige pas un échantillon tiré seulement de gens qui choisissent déjà de faire souvent de l'exercice."}],
      "Une généralisation vaut seulement ce que vaut l'échantillon derrière elle : un échantillon qui diffère de la population sur le sujet même étudié ne peut pas soutenir une affirmation pour toute la ville. La critique solide est que <b>les membres d'un gymnase ne représentent pas toute la ville</b>.",
      {mode:"critique-gym"});
  },
  function(){
    return mcq("Une école tire 200 noms d'élèves au hasard dans toutes les années et les sonde sur l'utilisation de la bibliothèque, puis affirme que les résultats décrivent l'utilisation de la bibliothèque dans toute l'école. Quelle option juge cette généralisation correctement ?",
      {t:"La généralisation est raisonnable, parce qu'un grand échantillon au hasard de toutes les années peut représenter l'école", fb:"Exact : un choix au hasard dans toutes les années avec 200 élèves donne à l'affirmation un échantillon solide derrière elle."},
      [{t:"La généralisation échoue, parce que tout échantillon plus petit que toute l'école est toujours invalide", fb:"Les échantillons peuvent soutenir des affirmations quand ils sont grands, au hasard et tirés de tout le groupe étudié."},
       {t:"La généralisation échoue, parce que les usagers de la bibliothèque étaient plus portés à répondre au sondage à l'école ce jour-là", fb:"Les noms ont été tirés au hasard dans toutes les années, donc les usagers motivés n'ont pas de place spéciale dans cet échantillon."},
       {t:"La généralisation est raisonnable, parce que les élèves sondés visitent tous la même salle de bibliothèque", fb:"Partager une salle de bibliothèque n'est pas la raison; le choix au hasard dans toutes les années est ce qui soutient l'affirmation."}],
      "Une généralisation vaut seulement ce que vaut l'échantillon derrière elle, et un grand échantillon au hasard tiré de tout le groupe peut soutenir une affirmation sur ce groupe. Le bon jugement est que <b>la généralisation est raisonnable, parce que l'échantillon est grand et au hasard</b>.",
      {mode:"critique-random"});
  },
  function(){
    return mcq("Un élève demande aux gens dans un parc de planches si la ville devrait construire un plus grand parc de planches, puis affirme que la plupart des résidents appuient le projet. Quelle option donne la critique la plus solide de cette généralisation à partir d'un échantillon ?",
      {t:"Les gens dans un parc de planches favorisent déjà les parcs de planches, donc l'échantillon penche d'un côté dès le départ", fb:"Exact : interroger seulement les usagers au sujet de leur propre installation place les réponses vers l'appui au projet."},
      [{t:"L'affirmation est solide, parce que les gens au parc en savent plus sur les parcs de planches que les autres gens de la ville", fb:"Connaître les parcs de planches ne rend pas les usagers du parc typiques de tous les résidents de la ville."},
       {t:"L'échantillon est trop grand pour un seul élève, donc moins de gens auraient dû être interrogés", fb:"La taille de l'échantillon n'est pas donnée comme le problème ici; le problème est d'interroger seulement des gens qui utilisent déjà le parc."},
       {t:"L'affirmation est solide, parce que la question a été posée en personne plutôt que sur un formulaire imprimé", fb:"Poser la question en personne ne corrige pas un échantillon tiré seulement de gens qui favorisent déjà le projet."}],
      "Une généralisation vaut seulement ce que vaut l'échantillon derrière elle : interroger seulement des gens qui utilisent déjà une installation ne peut pas soutenir une affirmation sur tous les résidents. La critique solide est que <b>les gens dans un parc de planches favorisent déjà les parcs de planches</b>.",
      {mode:"critique-skatepark"});
  },
  function(){
    return mcq("Une étude sonde 300 élèves de 9e année, puis affirme que les élèves de toute l'école, de la 7e à la 12e année, préfèrent les cours du matin. Quelle option donne la critique la plus solide de cette généralisation à partir d'un échantillon ?",
      {t:"Une seule année a été sondée, donc les élèves plus vieux et plus jeunes peuvent répondre très différemment", fb:"Exact : un grand échantillon d'une seule année manque quand même chaque autre année que l'affirmation couvre."},
      [{t:"L'affirmation est solide, parce que 300 élèves est un grand échantillon pour toute question à l'échelle de l'école", fb:"La taille seule n'aide pas quand chaque élève sondé vient d'une seule des six années."},
       {t:"L'échantillon est trop petit à utiliser, parce qu'un sondage d'école a besoin de milliers d'élèves", fb:"Trois cents est une bonne taille; le problème est que tous viennent d'un seul niveau."},
       {t:"L'affirmation est solide, parce que les élèves de 9e année sont entre les années les plus jeunes et les plus vieilles", fb:"Une année du milieu ne partage pas automatiquement l'opinion des années au-dessus et au-dessous d'elle."}],
      "Une généralisation vaut seulement ce que vaut l'échantillon derrière elle : un échantillon tiré d'une seule année ne peut pas soutenir une affirmation qui couvre six années. La critique solide est qu'<b>une seule année a été sondée, donc les autres années peuvent différer</b>.",
      {mode:"critique-onegrade"});
  }
]), ["Teste l'affirmation contre son échantillon : vérifie la taille, puis vérifie si l'échantillon correspond à tout le groupe affirmé.", "Imagine qui manque dans l'échantillon; les groupes manquants sont où une généralisation brise habituellement."]);

/* Removal, November 26, 2026 (Jason's ruling 5 on the Math 9 guide audit):
   indicators 11.7 to 11.10 are project outcomes, assessed through the
   data project itself and not on any test, so they are out of the
   Review Apps scope, the same call as Math 2201 Unit 9. The four
   entries that served them in recognition form (u9-rubric-missing-part,
   u9-plan-element, u9-supported-conclusion, u9-self-assessment) are
   removed, with their CRMARKS and BIMODAL registrations. */

/* Level 2 lane build, December 4, 2026 (post-midterm queue): French
   mirrors of the seven new Level 2 entries for Unit 9, one for each
   code that was fragile (regular depth 1) or had no Level 2 carrier:
   12.1, 12.2, 12.3, 11.2, 11.3, 11.4 and 11.5. Registrations are in
   the file header. */

// LEVELBASIS: u9-media-convert=restate a probability given in one form in the media as a percent and apply it to a stated number of cases (12.1)
E("u9-media-convert", 9, ["12.1"], 2, "gen", function(){
  var ctxs = [
    {lead:"Un bulletin météo dit qu'il y a %A% chances sur %B% de pluie pour samedi.", total:"jours avec les mêmes prévisions", hit:"auraient de la pluie"},
    {lead:"Une page sportive dit qu'une équipe de hockey a %A% chances sur %B% de gagner son prochain match.", total:"matchs du même genre", hit:"se termineraient par une victoire"},
    {lead:"Une affiche de clinique dit qu'il y a %A% chances sur %B% qu'un adolescent attrape un rhume cet hiver.", total:"adolescents", hit:"attraperaient un rhume"},
    {lead:"Une affiche à une foire scolaire dit que les joueurs ont %A% chances sur %B% de gagner un prix au jeu d'anneaux.", total:"parties au jeu d'anneaux", hit:"gagneraient un prix"},
    {lead:"Un reportage à la radio dit qu'il y a %A% chances sur %B% que le traversier soit annulé vendredi.", total:"vendredis dans les mêmes conditions", hit:"verraient le traversier annulé"},
    {lead:"Un bulletin scolaire dit que les élèves ont %A% chances sur %B% de gagner le tirage de livres hebdomadaire.", total:"élèves qui participent au tirage", hit:"gagneraient un livre"}
  ];
  var fracs = [[3,5],[7,10],[1,4],[3,4],[2,5],[4,5],[1,5],[9,10],[3,10],[7,20],[13,20],[9,20],[11,20],[17,20]];
  var c = pick(ctxs), f = pick(fracs), a = f[0], b = f[1];
  var N = pick([100, 200]);
  var P = Math.round(100 * a / b), E = P * N / 100;
  var lead = c.lead.replace("%A%", a).replace("%B%", b);
  function opt(p, e){ return "La probabilité est de " + p + " %, donc environ " + e + " des " + N + " " + c.total + " " + c.hit; }
  return mcq(lead + " Sur " + N + " cas semblables, quelle option reformule correctement cette probabilité ?",
    {t:opt(P, E), fb:"Exact : " + a + " chances sur " + b + ", c'est " + P + " %, et " + P + " % de " + N + " donne " + E + "."},
    [{t:opt(100 - P, N - E), fb:"Cette paire reformule l'événement contraire : " + (100 - P) + " %, c'est la probabilité que l'événement n'arrive pas."},
     {t:opt(P, N - E), fb:"Le pourcentage est bon, mais " + P + " % de " + N + " donne " + E + ", et non " + (N - E) + "."},
     {t:opt(100 - P, E), fb:"Le nombre est bon, mais " + a + " chances sur " + b + " se convertit en " + P + " %, et non en " + (100 - P) + " %."}],
    "L'énoncé donne la probabilité sous forme de fraction : \\(\\frac{" + a + "}{" + b + "} = " + P + "\\,\\%\\). Applique le pourcentage aux " + N + " cas : " + P + " % de " + N + " donne " + E + ". La bonne reformulation est <b>une probabilité de " + P + " %, donc environ " + E + " des " + N + " " + c.hit + "</b>.",
    {mode:"media-convert", a:a, b:b, n:N});
}, ["Convertis d'abord les « a chances sur b » en pourcentage.", "Prends ensuite ce pourcentage du nombre total de cas pour obtenir le nombre attendu."]);

// LEVELBASIS: u9-assumption-check=identify the assumption behind a stated probability in an applied setting and the limitation that breaks it (12.2)
E("u9-assumption-check", 9, ["12.2"], 2, "var", varset([
  function(){
    return mcq("Une feuille de jeu dit que la probabilité de tomber sur le bleu est de \\(\\frac{1}{4}\\) parce que son plateau tournant a 4 sections. Sur le vrai plateau, la section bleue est dessinée deux fois plus large que chacune des trois autres sections. Quelle option énonce l'hypothèse derrière cette probabilité et sa limite ?",
      {t:"Elle suppose que les sections ont la même taille; elle échoue parce que la section bleue, plus large, sort plus souvent", fb:"Exact : le compte de quatre sections donne des chances égales seulement si les sections sont égales, et la section large brise cela."},
      [{t:"Elle suppose que le plateau est neuf et raide; elle échoue si le pointeur se relâche avec l'usage", fb:"L'usure du pointeur n'est pas le défaut décrit; les sections elles-mêmes sont dessinées de tailles inégales."},
       {t:"Elle suppose que le bleu est sorti une fois aux quatre derniers tours; elle échoue si le prochain tour est aussi bleu", fb:"Les tours passés décrivent des résultats expérimentaux, mais la valeur énoncée vient du compte des quatre sections."},
       {t:"Elle suppose que les joueurs veulent tomber sur le bleu; elle échoue si un joueur espère une autre couleur du plateau", fb:"Vouloir une couleur est un sentiment personnel, mais la valeur énoncée vient des sections du plateau."}],
      "La valeur \\(\\frac{1}{4}\\) repose sur quatre sections également probables, ce qui exige qu'elles aient la même taille. Le bon énoncé est <b>elle suppose que les sections ont la même taille; elle échoue parce que la section bleue, plus large, sort plus souvent</b>.",
      {mode:"assume-unequal-spinner"});
  },
  function(){
    return mcq("Chacun des 24 élèves d'une classe met un billet avec son nom dans un chapeau, et l'enseignant dit que la probabilité de tirer le nom d'Ana est de \\(\\frac{1}{24}\\). Deux élèves ont secrètement ajouté un deuxième billet avec leur propre nom. Quelle option énonce l'hypothèse derrière cette probabilité et sa limite ?",
      {t:"Elle suppose que chaque nom paraît une seule fois dans le chapeau; elle échoue parce que les billets doubles favorisent deux noms", fb:"Exact : le compte de 24 billets donne des chances égales seulement si chaque nom paraît une fois, et les billets en double changent le compte."},
      [{t:"Elle suppose que le chapeau est secoué avant le tirage; elle échoue si les billets se déposent au fond du chapeau", fb:"Le mélange compte pour un tirage à l'aveugle, mais le compte énoncé lui-même est brisé par les deux billets en double."},
       {t:"Elle suppose que le nom d'Ana a été tiré lors d'un tirage passé; elle échoue si son nom est tiré deux fois de suite", fb:"Les tirages passés décrivent des résultats antérieurs, mais la valeur énoncée vient du compte des billets dans le chapeau."},
       {t:"Elle suppose que l'enseignant veut que le nom d'Ana soit choisi; elle échoue si l'enseignant espère un autre nom", fb:"Vouloir un nom est un sentiment personnel, mais la valeur énoncée vient du compte des billets."}],
      "La valeur \\(\\frac{1}{24}\\) repose sur 24 billets où chaque nom paraît une fois, donc chaque nom est également probable. Le bon énoncé est <b>elle suppose que chaque nom paraît une seule fois dans le chapeau; elle échoue parce que les billets doubles favorisent deux noms</b>.",
      {mode:"assume-extra-slips"});
  },
  function(){
    return mcq("Un guide de sentier dit que la probabilité de voir un orignal en randonnée est de \\(\\frac{3}{5}\\), parce que les excursions ont vu un orignal 3 jours sur 5 l'été dernier. Cet été, des travaux bruyants près du sentier ont fait fuir les animaux. Quelle option énonce l'hypothèse derrière cette probabilité et sa limite ?",
      {t:"Elle suppose que cet été ressemble à l'été dernier sur le sentier; elle échoue parce que les travaux ont changé les conditions", fb:"Exact : un taux de l'été dernier se transporte à cet été seulement si les conditions restent les mêmes, et les travaux les ont changées."},
      [{t:"Elle suppose que le guide a bien compté les jours d'orignal; elle échoue si un jour a été compté deux fois l'été dernier", fb:"Aucune erreur de compte n'est décrite; le changement énoncé est les travaux qui font fuir les animaux cet été."},
       {t:"Elle suppose que les randonneurs espèrent voir un orignal; elle échoue si les randonneurs espèrent voir des oiseaux", fb:"Espérer est un sentiment personnel, mais la valeur énoncée vient des jours d'excursion enregistrés l'été dernier."},
       {t:"Elle suppose qu'on voit un orignal la plupart des randonnées; elle échoue si le temps d'été tourne à la pluie pour une semaine", fb:"Une semaine de pluie n'est pas le changement décrit; les travaux près du sentier sont ce qui brise la ressemblance."}],
      "La valeur \\(\\frac{3}{5}\\) vient des excursions de l'été dernier, donc elle se transporte à cet été seulement si les conditions du sentier se ressemblent. Le bon énoncé est <b>elle suppose que cet été ressemble à l'été dernier sur le sentier; elle échoue parce que les travaux ont changé les conditions</b>.",
      {mode:"assume-last-summer"});
  },
  function(){
    return mcq("Une cafétéria affiche que les élèves ont 90 % de chances d'aimer la nouvelle soupe, parce que 9 des 10 premiers élèves de la file du dîner ont dit l'aimer. Quelle option énonce l'hypothèse derrière cette probabilité et sa limite ?",
      {t:"Elle suppose que les 10 premiers élèves parlent pour toute l'école; elle échoue si leurs goûts diffèrent des autres élèves", fb:"Exact : le pourcentage parle pour toute l'école seulement si les premiers élèves de la file ressemblent à tous les autres."},
      [{t:"Elle suppose que chaque élève mange à la cafétéria; elle échoue si certains élèves apportent un dîner de la maison", fb:"L'endroit où les élèves mangent n'est pas la base ici; le pourcentage repose sur les 10 premiers élèves qui représentent les autres."},
       {t:"Elle suppose que la soupe est servie chaude chaque jour; elle échoue si la soupe est servie froide au dîner", fb:"La température de service ne fixe pas le pourcentage; les premiers élèves de la file et leur ressemblance aux autres le font."},
       {t:"Elle suppose que 9 élèves sur 10 ont aimé la soupe le trimestre dernier; elle échoue si la recette a changé ce trimestre", fb:"Le trimestre dernier n'est jamais mentionné; le pourcentage vient des 10 premiers élèves de la file de ce trimestre."}],
      "Le 90 % repose sur les 10 premiers élèves de la file qui représentent tous les élèves de l'école. Le bon énoncé est <b>elle suppose que les 10 premiers élèves parlent pour toute l'école; elle échoue si leurs goûts diffèrent des autres élèves</b>.",
      {mode:"assume-first-in-line"});
  },
  function(){
    return mcq("Dans un jeu de cartes, les cartes tirées sont gardées hors du paquet jusqu'à la fin de la partie. Une feuille de règles dit encore que la probabilité de tirer un roi à chaque tirage est de \\(\\frac{4}{52}\\). Quelle option énonce l'hypothèse derrière cette probabilité et sa limite ?",
      {t:"Elle suppose que le paquet reste complet à 52 cartes; elle échoue quand les cartes gardées réduisent le paquet et changent le compte", fb:"Exact : le compte de 52 tient seulement tant qu'aucune carte n'est retirée, et ce jeu garde les cartes tirées à l'écart."},
      [{t:"Elle suppose que les cartes sont brassées avant la partie; elle échoue si le paquet n'est pas assez brassé au départ", fb:"Le brassage concerne le mélange, mais le compte énoncé lui-même change à mesure que les cartes sont gardées hors du paquet."},
       {t:"Elle suppose qu'un roi a été tiré 4 fois en 52 tirages dans des parties passées; elle échoue si les rois sortent moins souvent que cela", fb:"Les parties passées décrivent des résultats expérimentaux, mais la valeur énoncée vient du compte d'un paquet complet."},
       {t:"Elle suppose que les joueurs croient qu'un roi est dû bientôt dans la partie; elle échoue si les joueurs cessent d'y croire", fb:"Une croyance sur un roi dû est subjective, mais la valeur énoncée vient des cartes dans le paquet."}],
      "La valeur \\(\\frac{4}{52}\\) repose sur le compte d'un paquet complet de 52 cartes avec 4 rois. Le bon énoncé est <b>elle suppose que le paquet reste complet à 52 cartes; elle échoue quand les cartes gardées réduisent le paquet et changent le compte</b>.",
      {mode:"assume-kept-cards"});
  }
]), ["Chaque probabilité énoncée repose sur une hypothèse : demande-toi ce qui doit être vrai pour que le nombre tienne dans ce contexte.", "Nomme d'abord ce que le nombre compte ou sur quoi il repose, puis associe-le au changement qui brise cette base."]);

// LEVELBASIS: u9-two-sides-percent=compute the complementary count and percent of a reported result to frame the opposing position (12.3)
E("u9-two-sides-percent", 9, ["12.3"], 2, "gen", function(){
  var ctxs = [
    {lead:"Une clinique rapporte qu'un traitement a aidé %K% patients sur %N%. Les partisans disent que la plupart des patients se sont améliorés.", grp:"patients", neg:"n'ont pas été aidés"},
    {lead:"Un rapport dit que %K% élèves sur %N% ont réussi un cours de sécurité à l'école. Les dirigeants disent que le cours fonctionne bien.", grp:"élèves", neg:"n'ont pas réussi"},
    {lead:"Un magasin rapporte que %K% clients sur %N% étaient satisfaits d'un nouveau comptoir libre-service. Les gérants disent que les clients adorent le changement.", grp:"clients", neg:"n'étaient pas satisfaits"},
    {lead:"Une équipe scolaire a gagné %K% matchs sur %N% cette saison. Les partisans disent que l'équipe a connu une forte saison.", grp:"matchs", neg:"n'ont pas été gagnés par l'équipe"},
    {lead:"Un rapport de transport dit que %K% autobus du matin sur %N% sont arrivés à l'heure ce mois-ci. Les gérants disent que le service est fiable.", grp:"autobus du matin", neg:"sont arrivés en retard"},
    {lead:"À un test de goût, %K% élèves sur %N% ont aimé une nouvelle boisson de la cafétéria. La cafétéria dit que la boisson est un succès.", grp:"élèves", neg:"n'ont pas aimé la boisson"}
  ];
  var pairs = [[7,10],[8,10],[9,10],[3,10],[2,10],[17,20],[13,20],[19,20],[3,20],[3,4],[1,4],[19,25],[22,25],[7,25],[38,50],[41,50],[9,50],[44,50]];
  var c = pick(ctxs), pr = pick(pairs), k = pr[0], n = pr[1];
  var C = n - k, P = Math.round(100 * k / n), Q = 100 - P;
  function opt(cnt, pct){ return "Ils peuvent dire que " + cnt + " " + c.grp + " sur " + n + ", soit " + pct + " %, " + c.neg; }
  return mcq(c.lead.replace("%K%", k).replace("%N%", n) + " Quelle option donne l'usage que le camp opposé peut faire du même résultat, énoncé en nombre et en pourcentage ?",
    {t:opt(C, Q), fb:"Exact : le même total laisse " + C + " de l'autre côté, et " + C + " sur " + n + " donne " + Q + " %."},
    [{t:opt(C, P), fb:"Le nombre est celui du camp opposé, mais " + C + " sur " + n + " donne " + Q + " %, et non les " + P + " % des partisans."},
     {t:opt(k, Q), fb:"Le pourcentage est celui du camp opposé, mais il appartient au nombre " + C + ", et non au nombre " + k + " des partisans."},
     {t:opt(k, P), fb:"Ce sont les propres nombres des partisans répétés; le camp opposé doit utiliser le résultat contraire."}],
    "Le résultat utilise un seul total, donc le résultat contraire a pour nombre \\(" + n + " - " + k + " = " + C + "\\), et \\(\\frac{" + C + "}{" + n + "} = " + Q + "\\,\\%\\). L'usage opposé est <b>" + C + " " + c.grp + " sur " + n + ", soit " + Q + " %, " + c.neg + "</b>.",
    {mode:"two-sides-percent", k:k, n:n});
}, ["Soustrais le nombre énoncé du total pour trouver le nombre que l'autre camp soulignera.", "Convertis ce nouveau nombre en pourcentage du même total."]);

// LEVELBASIS: u9-influence-pair=identify the two influences acting on one data collection from a single scenario (11.2)
E("u9-influence-pair", 9, ["11.2"], 2, "var", varset([
  function(){
    return mcq("Pour savoir ce que toute une ville pense de la construction d'un nouvel aréna, un journaliste interroge seulement les partisans qui sortent d'un match de hockey : « Êtes-vous d'accord que notre fantastique équipe mérite un tout nouvel aréna ? » Quelle paire d'influences agit sur ces données ?",
      {t:"Biais et le langage, parce que seuls les partisans ont été interrogés et le libellé loue l'équipe", fb:"Exact : le groupe interrogé penche d'un seul côté, et les louanges dans le libellé poussent les partisans à être d'accord."},
      [{t:"Biais et coût, parce que seuls les partisans ont été interrogés et le sondage a été imprimé pour toute la ville", fb:"Le coût d'impression n'est jamais soulevé ici; la deuxième influence est les louanges chargées dans le libellé."},
       {t:"Le langage et vie privée, parce que le libellé loue l'équipe et les partisans ont donné leur nom", fb:"Les noms ne sont jamais mentionnés ici; la deuxième influence est le groupe de partisans d'un seul côté qui a été interrogé."},
       {t:"Éthique et le temps et le moment, parce que les partisans subissaient de la pression et le sondage se déroulait tard le soir", fb:"Ni la pression ni une heure tardive n'est décrite; les influences sont qui a été interrogé et comment c'était libellé."}],
      "Deux influences agissent ensemble ici : les partisans interrogés ne représentent pas la ville, et le libellé guide leurs réponses. La paire est <b>biais et le langage</b>.",
      {mode:"pair-arena"});
  },
  function(){
    return mcq("Une ville poste un long sondage sur le déneigement à chacun de ses 4000 ménages. L'envoi utilise la plus grande part du budget de sondage de la ville, et le conseil a besoin des résultats dans trois jours pour un vote, alors que les réponses postées prennent des semaines à revenir. Quelle paire d'influences agit sur ces données ?",
      {t:"Coût et le temps et le moment, parce que l'envoi dépense la plus grande part du budget et l'échéance est trop courte", fb:"Exact : la couverture complète dépense le budget, et l'échéance de trois jours se ferme avant que les réponses puissent revenir."},
      [{t:"Coût et biais, parce que l'envoi dépense la plus grande part du budget et seuls les ménages ont été sondés", fb:"Les ménages sont tout le groupe étudié ici, donc les couvrir n'est pas un groupe d'un seul côté."},
       {t:"Le temps et le moment et le langage, parce que l'échéance est trop courte et le sondage est long", fb:"Un long sondage n'est pas un libellé chargé; la deuxième influence est l'argent que l'envoi complet dépense."},
       {t:"Éthique et sensibilité culturelle, parce que les ménages subissaient de la pression et les coutumes d'hiver ont été ignorées", fb:"Ni la pression ni les coutumes ne sont décrites; les influences sont le budget dépensé et la courte échéance."}],
      "Deux influences agissent ensemble ici : joindre tout le monde dépense le budget, et les résultats sont requis avant que les réponses puissent revenir. La paire est <b>coût et le temps et le moment</b>.",
      {mode:"pair-mailout"});
  },
  function(){
    return mcq("Un sondage sur la santé à l'école demande aux élèves d'écrire leur nom à côté de questions sur les médicaments qu'ils prennent. Les élèves peuvent participer à un tirage seulement s'ils répondent à chaque question du formulaire. Quelle paire d'influences agit sur ces données ?",
      {t:"Vie privée et éthique, parce que les noms exposent des réponses sensibles et le tirage met de la pression pour répondre", fb:"Exact : les noms lient les réponses sur les médicaments à chaque élève, et la condition du tirage pousse les élèves à tout répondre."},
      [{t:"Vie privée et biais, parce que les noms exposent des réponses sensibles et seulement certains élèves ont été sondés", fb:"Le sondage s'adresse aux élèves en général; la deuxième influence est la pression de la condition du tirage."},
       {t:"Éthique et coût, parce que le tirage met de la pression pour répondre et le tirage coûte de l'argent à l'école", fb:"Le prix du tirage n'est pas soulevé ici; la deuxième influence est les noms qui exposent des réponses sensibles."},
       {t:"Le langage et le temps et le moment, parce que les questions sont libellées et le sondage se déroule au dîner", fb:"Ni le libellé ni une heure de dîner n'est décrit comme un défaut; les influences sont l'exposition et la pression."}],
      "Deux influences agissent ensemble ici : les noms exposent des réponses de santé privées, et la condition du tirage met de la pression pour les remplir. La paire est <b>vie privée et éthique</b>.",
      {mode:"pair-healthform"});
  },
  function(){
    return mcq("Un magasin veut savoir comment les familles de la ville dépensent pour les fêtes. Il sonde seulement les clients qui sortent de son propre centre commercial, et sa liste d'exemples de cadeaux nomme des articles pour une seule tradition de fête. Quelle paire d'influences agit sur ces données ?",
      {t:"Biais et sensibilité culturelle, parce que seuls ses propres clients ont été sondés et une seule tradition remplit la liste", fb:"Exact : le groupe sondé est les propres clients du magasin, et les exemples laissent de côté les autres traditions de la ville."},
      [{t:"Biais et coût, parce que seuls ses propres clients ont été sondés et l'impression de la liste a utilisé le budget du sondage", fb:"Le coût d'impression n'est jamais soulevé ici; la deuxième influence est la tradition unique dans les exemples."},
       {t:"Sensibilité culturelle et vie privée, parce qu'une seule tradition remplit la liste et les clients ont donné leur nom", fb:"Les noms ne sont jamais mentionnés ici; la deuxième influence est le groupe de clients d'un seul côté qui a été sondé."},
       {t:"Éthique et le langage, parce que les clients subissaient de la pression et la liste de cadeaux loue le magasin", fb:"Ni la pression ni les louanges ne sont décrites; les influences sont qui a été sondé et quelle tradition est listée."}],
      "Deux influences agissent ensemble ici : les clients sondés sont ceux du magasin, et les exemples de cadeaux couvrent une seule tradition. La paire est <b>biais et sensibilité culturelle</b>.",
      {mode:"pair-holiday"});
  },
  function(){
    return mcq("En juillet, une ville poste un sondage à chaque ménage : « Comment nos excellentes équipes de déneigement ont-elles dégagé votre rue l'hiver dernier ? » Quelle paire d'influences agit sur ces données ?",
      {t:"Le langage et le temps et le moment, parce que le libellé loue les équipes et l'hiver est passé depuis des mois", fb:"Exact : le mot de louange guide les réponses, et poser la question en juillet signifie que les souvenirs d'hiver se sont estompés."},
      [{t:"Le langage et biais, parce que le libellé loue les équipes et seuls les ménages ont été sondés", fb:"Les ménages sont tout le groupe étudié ici; la deuxième influence est le moment de juillet où la question est posée."},
       {t:"Le temps et le moment et vie privée, parce que l'hiver est passé depuis des mois et les rues identifient chaque ménage", fb:"Une adresse de rue pour l'envoi n'expose pas des réponses privées; la deuxième influence est les louanges dans le libellé."},
       {t:"Éthique et sensibilité culturelle, parce que les résidents subissaient de la pression et les coutumes d'hiver ont été ignorées", fb:"Ni la pression ni les coutumes ne sont décrites; les influences sont le libellé chargé et le moment tardif."}],
      "Deux influences agissent ensemble ici : le libellé loue une réponse, et le sondage pose des questions sur l'hiver longtemps après sa fin. La paire est <b>le langage et le temps et le moment</b>.",
      {mode:"pair-july"});
  }
]), ["Certaines collectes portent deux influences à la fois : vérifie qui est interrogé, comment c'est libellé, et ce que l'histoire souligne d'autre.", "Souligne chaque détail dommageable dans l'histoire, puis nomme l'influence à laquelle chaque détail appartient."]);

// LEVELBASIS: u9-sample-share=classify a study as a sample or a population and compute the share of the group that took part (11.3)
E("u9-sample-share", 9, ["11.3"], 2, "gen", function(){
  if (pick([true, false])) {
    var ctxs = [
      "Un chercheur interroge %n% des %N% élèves d'une école au sujet des choix de dîner pour la cafétéria.",
      "Une usine teste %n% des %N% piles d'un envoi pour vérifier la durée de vie des piles.",
      "Un épicier vérifie %n% des %N% pommes d'un envoi pour des meurtrissures.",
      "Une ville sonde %n% des %N% ménages de la ville au sujet des réparations de rues.",
      "Une bibliothécaire interroge %n% des %N% membres d'un club de lecture au sujet des heures de rencontre."
    ];
    var tuples = [[45,300],[60,240],[90,450],[36,180],[75,300],[120,600],[28,140],[52,260],[85,340],[33,220],[105,420],[64,320]];
    var t = pick(tuples), n = t[0], N = t[1], P = Math.round(100 * n / N);
    return mcq(pick(ctxs).replace("%n%", n).replace("%N%", N) + " Quelle option classe cela correctement et donne la part du groupe qui a participé ?",
      {t:"Un échantillon, parce que seulement une partie du groupe a participé : " + n + " des " + N + ", soit " + P + " % du groupe", fb:"Exact : " + n + " sur " + N + ", c'est une partie du groupe, et cette part donne " + P + " %."},
      [{t:"Une population, parce que seulement une partie du groupe a participé : " + n + " des " + N + ", soit " + P + " % du groupe", fb:"La raison décrit seulement une partie qui participe, ce qui est un échantillon, donc l'étiquette et la raison se contredisent."},
       {t:"Un échantillon, parce que tout le groupe a participé : " + N + " des " + N + ", soit 100 % du groupe", fb:"Seulement " + n + " des " + N + " ont participé ici, et non tout le groupe."},
       {t:"Un échantillon, parce que seulement une partie du groupe a participé : " + n + " des " + N + ", soit " + (100 - P) + " % du groupe", fb:"L'étiquette est bonne, mais la part est " + n + " sur " + N + ", ce qui donne " + P + " %, et non " + (100 - P) + " %."}],
      "Seulement une partie du groupe a participé, donc l'étude utilise un échantillon. La part qui a participé est \\(\\frac{" + n + "}{" + N + "} = " + P + "\\,\\%\\). La bonne classification est <b>un échantillon : " + n + " des " + N + ", soit " + P + " % du groupe</b>.",
      {mode:"share-sample", n:n, N:N});
  }
  var pctxs = [
    "Un directeur interroge chacun des %N% élèves d'une petite école au sujet des choix de dîner pour la cafétéria.",
    "Le président d'un club interroge chacun des %N% membres d'un club d'échecs au sujet d'un nouveau jour de rencontre.",
    "Un entraîneur de natation chronomètre chacun des %N% nageurs d'une équipe pendant un entraînement.",
    "Un enseignant interroge chacun des %N% élèves d'une classe au sujet d'une sortie scolaire."
  ];
  var N2 = pick([18, 24, 28, 30, 36, 40]);
  return mcq(pick(pctxs).replace("%N%", N2) + " Quelle option classe cela correctement et donne la part du groupe qui a participé ?",
    {t:"Une population, parce que tout le groupe a participé : " + N2 + " des " + N2 + ", soit 100 % du groupe", fb:"Exact : chacun des " + N2 + " du groupe a participé, donc tout le groupe est couvert."},
    [{t:"Un échantillon, parce que tout le groupe a participé : " + N2 + " des " + N2 + ", soit 100 % du groupe", fb:"La raison décrit tout le monde qui participe, ce qui est une population, donc l'étiquette et la raison se contredisent."},
     {t:"Une population, parce que seulement une partie du groupe a participé : " + N2 + " des " + N2 + ", soit 100 % du groupe", fb:"Les nombres décrivent tout le monde qui participe, donc l'affirmation de la raison sur une partie seulement est fausse."},
     {t:"Un échantillon, parce que les personnes qui ont participé ont été choisies en tirant des noms au hasard", fb:"Aucun nom n'a été tiré ici; chaque personne du groupe a participé directement."}],
    "Tout le monde dans le groupe a participé, donc l'étude utilise une population, et la part est \\(\\frac{" + N2 + "}{" + N2 + "} = 100\\,\\%\\). La bonne classification est <b>une population : " + N2 + " des " + N2 + ", soit 100 % du groupe</b>.",
    {mode:"share-population", n:N2, N:N2});
}, ["Nomme d'abord tout le groupe étudié, puis compare combien d'entre eux ont vraiment participé.", "Divise le nombre de participants par la taille de tout le groupe pour obtenir la part."]);

// LEVELBASIS: u9-population-plan=choose a whole-population plan for a small reachable group and justify the choice (11.4)
E("u9-population-plan", 9, ["11.4"], 2, "gen", function(){
  var ctxs = [
    {g:"équipe de curling", d:"quel soir tenir son entraînement hebdomadaire"},
    {g:"club de randonnée", d:"quel sentier faire le mois prochain"},
    {g:"harmonie scolaire", d:"quelle pièce jouer au concert du printemps"},
    {g:"équipe de volleyball", d:"quelle couleur choisir pour les nouveaux chandails"},
    {g:"club de sciences", d:"quel projet présenter à l'expo-sciences régionale"}
  ];
  var sizes = { "équipe de curling":16, "club de randonnée":14, "harmonie scolaire":22, "équipe de volleyball":12, "club de sciences":18 };
  var c = pick(ctxs), N = sizes[c.g];
  return mcq("Un groupe, " + c.g + ", compte " + N + " membres et doit choisir " + c.d + ". Le choix appartient à tout le groupe. Quelle option donne le meilleur plan pour consulter le groupe, avec une raison solide ?",
    {t:"Interroger les " + N + " membres, parce que le groupe est petit et que chaque membre peut être joint, donc toute la population peut répondre", fb:"Exact : avec " + N + " membres, tous faciles à joindre, interroger tout le monde est rapide et couvre tout le groupe."},
    [{t:"Interroger les " + N + " membres, parce qu'une population doit être utilisée chaque fois qu'un groupe compte plus de dix membres", fb:"Il n'y a pas de règle des dix membres; le plan fonctionne ici parce que ce groupe est petit et joignable, et non par sa taille seule."},
     {t:"Interroger " + (N / 2) + " des " + N + " membres, parce qu'un échantillon de la moitié parle toujours pour tout le groupe", fb:"La moitié du groupe peut facilement pencher d'un côté; un échantillon ne parle pas toujours pour tout le groupe."},
     {t:"Demander à un membre de répondre pour le groupe, parce qu'un membre d'un petit groupe représente tous les autres", fb:"Un membre parle seulement pour lui-même; le choix appartient aux " + N + " membres du groupe."}],
    "Le groupe compte seulement " + N + " membres, chaque membre peut être joint, et la décision appartient à tous, donc utiliser toute la population est pratique et donne le portrait complet. Le meilleur plan est <b>interroger les " + N + " membres, parce que le groupe est petit et que chaque membre peut être joint</b>.",
    {mode:"population-plan", n:N});
}, ["Vérifie la taille du groupe et si tout le monde dans le groupe peut être joint.", "Une population entière est pratique quand le groupe est petit et que la décision appartient à tout le monde dans le groupe."]);

// LEVELBASIS: u9-limitation-cost=compute the total cost or time of testing a whole population to name the limitation that rules it out (11.5)
E("u9-limitation-cost", 9, ["11.5"], 2, "gen", function(){
  if (pick([true, false])) {
    var cctxs = [
      {lead:"Un fabricant de chandelles veut tester le temps de combustion de chaque chandelle d'un lot de %N%. Chaque chandelle coûte %C% dollars à fabriquer, et brûler une chandelle pour la tester l'utilise au complet.", item:"chandelles", batch:"lot"},
      {lead:"Un fabricant de peinture veut vérifier la couleur de chaque pot d'un lot de %N%. Chaque pot coûte %C% dollars à remplir et à sceller, et ouvrir un pot pour le tester l'empêche d'être vendu.", item:"pots", batch:"lot"},
      {lead:"Une entreprise de semences veut tester la germination de chaque sachet d'un lot de %N%. Chaque sachet coûte %C% dollars à remplir, et planter les graines pour les tester utilise le sachet au complet.", item:"sachets", batch:"lot"}
    ];
    var c = pick(cctxs), N = pick([120, 150, 200, 240, 300, 400]), C = pick([2, 3, 4, 5, 6, 8]);
    var T = N * C, T1 = (N - 10) * C, T2 = N * (C + 1);
    function copt(lim, tot){ return lim + " : tester les " + N + " " + c.item + " à " + C + " dollars chacun utiliserait pour " + fmtD(tot) + " dollars de " + c.item + ", donc cela écarte le test de tout le " + c.batch; }
    return mcq(c.lead.replace("%N%", N).replace("%C%", C) + " Quelle option explique le mieux pourquoi on utilise un échantillon au lieu de toute la population ?",
      {t:copt("Le coût", T), fb:"Exact : " + N + " à " + C + " dollars chacun donne un total de " + fmtD(T) + " dollars de stock utilisé, plus que ce que les tests peuvent se permettre."},
      [{t:copt("Le coût", T1), fb:"La limite est le coût, mais le total est " + N + " fois " + C + " dollars, ce qui donne " + fmtD(T) + " dollars, et non " + fmtD(T1) + " dollars."},
       {t:copt("Le coût", T2), fb:"La limite est le coût, mais chaque test coûte " + C + " dollars, donc le total est " + fmtD(T) + " dollars, et non " + fmtD(T2) + " dollars."},
       {t:copt("Le temps", T), fb:"Les dollars ici mesurent l'argent dépensé, et non le temps; le coût total est ce qui écarte tout le " + c.batch + "."}],
      "Tester tout le " + c.batch + " signifie payer pour chaque article : \\(" + N + " \\times " + C + " = " + fmtD(T) + "\\) dollars de " + c.item + " utilisés. Ce coût écarte l'usage de toute la population. La meilleure explication est <b>le coût : tester les " + N + " utiliserait pour " + fmtD(T) + " dollars de " + c.item + "</b>.",
      {mode:"limitation-cost", n:N, per:C});
  }
  var tctxs = [
    {lead:"Une usine veut faire fonctionner chaque pile d'un envoi de %N% jusqu'à ce qu'elle soit vide, pour mesurer la durée de vie des piles. Chaque test occupe une machine pendant %t% minutes.", item:"piles", whole:"envoi"},
    {lead:"Un laboratoire veut tester chacun des %N% échantillons d'eau pris dans un lac. Chaque test prend %t% minutes de temps de laboratoire.", item:"échantillons", whole:"ensemble"}
  ];
  var tc = pick(tctxs), N2 = pick([120, 150, 200, 240, 300]), t = pick([3, 4, 5, 6, 10, 12]);
  var TT = N2 * t, TT1 = (N2 - 10) * t, TT2 = N2 * (t + 1);
  function topt(lim, tot){ return lim + " : tester les " + N2 + " " + tc.item + " à " + t + " minutes chacun prendrait " + fmtD(tot) + " minutes en tout, donc cela écarte le test de tout l'" + tc.whole; }
  return mcq(tc.lead.replace("%N%", N2).replace("%t%", t) + " Quelle option explique le mieux pourquoi on utilise un échantillon au lieu de toute la population ?",
    {t:topt("Le temps", TT), fb:"Exact : " + N2 + " tests à " + t + " minutes chacun donnent un total de " + fmtD(TT) + " minutes, plus de temps de test que ce qui est disponible."},
    [{t:topt("Le temps", TT1), fb:"La limite est le temps, mais le total est " + N2 + " fois " + t + " minutes, ce qui donne " + fmtD(TT) + " minutes, et non " + fmtD(TT1) + " minutes."},
     {t:topt("Le temps", TT2), fb:"La limite est le temps, mais chaque test prend " + t + " minutes, donc le total est " + fmtD(TT) + " minutes, et non " + fmtD(TT2) + " minutes."},
     {t:topt("Le coût", TT), fb:"Les minutes ici mesurent le temps utilisé, et non l'argent dépensé; le temps total est ce qui écarte tout l'" + tc.whole + "."}],
    "Tester tout l'" + tc.whole + " signifie faire chaque test : \\(" + N2 + " \\times " + t + " = " + fmtD(TT) + "\\) minutes en tout. Ce temps écarte l'usage de toute la population. La meilleure explication est <b>le temps : tester les " + N2 + " prendrait " + fmtD(TT) + " minutes</b>.",
    {mode:"limitation-time", n:N2, per:t});
}, ["Multiplie le nombre d'articles par le coût ou le temps de tester chacun d'eux.", "Associe la taille de ce total à la limite qu'il crée : l'argent utilisé, ou le temps utilisé."]);
