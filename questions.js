// Une ligne par question : [paragraphe, question, bonne réponse, [trois mauvaises], ce que dit le paragraphe]
const CHAPITRES = [
{n:1,titre:"C’est ici la voix de Matthieu 25:6",q:[
[2,"À quelle date a lieu la vision par laquelle le prophète Kacou Philippe est venu à la conversion ?","Le 24 avril 1993",["Le 12 août 2003","Le 20 octobre 2002","Le 24 mai 1993"],"Il est venu à la conversion le 24 avril 1993, par une vision, selon Daniel 10:4 à 11."],
[2,"Au tout début de la première vision, où se voit-il debout ?","Sur le sable de la mer",["Au sommet d’une montagne enneigée","Dans une salle d’examen","Au milieu d’un désert"],"Il se voit sur le sable de la mer, puis au sommet d’une haute pyramide, puis à nouveau sur le sable, à un autre endroit."],
[2,"Que sort-il des profondeurs de la mer ?","Un vieux camion militaire",["Un grand navire de pêche","Une barque avec douze hommes","Un char tiré par des chevaux"],"Un vieux camion militaire sort de la mer. Il contenait des femmes, toutes vivantes, dont une métisse."],
[3,"Qu’est-ce qui vient vers lui, puis repart sur les eaux ?","Deux colombes",["Deux aigles","Sept étoiles","Une seule colombe"],"Deux colombes viennent vers lui et repartent sur les eaux, avant l’éclipse."],
[3,"Que tient l’homme ayant l’apparence d’une Nuée ?","Une épée",["Un livre ouvert","Une balance","Une trompette"],"Il tenait une épée et descendit du Ciel avec un Agneau."],
[3,"Comment l’Agneau lui parle-t-il ?","Dans une langue inconnue",["En hébreu","En français","Par des signes de la main"],"L’Agneau lui parla dans une langue inconnue ; le son de sa voix entra en lui et il tomba mort."],
[4,"De quel côté la foule vient-elle vers lui ?","Du côté droit",["Du côté gauche","De derrière lui","De dessus les eaux"],"La foule vint du côté droit. Elle n’avait pas vu l’Ange et l’Agneau, mais croyait entièrement."],
[5,"Dans la deuxième vision, vers quelle direction voit-il des Paroles descendre du Ciel ?","Vers l’Est",["Vers l’Ouest","Vers le Nord","Vers le Sud"],"Dans un pays tout désert, il vit vers l’Est des Paroles portées sur des Nuées."],
[6,"Où se passe la troisième vision ?","Dans une salle d’examen de baccalauréat",["Dans un temple à Jérusalem","Sur une haute montagne","Dans une prison"],"L’examinateur distribuait les épreuves, et il se demandait ce qu’il faisait là avec son niveau scolaire."]
]},
{n:2,titre:"Prononce le jugement",q:[
[11,"Que signifie « nabi », le mot hébreu pour prophète ?","Porte-parole",["Porte-miracles","Porte-onctions","Porte-lumière"],"Non pas porte-miracles ou porte-onctions, mais porte-parole."],
[18,"Selon Actes 13:47, quel passage Paul s’appliquait-il ?","Ésaïe 49:6",["Joël 2:28","Malachie 4:5","Daniel 12:10"],"Paul a montré dans Actes 13:47 qu’Ésaïe 49:6 s’appliquait à lui."],
[23,"Dans le mot « théologie », que signifie le grec « logie » ?","Étude",["Lumière","Parole vivante","Sagesse"],"« Théo » signifie Dieu et « logie » signifie étude."]
]},
{n:3,titre:"Un prophète envoyé de Dieu",q:[
[17,"Si l’on est au temps de Noé, quelle est la question à laquelle personne ne répond ?","Où est Noé ?",["Où est l’arche ?","Quand viendra le déluge ?","Qui sont ses fils ?"],"Comment être au temps de Noé sans Noé ?"],
[40,"Selon Matthieu 16:5 à 12, qu’est-ce que l’enseignement des pharisiens et des sadducéens ?","Du levain",["Du sel","De la paille","Du vieux vin"],"C’est ce que dit le Seigneur Jésus-Christ dans ce passage."],
[57,"Selon Galates 2:1 à 2, vers qui Paul dut-il monter pour vérifier ce qu’il prêchait ?","Vers les apôtres",["Vers les pharisiens","Vers César","Vers les rois"],"Paul dut monter vers les apôtres."]
]},
{n:4,titre:"Les sept âges de l’Église et les sept sceaux",q:[
[2,"Dans les quatre âges de Daniel 7, quel empire correspond à l’ours ?","L’empire médo-perse",["L’empire babylonien","L’empire grec","L’empire romain"],"Lion : Babylone ; ours : Médo-Perse ; léopard : Grèce ; bête sans nom : Rome."],
[6,"Qui est le premier prophète de l’âge d’Éphèse ?","L’apôtre Paul",["Irénée","L’apôtre Pierre","Polycarpe de Smyrne"],"L’âge d’Éphèse va de l’an 53 à l’an 170. Après Paul viennent notamment Ignace d’Antioche et Polycarpe."],
[8,"Qui est le premier messager de l’âge de Smyrne ?","Irénée",["Colomban","Saint Martin","Athanase d’Alexandrie"],"L’âge de Smyrne va de l’an 170 à l’an 312. Irénée est le père de cet âge."],
[9,"Quel animal sort pour l’âge de Smyrne ?","Le veau",["Le lion","L’aigle","L’animal à la face d’homme"],"Le veau sort pour le sacrifice : dans cet âge, des chrétiens sont mis à mort."],
[11,"Par quel homme les 66 livres de la Bible nous sont-ils connus ?","Eusèbe",["John Wesley","Martin Luther","Irénée"],"Ce n’est ni Paul, ni Wesley, ni Luther, ni Branham, mais Eusèbe, en vertu d’un ministère divin."],
[12,"Qui est le messager le plus remarquable de l’âge de Thyatire ?","Colomban",["Wyclif","Jean Huss","Origène d’Alexandrie"],"Thyatire va de l’an 606 à l’an 1520. Wyclif et Jean Huss y sont aussi cités comme messagers."],
[13,"Combien d’années dure l’âge de Thyatire ?","914 ans",["230 ans","294 ans","1260 ans"],"Durant ces 914 ans, une seule étoile est sortie, mais elle a suscité des dizaines de messagers."],
[14,"Quel est l’âge de Martin Luther ?","L’âge de Sardes",["L’âge de Philadelphie","L’âge de Pergame","L’âge de Laodicée"],"Sardes va de l’an 1520 à l’an 1750. L’animal à la face d’homme sort pour cet âge."],
[15,"L’âge de Philadelphie, celui de John Wesley, est l’âge de quoi ?","De la sanctification",["De la justification","De la restitution","Du baptême du Saint-Esprit"],"Philadelphie va de l’an 1750 à l’an 1906. C’est aussi le début des manifestations spirituelles."],
[16,"Avec qui commence l’âge de Laodicée, en 1906 ?","William Seymour",["William Branham","John Wesley","Georges Whitefield"],"Laodicée a commencé en 1906 avec William Seymour. C’est l’âge du quatrième animal, l’aigle."],
[24,"Que sont les sept tonnerres ?","La voix de Dieu",["Sept fléaux","Sept nations","Sept anges déchus"],"Ils sont la voix de Dieu expliquant les sept sceaux (Exode 19:16 ; Jean 12:28-29)."]
]},
{n:5,titre:"L’accomplissement de Matthieu 25:6",q:[
[2,"En quelle année John Wesley a-t-il reçu la véritable conversion ?","En 1738",["En 1725","En 1737","En 1750"],"Diacre en 1725, il ne reçut la véritable conversion que le 24 mai 1738."],
[19,"Dans Matthieu 25:6, quelle expression est entièrement juste ?","« Il se fit un Cri »",["« On cria »","« Une trompette sonna »","« Quelqu’un appela »"],"Ce n’est pas « on cria », mais « il se fit un Cri »."],
[28,"Dans 1 Rois 19, qui Élie devait-il oindre avec Élisée ?","Hazaël et Jéhu",["Saül et David","Achab et Josaphat","Josias et Ézéchias"],"C’est un petit prophète inconnu qui a finalement oint Jéhu."]
]},
{n:6,titre:"Révélation sur Matthieu 25:6",q:[
[8,"Par quels pays bibliques l’Afrique est-elle symbolisée ?","L’Égypte, l’Éthiopie et la Libye",["La Syrie, Moab et Édom","La Grèce, la Perse et la Médie","L’Assyrie, Tyr et Sidon"],"Toutes ces prophéties se rapportent à l’Afrique."],
[6,"De qui Dieu s’est-il souvenu en visitant l’Afrique ?","Des arrière-petits-fils de Simon de Cyrène",["Des fils de Lévi","Des descendants de Corneille","Des fils de la veuve de Sarepta"],"Ceux qui n’ont jamais dominé reçoivent la grâce du Salut."],
[31,"Dans le sens religieux, que veut dire « révérend » ?","Qui est vénéré ou adoré",["Qui est envoyé","Qui est instruit","Qui est pardonné"],"C’est le sens donné à ce mot dans cette prédication."]
]},
{n:7,titre:"Comparaison entre Darby et Louis Segond",q:[
[15,"De quoi s’agit-il dans Apocalypse 1:20 ?","De sept lampes, donc d’un chandelier",["De sept chandeliers à sept branches","De sept trompettes","De sept colonnes"],"Sept chandeliers donneraient quarante-neuf lampes."],
[11,"Dans le mot « Esprit », quand la lettre « E » doit-elle être en majuscule ?","Lorsqu’il s’agit du Dieu Tout-Puissant",["Au début de chaque verset","Dans l’Ancien Testament seulement","Lorsqu’il s’agit d’un ange"],"Exemples cités : Genèse 1:2 ; 1 Samuel 16:14 ; Ésaïe 61:1."],
[50,"En quelle année eut lieu une révision complète de la King James ?","En 1881",["En 1611","En 1750","En 1906"],"Une révision complète eut lieu en 1881."]
]},
{n:8,titre:"La réunion œcuménique",q:[
[0,"À quelle date cette prédication a-t-elle été prêchée ?","Le 12 janvier 2003",["Le 18 août 2002","Le 10 août 2003","Le 24 avril 2005"],"Elle fut prêchée à Locodjro, trois jours après l’événement du 09 janvier 2003."],
[2,"Contre quel lieu avait-il vu en révélation des tonnerres et des éclairs ?","Le palais des sports",["Le palais royal","La cathédrale","Le port"],"Des tonnerres, des éclairs de colère contre le palais des sports."],
[26,"Au temps de quel homme cette génération est-elle comparée ?","Noé",["Abraham","Samuel","Josué"],"Comme il en était au temps de Noé, il en sera de même."]
]},
{n:9,titre:"Le ministère de la femme",q:[
[13,"Quel passage de Paul est cité sur la femme dans les assemblées ?","1 Corinthiens 14:34",["Romains 8:28","Galates 5:22","Philippiens 4:13"],"Le verset renvoie lui-même à la loi."],
[30,"Selon Actes 2:16, quelle prophétie a été accomplie ?","Joël 2:28",["Amos 3:7","Osée 12:14","Zacharie 14:7"],"« Lisez Actes 2:16 et vous verrez »."],
[51,"Dans la deuxième vision, que sont les Nuées qui portent la Parole ?","Les saints anges",["Les nations","Les prophètes morts","Les épreuves"],"Comme au temps de Moïse dans le désert."]
]},
{n:10,titre:"Révélation sur les fils du diable",q:[
[28,"Avec quel passage de l’Apocalypse les quatre Évangiles s’accordent-ils ?","Apocalypse 4:7",["Apocalypse 1:20","Apocalypse 10:7","Apocalypse 22:18"],"Apocalypse 4:7 parle des quatre animaux."],
[40,"Par rapport à la télévision, comment l’internet est-il décrit ?","Dix fois plus mauvais",["Deux fois plus utile","Aussi mauvais","Moins dangereux"],"« Si la télévision est mauvaise, sachez que l’internet est dix fois plus mauvais »."],
[0,"À quelle date cette prédication a-t-elle été prêchée ?","Le 23 février 2003",["Le 12 janvier 2003","Le 4 mai 2003","Le 16 novembre 2003"],"Le dimanche matin 23 février 2003 à Locodjro."]
]},
{n:11,titre:"Parle maintenant !",q:[
[2,"Quand est-il allé à l’église pour la toute première fois ?","Après les deux visions",["Dès son enfance","Avant les visions","Après son mariage"],"C’est après ces deux visions qu’il y est allé."],
[8,"Dans quel chapitre de la Genèse est-il parlé de la beauté de Rebecca ?","Genèse 24",["Genèse 12","Genèse 29","Genèse 37"],"Sarah : Genèse 12:11 ; Rebecca : Genèse 24:16 ; Rachel : Genèse 29:17."],
[8,"Quelle femme est citée avec 1 Samuel 25:3 ?","Abigaïl",["Tamar","Rachel","Anne"],"Tamar est citée avec 2 Samuel 14:27."],
[2,"Où a-t-il été transporté en vision le lendemain du 24 avril 1993 ?","Dans un pays tout désert",["Sur une haute montagne","Au bord d’un fleuve","Dans une grande ville"],"C’est là qu’il reçut commission de prêcher le jugement."],
[2,"Quelle commission a-t-il reçue dans le pays désert ?","Prêcher le jugement",["Bâtir un temple","Traduire la Bible","Former des pasteurs"],"Il a reçu commission de prêcher le jugement."],
[3,"Qui Dieu va-t-il choisir pour parler à toute la terre, au commencement de l’Église ?","Saul de Tarse",["Barnabas","Étienne","Matthias"],"Un persécuteur des chrétiens, alors que les apôtres étaient remplis du Saint-Esprit."],
[5,"Selon ce chapitre, qu’est-ce qu’un zoo pour un pays ?","Un péché",["Une richesse","Un refuge","Un honneur"],"Un parc, d’accord, mais un zoo est un péché."],
[5,"Que faut-il faire des animaux en cage ?","Les libérer",["Les vendre","Les soigner","Les offrir"],"« Libérez ces animaux sinon c’est la malédiction sur vous. »"],
[8,"Selon la Bible, quelle est la marque de la beauté ?","Le visage",["La taille","La parure","La voix"],"Il cite Rebecca, Sarah, Rachel, Abigaïl et Tamar."],
[8,"Quelle femme est citée avec Genèse 29:17 ?","Rachel",["Sarah","Rebecca","Tamar"],"Le cas de Rachel est dans Genèse 29:17."],
[11,"Après Ésaïe, en quelle personne un autre Ésaïe est-il venu ?","Jérémie",["Daniel","Ézéchiel","Malachie"],"Israël a mis Ésaïe à mort, mais un autre est venu en la personne de Jérémie."],
[14,"Avec quoi tout homme meurt-il, selon ce chapitre ?","Une couronne et une inscription",["Un livre et un sceau","Une lampe et de l’huile","Un manteau et un bâton"],"L’inscription dit ce qui a triomphé de sa vie."],
[15,"« Dieu est amour », mais Il est aussi…","Le Dieu de justice et de jugement",["Le Dieu du silence et de l’oubli","Le Dieu des rois et des armées","Le Dieu des sages et des savants"],"Dieu est amour mais Il est aussi le Dieu de justice et de jugement."],
[15,"De quel côté l’arbre tombe-t-il ?","Du côté où il penche",["Du côté du vent","Du côté du soleil","Du côté de ses racines"],"« L’arbre tombe du côté où il penche ! »"]
]},
{n:12,titre:"L’Église et l’État",q:[
[1,"Quel roi éleva une haute statue au jour de Daniel ?","Nebucadnetsar",["Darius","Cyrus","Belshatsar"],"Il tint conseil avec tous ses devins."],
[13,"Quel chapitre de Romains est cité à propos de l’autorité dans cette prédication ?","Romains 13",["Romains 5","Romains 8","Romains 11"],"Il est question des chrétiens persécutés qui connaissaient bien Romains 13."],
[28,"Avec Matthieu 25:6, quel autre verset annonce cette mission ?","Apocalypse 12:14",["Apocalypse 3:20","Apocalypse 17:9","Apocalypse 21:1"],"Ces deux versets disent qu’un Africain sera à l’œuvre pour cette mission."]
]},
{n:13,titre:"Prédication sur l’islam",q:[
[32,"Dans la vision du 24 avril 1993, que paraît-il dans le ciel couvert de ténèbres ?","Une étoile",["Un arc-en-ciel","Une couronne","Un livre"],"Les ténèbres recouvraient toute la terre et une étoile parut dans le ciel."],
[54,"Au temps du Seigneur Jésus, quelle déclaration était le sommet de toutes les révélations ?","Celle de Pierre",["Celle de Thomas","Celle de Pilate","Celle de Nicodème"],"Elle était le roc de la révélation en ce temps-là."],
[9,"Qu’est-ce que la Torah ?","Les cinq livres de Moïse",["Les douze petits prophètes","Les Psaumes de David","Les livres des Rois"],"« La Torah, les cinq livres de Moïse »."]
]},
{n:14,titre:"Le baptême du Saint-Esprit",q:[
[3,"Que représentent les douze paniers recueillis à la multiplication des pains ?","Les douze tribus d’Israël",["Les douze apôtres","Les douze mois","Les douze portes"],"Et les sept corbeilles sont les sept âges de l’Église des nations."],
[4,"Que ne devance pas le Saint-Esprit ?","La Parole",["La prière","Le jeûne","Le baptême d’eau"],"Il est Dieu et ne peut venir que sur la Parole, comme chez Corneille."],
[34,"À quel niveau les enfants de Dieu reçoivent-ils l’Esprit ?","Au niveau de l’âme",["Au niveau du corps","Au niveau de la pensée","Au niveau des émotions"],"Ils avaient reçu la révélation dans leur cœur par la foi."]
]},
{n:15,titre:"Ce que Dieu attend de nous",q:[
[6,"Dans 2 Rois 22, quel roi envoie s’enquérir de la Parole auprès du prophète ?","Josias",["Achab","Saül","Roboam"],"Il envoie le sacrificateur Hilkija et le scribe."],
[7,"À qui un chrétien est-il comparé ?","À un soldat",["À un marchand","À un laboureur","À un voyageur"],"Un soldat appelé à mourir un jour pour sa patrie, s’il y a lieu."],
[13,"Selon Jean 6:28 à 29, quelle est l’œuvre de Dieu ?","Reconnaître celui qu’Il a envoyé",["Bâtir des temples","Jeûner quarante jours","Étudier les langues"],"Le reconnaître et l’écouter."]
]},
{n:16,titre:"Appel à l’évangélisation",q:[
[24,"De quelle parabole celle des talents est-elle la suite ?","Celle des dix vierges",["Celle du semeur","Celle du fils prodigue","Celle du bon Samaritain"],"Matthieu 25:14 à 30 suit la parabole des dix vierges."],
[25,"Quel passage nous oblige à avertir le méchant ?","Ézéchiel 33:1 à 9",["Ésaïe 53:1 à 9","Jérémie 1:5 à 9","Osée 6:1 à 3"],"Nous devons obligatoirement répandre cette vérité."],
[36,"Quel instrument nos pères apostoliques ont-ils sonné ?","La trompette",["La cloche","Le tambour","La harpe"],"Et chacun de nous est appelé à faire de même."]
]},
{n:17,titre:"La confession publique",q:[
[7,"Que doit-on faire avant de se confesser ?","Enlever sa veste",["Se laver les mains","S’agenouiller une heure","Allumer une lampe"],"On enlève sa veste, on ne se confesse pas avec le sourire, et on évite les détails sauf si l’assemblée les demande."],
[9,"Quand plusieurs personnes se confessent, combien de prières y a-t-il ?","Une seule prière pour tous",["Une prière par personne","Une prière par péché","Aucune prière"],"Chacun se confesse l’un après l’autre, puis il y a une seule prière pour tous."],
[10,"Celui qui n’a pas payé la dîme peut se confesser quand ?","Après l’avoir remboursée",["Immédiatement","Après sept jours de jeûne","À la fin de l’année"],"Il ne se confesse qu’après avoir remboursé."],
[12,"À quel concile la confession auriculaire a-t-elle été imposée, en 1215 ?","Au concile de Latran",["Au concile de Nicée","Au concile de Jérusalem","Au concile de Chalcédoine"],"Elle fut imposée au concile de Latran, puis devint un dogme absolu au concile de Trente."],
[16,"En Israël, au jeûne du Kippour, combien de temps durait la confession publique ?","Un quart de la journée",["Un quart d’heure","Toute la nuit","Trois jours"],"Le paragraphe renvoie à Néhémie 9:1 à 3."],
[21,"Quel homme est lapidé par tout le peuple dans Josué 7 ?","Acan",["Guéhazi","Coré","Nadab"],"Le péché d’Acan fut imputé à tout le peuple ; de même, le péché d’un membre est celui de tout le corps."],
[25,"Vers quel prophète le roi Ézéchias envoya-t-il ses serviteurs dans 2 Rois 19 ?","Ésaïe",["Jérémie","Élisée","Samuel"],"Il envoya Éliakim, Shebna et les anciens des sacrificateurs vers Ésaïe."],
[29,"Quel livre est lu à propos de celui qui cache sa transgression « comme Adam » ?","Le livre de Job",["Les Proverbes","Le livre d’Ésaïe","L’Ecclésiaste"],"Il s’agit de Job 31:33 à 34, puis du verset 40."]
]},
{n:18,titre:"Questions-réponses, première partie",q:[
[9,"Au temps d’Abraham, quelle cérémonie achevait le mariage ?","La dot",["Le baptême","Le repas du soir","La signature des anciens"],"Plus tard, les anciens de la ville faisaient partie des témoins."],
[9,"De quoi les anciens de la ville sont-ils le type ?","De la mairie",["Du tribunal","De l’armée","De l’école"],"Ils faisaient partie des témoins du mariage."],
[14,"Dans quelle épître Paul s’attaque-t-il aux légalistes ?","Galates",["Philémon","Tite","Philippiens"],"Il s’agit de Galates 4:9 à 10."]
]},
{n:19,titre:"Questions-réponses, deuxième et dernière partie",q:[
[30,"Dans 1 Corinthiens 11:15, que signifie d’abord le mot grec « Peribolaion » ?","Couverture",["Couronne","Bijou","Chevelure"],"D’abord couverture, puis voile."],
[59,"Dans Matthieu 17, qui apparaît avec Moïse ?","Élie",["Abraham","David","Daniel"],"Nous voyons Moïse et Élie qui apparaissent."],
[76,"Dans Apocalypse 22:17, qui est l’Esprit qui dit avec l’Épouse : « Viens » ?","L’Esprit d’Élie",["L’Esprit de Salomon","L’Esprit de Josué","L’Esprit de Daniel"],"« C’est l’Esprit d’Élie »."]
]},
{n:20,titre:"Le transfert des esprits",q:[
[14,"En voulant représenter le Seigneur Jésus-Christ, qui représentera-t-on en réalité ?","Judas",["Barabbas","Pilate","Pierre"],"C’est pourquoi on ne place pas ces représentations dans sa maison."],
[16,"Selon Marc 16, comment le Seigneur apparut-il à deux d’entre eux allant aux champs ?","Sous une autre forme",["Dans un songe","Sur les eaux","Dans le temple"],"« Il apparut sous une autre forme »."],
[2,"Quel livre de la Bible est cité pour montrer le danger de s’allier à certaines personnes ?","2 Chroniques",["Ruth","Esdras","Néhémie"],"Trois passages sont donnés : 2 Chroniques 18, 19:1 à 3 et 20:35 à 37."]
]},
{n:21,titre:"La prédestination",q:[
[1,"Quel verset est cité pour dire que nous étions déjà là avant la création ?","Éphésiens 1:4",["Jean 3:16","Romains 6:23","Hébreux 11:1"],"Nos corps furent créés le jour où Dieu créa Adam, mais nous étions là avant, selon Éphésiens 1:4."],
[1,"Avec combien d’éléments Dieu créa-t-il notre corps ?","Dix-huit",["Sept","Douze","Vingt-quatre"],"Eau, potassium, magnésium, fer… Dieu prit dix-huit éléments."],
[12,"Quel verset dit que « ceux qui étaient destinés à la Vie éternelle crurent » ?","Actes 13:48",["Actes 2:38","Actes 19:19","Romains 10:17"],"Actes 13:48 revient plusieurs fois dans cette prédication."],
[19,"Qu’est-ce que le Message d’un prophète pour les élus de sa génération ?","Le registre de leurs noms",["Leur bouclier","Leur héritage","Leur lampe"],"Le Message est le registre des noms des élus ; la mort du prophète vient après l’appel du dernier élu de son lot."],
[20,"Dans l’exemple du concours, combien de places y a-t-il pour deux cents candidats ?","Dix",["Vingt","Cinquante","Une seule"],"Ce n’est pas parce que cent quatre-vingt-dix seront éliminés qu’on ne va pas composer : « composez avec foi »."],
[21,"Quelles filles des nations sont devenues des juives, ancêtres du Seigneur ?","Ruth et Rahab",["Orpah et Vashti","Agar et Kétura","Esther et Anne"],"Elles sont citées pour montrer que ce qui est impossible aux hommes est possible à Dieu."]
]},
{n:22,titre:"L’expérience du Jourdain",q:[
[6,"Par qui Naaman apprend-il où trouver sa guérison ?","Une petite fille",["Un prophète de Baal","Le roi d’Israël","Un ancien soldat"],"C’est par le canal d’une petite fille qu’il se rend en Israël auprès d’Élisée (2 Rois 5)."],
[6,"De quoi Naaman veut-il être guéri ?","De la lèpre",["De la cécité","De la paralysie","De la fièvre"],"Il vient chercher la guérison de sa lèpre auprès d’Élisée."],
[11,"Combien de fois Naaman doit-il se plonger dans le Jourdain ?","Sept fois",["Trois fois","Une seule fois","Douze fois"],"« Va et plonge-toi sept fois dans le Jourdain et tu seras pur »."],
[11,"Comment Élisée transmet-il sa réponse à Naaman ?","Par un messager",["Par une lettre au roi","En sortant à sa rencontre","Par un songe"],"Élisée envoya un messager, et Naaman se mit en colère."],
[12,"À quelles rivières de Syrie Naaman compare-t-il le Jourdain ?","Le Parpar et l’Abana",["Le Tigre et l’Euphrate","Le Nil et le Kebar","Le Kison et le Jabbok"],"Naaman trouvait les rivières de Syrie meilleures que l’eau du Jourdain."]
]},
{n:23,titre:"La révélation sur le péché originel",q:[
[2,"Dans l’expression prophétique, que symbolise un arbre ?","Une personne",["Une nation","Une année","Une prière"],"C’est la clé pour comprendre les arbres du jardin."],
[8,"De loin, qu’est-ce que Moïse a pu décrire du fleuve d’Apocalypse 22:1 ?","Ses quatre branches",["Sa source","Ses douze fruits","Sa couleur"],"Moïse s’est tenu très loin."],
[25,"Comment Dieu révéla-t-il à Abel ce qu’il devait offrir ?","Dans une vision",["Par Adam","Par un livre","Par un songe de Caïn"],"Plus de 2000 ans avant que Moïse n’écrive Deutéronome 12:6."]
]},
{n:24,titre:"Révélation sur l’arbre de Vie",q:[
[9,"Que représentent les douze fruits de l’arbre de Vie ?","Les douze apôtres",["Les douze tribus d’Israël","Les douze mois de l’année","Les douze portes de la ville"],"L’arbre est le Seigneur Jésus-Christ, et ses douze fruits sont les douze apôtres."],
[7,"Sur quelle île Jean s’approche-t-il de l’arbre ?","Patmos",["Chypre","Malte","Crète"],"Jean s’avance non avec le sang des taureaux et des boucs, mais avec le sang du Seigneur Jésus."],
[11,"À quoi correspond Éden ?","Au lieu très saint",["Au parvis extérieur","À l’autel d’airain","Au mont Sinaï"],"Les quatre branches étaient le parvis intérieur, tandis qu’Éden était le lieu très saint."],
[14,"À quel Évangile correspond la rivière Pishon ?","Matthieu",["Marc","Luc","Jean"],"Pishon entoure le pays de Havila, où il y a de l’or : c’est Matthieu, le lion."],
[14,"À quel Évangile correspond la rivière Guihon ?","Marc",["Matthieu","Luc","Jean"],"Guihon entoure le pays de Cush, l’Éthiopie."],
[15,"À quel Évangile correspond la rivière Hiddékel ?","Luc",["Matthieu","Marc","Jean"],"Hiddékel coule vers Assur ; c’est l’aspect de l’homme."],
[15,"À quoi correspond l’Euphrate ?","À l’Évangile de Jean et à l’Apocalypse",["À l’Évangile de Marc","Au livre des Actes","Au livre de la Genèse"],"De la quatrième rivière, le texte ne dit rien d’autre que son nom."]
]},
{n:25,titre:"Pourquoi dix vierges dans Matthieu 25:6 ?",q:[
[12,"Selon 2 Corinthiens 11:2, à combien de jeunes filles vierges Paul compare-t-il l’Église ?","Une seule",["Deux","Cinq","Dix"],"Jusqu’à minuit, l’Église fut identifiée à une seule jeune fille."],
[16,"À quel âge le Seigneur Jésus-Christ a-t-il commencé son ministère ?","Trente ans",["Douze ans","Vingt ans","Trente-trois ans"],"Il aurait pu commencer dès douze ans, mais il a attendu dix-huit ans : Dieu ne fait rien sans patience."],
[20,"Que disent les fils des prophètes de Jéricho en voyant Élisée ?","L’Esprit d’Élie repose sur lui",["Il a perdu son maître","Le Jourdain lui obéit","Un feu l’accompagne"],"Ils allèrent à sa rencontre et se prosternèrent devant lui."],
[24,"De quoi cinq est-il le chiffre ?","De la grâce",["De la loi","Du jugement","De la perfection"],"Il est comparé aux cinq lettres de Josué et aux cinq lettres de Hégaï."],
[24,"Pourquoi y avait-il douze jeunes filles vierges pour Josué ?","À cause des douze tribus d’Israël",["À cause des douze apôtres","À cause des douze mois","À cause des douze portes"],"Le nombre douze était par rapport aux douze tribus."],
[25,"Comment les dix vierges sont-elles réparties ?","En deux bandes de cinq",["En dix assemblées","En cinq bandes de deux","En une seule bande"],"Cinq vierges par bande, comme le montre Cantique des cantiques 6:13."]
]},
{n:26,titre:"Dieu a-t-Il réellement dit ?",q:[
[1,"Qui prêcha à Ève le commandement de Genèse 2:16 et 17 ?","Adam",["Un ange","Abel","Dieu Lui-même"],"Ève n’était pas là quand Dieu commanda à Adam."],
[4,"Selon Genèse 2:17, qu’arriverait-il au jour où Adam mangerait du fruit ?","Il mourrait certainement",["Il serait endormi","Il perdrait la parole","Il quitterait sa femme"],"« Au jour où tu en mangeras, tu mourras certainement »."],
[15,"Vers qui le Saint-Esprit a-t-il conduit Corneille ?","Vers Pierre",["Vers Paul","Vers Philippe","Vers Étienne"],"Pierre avait les clés du Royaume des Cieux."]
]},
{n:27,titre:"Le passage des fils du diable au travers du déluge",q:[
[18,"Pourquoi les belles-filles de Noé entrèrent-elles dans l’arche ?","Parce qu’elles crurent en Noé",["Parce que leurs maris les forcèrent","Par peur de la pluie","Par ordre du roi"],"Elles étaient de Dieu et crurent en Noé."],
[18,"Qui, selon Genèse 19:14, ne crurent pas en Lot ?","Ses gendres",["Ses filles","Ses serviteurs","Ses frères"],"À la différence des belles-filles de Noé."],
[26,"Combien de femmes a-t-il fallu à Jacob ?","Quatre",["Deux","Trois","Sept"],"Et Dieu dirigea les semences."]
]},
{n:28,titre:"Révélation contre théologie",q:[
[22,"Qui sont les sept anges, d’après la révélation donnée ici ?","Les sept sacrificateurs de Josué 6",["Les sept fils de Scéva","Les sept diacres d’Actes 6","Les sept frères de David"],"« Les sept anges sont les sept sacrificateurs de Josué 6 »."],
[19,"Selon Lévitique 8, qui a consacré la sacrificature en son temps ?","Moïse",["Josué","Samuel","Le peuple"],"C’est Moïse qui l’a choisie et consacrée."],
[25,"Qui Dieu suscita-t-Il après Moïse ?","Josué",["Caleb","Éléazar","Samuel"],"Un prophète messager, et non l’un des sacrificateurs."]
]},
{n:29,titre:"Les voix de discorde",q:[
[14,"Dans la vision, par qui les assemblées du temps du soir étaient-elles représentées ?","Une métisse",["Une reine","Une vieille femme","Deux jeunes filles"],"L’une des femmes du camion était métisse."],
[10,"Qui est le septième ange céleste d’Apocalypse 10:7 ?","L’Esprit d’Élie",["L’Esprit de Moïse","L’Esprit de Jonas","L’Esprit de David"],"C’est aussi l’Esprit d’Hénoc, l’Esprit de l’enlèvement."],
[21,"Selon 2 Rois 2, qu’est-ce qu’Élie avait jeté sur Élisée ?","Le manteau",["L’huile","La verge","La ceinture"],"Le jour du départ d’Élie, Élisée était à côté de lui."]
]},
{n:30,titre:"La langue inconnue",q:[
[13,"Dans quel sceau la vision du 24 avril 1993 est-elle contenue ?","Le septième",["Le premier","Le quatrième","Le cinquième"],"Il s’agit d’Apocalypse 8:1."],
[24,"Quel lieu a tous ses éléments importants dans la vision de 1993 ?","Le Sabino Canyon",["Le mont Carmel","Le fleuve Ohio","Le mont Sion"],"Pour que même un enfant comprenne que c’est le même Esprit d’Élie."],
[32,"Quel livre Moïse révéla-t-il par cette expérience ?","La Genèse",["Les Nombres","Job","Les Juges"],"Au commencement, Moïse expérimenta cela."]
]},
{n:31,titre:"Vision de Daniel sur la fin des temps",q:[
[2,"À quel chapitre de l’Apocalypse Daniel 12 est-il comparable ?","Apocalypse 12",["Apocalypse 2","Apocalypse 18","Apocalypse 21"],"Comme Zacharie 6 et Apocalypse 6."],
[10,"Que signifie ici le nom Philippe ?","Celui qui chevauche",["Celui qui écrit","Celui qui garde","Celui qui sème"],"Et Daniel signifie « celui qui juge pour Dieu »."],
[6,"À quel temps se passe Daniel 12:4 ?","Au temps du soir",["À minuit","Au chant du coq","Au matin"],"Dieu dit à Daniel : cache et scelle le livre."]
]},
{n:32,titre:"Purifiés, blanchis et affinés",q:[
[4,"Quel verset dit que les élus seront « purifiés et blanchis et affinés » ?","Daniel 12:10",["Daniel 7:9","Malachie 3:3","Zacharie 13:9"],"Ces trois mots donnent son titre à la prédication."],
[8,"Que signifie « purifiés » dans Daniel 12:10 ?","Séparés pour être justifiés",["Lavés par l’eau de pluie","Instruits dans la loi","Éprouvés par la faim"],"Il s’agit d’esprits mauvais dont il faut être séparé."],
[1,"Quel roi institua une fête selon 1 Rois 12:32 ?","Jéroboam",["Salomon","Asa","Josaphat"],"Le paragraphe y rattache l’origine du 15 août."]
]},
{n:33,titre:"Révélation sur le livre d’Esther",q:[
[8,"De quoi Naomi est-elle le type ?","De l’Église au temps des apôtres",["De la vierge folle","De l’Église de Laodicée","De la reine du midi"],"Son mari est un type des apôtres, et ses fils représentent les sept messagers."],
[8,"Dans le livre de Ruth, qui est la vierge folle ?","Orpah",["Ruth","Naomi","Rahab"],"Ruth est la vierge sage et Orpah la vierge folle."],
[10,"Qui est Mémucan ?","Le septième ange, l’Esprit d’Élie",["Le premier eunuque terrestre","Le père d’Esther","Un général de Vasthi"],"Mémucan promulgue l’édit qui est le Cri de minuit."],
[12,"Quel est le rang de l’eunuque Hégaï ?","Le huitième",["Le premier","Le septième","Le douzième"],"Après le septième eunuque, Hégaï, un huitième, entre en scène et émet un édit."],
[16,"Combien de temps devait durer la purification d’Esther ?","Douze mois",["Sept jours","Quarante jours","Trois ans"],"Avec l’huile de myrrhe, les aromates et les parfums ; c’est un type de Daniel 12:10."]
]},
{n:34,titre:"De quel baptême avez-vous donc été baptisé ?",q:[
[33,"Quel récit est un symbole du baptême de la restitution ?","Naaman au Jourdain",["Jonas dans le poisson","Moïse dans la corbeille","Pierre sur les eaux"],"Dans 2 Rois 5:10, il devait se laver sept fois."],
[11,"Quel passage est cité pour reprendre le baptême au Nom du Seigneur Jésus-Christ ?","Actes 19:1 à 7",["Actes 1:1 à 8","Actes 7:54 à 60","Actes 27:1 à 8"],"Ce sont les disciples de Jean rebaptisés par Paul."],
[32,"Sur quel mont Dieu montra-t-il Canaan à Moïse ?","Le mont Nébo",["Le mont Carmel","Le mont Thabor","Le mont Hermon"],"Mais Moïse ne vit pas le baptême d’eau à venir."]
]},
{n:35,titre:"Les quatre temps prophétiques de Marc 13:35",q:[
[2,"Quel prophète est le seul à avoir la notion des temps ?","Daniel",["Ézéchiel","Ésaïe","Jérémie"],"« C’est seul l’Esprit de Daniel qui a la notion des temps », de la Genèse à l’Apocalypse."],
[10,"Quels sont, dans l’ordre, les quatre temps de Marc 13:35 ?","Soir, minuit, chant du coq, matin",["Matin, midi, soir, minuit","Minuit, soir, matin, chant du coq","Aube, midi, soir, nuit"],"Le Maître viendra le soir, ou à minuit, ou au chant du coq, ou au matin."],
[13,"Quel continent correspond au temps de minuit ?","L’Afrique",["L’Amérique","L’Europe","L’Asie"],"Le temps du soir est en Amérique avec William Branham, minuit en Afrique avec Kacou Philippe."],
[6,"À quel moment l’enlèvement aura-t-il lieu ?","Au matin",["Au soir","À minuit","À midi"],"Au matin, au temps de la visitation de l’Asie et des nations arabes."],
[27,"Quelle région correspond au chant du coq ?","Le Maghreb",["L’Europe","L’Amérique latine","L’Océanie"],"Soir : Amérique ; minuit : Afrique ; chant du coq : Maghreb ; matin : Asie et nations arabes."],
[20,"Quel passage dit que la femme vertueuse se lève quand il fait encore nuit ?","Proverbes 31:15",["Cantique 2:7","Ruth 3:14","Esther 2:15"],"Au chant du coq, les vierges sages se lèvent tandis que les folles se réveillent."]
]},
{n:36,titre:"Les visions du fleuve Kebar et de Patmos",q:[
[5,"Qui fut « en esprit » comme Jean et vit ce que Moïse avait vu dans Exode 19 ?","Ézéchiel",["Jérémie","Amos","Samuel"],"C’est la vision du fleuve Kebar."],
[35,"Dans Daniel 8:13, qui est le premier saint ?","Gabriel",["Micaël","Élie","Moïse"],"Et le deuxième est Daniel."],
[18,"Dans Daniel 10:5 à 6, à quelle pierre le corps est-il comparé ?","La chrysolithe",["Le saphir","L’onyx","Le jaspe"],"À minuit, le corps est comme la chrysolithe et l’Église est formée."]
]},
{n:37,titre:"Interprétation d’un songe",q:[
[2,"Que doit faire en premier celui qui a vu un songe ?","Plaider auprès de Dieu pour l’interprétation",["Le raconter partout","L’écrire et l’oublier","Attendre un second songe"],"Comme on le voit dans Zacharie 4."],
[3,"Vers quelle heure se passent les événements du songe ?","Aux environs de 18 heures",["À midi","À minuit","À l’aube"],"Cela révèle les temps du soir."],
[10,"Au milieu d’eux, comme quoi serons-nous ?","Comme des agneaux",["Comme des lions","Comme des aigles","Comme des colombes"],"Car dans la vision, c’est l’Agneau qui est descendu."]
]},
{n:38,titre:"Les principes de la guérison divine",q:[
[1,"À quel moment du culte placer les témoignages ?","Entre la confession publique et la louange",["Après la prière finale","Avant la prière d’introduction","Pendant la prédication"],"Il faut prévenir le diacre avant le culte et être très bref."],
[3,"Quel passage est cité à propos de la dîme ?","Malachie 3:8 à 10",["Genèse 14:20","Deutéronome 14:22","Aggée 1:6"],"Selon Malachie 3:8 à 10, celui qui manque à la dîme est un voleur."],
[7,"Au Jourdain, que devient Jean-Baptiste ?","Le souverain sacrificateur",["Le roi d’Israël","L’Agneau du sacrifice","Le premier apôtre"],"Dieu devint Agneau, et Jean-Baptiste, souverain sacrificateur, le lava et le présenta."],
[10,"Qu’est-ce qui guérit et qu’est-ce qui bénit ?","La Parole",["Le jeûne","L’offrande","L’imposition des mains"],"Les bénédictions et les guérisons confirment le prophète et son Message."],
[12,"En combien de temps un Message doit-il commencer à s’étendre hors du pays du messager ?","Trois ans et demi",["Un an","Sept ans","Quarante ans"],"Le passage s’appuie sur Apocalypse 12:14."],
[18,"Que sont les miracles par rapport à la Parole ?","Des appâts pour attirer vers elle",["Un remplacement de la Parole","Une preuve de richesse","Un signe pour les seuls prophètes"],"Au commencement était la Parole ; les miracles sont des dons et des appâts pour y attirer l’humanité."]
]},
{n:39,titre:"La papauté branhamiste selon Daniel 11",q:[
[5,"De quelle vision Daniel 11 et 12 sont-ils le prolongement ?","Celle du fleuve Hiddékel",["Celle du fleuve Kebar","Celle de l’île de Patmos","Celle du buisson ardent"],"Et le Midi est au centre des instructions de l’ange."],
[31,"Qui sont les deux colombes de la vision, selon cette prédication ?","Élie et Moïse",["Paul et Silas","Josué et Caleb","Pierre et Jean"],"On retrouve les deux témoins dans Daniel 12:5."],
[41,"Quel passage est la suite et fin de la vision du 24 avril 1993 ?","Genèse 28:12 à 17",["Genèse 6:13 à 22","Exode 3:1 à 6","Josué 6:1 à 5"],"C’est la vision de l’échelle de Jacob."]
]},
{n:40,titre:"Le combat d’Armaguédon",q:[
[7,"Selon Apocalypse 11:8, comment est appelée spirituellement la place où leur Seigneur fut crucifié ?","Égypte",["Ninive","Galilée","Tyr"],"Le corps d’Élie et Moïse y sera étendu."],
[33,"Selon Apocalypse 19, que porte le Seigneur que personne ne connaît ?","Un Nom",["Un sceau","Un bâton","Un manteau"],"Car la révélation de la langue inconnue était encore scellée."],
[41,"Dans Matthieu 25:6, que dit le Cri ?","« Voici l’Époux »",["« Voici l’Agneau »","« Voici le Roi »","« Voici le jour »"],"Et il appelle à sortir à sa rencontre."]
]},
{n:41,titre:"Le mystère des quatre bêtes que tu as vues",q:[
[4,"À qui Dieu accorda-t-Il la vision interprétée dans Daniel 2 ?","À Nebucadnetsar",["À Cyrus","À Pharaon","À Assuérus"],"Daniel 2:35 en donne la fin."],
[9,"Pour quel temps est l’accomplissement des bêtes de Daniel 7 et de Daniel 8 ?","Le temps de la fin",["Le temps de Moïse","Le temps des juges","Le temps de Jérémie"],"La Bible l’affirme."],
[34,"Selon Daniel 7:23, qu’est-ce que la quatrième bête ?","Un quatrième royaume sur la terre",["Un quatrième prophète","Une quatrième mer","Un quatrième temple"],"Il sera différent de tous les royaumes."]
]},
{n:42,titre:"L’histoire confirme la révélation",q:[
[12,"En quelle langue fut écrit Daniel 2:4 à 7:28 ?","En araméen",["En hébreu","En grec","En latin"],"C’était la langue officielle d’Orient depuis le VIIIe siècle avant Jésus-Christ."],
[7,"Sur quoi le Seigneur a-t-il promis de bâtir son Église ?","Sur la révélation spirituelle",["Sur la tradition","Sur la force","Sur la connaissance des langues"],"Selon Matthieu 16:18 à 19."],
[3,"Dans ce sens, que signifie un signe ou un sceau dans la Bible ?","Un esprit",["Un royaume","Un jour","Un livre"],"Comme le signe mis sur Caïn."]
]},
{n:43,titre:"Le dévoilement de la séduction finale selon 1 Rois 19:11-13",q:[
[50,"Selon Genèse 7:16, qui ferma la porte de l’arche ?","L’Éternel",["Noé","Sem","Un ange"],"« L’Éternel ferma la porte de l’arche sur Noé »."],
[38,"Dans 2 Rois 1, que consuma le feu invoqué par Élie ?","Les cinquantaines du roi Achazia",["Le veau d’or","Les murs de Jéricho","Les champs de Moab"],"Quand Élie invoqua le feu, il consuma."],
[2,"Dans Deutéronome 34, que vit Moïse en vision ?","Canaan partagé entre les fils d’Israël",["La chute de Jéricho","Le temple de Salomon","La naissance de David"],"Israël était encore de l’autre côté du Jourdain."]
]},
{n:44,titre:"La sainte cène",q:[
[6,"Que ne doit pas contenir le pain de la sainte cène ?","Ni huile, ni sel",["Ni eau, ni farine","Ni blé, ni orge","Ni miel, ni lait"],"Le pain, tel qu’il est donné, ne doit contenir ni huile ni sel."],
[10,"Dans Lévitique 2, que représente l’huile ?","L’Esprit",["La théologie","La Parole","La prière"],"Huile : l’Esprit ; sel : nous-mêmes ; levure : la théologie."],
[10,"Dans Lévitique 2, que représente le sel ?","Nous-mêmes",["L’Esprit","La théologie","Les anges"],"C’est à nous d’assaisonner la Parole."],
[10,"Dans Lévitique 2, que représente la levure ?","La théologie",["La foi","L’Esprit","La joie"],"Il n’est pas question de levure de pâtisserie, mais de la théologie."],
[12,"Que représente l’encens de Lévitique 2:1 à 2 ?","La prière",["L’offrande d’argent","La louange des anges","Le jeûne"],"La sainte cène doit être faite avec des mains pures et avec la prière."],
[13,"De quel vin s’agit-il, selon la pensée exprimée ici ?","Du jus de raisin non fermenté",["Du vin fort bien fermenté","Du vin mêlé de myrrhe","Du vin de palme"],"Il précise ne pas en faire une doctrine, mais pense qu’il s’agit de vin doux."],
[23,"Par quoi commence le déroulement du culte ?","La prière d’introduction",["La prédication","Les offrandes","La louange"],"Viennent ensuite les confessions publiques, les prières et adorations, la louange, puis la prédication."]
]},
{n:45,titre:"La place des quatre ministères d’Éphésiens 4:11",q:[
[5,"De quoi Aaron est-il le type ?","Des quatre ministères d’Éphésiens 4:11",["Des rois d’Israël","Des sept étoiles","Des deux témoins"],"Ils correspondent à la sacrificature de l’Ancien Testament."],
[7,"De quoi les quatre ministères sont-ils les gardiens ?","Du Message de leur temps",["Des biens de l’Église","Des frontières","Des songes du peuple"],"Ils en sont les gardiens."],
[28,"De qui le prophète messager vivant est-il la bouche ?","De Dieu",["Des apôtres","Du peuple","Des anciens"],"Et les quatre ministères sont la bouche du prophète messager."]
]},
{n:46,titre:"Préceptes sur la sacrificature",q:[
[3,"Que se passe-t-il chaque fois qu’un ange descend ?","La terre est illuminée",["La terre tremble","Il pleut","Les eaux se retirent"],"Selon Apocalypse 18:1 et la vision du 24 avril 1993."],
[14,"Selon 1 Samuel 2:21, qu’enfanta encore Anne ?","Trois fils et deux filles",["Un fils et une fille","Sept fils","Douze fils"],"Après la visite de l’Éternel."],
[16,"Que sont ici les « choses saintes » que l’on mange ?","Les dîmes et les offrandes",["Les fruits du jardin","Les herbes amères","Les épis des champs"],"Le passage est lu dans Lévitique 22."]
]},
{n:47,titre:"Philippe et l’eunuque éthiopien",q:[
[11,"Quel passage raconte l’histoire de Philippe et de l’eunuque ?","Actes 8:26 à 40",["Actes 2:1 à 13","Actes 10:1 à 48","Actes 16:16 à 34"],"En lisant ce passage, on doit voir la vision du 24 avril 1993 et ce ministère."],
[11,"Vers quelle direction, qui représente l’Afrique, Philippe va-t-il ?","Le midi",["Le nord","L’occident","L’orient"],"« Philippe va vers le midi qui est l’Afrique »."],
[15,"Que signifie le nom Daniel ?","Celui qui juge pour Dieu",["Celui qui crie à minuit","Le bien-aimé de Dieu","Le serviteur du roi"],"Tout est significatif pour un élu, même les noms."],
[16,"Qui sont les Samaritains, entre les Juifs et les nations ?","La race intermédiaire",["Le peuple élu","Les descendants d’Ésaü","Les fils de Lévi"],"C’est Philippe qui leur prêcha le Christ (Actes 8:4 à 5)."],
[18,"Où Philippe est-il trouvé après que l’Esprit l’a enlevé ?","À Azot",["À Césarée","À Joppé","À Damas"],"C’est ce que dit Actes 8:40."]
]},
{n:48,titre:"Seigneur, enseigne-nous à prier !",q:[
[4,"Où les disciples demandent-ils : « Seigneur, enseigne-nous à prier » ?","Luc 11:1",["Matthieu 6:9","Jean 17:1","Marc 11:24"],"Ils ajoutent : « comme aussi Jean l’a enseigné à ses disciples »."],
[25,"Que doit être la prière ?","Une inspiration",["Une récitation","Une répétition","Une formule secrète"],"D’où l’importance des chants de recueillement ou de la méditation des Psaumes avant de prier."],
[25,"Quelle femme de 1 Samuel 1 est donnée en exemple de prière vécue ?","Anne",["Débora","Sara","Abigaïl"],"Une prière ne monte à Dieu que si on la vit, comme Anne."],
[27,"En quoi consiste la première partie de la prière ?","Glorifier et élever Dieu",["Demander la guérison","Présenter ses besoins","Prier pour ses ennemis"],"On glorifie, magnifie et élève Dieu, avec aussi les Noms et attributs de l’heure."],
[27,"Quel verset parle de la prière de celui qui détourne son oreille de la loi ?","Proverbes 28:9",["Psaume 23:1","Jacques 5:16","Ésaïe 1:18"],"Sa prière même est une abomination, dit Proverbes 28:9."]
]},
{n:49,titre:"Épître à la Sulamithe",q:[
[6,"Que dit Salomon à son amie dans le Cantique 4:7 ?","Qu’il n’y a point de défaut en elle",["Qu’elle doit partir","Qu’elle est reine de Sheba","Qu’elle a oublié sa vigne"],"« Tu es toute belle, mon amie »."],
[15,"Dans le Cantique 5:2, elle dormait, mais qu’est-ce qui était réveillé ?","Son cœur",["Sa lampe","Sa maison","Sa sœur"],"« Je dormais, mais mon cœur était réveillé »."],
[31,"Où monte cette Sulamithe, comme Israël avec Moïse ?","Au désert",["À Jérusalem","Au Carmel","À Ninive"],"C’est le désert d’Apocalypse 12:14."]
]},
{n:50,titre:"L’ordre dans l’Église",q:[
[19,"Dans 2 Rois 9, qui Élisée envoie-t-il avec une fiole d’huile ?","Un des fils des prophètes",["Guéhazi","Naaman","Le roi Joram"],"Il l’envoie à Ramoth de Galaad."],
[49,"Par quel animal le prophète messager est-il symbolisé ?","L’aigle",["Le bélier","Le cheval","Le lion"],"« L’aigle qui est le prophète messager »."],
[44,"Qui a révélé à Pierre que Jésus est le Christ ?","Le Père qui est dans le Ciel",["Jean-Baptiste","Son frère André","Les Écritures seules"],"Ce ne sont pas la chair et le sang."]
]},
{n:51,titre:"Épître à l’Épouse de Christ",q:[
[5,"De qui Lot est-il un type ?","Des 144.000",["Des douze apôtres","Des dix vierges","Des soixante-dix anciens"],"Élie et Moïse viennent comme les deux anges de Genèse 19."],
[60,"Que veut dire aussi le mot « désert » ?","Solitude et isolement",["Richesse et repos","Guerre et victoire","Pluie et moisson"],"C’est un des sens du mot."],
[21,"Que signifie « impudique » ?","Qui manque de pudeur en acte et en parole",["Qui manque de courage","Qui manque de foi","Qui parle trop"],"La définition est donnée dans la prédication."]
]},
{n:52,titre:"Le combat de la pensée",q:[
[2,"Quel passage est lu pour parler du combat de la pensée ?","Matthieu 4:1 à 11",["Matthieu 13:1 à 9","Luc 15:11 à 32","Jean 3:1 à 8"],"C’est la tentation du Seigneur Jésus-Christ."],
[20,"Selon Luc 22:44, comme quoi devint sa sueur ?","Des grumeaux de sang",["De la rosée","De l’huile","Des larmes"],"Et un ange vint pour le fortifier."],
[30,"Avant 1993, qu’est-ce que le prophète n’avait jamais fait ?","Fréquenté une église ou lu la Bible",["Quitté son village","Fréquenté une école","Travaillé"],"C’est ce qu’il dit de sa vie avant la vision."]
]},
{n:53,titre:"Les sept dimensions",q:[
[12,"Selon Actes 2:30, qu’est-ce que David était aussi ?","Prophète",["Sacrificateur","Scribe","Juge"],"Un Frère cite la référence pendant la prédication."],
[16,"Combien de livres compte l’Ancien Testament ?","39",["27","24","66"],"C’est la bibliothèque de Dieu au temps de Jésus."],
[37,"Dans Luc 16:23, qui le riche voit-il de loin ?","Abraham, et Lazare dans son sein",["Moïse et Élie","David et Salomon","Noé et ses fils"],"Il lève ses yeux en hadès."]
]},
{n:54,titre:"Commentaires d’Ésaïe 30",q:[
[2,"Que signifie le baptême dans l’eau ?","Mort, ensevelissement et résurrection",["Foi, espérance et amour","Jeûne, prière et louange","Départ, voyage et arrivée"],"Une personne déjà ressuscitée n’a pas à être ensevelie de nouveau."],
[4,"Dans Matthieu 25:5, pourquoi les vierges s’assoupirent-elles ?","Parce que l’Époux tardait",["Parce qu’il pleuvait","Parce qu’elles avaient mangé","Parce que la porte était fermée"],"« Comme l’Époux tardait »."],
[20,"Selon Ésaïe 30:25, que se passe-t-il au jour du grand carnage ?","Les tours s’écroulent",["Les fleuves gèlent","Les étoiles se cachent","Les portes s’ouvrent"],"« Quand les tours s’écrouleront »."]
]},
{n:55,titre:"Séparation d’avec l’incrédulité",q:[
[2,"Dans 2 Chroniques 19:1-3, quel roi de Juda rentre en paix à Jérusalem ?","Josaphat",["Ozias","Manassé","Josias"],"« Josaphat, roi de Juda, s’en retourna dans sa maison, en paix »."],
[11,"Selon Apocalypse 1:18, quelles clés le Seigneur tient-Il ?","Celles de la mort et du hadès",["Celles du temple","Celles de Rome","Celles de la mer"],"« Je tiens les clés de la mort et du hadès »."],
[27,"Dans Exode 4, combien de signes Dieu donna-t-Il d’abord à Moïse ?","Deux",["Un","Trois","Dix"],"Moïse craignait qu’on ne le croie pas."]
]},
{n:56,titre:"Tu vaincras les images taillées plaquées d’or",q:[
[6,"Dans Genèse 31, de quelle femme aimée de Jacob est-il question ?","Rachel",["Léa","Bilha","Zilpa"],"« Celle que Jacob aimait »."],
[23,"Dans quel chapitre Josué emploie-t-il le « Ainsi dit le Seigneur » ?","Josué 24",["Josué 1","Josué 6","Josué 10"],"Après les combats, Canaan et l’arrêt du soleil."],
[12,"Quel fils mâle est sorti de Rachel ?","Joseph",["Juda","Lévi","Ruben"],"Elle mourut en route."]
]},
{n:57,titre:"L’autel de Actes 19:19",q:[
[54,"Avec 2 Chroniques 20:20, quel verset exprime la foi d’Israël ?","Osée 12:14",["Nahum 1:7","Joël 1:4","Aggée 2:9"],"« La foi d’Israël c’est Osée 12:14 et 2 Chroniques 20:20 »."],
[52,"Quand Moïse quitta le peuple dans Exode 32, qui n’avait pas le droit de le faire avancer ?","Aaron",["Josué","Hur","Caleb"],"Pas même d’un seul pas."],
[2,"Dans la vision, sur quoi l’Ange, l’Agneau et son âme ne formèrent-ils qu’un ?","Sur les eaux",["Sur la montagne","Dans une nuée de feu","Sur le sable"],"Comme Élie, Moïse et Jésus sur la montagne de la transfiguration."]
]},
{n:58,titre:"Le sens de la restitution",q:[
[14,"Qu’est-ce que l’Éternel donna à Job après sa prière pour ses amis ?","Le double de ce qu’il avait eu",["Une couronne d’or","Sept nouvelles maisons","Un royaume"],"Job 42:10 à 12."],
[19,"Comment est appelée la foi qui vient après avoir tout compris ?","Une foi intellectuelle",["Une foi parfaite","Une foi prophétique","Une foi cachée"],"C’est croire par l’intelligence, et non par la foi."],
[20,"Quelle est la foi parfaite ?","La foi prophétique",["La foi apostolique","La foi intellectuelle","La foi historique"],"Croire parce qu’on est vaincu par les arguments est une foi apostolique."]
]},
{n:59,titre:"Le sens de « Message de l’heure »",q:[
[69,"À quoi compare-t-on être sauvé hors du Message de son temps ?","Être sauvé hors de l’arche de Noé",["Traverser la mer à pied","Moissonner sans semer","Voyager sans lampe"],"« C’est comme si au temps de Noé… »"],
[7,"Pourquoi le Message de Noé était-il sans valeur pour Moïse ?","Parce que c’était une autre génération",["Parce qu’il était perdu","Parce qu’il était trop long","Parce qu’il était secret"],"Un autre mode de vie, une autre vision, une autre mission."],
[38,"Dans Actes 19, de qui étaient les disciples que Paul rencontra ?","De Jean-Baptiste",["De Gamaliel","De Barnabas","De Simon"],"Ils avaient un baptême de repentance."]
]},
{n:60,titre:"Le film du jugement dernier",q:[
[32,"Dans 1 Rois 22, de qui Michée est-il le fils ?","De Jimla",["De Schaphath","D’Amots","D’Hilkija"],"« Michée fils de Jimla »."],
[82,"Selon Matthieu 19:28, qui les pharisiens virent-ils à la place de Moïse ?","Les douze apôtres et Jésus",["Les sept anges","Abraham et Isaac","Les rois d’Israël"],"C’est la scène de leur jugement."],
[87,"Dans Jean 9:28, de qui les pharisiens se disent-ils disciples ?","De Moïse",["D’Élie","De David","D’Abraham"],"« Nous sommes disciples de Moïse »."]
]},
{n:61,titre:"Le mystère de l’infaillibilité",q:[
[6,"Que signifie le mot « ange » ?","Messager",["Gardien","Serviteur","Lumière"],"D’abord un ange céleste, puis un ange terrestre."],
[31,"De quelle femme de David sortira Salomon ?","Bathsheba",["Abigaïl","Mical","Akhinoam"],"D’entre toutes les femmes de David."],
[44,"Selon Romains 4, de quoi Abraham ne douta-t-il point ?","De la promesse qui lui avait été faite",["De la loi","De son neveu","De sa richesse"],"Malgré l’épisode d’Agar."]
]},
{n:62,titre:"Qui es-tu monsieur ?",q:[
[21,"Dans Luc 1:19, comment se nomme l’ange qui parle à Zacharie ?","Gabriel",["Micaël","Raphaël","Uriel"],"« Moi, je suis Gabriel, qui me tiens devant Dieu »."],
[8,"Où Paul est-il tombé quand la lumière resplendit ?","Sur le chemin de Damas",["Sur le chemin d’Emmaüs","Dans le temple","Sur la route de Gaza"],"Quand cette lumière resplendit, Paul est tombé."],
[0,"Quel jour de la semaine cette prédication a-t-elle été prêchée ?","Un mercredi soir",["Un dimanche matin","Un samedi soir","Un vendredi soir"],"Le mercredi soir 30 mai 2007 à Abobo."]
]},
{n:63,titre:"Moïse et l’Éthiopienne",q:[
[31,"La folie de qui fut révélée à cause de l’Éthiopienne de Moïse ?","D’Aaron et de Marie",["De Coré et Dathan","De Nadab et Abihu","De Jannès et Jambrès"],"Elle est allée vers Moïse."],
[32,"Pour voir quoi la reine de Sheba est-elle partie, selon la révélation ?","La grandeur de l’homme lui-même",["Les murs de la ville","Les navires","Le trône d’ivoire"],"Et non simplement la grandeur du règne de Salomon."],
[28,"De combien d’empires Daniel pouvait-il parler ?","Quatre",["Trois","Sept","Dix"],"Babylone, Mède et Perse, Grèce et Rome."]
]},
{n:64,titre:"Interprétation de deux visions",q:[
[2,"Quelle quantité d’or la reine de Sheba offre-t-elle à Salomon ?","Plus de trois tonnes",["Environ cent kilos","Une demi-tonne","Plus de vingt tonnes"],"Nul homme n’avait offert une si grande quantité d’or à Salomon."],
[8,"Combien de grands poissons apparaissent dans la première vision de la Sœur ?","Sept",["Trois","Cinq","Douze"],"Ils apparaissent et disparaissent l’un après l’autre, à différents endroits."],
[11,"Que représentent ces grands poissons ?","Les sept âges de l’Église et leurs messagers",["Les sept continents","Les sept sceaux","Les sept collines de Rome"],"Sept âges et sept messagers se manifestant à différents endroits de la terre."],
[12,"Dans la deuxième vision, sur quoi l’homme vêtu de blanc est-il assis ?","Un cheval blanc",["Un trône d’or","Un chameau","Un char de feu"],"Il est au sommet d’une très haute montagne, nue comme une pyramide."],
[14,"Que devient la très vieille femme quand il la touche ?","Une jeune fille extrêmement belle",["Une statue de sel","Une reine couronnée","Un aigle"],"Même ses vêtements furent transformés."]
]},
{n:65,titre:"Les clés qui tournent dans le ciel",q:[
[23,"Dans Daniel 7:13, avec quoi vient « quelqu’un comme un fils d’homme » ?","Les Nuées des Cieux",["Un cheval roux","Une armée de rois","Une arche"],"Il avança jusqu’à l’Ancien des jours."],
[26,"Quel numéro porte le Royaume qu’il reçoit ?","Le cinquième",["Le troisième","Le quatrième","Le septième"],"Il ne peut y avoir de royaume sans roi."],
[29,"Que peut signifier aussi le nom Philippe ?","Celui qui aime les chevaux",["Celui qui aime la mer","Celui qui bâtit","Celui qui veille"],"Ou « celui qui chevauche », c’est-à-dire cavalier."]
]},
{n:66,titre:"Refusant de progresser",q:[
[3,"Dans quel chapitre les vêtements d’Aaron sont-ils décrits ?","Exode 28",["Exode 12","Lévitique 25","Nombres 6"],"« Voyez les vêtements d’Aaron dans Exode 28 »."],
[9,"À quel passage de Daniel correspond Apocalypse 10:8 ?","Daniel 12:8 à 10",["Daniel 3:16 à 18","Daniel 6:10 à 12","Daniel 1:8 à 10"],"Et Apocalypse 10:7 correspond à Daniel 12:4."],
[17,"Qu’a fait le messager de Matthieu 25:6 de la télévision ?","Il l’a jetée hors de l’Église",["Il l’a recommandée","Il l’a ignorée","Il l’a réservée aux enfants"],"William Branham l’avait haïe."]
]},
{n:67,titre:"Dieu visite l’Afrique",q:[
[40,"De quoi le mari de Naomi est-il le type ?","Des apôtres",["Des rois","Des pharisiens","Des sept anges"],"Il mourut parmi les nations."],
[20,"Dans Genèse 32, que dit Jacob être devenu ?","Deux bandes",["Un grand roi","Douze tribus","Un étranger"],"« Et maintenant je suis devenu deux bandes »."],
[39,"Quel livre est lu pour terminer cette prédication ?","Ruth",["Esther","Jonas","Joël"],"Il s’agit de Ruth 1:6."]
]},
{n:68,titre:"L’ordre nouveau",q:[
[33,"Par quoi entre-t-on dans un ordre nouveau ?","Par le baptême",["Par la naissance","Par le jeûne","Par la dîme"],"Paul rebaptisa les disciples de Jean-Baptiste."],
[23,"Qu’est-ce qu’Éphésiens 4:11 dans la nouvelle Alliance ?","L’ordre de la sacrificature",["L’ordre des rois","La liste des tribus","La loi du sabbat"],"Il correspond à la sacrificature."],
[24,"Selon Apocalypse 22:6, de quoi Dieu est-Il le Dieu ?","Des esprits des prophètes",["Des armées de la mer","Des îles lointaines","Des montagnes"],"« Il est le Dieu des esprits des prophètes »."]
]},
{n:69,titre:"La nuée qui place les choses",q:[
[11,"Selon Daniel 2:44, qu’établira le Dieu des Cieux ?","Un Royaume qui ne sera jamais détruit",["Un temple de pierre","Une tour","Une nouvelle mer"],"Il subsistera à toujours."],
[12,"Selon Daniel 7:17, que sont les quatre grandes bêtes ?","Quatre rois",["Quatre fleuves","Quatre prophètes","Quatre vents"],"Quatre rois qui surgiront de la terre."],
[15,"Par quoi tout commença-t-il au premier âge en Éden ?","Par la Parole",["Par le feu","Par le sacrifice","Par le songe"],"Comme avec Moïse, puis avec Paul."]
]},
{n:70,titre:"Le ministère sous la tente",q:[
[22,"Dans 1 Rois 19, comment Élie appela-t-il cela ?","Une voix douce et subtile",["Un grand tonnerre","Un vent violent","Une trompette"],"C’est-à-dire secrète."],
[4,"Dans quels ministères la vision de la tente apparut-elle d’abord ?","Ceux de Moïse et d’Élie",["Ceux de David et Salomon","Ceux de Pierre et Paul","Ceux d’Esdras et Néhémie"],"Dans l’Ancien Testament, avant William Branham."],
[32,"Quand Élie est enlevé, qui n’a-t-il pas encore oint ?","Jéhu et Hazaël",["Élisée et Naaman","Saül et David","Asa et Josaphat"],"D’après 2 Rois 2."]
]},
{n:71,titre:"Le déroulement du culte",q:[
[18,"Dans quel chapitre est écrit : « Tu ne mentiras pas » ?","Exode 20",["Exode 3","Lévitique 11","Nombres 12"],"C’est l’un des dix commandements."],
[38,"Qui revient après cela pour les annonces et la prière finale ?","Le pasteur ou le dirigeant",["Le plus jeune Frère","Un chantre","Un visiteur"],"Il fait les annonces, informations et la prière finale."],
[40,"Quel recueil de chants est cité avec « Only Believe » ?","Les ailes de la foi",["Le chant du coq","La voix du matin","Les cèdres du Liban"],"On peut chanter ceux de ces recueils."]
]},
{n:72,titre:"Instructions sur l’évangélisation",q:[
[13,"Dès la découverte du Message, quelle est notre obligation selon Ézéchiel 33 ?","Le faire connaître autour de nous",["Le garder secret","Quitter son pays","Écrire un livre"],"Peu importe le pays où l’on se trouve."],
[16,"Selon quoi choisit-on la prédication à donner à quelqu’un ?","Selon sa foi",["Selon son âge","Selon sa richesse","Selon sa langue"],"Et Dieu s’occupera du reste."],
[9,"Quelle veille est la dernière ?","La septième",["La quatrième","La troisième","La douzième"],"Le Cri devait réveiller les vierges avant elle."],
[2,"Selon quels passages William Branham est-il un vrai prophète envoyé par Dieu ?","Malachie 4 et Apocalypse 10:7",["Joël 2 et Actes 2","Matthieu 25 et Daniel 12","Ésaïe 53 et Luc 4"],"Il est envoyé conformément à Malachie 4 et Apocalypse 10:7."],
[2,"Qu’est-il dit du message de William Branham ?","Il était pour un temps, et ce temps est passé",["Il était réservé aux Juifs","Il reste sept ans","Il n’a jamais été prêché"],"Son message était pour un temps et ce temps est passé."],
[8,"À qui se compare-t-il pour le pouvoir de nommer les animaux ?","À Adam",["À Noé","À Salomon","À Daniel"],"Comme Adam, il dit avoir reçu ce pouvoir en cette génération."],
[10,"Quel passage parle du Cri qui réveille les vierges ?","Matthieu 25:6 à 7",["Marc 13:10","Luc 21:28","Jean 14:6"],"Un Cri d’appel au réveil, comme dans Matthieu 25:6 à 7."],
[10,"À quel moment le Seigneur a-t-il promis de réveiller les vierges ?","À minuit",["Au lever du jour","Au coucher du soleil","À la septième veille"],"Les vierges sages et folles sont réveillées par un Cri à minuit."],
[11,"À quoi le Message confié à Frère Branham doit-il préparer l’Épouse ?","Aux noces de l’Époux",["À la fête des tentes","À la moisson des nations","À la construction du temple"],"Cette phrase vient de la lettre lue dans la prédication."],
[12,"À quelle date Dieu a-t-il suscité un prophète pour réveiller l’Épouse ?","Le 24 avril 1993",["Le 8 juillet 2002","Le 4 mai 2008","Le 11 avril 1966"],"Le 24 avril 1993, Dieu a suscité un prophète pour réveiller l’Épouse."],
[14,"Comment faut-il faire connaître le Message autour de soi ?","Avec sagesse et douceur",["Avec force et rapidité","En secret","Seulement par écrit"],"« Avec sagesse et douceur, vous devez faire connaître ce Message. »"],
[14,"De quoi n’êtes-vous pas responsables ?","Des réactions des gens",["De votre témoignage","De vos prières","De vos paroles"],"Vous êtes responsables de leur faire entendre le Message, pas de leurs réactions."],
[14,"Quelles femmes entouraient le Seigneur Jésus-Christ, selon ce chapitre ?","Marie de Magdala, Élisabeth et Suzanne",["Sara, Rébecca et Rachel","Ruth, Orpah et Naomi","Débora, Anne et Esther"],"Elles sont citées en exemple pour les Sœurs."],
[15,"Pourquoi Dieu donne-t-il des richesses ou des capacités ?","Pour le Salut",["Pour la gloire des familles","Pour bâtir des villes","Pour gouverner"],"« Si vous êtes riches, c’est pour le Salut. »"],
[15,"Qu’est-ce qui ne périra jamais ?","Ce que vous avez fait pour le Ciel",["Les grands immeubles","Les livres des sages","Les royaumes de la terre"],"Tout périra sur la terre, sauf ce qui a été fait pour le Ciel."]
]},
{n:73,titre:"Les vendeurs d’âmes",q:[
[26,"De quoi les ministères d’Éphésiens 4:11 sont-ils les garants et les gardiens ?","De la Parole",["Du trésor","Du bâtiment","Des coutumes"],"Ils en sont les garants et les gardiens."],
[32,"Dans l’exemple donné, que signifie « Israël » ?","Mariée à Dieu",["Peuple du désert","Fils du roi","Maison du pain"],"Dieu s’est marié à Israël."],
[37,"Devant qui Apollos s’est-il humilié, selon Actes 19 ?","Devant Paul",["Devant Pierre","Devant Jean","Devant Jacques"],"« Comme Apollos devant le petit Paul »."]
]},
{n:74,titre:"Shibboleth ou l’impact du sang",q:[
[4,"Combien d’hommes d’Éphraïm moururent en ce temps-là ?","Quarante-deux mille",["Trois mille","Sept mille","Cent vingt mille"],"L’histoire est dans Juges 12."],
[1,"Contre qui les hommes d’Éphraïm sont-ils venus ?","Contre Jephthé",["Contre Gédéon","Contre Samson","Contre Barak"],"C’est le début du sujet : l’impact du sang."],
[11,"Dans « Shibboleth », quelle lettre semblait ne presque rien représenter ?","La lettre « h »",["La lettre « b »","La lettre « l »","La lettre « o »"],"Si chaque lettre représentait une doctrine, elle serait presque rien."]
]},
{n:75,titre:"Nous avons vu son étoile",q:[
[6,"Qui dit dans Nombres 24:17 : « Je le verrai, mais pas maintenant » ?","Balaam",["Moïse","Balak","Josué"],"« Je le regarderai, mais pas de près »."],
[26,"Si le prophète est l’absolu, qu’est-ce que la Bible ?","Le témoignage de l’absolu",["Le commencement de l’absolu","L’ennemi de l’absolu","Le double de l’absolu"],"Le prophète est l’absolu que Dieu a donné aux hommes."],
[20,"Qu’est-ce que le « rouleau de Moïse » ?","Les cinq livres de Moïse",["Les dix commandements","Le livre des Juges","Le chant de la mer"],"« C’est-à-dire les cinq livres de Moïse »."]
]},
{n:76,titre:"Une grâce accordée à l’Afrique",q:[
[8,"Dans 1 Rois 10:13, à qui Salomon donna-t-il tout son désir ?","À la reine de Sheba",["À Hiram","À Bathsheba","À la fille de Pharaon"],"Tout ce qu’elle demanda."],
[15,"Pour combien de jours Moïse s’est-il éloigné quand Israël s’est égaré ?","Quarante jours",["Sept jours","Trois jours","Cent jours"],"Seulement quarante jours."],
[9,"Quelles vierges reçoivent aussi la prédication de la vie du prophète ?","Les prudentes seulement",["Les folles seulement","Les deux groupes","Aucune"],"C’est un mystère au revers du Message."]
]},
{n:77,titre:"Les sept montagnes d’Apocalypse 17",q:[
[27,"Par quoi les sept têtes sont-elles représentées physiquement ?","Sept montagnes à Rome",["Sept fleuves d’Asie","Sept îles grecques","Sept portes de Jérusalem"],"« Sept montagnes historiques à Rome »."],
[15,"Quel verset Paul montrait-il pour parler de son ministère ?","Ésaïe 49:6",["Ésaïe 7:14","Jérémie 31:31","Michée 5:2"],"On lui répondait : « Non, Paul ! »"],
[34,"De combien d’êtres vivants dans le Ciel la Bible parle-t-elle ici ?","Quatre",["Deux","Sept","Douze"],"Ils ont aussi leur représentation contraire."]
]},
{n:78,titre:"Les signes de sa venue",q:[
[9,"De quel chapitre cette prédication est-elle tirée ?","Apocalypse 11",["Apocalypse 3","Apocalypse 14","Apocalypse 20"],"Pour parler des signes de la venue d’Élie et Moïse."],
[32,"Qui sont les deux messagers d’Apocalypse 11 ?","Élie et Moïse",["Énoch et Noé","Pierre et Paul","Josué et Zorobabel"],"C’est ainsi qu’ils ont été identifiés."],
[40,"Dans quel chapitre Abraham offre-t-il un festin à ses visiteurs ?","Genèse 18",["Genèse 14","Genèse 22","Genèse 25"],"La Bible dit seulement qu’ils mangèrent."]
]},
{n:79,titre:"Refus de visa et interdiction de voyager",q:[
[23,"Qu’attendaient certains disciples, comme au temps d’Élie ?","Qu’Il appelle le feu du ciel",["Qu’Il ouvre la mer","Qu’Il arrête le soleil","Qu’Il multiplie l’huile"],"Le paragraphe parle du Seigneur Jésus-Christ."],
[26,"Quel apôtre fut traîné devant les tribunaux ?","Paul",["Thomas","Barthélemy","Matthias"],"« Nous nous souvenons de Paul »."],
[28,"À quel chapitre est comparée la descente de l’Ange et des deux colombes ?","Genèse 18",["Genèse 3","Genèse 11","Genèse 49"],"Descendant vers Abraham, avant d’aller vers Israël."]
]},
{n:80,titre:"Un prophète parle-t-il pour un autre prophète ?",q:[
[18,"Quelle femme Moïse prend-il après Séphora ?","L’Éthiopienne",["La Moabite","La Sunamite","L’Égyptienne"],"Aucune loi ne le condamnait."],
[33,"Selon Apocalypse 19, que sont les prophètes en leur temps ?","La manifestation de Jésus-Christ",["Les gardiens du temple","Les juges des rois","Les copistes de la loi"],"Et Dieu est le Dieu des esprits des prophètes."],
[0,"À quelle date cette prédication a-t-elle été prêchée ?","Le 9 octobre 2008",["Le 15 juin 2008","Le 4 janvier 2009","Le 27 juin 2010"],"Le jeudi soir, à Anyama."]
]},
{n:81,titre:"Les faux christs et les faux prophètes de Matthieu 24:24",q:[
[6,"Que signifie « rabbi » en hébreu ?","Maître",["Père","Porte-parole","Ami"],"Alors que « nabi » signifie porte-parole d’une divinité."],
[11,"Combien y a-t-il de ministères de la Parole dans Éphésiens 4:11 ?","Quatre",["Trois","Cinq","Sept"],"« Il vous a été dit qu’il y a cinq ministères… mais moi je vous dis »."],
[20,"Avec un appel et une commission, qu’est-ce que signifie être prophète ?","Avoir un Message",["Avoir une école","Avoir une armée","Avoir un temple"],"Un Message qui ne répète pas ce que la Bible a déjà dit."]
]},
{n:82,titre:"Bénies soient-elles !",q:[
[5,"Entre Matthieu 25:1 et 25:5, combien y a-t-il d’âges ?","Sept",["Trois","Cinq","Dix"],"Sept âges et sept coups de trompettes."],
[6,"Dans Josué 6, qu’entend-on après les sept trompettes ?","Un Cri",["Un silence","Un tonnerre","Un chant"],"C’est l’image du Cri de Matthieu 25:6."],
[3,"Quand Moïse les appelle, combien de tribus étaient-elles déjà ?","Douze",["Sept","Dix","Deux"],"« Elles étaient déjà douze tribus »."]
]},
{n:83,titre:"Le cavalier du cheval blanc",q:[
[8,"À partir de quel verset Apocalypse 19 est-il lu ?","Le verset 6",["Le verset 1","Le verset 11","Le verset 20"],"« Je vais lire maintenant Apocalypse 19 à partir du verset 6 »."],
[11,"Que dit Paul à l’homme qui avait la foi pour être guéri ?","Lève-toi droit sur tes pieds",["Va te laver","Retourne chez toi","Montre-toi au sacrificateur"],"Il avait fixé ses yeux sur lui."],
[17,"À quelle parabole est rattachée cette scène d’Apocalypse 19 ?","Celle des noces de Matthieu 25",["Celle du semeur","Celle de la drachme perdue","Celle du figuier"],"« Ce sont ici les véritables Paroles de Dieu »."]
]},
{n:84,titre:"La manifestation des deux semences",q:[
[18,"Quand Josué se tenait là, qui les fils d’Israël réclamaient-ils comme prophète ?","Moïse, déjà mort",["Aaron","Caleb","Samuel"],"« Notre prophète c’est Moïse »."],
[1,"Combien y a-t-il de semences sur la terre ?","Deux",["Une","Quatre","Sept"],"L’une vient de Dieu à travers Adam."],
[33,"Dans quelle position est-il dit que l’on peut prier ?","Debout",["Uniquement à genoux","Uniquement couché","Uniquement assis"],"« On peut se tenir debout pour la prière »."]
]},
{n:85,titre:"La récompense de prophète",q:[
[3,"Avant quoi Pierre renierait-il Jésus trois fois ?","Avant que le coq chante",["Avant le coucher du soleil","Avant la fête","Avant minuit"],"Jésus le lui a dit en tant que prophète."],
[6,"Quel verset dit que Dieu révèle ses secrets à ses serviteurs les prophètes ?","Amos 3:7",["Osée 4:6","Michée 6:8","Joël 2:28"],"Amos 3:7 est souvent cité dans le Message."],
[24,"Selon Osée 12:14, par qui l’Éternel fit-Il monter Israël hors d’Égypte ?","Par un prophète",["Par un roi","Par un ange","Par une armée"],"Et par un prophète, Israël fut gardé."]
]},
{n:86,titre:"Au sommet de la pyramide",q:[
[9,"Dans Luc 16, que dit Abraham ?","« Ils ont Moïse et les prophètes »",["« Ils ont le temple »","« Ils ont la terre promise »","« Ils ont les apôtres »"],"C’est la réponse faite au riche."],
[20,"Que représentent Moïse et Élie ?","La loi et les prophètes",["Le jour et la nuit","Israël et l’Égypte","La foi et les œuvres"],"Et, à travers eux, tous les saints."],
[11,"Dans quel chapitre Élie affronte-t-il quatre cents prophètes ?","1 Rois 18",["1 Rois 3","2 Rois 2","1 Rois 21"],"C’est l’épisode du Carmel."]
]},
{n:87,titre:"L’urim thummim",q:[
[12,"Qui portait la représentation visible de l’Urim Thummim ?","Aaron",["Moïse","Josué","David"],"Le plus grand des sacrificateurs de l’Ancien Testament."],
[29,"Dans Deutéronome 33:8, à quelle tribu Moïse parle-t-il des Urim et Thummim ?","Lévi",["Juda","Benjamin","Dan"],"En bénissant les tribus."],
[38,"Dans quel chapitre Moïse met-il l’Urim Thummim sur Aaron ?","Lévitique 8",["Lévitique 16","Exode 14","Nombres 20"],"Afin qu’il prononce le jugement sur le peuple."]
]},
{n:88,titre:"Un Évangile nouveau",q:[
[8,"De quoi parle Paul dans 1 Corinthiens 4:15 quand il dit « l’Évangile » ?","De ses propres épîtres",["Du livre de Matthieu","De la loi de Moïse","Des Psaumes"],"Et non de Matthieu, Marc, Luc ou Jean."],
[30,"Dans quel passage le Seigneur promet-Il d’envoyer des prophètes ?","Matthieu 23:34 à 35",["Matthieu 5:1 à 12","Marc 4:3 à 8","Luc 2:8 à 14"],"C’est une promesse souvent rappelée."],
[6,"Quel livre de prophète est cité avec 2 Chroniques 9:29 ?","Celui d’Akhija",["Celui de Nahum","Celui de Joël","Celui d’Aggée"],"Et, dans le même verset, celui de Jehdo."]
]},
{n:89,titre:"Le mystère de l’ivraie",q:[
[37,"Quel verset dit que Jésus-Christ est le même hier, aujourd’hui et éternellement ?","Hébreux 13:8",["Hébreux 1:1","Jacques 1:17","1 Jean 5:7"],"Il est expliqué à travers les prophètes de chaque temps."],
[38,"Quel verset montre qu’en rejetant le prophète on rejette Dieu ?","1 Samuel 8:7",["1 Samuel 17:45","2 Samuel 7:12","1 Rois 3:9"],"C’est le temps où Israël demanda un roi."],
[0,"Où cette prédication a-t-elle été prêchée ?","À Adjamé",["À Locodjro","À Sikensi","À Yamoussoukro"],"Le dimanche matin 4 octobre 2009."]
]},
{n:90,titre:"La vision anticipée",q:[
[17,"Au temps de Noé, autour de combien d’hommes les élus seront-ils ?","Un seul",["Deux","Sept","Douze"],"« Tous les élus seront autour d’un seul homme, Noé »."],
[16,"En quelle année fut prêchée « Religion de Jézabel » ?","En 1961",["En 1933","En 1947","En 1965"],"William Branham y a parlé de cette vision."],
[18,"Avec quoi vient chaque prophète ?","Avec son lot",["Avec son temple","Avec son armée","Avec sa couronne"],"Noé avec son lot, Moïse avec son lot."]
]},
{n:91,titre:"Les germes de l’imitation",q:[
[10,"Que ne faut-il jamais faire, selon l’explication d’Osée 1:4 ?","Ce que Dieu ne nous a pas demandé",["Voyager la nuit","Parler au roi","Compter le peuple"],"C’est la leçon tirée de ce passage."],
[13,"En quelle année Israël est-elle revenue dans sa patrie ?","En 1947",["En 1906","En 1933","En 1965"],"Après environ 2000 ans de déportation."],
[1,"Sur quel chemin se trouvaient les compagnons de Paul ?","Le chemin de Damas",["Le chemin d’Emmaüs","Le chemin de Jéricho","Le chemin de Gaza"],"Ils servent de comparaison."]
]},
{n:92,titre:"Les actes prophétiques",q:[
[15,"À Élim, combien de fontaines d’eau y avait-il ?","Douze",["Sept","Trois","Quarante"],"Et soixante-dix palmiers, selon Exode 15:27."],
[15,"D’où venait Israël en arrivant à Élim ?","De Mara",["De Jéricho","De Béthel","De Hébron"],"Exode 15:27."],
[18,"Vers qui Dieu retourne-t-Il après l’Épouse des nations ?","Vers Israël",["Vers l’Égypte","Vers Rome","Vers la Syrie"],"Avec Élie et Moïse, comme dans la vision des deux colombes."]
]},
{n:93,titre:"La foi des saints",q:[
[11,"À qui Dieu parle-t-Il « bouche à bouche » ?","À Moïse",["À Ésaïe","À Aaron","À Samuel"],"Aux autres prophètes, Il se révèle en énigmes."],
[14,"Quelles sont les deux fois différentes ?","L’apostolique et la prophétique",["La grande et la petite","L’ancienne et la future","La visible et la cachée"],"Ce sont deux choses différentes."],
[12,"Avec l’Ange et l’Agneau, qui forme la constellation de la Pierre de Faîte ?","Élie",["David","Abraham","Jonas"],"Dans la vision du 24 avril 1993."]
]},
{n:94,titre:"Jugement sur Haïti",q:[
[8,"Qu’est-ce qui est la première Bible écrite des mains de Dieu ?","Le Zodiaque",["Les Psaumes","Les tables de pierre","La pyramide"],"Les constellations d’étoiles représentent le Zodiaque."],
[40,"Que peut seulement faire un ministère d’Éphésiens 4:11 ?","Répéter ce que le prophète a dit",["Écrire un nouveau livre","Changer la doctrine","Nommer un prophète"],"Le prophète messager vivant de son temps."],
[45,"Combien de pierres compte le pectoral ?","Douze",["Sept","Dix","Vingt-quatre"],"« Si les douze pierres du pectoral ne scintillent pas… »"]
]},
{n:95,titre:"Sur les ailes des aigles",q:[
[24,"Selon Apocalypse 12:14, qui Dieu enverra-t-Il à la femme ?","Le plus grand de tous les aigles",["Une armée de chevaux","Un lion","Douze bergers"],"À la fin des temps."],
[25,"Où ce prophète portera-t-il la femme ?","Dans le désert",["Sur une île","À Jérusalem","Dans une forteresse"],"Il jouera le rôle du grand aigle."],
[9,"Selon Marc 16:12, à combien de disciples apparut-Il sous une autre forme ?","Deux",["Trois","Sept","Onze"],"Ils ne Le reconnurent pas."]
]},
{n:96,titre:"Le règne du fils d’homme",q:[
[14,"Après les quatre animaux d’Ézéchiel 1, combien d’animaux sortent encore ?","Un cinquième",["Trois autres","Sept autres","Aucun"],"Il sort avec les nuées des Cieux."],
[12,"Dans Daniel 7:13, devant qui le fils d’homme s’avance-t-il ?","L’Ancien des jours",["Le roi de Perse","L’ange Gabriel","Le souverain sacrificateur"],"« On le fit approcher de Lui »."],
[21,"Dans quel chapitre le grand cavalier apparaît-il Lui-même ?","Apocalypse 19",["Apocalypse 2","Apocalypse 9","Apocalypse 13"],"Après la scène de Daniel 7."]
]},
{n:97,titre:"L’Esprit du compositeur",q:[
[9,"Quel homme de Luc 16 est donné en exemple de vie droite ?","Lazare",["Zachée","Nicodème","Simon"],"« Vivez bien quelle que soit votre situation »."],
[2,"Que faut-il être envers ceux qui peuvent changer dans un ou deux ans ?","Patient",["Sévère","Indifférent","Pressé"],"Certaines âmes comprennent plus tard."],
[0,"À quelle date cette prédication a-t-elle été prêchée ?","Le 27 juin 2010",["Le 25 avril 2010","Le 12 septembre 2010","Le 6 mars 2011"],"Le dimanche matin, à Adjamé."]
]},
{n:98,titre:"S’habituant à Dieu !",q:[
[12,"En combien de phases était le baptême juif ?","Trois",["Une","Deux","Sept"],"Une triple immersion."],
[15,"Avec Moïse et Élie, qui a aussi fendu les eaux ?","Élisée",["Jérémie","Amos","Daniel"],"Élie a fendu le Jourdain dans 2 Rois 2, et Élisée aussi."],
[32,"À quoi Israël s’habituait-il en marchant avec Moïse ?","À chaque étape de son ministère",["À la faim","À la solitude","Aux rois voisins"],"D’où le titre de la prédication."]
]},
{n:99,titre:"Le bateau de Tarsis",q:[
[1,"Sur quel mont Dieu a-t-Il emmené Moïse à la fin de son ministère ?","Le mont Nébo",["Le mont Sinaï","Le mont Morija","Le mont Carmel"],"Il lui montra tout le territoire de Canaan."],
[30,"Où Jonas est-il descendu ?","Au fond du bateau",["Dans un puits","Dans une caverne","Au marché"],"Il s’est retiré des autres."],
[36,"Avec qui est notre place, et non dans le bateau de Tarsis ?","Avec le prophète",["Avec les marins","Avec les marchands","Avec le roi"],"Selon Osée 12:14 et 2 Chroniques 20:20."]
]},
{n:100,titre:"De la mort à la vie",q:[
[22,"Quel chapitre contient quelque chose qui « apparaît comme un mystère » ?","Luc 16",["Luc 2","Luc 7","Luc 24"],"C’est le récit du riche et de Lazare."],
[42,"Quel verset parle d’un Royaume qui ne passera pas ?","Daniel 2:44",["Daniel 1:8","Daniel 5:25","Daniel 9:3"],"« C’est un Royaume qui ne passera pas »."],
[45,"Avec Osée 12:14 et 2 Chroniques 20:20, quel verset ce peuple a-t-il en révélation ?","Amos 3:7",["Aggée 1:6","Abdias 1:4","Michée 5:1"],"Trois versets sur les prophètes."]
]},
{n:101,titre:"Le paganisme chrétien !",q:[
[18,"Quel Esprit était sur Énoch ?","L’Esprit d’Élie",["L’Esprit de David","L’Esprit de Moïse","L’Esprit de Paul"],"Énoch fut enlevé comme Élie."],
[25,"Près de quel fleuve Ézéchiel avait-il vu l’animal ?","Le Kebar",["Le Jourdain","L’Euphrate","Le Nil"],"Ézéchiel 10:20."],
[19,"Énoch et Noé avaient le même Saint-Esprit : qu’est-ce qui était différent ?","La dispensation",["La langue","Le pays","La foi"],"C’était dans des dispensations différentes."]
]},
{n:102,titre:"Les évènements présents",q:[
[10,"Sur quoi la foi chrétienne est-elle fondée ?","La révélation prophétique",["La tradition","La philosophie","L’histoire des rois"],"Les élus écoutent la Parole dans la bouche des prophètes."],
[15,"Quel chemin ces évènements préparent-ils, selon Marc 13:35 ?","Celui du chant du coq",["Celui du soir","Celui de midi","Celui de Jéricho"],"C’est le chemin de Marc 13:35."],
[0,"À quelle date cette prédication a-t-elle été prêchée ?","Le 6 mars 2011",["Le 17 avril 2011","Le 22 août 2010","Le 1er janvier 2012"],"Le dimanche, à Adjamé."]
]},
{n:103,titre:"Dispensation prophétique",q:[
[24,"Qui dit à Nébucadnetsar qu’il y a un Dieu qui révèle les secrets ?","Daniel",["Joseph","Esdras","Mardochée"],"Les sages et les devins ne peuvent l’indiquer."],
[14,"Selon la voie « qu’ils appellent secte », qui dit servir le Dieu de ses pères ?","Paul",["Pierre","Étienne","Apollos"],"Il croit tout ce qui est écrit dans la loi et les prophètes."],
[0,"Où cette prédication a-t-elle été prêchée ?","À Sikensi",["À Locodjro","À Abobo","À Yopougon"],"Le 17 avril 2011."]
]},
{n:104,titre:"L’importance d’un prophète",q:[
[12,"Près de quel fleuve commence la manifestation du septième ange citée ici ?","L’Ohio",["Le Mississippi","Le Nil","Le Congo"],"Depuis là, c’est le même septième ange, l’Esprit d’Élie."],
[23,"Dans quel chapitre Dieu dit-Il à Moïse de faire approcher le peuple ?","Exode 19",["Exode 2","Exode 32","Exode 40"],"Le peuple et les sacrificateurs."],
[21,"Combien de fois en tout Jacob s’approche-t-il ?","Sept",["Trois","Quatre","Douze"],"Comme avec les sept eunuques."]
]},
{n:105,titre:"Kacou Philippe et les prophètes",q:[
[1,"Combien de phases attendaient les Frères venus de l’extérieur ?","Quatre",["Deux","Trois","Sept"],"Ils devaient venir pour le baptême."],
[24,"De quoi l’âge de Luther est-il l’âge ?","De la lumière",["Du silence","De la loi","Du feu"],"L’homme commence à voir que le juste vivra par la foi."],
[6,"De qui Paul rebaptisa-t-il des disciples ?","De Jean-Baptiste",["De Pierre","De Philippe","De Jacques"],"L’homme qui baptisa le Seigneur Jésus."]
]},
{n:106,titre:"Interprétation de deux songes",q:[
[11,"Combien de songes le Frère a-t-il eus ?","Deux",["Un","Trois","Sept"],"Ils sont le sujet de la prédication."],
[4,"Comment est la révélation, selon l’explication sur le baptême ?","Progressive",["Terminée","Secrète","Immobile"],"C’est pourquoi le baptême a changé de forme."],
[1,"Quelle foi permet de demander au pasteur : « Où le prophète a-t-il dit cela ? »","La foi prophétique",["La foi apostolique","La foi intellectuelle","La foi des anciens"],"Selon 2 Chroniques 26:17 à 18."]
]},
{n:107,titre:"La foi prophétique",q:[
[16,"Que signifie le nom Micaël ?","Celui qui est comme Dieu",["Celui qui juge pour Dieu","Celui qui sert Dieu","Celui qui cherche Dieu"],"C’est ce que rapporte un Frère."],
[8,"Dans quel verset l’Archange Micaël apparaît-il ?","Apocalypse 12:7",["Apocalypse 5:1","Apocalypse 8:1","Apocalypse 21:2"],"Il apparaît aussi dans Daniel 12:1."],
[9,"Où le Cri de minuit retentit-il dans le livre de Daniel ?","Daniel 12:8 à 10",["Daniel 3:1 à 7","Daniel 4:30 à 33","Daniel 6:16 à 20"],"Après l’apparition de Micaël au verset 1."]
]},
{n:108,titre:"L’évangélisation",q:[
[21,"Qui a dit dans 2 Chroniques 20:20 de se confier en Dieu et en ses prophètes ?","Josaphat",["Salomon","Ézéchias","Joas"],"Et la Bible est le livre des livres des prophètes."],
[25,"Quel roi avait un encensoir en main ?","Ozias",["Asa","David","Achaz"],"Il sert ici d’avertissement."],
[19,"À quel livre seulement se rapporte Apocalypse 22:18 à 19 ?","Au livre d’Apocalypse",["À toute la Bible","Au Nouveau Testament","Aux Évangiles"],"Chaque prophète vient avec un nouveau Message."]
]},
{n:109,titre:"Refusant l’épreuve de son temps",q:[
[10,"Dans Jean 5:39, que font les pharisiens ?","Ils sondent les Écritures",["Ils vendent des colombes","Ils jeûnent en secret","Ils quittent le temple"],"Ils espèrent avoir la Vie éternelle en elles."],
[11,"Pour quel côté la Bible est-elle utile ?","Son côté prophétique",["Son côté poétique","Son côté juridique","Son côté scientifique"],"Par exemple Matthieu 25:6."],
[0,"À quelle date cette prédication a-t-elle été prêchée ?","Le 8 juillet 2012",["Le 18 mars 2012","Le 21 octobre 2012","Le 10 janvier 2013"],"Le dimanche matin, à Adjamé."]
]},
{n:110,titre:"La semence originelle",q:[
[1,"Depuis Noé, qu’est-ce que chaque prophète messager fut en son temps ?","Le médiateur entre Dieu et les hommes",["Le roi de sa nation","Le gardien du temple","Le chef des armées"],"Entre Dieu et les hommes."],
[15,"Avec quoi les statues de Pierre le représentent-elles ?","Des clés en main",["Un filet","Une épée","Un livre"],"Il s’agit des statues du Vatican."],
[0,"Quel jour de la semaine cette prédication a-t-elle été prêchée ?","Un mercredi",["Un dimanche","Un jeudi","Un samedi"],"Le mercredi 5 septembre 2012, à Sikensi."]
]},
{n:111,titre:"Le Dieu de la restitution",q:[
[6,"Sur combien de personnes Dieu mit-Il l’Esprit qui était sur Moïse ?","Soixante-dix",["Douze","Cent vingt","Trois mille"],"Et l’Esprit qui était sur Élie fut mis sur Élisée."],
[6,"Combien étaient-ils dans la chambre haute ?","Cent vingt",["Soixante-dix","Douze","Cinq cents"],"Dieu répandit sur eux l’Esprit qui était sur Jésus."],
[12,"Combien de venues secrètes y a-t-il avant la seconde venue ?","Deux",["Une","Trois","Sept"],"L’une pour les sept sceaux, l’autre pour la langue inconnue."]
]},
{n:112,titre:"Restez dans la ligne !",q:[
[38,"Combien de lettres compte chacun des noms Abraham et Branham ?","Sept",["Cinq","Six","Huit"],"Le rapprochement est fait dans la prédication."],
[39,"Dans Genèse 26, à qui Dieu dit-Il de ne pas descendre en Égypte ?","À Isaac",["À Abraham","À Jacob","À Joseph"],"Alors qu’Abraham y descendit dans Genèse 12:10."],
[13,"À qui David laissa-t-il des instructions avant de mourir ?","À Salomon",["À Jonathan","À Nathan","À Absalom"],"Dans 1 Rois 2:5 à 6."]
]},
{n:113,titre:"Le Salut dans la simplicité",q:[
[5,"Selon Jean 6:40, que faut-il faire pour avoir la Vie éternelle ?","Discerner le Fils",["Garder le sabbat","Connaître la loi","Monter à Jérusalem"],"Discerner le Fils."],
[4,"Quelle est la mission des ministères d’Éphésiens 4:11 ?","Entretenir la foi du peuple",["Écrire l’histoire","Collecter l’impôt","Choisir le roi"],"Jusqu’à ce que Dieu envoie un autre prophète messager."],
[27,"Dans son rêve, dans quel pays quelqu’un voyait-il William Branham prêcher ?","Au Zimbabwe",["Au Gabon","Au Kenya","Au Mali"],"En s’approchant, il vit que c’était un Africain."]
]},
{n:114,titre:"Le but du ministère sous la tente",q:[
[22,"Combien de fois Moïse avait-il frappé le rocher ?","Deux",["Une","Trois","Sept"],"C’est rapproché du sujet de la tente."],
[23,"Combien d’années a duré le ministère de Moïse ?","Quarante ans",["Trois ans et demi","Dix-huit ans","Quatre-vingts ans"],"« En quarante ans de ministère »."],
[15,"À quoi est comparé le rapport entre Fils de Dieu et Fils de l’Homme ?","Au Royaume de Dieu et au Royaume des Cieux",["Au ciel et à la terre","À la loi et à la grâce","Au jour et à la nuit"],"Deux expressions à distinguer."]
]},
{n:115,titre:"Si tu es chrétien, qui est donc ton prophète ?",q:[
[10,"Dans la cité vue, qu’y avait-il sur les portes et les linteaux ?","Des noms d’hommes",["Des étoiles","Des épées","Des fleurs"],"À l’exemple d’Apocalypse 21:12 à 14."],
[20,"De qui Paul a-t-il produit des disciples ?","De lui-même",["De Pierre","De Jean-Baptiste","De Moïse"],"« Ses propres disciples »."],
[22,"Quel passage dit que l’œuvre de Dieu est de croire en celui qu’Il a envoyé ?","Jean 6:28",["Jean 2:4","Jean 11:35","Jean 19:30"],"Il est cité plusieurs fois dans le Message."]
]},
{n:116,titre:"Ainsi dit l’Eternel !",q:[
[9,"Par qui Dieu conduit-Il son Église ?","Par un prophète vivant",["Par un conseil d’anciens","Par un roi","Par un livre"],"Selon Osée 12:14 et 2 Chroniques 20:20."],
[20,"Quel passage le conduit à avoir ses documents administratifs ?","Romains 13",["Romains 1","Romains 9","Romains 16"],"« Romains 13 me dit de le faire »."],
[0,"À quelle date cette prédication a-t-elle été prêchée ?","Le 30 juin 2013",["Le 12 mai 2013","Le 18 août 2013","Le 16 mars 2014"],"Le dimanche matin, à Adjamé."]
]},
{n:117,titre:"Qui sont les juges des nations ?",q:[
[16,"Pendant combien de jours Élie et Moïse prophétiseront-ils en Israël ?","1260 jours",["40 jours","1335 jours","2300 jours"],"C’est-à-dire trois ans et demi."],
[26,"Combien de missions comportait le ministère de Paul dans Ésaïe 49:6 ?","Deux",["Une","Trois","Sept"],"L’une pour Israël, l’autre pour les nations."],
[52,"De qui Assuérus est-il l’image ?","Du Seigneur Jésus-Christ",["De Pharaon","De Moïse","D’Hérode"],"Et Esther vient en tant que la nation d’Israël."]
]},
{n:118,titre:"Debout sur la pyramide",q:[
[24,"Que ne peut pas faire un évangéliste ou un docteur ?","Fonder une église",["Prêcher","Prier pour les malades","Voyager"],"Ni un apôtre, ni un prophète d’église."],
[50,"Combien d’anges célestes y a-t-il pour les sept étoiles ?","Sept",["Un seul","Douze","Des dizaines"],"Mais sur la terre, il y aura des dizaines de prophètes messagers."],
[56,"Selon Actes 13:48, en qui crurent ceux qui étaient destinés à la Vie éternelle ?","En Paul",["En Barnabas","En Gamaliel","En Apollos"],"Ainsi en est-il à chaque génération."]
]},
{n:119,titre:"Prophétie sur Israël et l’Amérique",q:[
[9,"En quelle année s’accomplit la destruction de la ville annoncée dans Daniel 9 ?","En l’an 70",["En l’an 33","En l’an 312","En l’an 606"],"Par l’empire romain."],
[18,"Combien de fois la grande vision de Tommy Hicks se répéta-t-elle ?","Trois",["Deux","Sept","Une seule"],"Elle fit le tour du monde."],
[12,"De quel pays est le pasteur qui a envoyé cette vision ?","Du Zimbabwe",["Du Ghana","Du Gabon","Du Togo"],"Le pasteur Chigova."]
]},
{n:120,titre:"Kacou Philippe et le temps de Noé",q:[
[28,"À quoi sont comparés la Bible et le prophète ?","À l’arbre et au fruit",["Au soleil et à la lune","Au puits et à l’eau","À la porte et à la clé"],"« C’est comme l’arbre et le fruit »."],
[18,"Quel roi fut frappé de lèpre dans 2 Chroniques 26 ?","Ozias",["Saül","Achab","Josias"],"La lèpre sortit sur lui."],
[36,"Quel passage de Luc annonce le retour du temps de Noé ?","Luc 17:30",["Luc 4:18","Luc 10:1","Luc 21:4"],"C’est une promesse du Seigneur Jésus-Christ."]
]},
{n:121,titre:"Qui dites-vous que je suis ?",q:[
[22,"En tant que médiateur, que dit Paul au verset 7 ?","Je dis la vérité, je ne mens pas",["Je suis le moindre des apôtres","Je pars pour Rome","J’ai achevé la course"],"Il a été envoyé pour ce témoignage."],
[42,"Quand les vierges sages ont-elles cru, dans la pensée de Dieu ?","Avant la fondation du monde",["Au temps de Moïse","À la Pentecôte","En 1906"],"Elles ont manifesté la foi parfaite dans la vision de 1993."],
[0,"À quelle date cette prédication a-t-elle été prêchée ?","Le 16 mars 2014",["Le 17 novembre 2013","Le 20 juillet 2014","Le 28 juillet 2013"],"Le dimanche matin, à Adjamé."]
]},
{n:122,titre:"Israël face à Nebucadnetsar, le roi de Babylone",q:[
[24,"Que donna Dieu au roi quand ses pensées montèrent jusqu’à Lui ?","Le songe de la statue",["Une armée","Un fils","Une guérison"],"Dieu lui donna le songe de la statue d’or."],
[25,"Que demande le roi avant l’interprétation ?","Qu’on lui dise le songe",["Un sacrifice","Un signe dans le ciel","Sept jours de fête"],"Ainsi il saurait qu’on peut l’interpréter."],
[48,"Combien de prophètes de premier ordre ne peuvent être en scène en même temps ?","Deux",["Quatre","Sept","Douze"],"L’explication porte sur le ministère de Daniel."]
]},
{n:123,titre:"Prophétie sur Israël et les nations",q:[
[15,"De qui Dieu se souvint-Il en ramenant Israël dans sa patrie ?","D’Abraham",["De Noé","De Salomon","De Daniel"],"De ses promesses, en 1947."],
[47,"Qui prit la parole le 14 mai 1948 ?","David Ben Gourion",["Yitzhak Rabin","Golda Meir","Theodor Herzl"],"Il est cité dans cette prédication."],
[56,"À la foi de qui l’Israël nouvelle reviendra-t-elle ?","D’Abraham, de Moïse et des prophètes",["Des rois de Juda","Des pharisiens","Des scribes"],"Elle reviendra à Adonaï."]
]},
{n:124,titre:"Kacou Philippe, prophète des juifs",q:[
[16,"Quel verset montre que le voile n’existe plus ?","Matthieu 27:51",["Matthieu 1:21","Matthieu 6:9","Matthieu 16:18"],"Entre le parvis et le lieu saint."],
[22,"Où Moïse devait-il prendre le flambeau laissé par Joseph ?","Dans la maison de Pharaon",["À Hébron","Au Sinaï","À Madian"],"Joseph l’y avait laissé 400 ans auparavant."],
[14,"Qu’avait le cinquième chérubin d’Ézéchiel 10 ?","Le charbon ardent",["Une couronne","Une balance","Une clé"],"Pour la purification des nations."]
]},
{n:125,titre:"Souffrance et prison",q:[
[11,"Combien de temps est-il resté assis sur une chaise ?","Cinq jours et cinq nuits",["Un jour et une nuit","Sept jours et sept nuits","Quarante jours"],"À cause de la Parole de Dieu."],
[3,"Contre quel prophète Jézabel souleva-t-elle tout Israël ?","Élie",["Élisée","Samuel","Nathan"],"La situation y est comparée."],
[17,"Quand comparut-il devant le tribunal d’Abidjan ?","Le 3 juin 2016",["Le 24 avril 2016","Le 17 juillet 2016","Le 16 août 2016"],"C’était un vendredi."]
]},
{n:126,titre:"De ma cellule de prison",q:[
[1,"À qui ce texte du 29 mai 2016 s’adresse-t-il ?","Au juge qui allait le juger",["À sa famille","Aux gardiens","Au maire de Sikensi"],"Il l’avait écrit de sa cellule."],
[17,"Depuis quelle date prêche-t-il ce qui est dans son livre ?","Le 8 juillet 2002",["Le 24 avril 1993","Le 12 août 2003","Le 1er janvier 2000"],"En vertu de la mission reçue le 24 avril 1993."],
[6,"Quel prophète pouvait-il comprendre, avec Paul et Ésaïe ?","Jérémie",["Jonas","Joël","Aggée"],"Et tous les prophètes."],
[0,"D’où ces notes ont-elles été écrites ?","De sa cellule de prison",["De sa chambre d’hôpital","D’un avion","De la maison d’un ami"],"Ce sont des notes écrites le 29 mai 2016 en prison."],
[3,"Qu’est-ce qu’il disait à ses filles au sujet des caricatures ?","« Dominez cela »",["« Répondez-leur »","« Changez d’école »","« Portez plainte »"],"« Vous mes enfants, dominez cela. »"],
[4,"Quand faut-il croire en un prophète et le suivre ?","De son vivant",["Après sa mort","À la fin des temps","Quand il est reconnu par tous"],"« Un prophète, c’est de son vivant qu’il faut croire en lui et le suivre. »"],
[6,"Quel apôtre pouvait dire : « la mort m’est un gain » ?","Paul",["Pierre","Jean","Jacques"],"Il dit qu’il pouvait comprendre Paul."],
[7,"Quel jour a-t-il été emmené au parquet général ?","Le vendredi 20 mai",["Le lundi 2 mai","Le dimanche 29 mai","Le mardi 24 avril"],"Très tôt, des policiers sont venus le chercher."],
[7,"Qui était venu le trouver dans la salle d’attente du parquet ?","L’Apôtre Martin",["Son avocat","Le juge","Son père"],"Il avait encore les menottes aux poignets."],
[10,"Où sera gravé ce qui a été effacé d’internet ?","Sur le mur de Dieu dans le Ciel",["Dans les livres d’histoire","Sur les murs de la prison","Dans la mémoire des juges"],"Jusqu’au jugement dernier."],
[17,"En vertu de quoi a-t-il prêché ce qui est dans son livre ?","De la mission reçue le 24 avril 1993",["D’un diplôme de théologie","D’une décision de l’assemblée","D’une loi de son pays"],"C’est en vertu de la mission divine reçue ce jour-là."],
[19,"Qu’ont dit tous les prophètes, selon ce chapitre ?","Qu’ils étaient l’unique prophète de Dieu en leur génération",["Qu’ils ne mourraient pas","Qu’ils reviendraient sur la terre","Qu’ils bâtiraient un temple"],"Il n’y a pas un seul prophète qui ne l’ait pas dit."],
[20,"Combien de temps est-il resté assis sur une chaise en détention ?","Cinq jours et cinq nuits",["Un jour et une nuit","Trois jours et trois nuits","Sept jours et sept nuits"],"C’était à la police des renseignements généraux."],
[21,"Qu’a-t-il déjà fait envers ceux qui l’ont livré ?","Il leur a pardonné",["Il les a accusés","Il les a oubliés","Il leur a écrit"],"« Moi, je vous ai déjà pardonné. »"],
[23,"Qu’avait-il dit à ses parents quand il était tout petit ?","Qu’il ne ferait de mal à personne",["Qu’il serait juge","Qu’il partirait au loin","Qu’il écrirait un livre"],"Il ne se battrait jamais et n’enverrait personne à la police."]
]},
{n:127,titre:"Kacou Philippe, prisonnier de Christ",q:[
[24,"De quel roi Jézabel était-elle la fille ?","Ethbaal",["Hiram","Ben-Hadad","Balak"],"Roi des Sidoniens."],
[39,"À qui se compare-t-il, avec deux prisonniers dans sa cellule ?","À Joseph en prison",["À Daniel dans la fosse","À Jonas dans le poisson","À Samson à Gaza"],"Et au Seigneur Jésus-Christ sur la croix."],
[0,"À quelle date cette lettre a-t-elle été écrite ?","Le 16 août 2016",["Le 3 juin 2016","Le 3 décembre 2017","Le 24 avril 2018"],"Depuis sa cellule de prison."]
]},
{n:128,titre:"Recensement des églises et mosquées",q:[
[4,"Selon Romains 13:1, à quoi est-il soumis en tant que citoyen ?","À l’État",["À la coutume","Au conseil des églises","À sa famille"],"En tant que citoyen."],
[10,"Au-dessus de qui Dieu est-Il ?","De César",["De Moïse","De Pierre","D’Abraham"],"Et le prophète messager est son représentant."],
[38,"Selon 2 Chroniques 20:20, comment se confier en Dieu ?","Par ses prophètes messagers",["Par les sacrifices","Par la richesse","Par les songes d’autrui"],"« Confiez-vous uniquement en Dieu par ses prophètes »."]
]},
{n:129,titre:"L’origine de la race noire",q:[
[16,"Pourquoi Joseph fut-il envoyé en Égypte ?","Pour qu’elle connaisse l’Éternel",["Pour y devenir marchand","Pour y bâtir un temple","Pour y combattre"],"Selon Genèse 41."],
[4,"Selon Romains 2:16, qui jugera l’humanité de son temps ?","Paul",["Luc","Timothée","Barnabas"],"Pour la période où il était sur la terre."],
[0,"À quelle date cette lettre a-t-elle été écrite ?","Le 31 janvier 2018",["Le 8 juillet 2018","Le 7 avril 2019","Le 3 décembre 2017"],"Elle est adressée aux Noirs du monde entier."]
]},
{n:130,titre:"Ainsi me parlait l’Ange",q:[
[26,"Selon Apocalypse 8:1, combien de temps dura le silence dans le Ciel ?","Environ une demi-heure",["Trois heures","Un jour","Sept jours"],"Parce que ce mystère était scellé."],
[57,"Dans Genèse 50, que demande Joseph pour ses os ?","Qu’ils montent d’Égypte",["Qu’ils soient brûlés","Qu’ils restent chez Pharaon","Qu’ils soient cachés"],"Avec le prophète Moïse."],
[7,"Quand Élie et Moïse mourront-ils ?","Après l’appel du 144.000e élu",["Avant l’enlèvement des nations","Au début de leur ministère","Après mille ans"],"Pas avant qu’il ait cru en eux."]
]},
{n:131,titre:"Les trois religions sataniques d’Apocalypse 16:13",q:[
[12,"Dans la vision, qui a-t-il vu venir à lui ?","La foule des sauvés",["Une armée","Des rois","Des sacrificateurs"],"Le 24 avril 1993."],
[1,"À quelle heure cette révélation lui est-elle venue ?","À 12 heures 24",["À 3 heures 15","À 6 heures 30","À 18 heures"],"Sur Apocalypse 16:13."],
[0,"À quelle date cette lettre a-t-elle été écrite ?","Le 8 juillet 2018",["Le 8 octobre 2018","Le 24 avril 2018","Le 27 janvier 2019"],"Elle est adressée aux religieux du monde entier."]
]},
{n:132,titre:"L’accomplissement de Kacou 111",q:[
[30,"Vers quelle expérience Moïse avait-il toujours le regard tourné ?","Le buisson ardent",["Le veau d’or","La mer Rouge","Le mont Nébo"],"Comme Paul vers le chemin de Damas."],
[4,"Combien d’élus vus dans la vision se perdront ?","Aucun",["Un sur dix","La moitié","Cinq"],"Tous les élus de sa génération."],
[0,"À qui cette lettre du 8 octobre 2018 est-elle adressée ?","À tous les saints",["Aux juges","Aux chefs d’État","Aux journalistes"],"Dans le monde entier."]
]},
{n:133,titre:"Pourquoi l’échelle de Jacob dans la vision de 1993 ?",q:[
[2,"Que veut dire Beër-Shéba ?","Le puits du serment",["La maison de Dieu","La porte des cieux","Le champ du sang"],"C’est au septième puits qu’Abraham fit alliance avec Abimelec."],
[4,"Dans quel verset Jacob voit-il l’échelle ?","Genèse 28:12",["Genèse 22:14","Exode 3:2","Genèse 32:24"],"Les anges de Dieu montaient et descendaient sur elle."],
[4,"Le 24 avril 1993, sur quoi l’échelle est-elle posée ?","Sur les eaux",["Sur la terre","Sur une pyramide","Sur un autel de pierre"],"Jacob l’avait vue posée sur la terre ; lui la voit posée sur les eaux."],
[5,"Que symbolisent les eaux ?","Les nations de la terre",["Israël","Le baptême","Le jugement"],"La terre symbolise Israël, et les eaux les nations."],
[10,"Que signifie « nabi », le mot hébreu pour prophète ?","Porte-parole",["Serviteur","Voyant","Berger"],"Et « ange » signifie messager."],
[13,"Quelle est la signification de l’échelle de Jacob ?","Les prophètes sont les médiateurs entre Dieu et les hommes",["Les hommes montent au Ciel par leurs œuvres","Les anges remplacent les prophètes","Les sept âges se suivent dans l’ordre"],"L’échelle est le symbole de la médiation et du prophétisme."]
]},
{n:134,titre:"Oracles sur les chefs d’État africains",q:[
[13,"À quel chapitre de Matthieu sont comparées les deux colombes venues vers lui ?","Matthieu 17",["Matthieu 2","Matthieu 10","Matthieu 28"],"Les deux colombes sont Élie et Moïse."],
[59,"Quel verset évoque le corps du Seigneur après sa résurrection ?","Jean 20:17",["Jean 1:29","Jean 4:7","Jean 13:5"],"Il est question de son corps céleste."],
[6,"Que dit la foule qui n’a vu ni l’Ange ni l’Agneau ?","Nous croyons entièrement",["Nous attendons un signe","Nous reviendrons","Nous avons peur"],"C’est la vision de 1993."]
]},
{n:135,titre:"Prière du Prophète Kacou Philippe",q:[
[16,"Que lui fut-il dit dans la deuxième vision de 1993 ?","Prononce le jugement !",["Bâtis une arche !","Descends en Égypte !","Compte les étoiles !"],"C’est aussi le titre de Kc.2."],
[53,"Où Dieu s’est-Il révélé à Moïse ?","Au buisson ardent",["À Béthel","Au Jourdain","À Ninive"],"Sans cela, il ne serait pas différent des religieux de son temps."],
[24,"Selon Matthieu 16, sur quoi l’Église serait-elle bâtie ?","Sur la révélation de qui Il est",["Sur la loi","Sur les miracles","Sur le temple"],"C’est la révélation du Seigneur Jésus-Christ."]
]},
{n:136,titre:"Oracles sur l’islam et le judaïsme",q:[
[23,"Dans Juges 6, à cause de qui Israël fut-il très appauvri ?","De Madian",["De l’Égypte","De Tyr","De la Perse"],"Et les fils d’Israël crièrent à l’Éternel."],
[53,"Qui Dieu a-t-Il suscité après Élie ?","Élisée",["Samuel","Jonas","Ésaïe"],"« Tu as suscité Élisée après Élie »."],
[0,"À quelle date ces oracles ont-ils été prononcés ?","Le 16 juin 2019",["Le 4 août 2019","Le 7 avril 2019","Le 7 novembre 2019"],"C’est la date donnée dans le titre."]
]},
{n:137,titre:"Dieu visitant l’Amérique latine",q:[
[56,"Dans la vision, qui est l’ange avec l’épée ?","Dieu Lui-même",["Un prophète","Gabriel","Un gardien"],"« C’est Dieu lui-même »."],
[17,"À quel pays sont comparés les États-Unis et l’Amérique latine ?","À l’Afrique du Sud",["À l’Inde","À l’Italie","À l’Égypte"],"Un pays avec deux peuples."],
[87,"Comme quel homme Dieu l’avait-Il agréé ?","Abel",["Caïn","Ésaü","Lot"],"Il l’a vu dans la première vision de 1993."]
]},
{n:138,titre:"L’étoile polaire de Matthieu 25:6",q:[
[79,"De quoi le prophète messager est-il la représentation ?","De l’étoile polaire",["De la lune","De l’arc-en-ciel","Du soleil levant"],"D’où le titre de cette lettre."],
[52,"Que révéla Moïse ?","L’origine de l’humanité",["La fin de Rome","Le nom des apôtres","Les sept sceaux"],"C’est l’un des signes d’un grand prophète."],
[14,"Que cria-t-il en voyant l’Ange et l’Agneau ?","« Voici l’époux »",["« Voici le roi »","« Fuyez »","« Gloire à Israël »"],"« Sortez à sa rencontre »."]
]},
{n:139,titre:"Oracles sur les religions d’Asie",q:[
[55,"Dans Apocalypse 10, qu’a l’ange puissant sur sa tête ?","L’arc-en-ciel",["Une couronne d’épines","Douze étoiles","Un casque"],"Il est revêtu d’une nuée."],
[55,"Que tient cet ange dans sa main ?","Un petit livre ouvert",["Une faucille","Une balance","Une coupe"],"Apocalypse 10."],
[9,"Qu’est-ce que la construction de l’arche pour Noé ?","Une révélation de Dieu",["Une idée de ses fils","Un ordre du roi","Une tradition"],"Dieu la lui révéla."]
]},
{n:140,titre:"Jugements sur les religions d’Asie",q:[
[3,"Que firent les hommes qui étaient avec Daniel lors de la vision ?","Ils coururent se cacher",["Ils chantèrent","Ils s’endormirent","Ils prirent les armes"],"Un grand tremblement tomba sur eux."],
[27,"Que signifie « religion » ?","Relier l’humanité à Dieu",["Obéir aux anciens","Se réunir en secret","Étudier les astres"],"Seul un ange venu de Dieu peut le faire, par un prophète."],
[29,"Dans « pyramide », que signifie « pyra » selon l’explication donnée ?","Lumière",["Pierre","Tombeau","Montagne"],"Et « midos » signifie mesure ou degré."]
]},
{n:141,titre:"Dieu aime la Chine et l’Asie",q:[
[24,"Que signifie « pendant que » dans Jean 9:5 ?","En ce moment précis",["Pour toujours","Il y a longtemps","Peut-être un jour"],"La remarque porte sur Jean 9:5."],
[77,"Quelle piscine est l’ombre du Message de l’heure ?","Bethesda",["Siloé","Gabaon","Hébron"],"Avec le linge qui touchait le corps de Paul."],
[8,"En combien d’aspects consiste cette purification ?","Deux",["Trois","Cinq","Sept"],"Selon la révélation reçue le 24 avril 1993."]
]},
{n:142,titre:"L’évidence de la Rédemption",q:[
[46,"Qui est l’Ange de la vision de 1993 ?","Melchisédec",["Raphaël","Uriel","Énoch"],"C’est le même ange qu’Apocalypse 10:7 et Ézéchiel 10:7."],
[49,"Dans quoi ressuscita-t-il dans la vision ?","Un corps céleste",["Un vêtement royal","Une arche","Un temple"],"Après être tombé mort."],
[18,"Moïse, Ésaïe et Jérémie faisaient-ils partie d’Éphésiens 4:11 ?","Non, aucun des trois",["Oui, tous les trois","Seulement Moïse","Seulement Ésaïe"],"Les prophètes de la Bible n’en faisaient pas partie."]
]},
{n:143,titre:"Oracles sur l’homosexualité",q:[
[94,"Que propagent les vierges de Matthieu 25 ?","Le Message",["Des traditions","Des rumeurs","Des lois civiles"],"Elles sont les disciples du prophète vivant."],
[89,"Qui est responsable de sa mission, selon ses paroles ?","L’Agneau du 24 avril 1993",["Son église","Son pasteur","Sa famille"],"Et de tout ce qu’il a révélé."],
[0,"À quelle date ces oracles ont-ils été prononcés ?","Le 23 août 2020",["Le 7 juin 2020","Le 29 octobre 2020","Le 28 février 2021"],"C’est la date donnée dans le titre."]
]},
{n:144,titre:"La démystification du Coran et de l’islam",q:[
[20,"Dans le ventre de qui Ésaü et Jacob s’entre-poussaient-ils ?","Rébecca",["Rachel","Sara","Léa"],"Avant même leur naissance."],
[73,"À la mort de Moïse, à quel temps parle-t-on de lui comme prophète ?","Au passé",["Au présent","Au futur","À l’impératif"],"« Moïse était son prophète »."],
[87,"Qui détenait la révélation des sept sceaux ?","L’Agneau",["L’Ange Gabriel","Moïse","Daniel"],"Et la langue inconnue du Sabino Canyon."]
]},
{n:145,titre:"L’islam ou la nébuleuse du crabe",q:[
[64,"Dans quel chapitre une voix appelle-t-elle Abraham ?","Genèse 12",["Genèse 3","Genèse 30","Genèse 41"],"Une voix retentit du ciel."],
[75,"Que symbolisent les douze pierres du pectoral d’Aaron ?","Les étoiles et leurs constellations",["Les douze mois","Les fleuves d’Éden","Les rois d’Israël"],"Elles étaient étincelantes et de différentes couleurs."],
[83,"Que veut dire « Elnath », le nom d’une étoile du Taureau ?","Les cornes",["Les yeux","Le cœur","La couronne"],"C’est de l’arabe."]
]},
{n:146,titre:"Les commandements actuels de Dieu pour l’humanité",q:[
[199,"Exactement quelle vision de la Bible dit-il avoir vue le 24 avril 1993 ?","Daniel 10:4 à 11",["Ésaïe 6:1 à 8","Zacharie 4:1 à 6","Actes 10:9 à 16"],"Il ne croyait pas encore en l’existence de Dieu."],
[206,"Selon Malachie 4, que vient rétablir l’Esprit d’Élie ?","La confession publique",["Le temple de pierre","Le sabbat","La royauté"],"Elle était d’usage dans l’Église apostolique."],
[0,"À quelle date ces commandements ont-ils été révélés aux saints ?","Le 28 février 2021",["Le 8 juillet 2021","Le 27 décembre 2020","Le 12 août 2021"],"C’est la date donnée dans le titre."]
]},
{n:147,titre:"Mon ange ira devant toi, mon nom est en lui",q:[
[40,"À quel jour le ministère de Matthieu 25:6 est-il comparé ?","Le Yom Kippour",["La Pentecôte","Le sabbat","La Pâque"],"Pour la dispensation des nations."],
[43,"Dans quel chapitre le prophète Balaam fut-il tué ?","Nombres 31",["Nombres 6","Nombres 13","Nombres 21"],"Le passage est donné en avertissement."],
[70,"De quelles îles vient le Frère Kitione ?","Des îles Fidji",["Des Comores","Du Cap-Vert","Des Canaries"],"Il raconte une vision de 2014."]
]},
{n:148,titre:"L’humanité face à l’Ange du 24 Avril 1993",q:[
[62,"Dans Daniel 4, à qui Dieu enleva-t-Il l’intelligence et la raison ?","À Nébucadnetsar",["À Darius","À Belshatsar","À Saül"],"C’est un exemple de la souveraineté de Dieu."],
[48,"Selon Nombres 14, combien de fois le peuple avait-il tenté Dieu ?","Dix fois",["Trois fois","Sept fois","Quarante fois"],"Ils n’entreront pas dans la terre promise."],
[44,"Selon Lévitique 4, quel animal était amené par celui qui se confessait ?","Un jeune taureau",["Un cheval","Un chameau","Un aigle"],"Il devait être sans défaut."]
]},
{n:149,titre:"Les rêves et le jeûne dans le plan du Salut",q:[
[33,"En rêve, que veut dire perdre ses dents ?","Qu’on écoute des prédications « biberon »",["Qu’un voyage est proche","Qu’on deviendra riche","Qu’un enfant va naître"],"C’est l’interprétation donnée ici."],
[72,"Selon Luc 2, comment Anne servait-elle Dieu jour et nuit ?","Dans le jeûne et la prière",["En cousant des vêtements","En chantant dans les rues","En écrivant la loi"],"Elle était dans le temple."],
[48,"Quel chapitre de Job dit que Dieu parle dans les songes ?","Job 33",["Job 1","Job 19","Job 42"],"Et les hommes n’y prennent pas garde."]
]},
{n:150,titre:"Entre l’Ange et l’Agneau, qui veux-tu écouter ?",q:[
[47,"Avec quelle expression Josué était-il prophète comme Moïse ?","« Ainsi dit le Seigneur »",["« Il est écrit »","« En vérité »","« J’ai entendu dire »"],"Josué 24:1 à 2."],
[6,"De quel pays est le Frère Tanty Kitenge ?","Du Congo-Kinshasa",["Du Bénin","Du Sénégal","Du Kenya"],"Il avait fait un rêve en 1998."],
[50,"Dans quel chapitre Moïse les a-t-il établis comme sacrificateurs ?","Lévitique 8",["Lévitique 1","Lévitique 19","Lévitique 27"],"C’est la consécration de la sacrificature."]
]},
{n:151,titre:"Jugement sur les nations",q:[
[35,"Combien de temps le peuple tiré d’Égypte resta-t-il dans le désert ?","Quarante ans",["Sept ans","Quarante jours","Douze ans"],"Dans le désert du Sinaï."],
[36,"À la place de quel désert met-on celui d’Apocalypse 12:14 ?","Celui du Sinaï",["Celui de Juda","Celui de Gaza","Celui de Moab"],"Et Kacou Philippe à la place de Moïse."],
[0,"À quelle date ces oracles ont-ils été prononcés ?","Le 17 avril 2022",["Le 12 février 2022","Le 17 juillet 2022","Le 9 octobre 2022"],"C’est la date donnée dans le titre."]
]},
{n:152,titre:"Les dernières paroles de Kacou Philippe à Ewald Frank",q:[
[48,"Selon Luc 4:16, quel jour Jésus entra-t-Il dans la synagogue ?","Le jour du sabbat",["Le premier jour","Le jour de la Pâque","Le jour des expiations"],"« Selon sa coutume »."],
[49,"Auprès de qui Paul devait-il d’abord prendre le flambeau ?","Des apôtres",["Des pharisiens","Des Romains","Des anges"],"Le flambeau laissé par le Seigneur Jésus."],
[103,"Selon Ésaïe 44:26, que confirme Dieu ?","Les paroles de ses prophètes",["Les lois des rois","Les coutumes du peuple","Les décisions des sages"],"Mais non une mauvaise interprétation d’une vision."]
]},
{n:153,titre:"William Seymour, premier messager de Laodicée",q:[
[77,"Que fit écrire William Seymour sur le bâtiment ?","Apostolic Faith",["Only Believe","Morning Star","Midnight Cry"],"C’est-à-dire « La Foi Apostolique »."],
[19,"Selon Malachie 4:6, combien y a-t-il de ministères du même Élie ?","Deux",["Un","Trois","Quatre"],"« Relis bien Malachie 4:6 »."],
[46,"Quelle prophétie Pierre avait-il accomplie en tant que prophète ?","Joël 2:28",["Ésaïe 53:5","Michée 5:2","Jonas 2:1"],"Le jour de la Pentecôte."]
]},
{n:154,titre:"L’étape actuelle de ma mission",q:[
[54,"Que symbolisent les chaussures dans nos rêves ?","Le zèle ou l’effort",["La pauvreté","La maladie","Le mariage"],"C’est l’explication donnée ici."],
[66,"De quoi le téléphone et sa torche allumée sont-ils le type ?","De la lampe des dix vierges",["Du chandelier d’or","De la colonne de feu","De l’étoile des mages"],"Une image de notre temps."],
[52,"Dans Daniel 8:16, à qui est-il dit d’expliquer la vision ?","À Gabriel",["À Micaël","À Daniel","À Élie"],"« Gabriel, explique-lui la vision »."]
]},
{n:155,titre:"Instructions sur le prophétisme",q:[
[83,"Dans Actes 16:9, quelle vision changea le programme de Paul ?","Celle pour la Macédoine",["Celle pour l’Espagne","Celle pour l’Égypte","Celle pour la Syrie"],"Un exemple de conduite par vision."],
[54,"Que doit signifier « Je vais réfléchir » ?","Je vais chercher la volonté de Dieu",["Je refuse","Je vais dormir","Je vais demander l’avis de tous"],"C’est l’instruction donnée."],
[68,"Comme Moïse, qu’a-t-il reçu ?","Deux pierres",["Un bâton","Sept lampes","Un manteau"],"Ce sont deux prédications : prophétisme, et songes et visions."]
]},
{n:156,titre:"Instructions sur les songes et visions",q:[
[22,"Quel Esprit interprète les songes et visions ?","L’Esprit de Daniel",["L’Esprit de Jonas","L’Esprit de David","L’Esprit de Paul"],"« C’est l’Esprit de Daniel »."],
[40,"En rêve, que signifie se noyer dans l’eau ?","Être emporté par le péché ou des problèmes",["Recevoir le baptême","Faire un long voyage","Devenir riche"],"Si l’on prend ce chemin."],
[57,"En rêve, que peut représenter l’argent ?","Une bénédiction ou un don spirituel",["Une maladie","Une querelle","Un mensonge"],"Selon Matthieu 25:14 à 30."]
]},
{n:157,titre:"Le prophétisme, les songes et visions",q:[
[14,"Par quoi Joseph interpréta-t-il les songes en Égypte ?","Par un don",["Par une école","Par un livre","Par l’expérience des Égyptiens"],"Genèse 40 et 41."],
[21,"À quoi est comparée la fausse interprétation d’un rêve ?","À une fumée de cigarette",["À un arbre sans fruit","À un puits sec","À une porte fermée"],"Ou à une incantation."],
[66,"Sans quoi l’Église ne sera-t-elle jamais purifiée, blanchie et affinée ?","Les songes et visions",["Les voyages","Les grands temples","Les richesses"],"Selon Daniel 12:10."]
]},
{n:158,titre:"Les dons spirituels et leurs manifestations",q:[
[16,"Dans la journée, à quel moment doit-on prier ?","Le matin, avant d’avoir parlé avec les gens",["À midi précis","Juste après le repas","Au coucher du soleil seulement"],"Et la nuit, à notre premier réveil. En dehors de cela, chacun prie selon qu’il est conduit."],
[18,"À quoi sont comparés le baptême du Saint-Esprit et le don spirituel ?","À l’arc et à la flèche",["À la lampe et à l’huile","Au pain et au vin","À la clé et à la porte"],"Il n’y a pas de don spirituel sans Saint-Esprit."],
[20,"Sur la base de combien de révélations au moins reçoit-on une charge ?","Deux",["Une","Trois","Sept"],"Celui qui voit la première la garde secrète en attendant."],
[20,"Qu’est-ce qu’un parler en langues interprété par une autre personne ?","Une prophétie confirmée",["Un songe","Une prophétie douteuse","Une simple exhortation"],"Même conforme à la Bible, une prophétie a besoin d’être confirmée."]
]},
{n:159,titre:"Le réveil des dix vierges de Matthieu 25",q:[
[54,"Avec quel don Nathan prophétise-t-il sur David dans 2 Samuel 12 ?","Le don de sagesse",["Le don de guérison","Le parler en langues","Le don de miracles"],"Il s’adresse au roi avec sagesse."],
[63,"Selon 1 Corinthiens 14, combien de personnes jugent les révélations ?","Deux ou trois",["Une seule","Sept","Toute la ville"],"Pour savoir si elles viennent de Dieu."],
[94,"Dans 2 Rois 5, avec qui Élisée ne parle-t-il pas lui-même ?","Naaman",["Guéhazi","La Sunamite","Le roi d’Israël"],"Il lui envoie un messager."]
]},
{n:160,titre:"Notre disposition pour le réveil",q:[
[8,"Qu’est-ce qui est la vie des prophètes ?","La consécration",["La solitude","Le voyage","L’écriture"],"Cela ne signifie pas qu’ils sont tout le temps en jeûne."],
[109,"Dans 1 Samuel 5, qui tomba sur sa face devant l’Arche ?","Dagon",["Goliath","Saül","Éli"],"L’Arche de l’Éternel."],
[71,"Dans le songe de la Sœur, sur quoi l’homme était-il assis dans le ciel ?","Un bélier",["Un cheval blanc","Un trône","Un nuage de feu"],"Et le bélier fonçait sur la terre."]
]},
{n:161,titre:"Montez tous à la chambre haute !",q:[
[90,"De quel manteau le Seigneur doit-Il nous revêtir pour ce combat ?","Celui d’Élie",["Celui de Joseph","Celui de Saül","Celui d’Aaron"],"Pour le combat de la foi."],
[118,"Comme Élie dans 1 Rois 18, qu’a-t-il rétabli ?","L’autel de Dieu",["Le trône de David","Les murs de Jérusalem","L’arche de Noé"],"C’est la comparaison faite avec Élie."],
[7,"Comment Dieu dira-t-Il ce qu’Il veut dire à une assemblée ?","Par une vision ou une prophétie",["Par un vote","Par une lettre","Par un tirage au sort"],"C’est l’instruction donnée."]
]},
{n:162,titre:"Note pour la fin du Message de Matthieu 25:6",q:[
[29,"Que signifie Édiba ?","Source d’eau pure",["Montagne haute","Terre rouge","Grand arbre"],"Une rivière dans laquelle aucune autre ne s’est jetée."],
[23,"Dans quel chapitre le livre des sept sceaux est-il évoqué ici ?","Apocalypse 6",["Apocalypse 1","Apocalypse 15","Apocalypse 22"],"En méditant sur le songe."],
[31,"À quoi une vision est-elle comparée ?","À un écran que l’on regarde",["À un miroir brisé","À une lampe éteinte","À un chant lointain"],"Mais là, l’Ange se déplaçait autour de la table."]
]},
{n:163,titre:"Compte-rendu du voyage en Afrique du Sud, mars 2025",q:[
[90,"À quoi est comparé un service de guérison authentique ?","À un grand hôpital",["À une école","À un marché","À un tribunal"],"Il ne faut pas s’y laisser distraire."],
[6,"Dans la nuit de quelle date le prophète eut-il un songe très important ?","Du samedi au dimanche 26 janvier 2025",["Du vendredi 7 mars 2025","Du 24 au 25 décembre 2024","Du 9 au 10 avril 2025"],"C’était avant le voyage."],
[134,"Quel apôtre est sollicité par le service d’ordre ?","Pedro Aleixo",["Jacob Ahoudji","Raoul Sodokin","Mosili"],"Pour le cas d’une femme très malade."]
]},
{n:164,titre:"Miracles et guérisons en Afrique du Sud, mars 2025",q:[
[55,"Dans quelle ville se tenait le service du samedi 8 mars ?","À Johannesburg",["À Durban","Au Cap","À Harare"],"C’est un des témoignages rapportés."],
[19,"Où a eu lieu le service du 18 mars 2025 ?","À Nkomazi",["À Bulawayo","À Mutare","À Kinshasa"],"C’est la date donnée dans un témoignage."],
[71,"Dans quelle salle se tenait la réunion du 9 mars ?","Akasia Hall",["Le palais des sports","La cathédrale","Le stade national"],"C’est ce que rapporte un témoignage."]
]},
{n:165,titre:"Compte-rendu des services de guérison au Zimbabwe, avril 2025",q:[
[171,"Que signifie le nom Lucia, selon la révélation rapportée ?","Lumière",["Source","Étoile","Paix"],"Elle est liée à la vision de Kc.167:19-21."],
[21,"Quelle ville du Zimbabwe est citée avec Harare et Bulawayo ?","Mutare",["Lusaka","Pretoria","Maputo"],"À propos des représentations d’une église."],
[0,"En quel mois de 2025 ces services eurent-ils lieu ?","En avril",["En janvier","En juillet","En novembre"],"Le voyage en Afrique du Sud avait eu lieu en mars."]
]},
{n:166,titre:"Miracles et guérisons au Zimbabwe, avril 2025",q:[
[158,"Quelle destination plusieurs révélations indiquaient-elles après l’Afrique du Sud ?","Le Zimbabwe",["Le Kenya","Le Gabon","Le Bénin"],"Elles vinrent en mars 2025."],
[8,"À qui Élisée n’avait-il pas donné certains secrets dans 2 Rois 4:29 ?","À Guéhazi",["À Naaman","À Jéhu","À Hazaël"],"Le prophète en parle à propos de son départ."],
[18,"Combien de fois la vieille femme a-t-elle rêvé du prophète ?","Deux",["Une","Trois","Sept"],"C’est son témoignage."]
]},
{n:167,titre:"Témoignages après l’Afrique du Sud et le Zimbabwe",q:[
[119,"Par quoi les fils de Dieu brilleront-ils ?","Par les songes et visions",["Par leurs vêtements","Par leurs titres","Par leurs richesses"],"Le fils mâle d’Apocalypse 12 était un bébé lumineux."],
[126,"Quelle est la méthode par excellence, de génération en génération ?","Celle des dons",["Celle des livres","Celle des votes","Celle des calculs"],"Comme dans Daniel 8:16 et Apocalypse 17:7."],
[102,"Quel roi Dieu avait-Il quitté dans 1 Samuel 28 ?","Saül",["David","Salomon","Josias"],"Il faut alors le reconnaître et chercher la solution."]
]},
{n:168,titre:"Les services de guérison et les manifestations spirituelles",q:[
[74,"Avec quoi Samuel oignit-il Saül ?","Une fiole d’huile",["Une corne de vin","L’eau du Jourdain","Une branche d’hysope"],"1 Samuel 10:1."],
[73,"De quel instrument David jouait-il pour Saül ?","De la harpe",["De la trompette","Du tambour","De la flûte"],"1 Samuel 18:10."],
[110,"Dans Nombres 11, sur combien d’anciens Dieu répandit-Il l’Esprit ?","Soixante-dix",["Douze","Vingt-quatre","Quarante"],"L’Esprit qui était sur Moïse."]
]},
{n:169,titre:"Comme le Seigneur Jésus m’a envoyé, moi aussi, je vous envoie !",q:[
[2,"Tous les combien l’Église doit-elle connaître un nouveau réveil ?","Tous les 40 ans",["Tous les 7 ans","Tous les 12 ans","Tous les 100 ans"],"Selon le prophète Kacou Philippe."],
[93,"Quand la prière au domicile ou au téléphone est-elle possible ?","Par une révélation ou en cas d’urgence",["Tous les jours sans condition","Seulement le dimanche","Jamais"],"C’est l’instruction rapportée."],
[44,"Quel apôtre élève la prière entendue par une femme ?","Pedro",["Mosili","Aniceto","Jacob"],"C’est un des témoignages."]
]},
{n:170,titre:"La marche vers un réveil de l’Église",q:[
[70,"Quel homme de Juges 6:13 est donné en exemple de sincérité ?","Gédéon",["Samson","Jephthé","Barak"],"« Soyons sincères comme Gédéon »."],
[54,"Combien de minutes de prédication sont mentionnées pour certains ?","20 minutes",["5 minutes","60 minutes","90 minutes"],"Ils ont reçu de Dieu le don pour cela."],
[55,"Un prédicateur doit-il nécessairement avoir un don de guérison ?","Non, mais il doit avoir un rôle",["Oui, toujours","Oui, après sept mois","Non, et il n’a aucun rôle"],"Un rôle dans l’étape actuelle."]
]},
{n:171,titre:"Instructions sur les services de guérison",q:[
[85,"Selon Actes 2:41, de combien d’âmes le nombre des disciples augmenta-t-il en un jour ?","3000",["120","500","5000"],"En un seul jour."],
[11,"Qu’avait l’apôtre Paul dans la chair ?","Une écharde",["Une cicatrice","Une brûlure","Une marque royale"],"Elle sert ici de comparaison."],
[114,"Quelle femme fait connaître les merveilles de Dieu ?","La Samaritaine",["La Sunamite","Marthe","Lydie"],"Elle sert d’image pour l’évangélisation."]
]},
{n:172,titre:"Cantique pour le défilé des étoiles",q:[
[129,"Dans Genèse 37, en qui Dieu avait-Il caché la survie de ses frères ?","En Joseph",["En Juda","En Benjamin","En Ruben"],"L’homme le plus haï par ses frères."],
[64,"Jusqu’à combien de temps celui qui vient de se marier doit-il pouvoir revenir dans le rang ?","Sept mois",["Sept jours","Trois ans","Quarante jours"],"« Jusqu’à sept mois »."],
[93,"Selon Luc 18:19, que doit-on rejeter ?","Les qualificatifs de gloire",["Les malades","Les étrangers","Les songes"],"Et les honneurs à son endroit."]
]},
{n:173,titre:"Témoignages de miracles et guérisons",q:[
[130,"Quel apôtre tenait le service du 6 septembre à Samora ?","Aniceto",["Pedro Aleixo","Mosili","Raoul Sodokin"],"C’est un des témoignages rapportés."],
[90,"De quelle année datent les témoignages de ce samedi 6 septembre ?","2025",["2022","2023","2024"],"« Samedi 6 septembre 2025 »."]
]},
{n:174,titre:"Va maintenant en Amérique latine !",q:[
[33,"À quoi cette nouvelle dimension est-elle comparée ?","À une rentrée scolaire",["À une moisson","À un mariage","À un naufrage"],"Une dimension de la puissance et de la révélation."],
[39,"Selon Romains 8, qu’attend toute la création ?","Notre manifestation",["La pluie","Un nouveau roi","La fin des songes"],"Avec un ardent désir."],
[66,"Que symbolise aussi la couleur jaune ?","La lumière et la richesse",["La tristesse","Le jugement","La paix"],"Elle dit aussi de faire attention."]
]},
{n:175,titre:"Le Dieu de grâce et de miséricorde",q:[
[94,"À quoi un don de guérison est-il comparé ?","À un logiciel",["À un miroir","À une graine","À un bouclier"],"« Un don de guérison est comme un logiciel »."],
[58,"Dans 2 Rois 4:29, qu’avait dit Élisée à Guéhazi ?","De ne saluer personne en chemin",["De se laver sept fois","De vendre ses biens","De jeûner trois jours"],"Il l’envoyait en mission."],
[75,"Sans la révélation, à quoi revient la foi prophétique ?","À s’asseoir dans la chaire du prophète",["À bâtir sur le roc","À garder sa lampe","À semer en bonne terre"],"D’où l’importance de la révélation."]
]},
{n:176,titre:"De la volonté accordée à la volonté parfaite",q:[
[12,"Selon Deutéronome 34:9, pourquoi Josué était-il rempli de sagesse ?","Moïse avait posé ses mains sur lui",["Il avait étudié en Égypte","Il avait jeûné quarante jours","Il était fils de sacrificateur"],"Et les fils d’Israël l’écoutaient."],
[8,"Quel pays les apôtres Raoul Sodokin et Jacob Ahoudji sont-ils allés aider ?","Le Togo",["Le Mali","Le Kenya","Le Tchad"],"Avec la Sœur Yati Djanta, du Gabon."],
[28,"Au chapitre 23 de quel livre voit-on l’autel de Balaam ?","Les Nombres",["L’Exode","Les Juges","Josué"],"Il est donné en avertissement."]
]},
{n:177,titre:"La dimension des dons spirituels",q:[
[38,"Que doit dire tout chrétien, comme Paul dans 1 Corinthiens 9:16 ?","Malheur à moi si je n’évangélise pas",["J’ai combattu le bon combat","Ma grâce te suffit","Que votre oui soit oui"],"Prêcher l’Évangile est une obligation."],
[76,"Contre qui des prophètes avaient-ils prophétisé le mensonge ?","Néhémie",["Esdras","Zorobabel","Mardochée"],"Néhémie 6."],
[173,"Vers qui le petit Samuel se tournait-il dans 1 Samuel 3 ?","Éli",["Saül","Anne","David"],"Car il ne connaissait pas encore l’Éternel."]
]},
{n:178,titre:"Début de la restitution des dons spirituels",q:[
[178,"Comme qui faut-il rester calme, selon Actes 16 ?","Paul",["Pierre","Étienne","Jacques"],"Face à quelqu’un qui prophétise."],
[36,"Quel épisode de Nombres 22 les deux songes montraient-ils ?","Celui de Balaam",["Celui du serpent d’airain","Celui des douze espions","Celui de Coré"],"Le Frère Tridon se fortifia malgré tout."],
[97,"Quels animaux nomment la dimension que le Message traversera ?","Le bouc et le bélier",["Le lion et l’ours","L’aigle et le serpent","Le bœuf et l’âne"],"Selon Kc.158:123 à 126."]
]},
{n:179,titre:"Le rétablissement des dons spirituels",q:[
[52,"Qu’est-ce qui avait établi Paul dans le ministère, selon Actes 13 ?","Une prophétie",["Un vote","Une lettre de Pierre","Un héritage"],"Actes 13:1 à 3."],
[73,"Que représente un petit oiseau ?","Un don de prophétie",["Une épreuve","Un ange","Une assemblée"],"Deux petits oiseaux fusionnent pour en former un gros."],
[155,"Dans 2 Rois 3, que demanda Élisée devant les trois rois ?","Qu’on lui joue de la harpe",["Qu’on lui serve à manger","Qu’on lui donne une épée","Qu’on ferme les portes"],"C’était à cause de la circonstance."]
]},
{n:180,titre:"Le temps du rétablissement de l’Église selon Actes 3:21",q:[
[108,"Selon Actes 3:21, jusqu’à quand le Ciel devait-il retenir le Seigneur ?","Jusqu’au rétablissement de toutes choses",["Jusqu’à la chute de Rome","Jusqu’à la mort de Pierre","Jusqu’au retour des mages"],"Dieu en a parlé par ses saints prophètes."],
[157,"Que symbolise le paon ?","L’orgueil",["La paix","La sagesse","La fidélité"],"Les broderies rappelaient ses plumes."],
[121,"Dans quel désert Moïse fit-il tourner le peuple en rond ?","Celui de Séhir",["Celui de Sin","Celui de Juda","Celui de Paran"],"Deutéronome 2."]
]},
{n:181,titre:"Har Megiddo",q:[
[89,"Que n’a jamais mentionné Paul à propos d’Actes 13:2 ?","Qui avait prophétisé son ministère",["Le nom de sa ville","Le nom de ses parents","Le nombre de ses voyages"],"Le texte de ce chapitre est en anglais dans le projet."],
[147,"Que l’esprit d’Abraham Mazel a-t-il du mal à déformer ?","Le sens des visions",["Le sens des chants","Le sens des prières","Le sens des lois"],"Selon le texte anglais de ce chapitre."],
[23,"Dans quel pays se trouve l’assemblée d’Azovè ?","Au Bénin",["Au Togo","Au Ghana","Au Cameroun"],"L’apôtre Jacob Ahoudji y tint un service le 5 juin 2026."],
[1,"À quelle date ces oracles ont-ils été donnés aux saints ?","Le 4 août 2026",["Le 24 avril 2026","Le 8 juillet 2026","Le 7 juin 2026"],"Ils portent sur les manifestations spirituelles dans l’Église."],
[2,"Dans quelle dimension l’Église se trouve-t-elle, selon ce chapitre ?","Celle des dons spirituels",["Celle de la loi","Celle des sceaux","Celle du désert"],"Les prophéties sont une chose nouvelle à laquelle il faut s’habituer."],
[3,"À quel chapitre est liée la mise de côté des offices ?","Kc.179",["Kc.159","Kc.146","Kc.17"],"Certains pasteurs et prédicateurs sont alors devenus humbles."],
[6,"Que refusent de devenir les ennemis de Dieu et de l’Église ?","Comme de petits enfants",["Des docteurs","Des voyageurs","Des bâtisseurs"],"Ce sont ceux qui refusent de devenir comme de petits enfants."],
[8,"Sur quoi Israël pouvait-il pleurer dans le désert ?","La nourriture",["Les vêtements","Les maisons","Les chevaux"],"Ce qui a emporté Israël nous emportera si nous agissons comme lui."],
[11,"Par quels mots les premiers couples chrétiens se sont-ils appelés à cause de la sanctification ?","« Frère » et « Sœur »",["« Maître » et « Dame »","« Père » et « Mère »","« Ami » et « Amie »"],"L’Ange lui a inspiré cette explication."],
[13,"Dans la vision de William Branham, comment son épouse Hope l’appelle-t-elle au paradis ?","« Frère »",["« Prophète »","« Chéri »","« Seigneur »"],"Il s’attendait à un autre mot, mais elle l’appela « Frère »."],
[15,"À qui appartient-il de reprendre celui qui doit être repris ?","Au Saint-Esprit",["Au plus ancien","À l’interprète","Aux administrateurs"],"Il ne faut réprimander personne pendant les confessions publiques."],
[17,"La dimension du Saint-Esprit et des dons spirituels est le passage…","De la loi à la grâce",["De la grâce à la loi","De la nuit au silence","Du désert à la mer"],"C’est le passage de la loi à la grâce."],
[18,"Qu’est-ce qui est annulé à partir du chapitre Kc.181 ?","Les sanctions et mises en observation",["Les baptêmes","Les prières pour les malades","Les chants"],"Toutes les sanctions et observations dans le Message sont annulées."],
[20,"Qu’est-ce qui a produit bien plus de résultats que les prédications chez les pécheurs ?","Les dons spirituels",["Les livres","Les voyages","Les débats"],"Les dons spirituels ont eu beaucoup plus d’effet."],
[41,"Dans quel ordre viennent les esprits cités au paragraphe 41 ?","Bouc, bélier, Agneau",["Agneau, bouc, bélier","Bélier, Agneau, bouc","Lion, veau, aigle"],"L’Esprit de l’Agneau vient quand la crainte de Dieu demeure en eux."],
[42,"Où Dieu va-t-il ?","Là où réside sa crainte",["Là où il y a de grands temples","Là où il y a beaucoup de monde","Là où règne la richesse"],"« Dieu va là où réside sa crainte. »"],
[44,"Quand on prie pour un malade, que doit faire l’assemblée ?","Prier aussi et rester dans la foi",["Sortir en silence","Chanter jusqu’au soir","Attendre un signe"],"Même si la guérison n’est pas immédiate."],
[50,"Qu’est-ce que le discernement des pensées du cœur ?","Entendre ce que quelqu’un pense au moment où on lui parle",["Se souvenir de ses propres rêves","Lire les Écritures sans aide","Deviner l’avenir des nations"],"C’est entendre ce qu’une personne pense dans son cœur à cet instant."],
[53,"Dans la vision racontée au paragraphe 53, qu’y avait-il près du prophète ?","Un nuage blanc",["Un arbre en feu","Un lion couché","Une échelle"],"Le nuage entrait dans le prophète et en ressortait."],
[57,"Dans le rêve du paragraphe 57, sous quel arbre le prophète était-il assis ?","Un safoutier (poirier africain)",["Un figuier","Un olivier","Un palmier"],"Il y était assis seul et pleurait."],
[63,"Que doit faire un prophète pour ceux sur qui il a prophétisé ?","Intercéder pour eux",["S’éloigner d’eux","Les juger","Leur écrire"],"Il doit souhaiter la repentance du pécheur."],
[63,"Quel prophète de la Bible est cité à propos de ce handicap ?","Jonas",["Ésaïe","Amos","Osée"],"Il est difficile à beaucoup de prophètes de souhaiter la repentance du pécheur."],
[64,"Que dit-il d’une assemblée sans dons spirituels ?","Il n’y a pas de Dieu dans cette assemblée",["Elle est au commencement","Elle doit se taire","Elle doit déménager"],"N’acceptez jamais une église sans dons spirituels."],
[79,"Quelle prophétesse a reçu, par un homme, l’autorité de conduire ?","Débora",["Anne","Marie","Hulda"],"C’est par un homme que Dieu donna l’autorité à Débora."]
]},
{n:182,titre:"Les deux colombes de la vision de 1993",q:[
[1,"À quelle date ces oracles ont-ils été donnés aux saints ?","Le 8 septembre 2026",["Le 24 octobre 2026","Le 5 août 2026","Le 24 avril 2026"],"Ils portent sur la visitation des deux colombes de la vision du 24 avril 1993."],
[21,"À quelle distance de lui les deux colombes sont-elles venues ?","Trois mètres",["Un mètre","Sept mètres","Douze mètres"],"Elles vinrent de dessus les eaux et repartirent aussitôt, sans s’arrêter."],
[21,"À quoi les deux colombes sont-elles comparées ?","Aux deux motards devant un cortège officiel",["À deux témoins au tribunal","À deux gardes à une porte","À deux lampes dans la nuit"],"Leur venue précède la descente de l’Ange et de l’Agneau."],
[22,"Qu’est-ce que les deux colombes accomplissent ?","La distribution du vieux vin",["La distribution du vin nouveau","L’ouverture des sceaux","La fin de la persécution"],"Le vin nouveau ne viendra pas avant que cette distribution soit terminée."],
[29,"Pourquoi Élie et Moïse apparaissent-ils au Seigneur Jésus dans Luc 9 ?","Pour le fortifier",["Pour l’interroger","Pour le baptiser","Pour l’accompagner en Galilée"],"C’était par rapport à sa mort et à sa résurrection."]
]},
{n:183,titre:"Viens, Seigneur Jésus !",q:[
[5,"Qu’est-ce qu’un « flash de vision » ?","Ce qu’on voit en fermant les yeux, tout en étant conscient",["Un rêve qui se répète","Une voix entendue la nuit","Un songe raconté par un autre"],"Cela se passe de façon rapide, et ce n’est pas l’imagination."],
[12,"À quoi le bavardage est-il comparé ?","À une vomissure",["À un feu de paille","À une épine","À un vent du désert"],"Il est plus nuisible qu’un excès de table."],
[15,"Où Dieu envoie-t-il William Branham pour lui révéler les Sept Sceaux ?","À Tucson",["À Chicago","À Los Angeles","À New York"],"Il alla à Tucson, en Arizona, puis retourna prêcher à Jeffersonville."],
[26,"À quoi sont comparés un songe et son interprétation ?","À un médicament et sa notice",["À une graine et son fruit","À une porte et sa clé","À un arc et sa flèche"],"À l’étape actuelle, un songe est censé venir avec son interprétation."],
[11,"La nourriture est quelle part de la consécration ?","Un élément parmi d’autres",["La totalité","La part la plus élevée","Elle n’en fait pas partie"],"Le bavardage ou l’usage d’Internet peuvent aussi en faire une fausse consécration."]
]}
];
