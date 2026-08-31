const fiches = [
  {
    number: 1,
    title: "Les quatre types de phrases",
    month: "Septembre",
    corrections: [
      { heading: "Activité - Quel type?", lines: ["1. I - interrogative", "2. D - déclarative", "3. E - exclamative", "4. IMP - impérative"] },
      { heading: "Transformation", lines: ["1. Observez-vous la lune?", "2. Range les cartes."] },
    ],
  },
  {
    number: 2,
    title: "Comment reconnaître une phrase de base?",
    month: "Septembre",
    corrections: [
      { heading: "Pratique guidée", lines: [
        "1. Lina prépare une affiche. -> D oui; positive oui; active oui; neutre oui; personnelle oui. PHRASE DE BASE : OUI.",
        "2. Lina ne prépare pas d'affiche. -> D oui; positive non; active oui; neutre oui; personnelle oui. PHRASE DE BASE : NON.",
        "3. Une affiche est préparée par Lina. -> D oui; positive oui; active non; neutre oui; personnelle oui. PHRASE DE BASE : NON.",
        "4. Lina prépare-t-elle une affiche? -> D non; positive oui; active oui; neutre oui; personnelle oui. PHRASE DE BASE : NON.",
      ] },
    ],
  },
  {
    number: 3,
    title: "La phrase de base : je pratique",
    month: "Septembre",
    corrections: [
      { heading: "Phrase de base : oui ou non?", lines: [
        "1. OUI",
        "2. NON - la phrase est négative, donc elle n'est pas positive.",
        "3. NON - la phrase est passive, donc elle n'est pas active.",
        "4. NON - la phrase est interrogative, donc elle n'est pas déclarative.",
        "5. NON - la phrase est emphatique, donc elle n'est pas neutre.",
        "6. NON - la phrase est impersonnelle.",
      ] },
      { heading: "Retour au modèle de base", lines: ["1. Les scientifiques observent la planète.", "2. Noé enregistre une capsule.", "3. Samir vérifie le robot."] },
    ],
  },
  {
    number: 4,
    title: "Révision : types et phrase de base",
    month: "Septembre",
    corrections: [
      { heading: "Double classement", lines: [
        "1. Déclarative / OUI.",
        "2. Interrogative / NON : elle n'est pas déclarative.",
        "3. Déclarative / NON : elle est passive, et non active.",
        "4. Impérative / NON : elle n'est pas déclarative.",
      ] },
      { heading: "Retour au modèle", lines: ["1. Vous économisez le papier.", "2. Nous présenterons cette affiche demain."] },
    ],
  },
  {
    number: 5,
    title: "Les formes de phrases",
    month: "Septembre",
    corrections: [
      { heading: "Mission 1 - Positive ou négative?", lines: [
        "1. N - Nous n'oublions jamais nos lunettes.",
        "2. P -> Maya ne participe plus au club.",
        "3. P -> Ils n'ont pas trouvé d'indice.",
        "4. P -> Je ne veux jamais recommencer.",
      ] },
      { heading: "Mission 2 - Les autres formes", lines: ["1. EMPH. - forme emphatique", "2. PASS. - forme passive"] },
      { heading: "Défi éclair (modèle)", lines: ["Moi, j'aime les défis de logique."] },
    ],
  },
  {
    number: 6,
    title: "Le verbe conjugué et l'infinitif",
    month: "Septembre",
    corrections: [
      { heading: "Mission 1 - Détective du verbe", lines: [
        "1. peignent / peindre",
        "2. irons / aller",
        "3. veut / vouloir; apprendre et coder sont aussi des verbes à l'infinitif.",
        "4. faites / faire",
      ] },
      { heading: "Mission 2 - Conjugué ou infinitif?", lines: ["1. TERMINER -> I", "2. TERMINEZ -> C"] },
      { heading: "Défi éclair (modèle)", lines: ["Nous voulons construire une maquette. Voulons est conjugué; construire est à l'infinitif."] },
    ],
  },
  {
    number: 7,
    title: "Le nom, les déterminants et les pronoms sujets",
    month: "Septembre",
    corrections: [
      { heading: "Pratique guidée", lines: [
        "1. le Canada -> Canada : NP; déterminant : le",
        "2. mes camarades -> camarades : NC; déterminant : mes",
        "3. cette créativité -> créativité : NC; déterminant : cette",
        "4. la rivière Thames -> rivière : NC; Thames : NP; déterminant : la",
      ] },
      { heading: "Transformation guidée", lines: ["1. Ils présentent leur affiche.", "2. Vous rangez le matériel."] },
      { heading: "Défi éclair (modèle)", lines: ["Mon équipe prépare l'affiche. -> Elle prépare l'affiche."] },
    ],
  },
  {
    number: 8,
    title: "Le groupe verbal et le prédicat",
    month: "Octobre",
    corrections: [
      { heading: "Mission 1 - Repère le GV", lines: [
        "1. GV : applaudit; noyau : applaudit",
        "2. GV : explique son idée; noyau : explique",
        "3. GV : parlent de leur enquête; noyau : parlent",
        "4. GV : paraît efficace; noyau : paraît",
      ] },
      { heading: "Mission 2 - Quelle construction?", lines: ["1. V + GN", "2. V + ATTR."] },
      { heading: "Défi éclair (modèle)", lines: ["Les scientifiques observent attentivement les cellules au microscope."] },
    ],
  },
  {
    number: 9,
    title: "Le présent de l'indicatif",
    month: "Octobre",
    corrections: [
      { heading: "Mission 1 - Conjugue", lines: ["1. tu observes", "2. nous finissons", "3. elles prennent", "4. vous faites"] },
      { heading: "Mission 2 - Accorde", lines: ["1. On regarde la démonstration. La phrase est déjà correcte.", "2. Ma soeur et moi choisissons le thème."] },
      { heading: "Défi éclair (modèle)", lines: ["Le coeur pompe le sang dans tout le corps."] },
    ],
  },
  {
    number: 10,
    title: "Les marqueurs de relation et les organisateurs",
    month: "Octobre",
    corrections: [
      { heading: "Mission 1 - Quelle relation?", lines: ["car -> C", "c'est pourquoi -> K", "finalement -> O", "parce que -> C", "donc -> K", "ensuite -> O", "alors -> K", "d'abord -> O"] },
      { heading: "Mission 2 - Organise le mini-texte", lines: ["1. D'abord, notre équipe a choisi le sujet. Ensuite, elle a vérifié ses sources.", "2. Ensuite, elle a présenté son dépliant à la classe.", "3. Enfin, on a posé des questions et on a amélioré notre travail."] },
      { heading: "Défi éclair", lines: ["La glace fond; donc, le niveau de l'eau monte."] },
    ],
  },
  {
    number: 11,
    title: "Révision : GV, présent et liens entre les idées",
    month: "Octobre",
    corrections: [
      { heading: "Mission 1 - Analyse en trois gestes", lines: [
        "1. se contractent / les muscles / conséquence",
        "2. reçoit / le coeur / ordre",
        "3. protègent / les os / cause",
        "4. circule / le sang / ordre",
      ] },
      { heading: "Mission 2 - Corrige et relie", lines: ["1. Le cerveau contrôle le corps; donc, il envoie des messages.", "2. Nous observons le modèle; ensuite, nous notons nos questions."] },
      { heading: "Défi éclair (modèle)", lines: ["Les muscles travaillent parce que le cerveau leur envoie des messages."] },
    ],
  },
  {
    number: 12,
    title: "Le groupe nominal et ses accords",
    month: "Novembre",
    corrections: [
      { heading: "Le noyau et l'expansion", lines: [
        "1. noyau : maquette; expansion : de notre classe",
        "2. noyau : poutres; expansion : métalliques",
        "3. noyau : projet; expansion : qui nous rassemble",
        "4. noyau : cellule; expansions : minuscule et rouge",
      ] },
      { heading: "Accorde tout le GN", lines: ["1. des matériaux légers", "2. les nouvelles inventions canadiennes"] },
      { heading: "Défi éclair (modèle)", lines: ["une structure solide du pont"] },
    ],
  },
  {
    number: 13,
    title: "Le complément de phrase",
    month: "Novembre",
    corrections: [
      { heading: "Mission 1 - Quel sens?", lines: ["1. Dans le laboratoire -> L", "2. Comme la route est glacée -> C", "3. Chaque vendredi -> T", "4. Avec patience -> M"] },
      { heading: "Mission 2 - Déplace et ponctue", lines: ["1. En octobre, les feuilles changent de couleur.", "2. Pour protéger la planète, nous économisons l'eau."] },
      { heading: "Défi éclair (modèle)", lines: ["Comme il pleut abondamment, le match est annulé."] },
    ],
  },
  {
    number: 14,
    title: "L'imparfait de l'indicatif",
    month: "Novembre",
    corrections: [
      { heading: "Mission 1 - Forme le verbe", lines: [
        "jouer : je jouais; tu jouais; il/elle jouait; nous jouions; vous jouiez; ils/elles jouaient",
        "prendre : je prenais; tu prenais; il/elle prenait; nous prenions; vous preniez; ils/elles prenaient",
        "être : j'étais; tu étais; il/elle était; nous étions; vous étiez; ils/elles étaient",
      ] },
      { heading: "Mission 2 - Quelle valeur?", lines: ["1. D - description", "2. H - habitude", "3. A - arrière-plan", "4. D - description"] },
    ],
  },
  {
    number: 15,
    title: "Le futur simple",
    month: "Novembre",
    corrections: [
      { heading: "Mission 1 - Conjugue", lines: ["1. tu observeras", "2. nous prendrons", "3. elle sera", "4. vous ferez"] },
      { heading: "Mission 2 - Choisis le radical", lines: ["1. Un jour, nous irons sur Mars.", "2. Bientôt, ils verront le résultat."] },
      { heading: "Défi éclair (modèle)", lines: ["Dans vingt ans, des robots aideront les médecins à réaliser certaines opérations."] },
    ],
  },
  {
    number: 16,
    title: "La ponctuation essentielle",
    month: "Novembre",
    corrections: [
      { heading: "Mission 1 - Ajoute les signes", lines: ["1. Quelle réussite!", "2. Ferme le couvercle!", "3. Le prototype fonctionne.", "4. Pourquoi rit-il?"] },
      { heading: "Mission 2 - Virgule ou deux-points?", lines: ["1. Pour la recette, il faut trois fruits : des pommes, des poires et des prunes.", "2. Mon frère répond : « Je suis prêt. »"] },
      { heading: "Défi éclair (modèle)", lines: ["Dans mon coffre, je range une loupe, une carte et une boussole."] },
    ],
  },
  {
    number: 17,
    title: "Révision : GN, complément de phrase et temps verbaux",
    month: "Novembre",
    corrections: [
      { heading: "Mission 1 - Prépare la recette", lines: [
        "1. Hier, les pâtes épaisses reposaient sur la table.",
        "2. Dans dix minutes, cette garniture fruitée refroidira.",
        "3. Pendant la cuisson, les délicieuses odeurs remplissaient la cuisine.",
        "4. Après le repas, nos invités satisfaits repartiront.",
      ] },
      { heading: "Mission 2 - Déplace sans perdre le sens", lines: ["1. Avec soin, les élèves mesuraient les ingrédients.", "2. Vendredi, la classe dégustera les recettes."] },
      { heading: "Défi éclair (modèle)", lines: ["Après la cuisson, dépose les petits biscuits dorés sur une grille."] },
    ],
  },
  {
    number: 18,
    title: "Les familles de mots",
    month: "Décembre",
    corrections: [
      { heading: "Mission 1 - Trouve l'intrus", lines: ["1. chantier", "2. terrible", "3. litre", "4. fleuve"] },
      { heading: "Mission 2 - La lettre cachée", lines: ["1. long, grâce à longueur", "2. froid, grâce à froide"] },
      { heading: "Défi éclair", lines: ["jeu, joueur, joueuse, jouet"] },
    ],
  },
  {
    number: 19,
    title: "Les préfixes, les suffixes et les adverbes en -ment",
    month: "Décembre",
    corrections: [
      { heading: "Mission 1 - Décompose et comprends", lines: [
        "1. im/possible : im- signifie « qui n'est pas ».",
        "2. dés/accord : dés- indique le contraire ou la séparation.",
        "3. lav/able : -able signifie « qui peut être ».",
        "4. rapide/ment : -ment transforme l'adjectif en adverbe de manière.",
        "5. recycl/able : -able signifie « qui peut être ».",
        "6. embouteill/age : -age indique l'action ou son résultat.",
        "7. gentil/ment : -ment transforme l'adjectif en adverbe.",
        "8. ré/utilis/able : ré- signifie « de nouveau » et -able « qui peut être ».",
      ] },
      { heading: "Mission 2 - Fabrique un mot", lines: ["1. heureusement", "2. impossible"] },
      { heading: "Défi éclair", lines: ["Réutilisable signifie « qui peut être utilisé de nouveau » : ré- + utilis- + -able."] },
    ],
  },
  {
    number: 20,
    title: "Le groupe prépositionnel",
    month: "Décembre",
    corrections: [
      { heading: "Mission 1 - Repère le groupe", lines: ["1. vers l'école; préposition : vers", "2. de carton; préposition : de", "3. avec son partenaire; préposition : avec", "4. Après la pluie; préposition : après"] },
      { heading: "Mission 2 - Que complète-t-il?", lines: ["1. VERBE", "2. PHRASE"] },
      { heading: "Défi éclair (modèle)", lines: ["Après l'école, je travaille avec mon équipe."] },
    ],
  },
  {
    number: 21,
    title: "Coordination, subordination et juxtaposition",
    month: "Décembre",
    corrections: [
      { heading: "Mission 1 - Quel lien?", lines: ["1. C - coordination", "2. S - subordination", "3. J - juxtaposition", "4. C - coordination"] },
      { heading: "Mission 2 - Réunis les idées", lines: ["1. La lampe s'allume parce que le circuit est fermé.", "2. Je lis le plan et Maya assemble les pièces."] },
      { heading: "Défi éclair (modèle)", lines: ["Le circuit est fermé; donc, la lampe s'allume."] },
    ],
  },
  {
    number: 22,
    title: "Les homophones verbaux -er et -é",
    month: "Décembre",
    corrections: [
      { heading: "Mission 1 - Remplace pour vérifier", lines: ["1. recycler -> vendre", "2. préparé -> vendu", "3. dessiner -> vendre", "4. commencé -> vendu"] },
      { heading: "Mission 2 - Deux choix", lines: ["1. Nous avons décidé de participer.", "2. Pour gagner, il faut s'entraîner."] },
      { heading: "Défi éclair", lines: ["Dans « sans parler », sans est une préposition; le verbe qui la suit est donc à l'infinitif et se termine par -er."] },
    ],
  },
  {
    number: 23,
    title: "Révision : construire et relier les mots et les groupes",
    month: "Décembre",
    corrections: [
      { heading: "Mission 1 - De la forme au rôle", lines: ["1. FAMILLE", "2. CONJONCTION", "3. GPRÉP", "4. FAMILLE"] },
      { heading: "Mission 2 - -er ou -é?", lines: ["1. Nous avons décoré le bac avant de l'utiliser. -> vendu / vendre", "2. Pour économiser l'eau, le robinet est fermé rapidement. -> vendre / vendu"] },
      { heading: "Défi éclair (modèle)", lines: ["Après la collecte, nous réutilisons les boîtes et nous les rangeons dans le bac."] },
    ],
  },
  {
    number: 24,
    title: "L'adjectif et le groupe adjectival",
    month: "Janvier",
    corrections: [
      { heading: "Mission 1 - Q ou C?", lines: ["1. municipale -> C", "2. immense -> Q", "3. scientifique -> C", "4. courageuses -> Q"] },
      { heading: "Mission 2 - Fais les accords", lines: ["1. des citoyennes actives", "2. des actrices canadiennes"] },
      { heading: "Défi éclair (modèle)", lines: ["une magnifique exposition scientifique"] },
    ],
  },
  {
    number: 25,
    title: "Le sens des mots et les champs lexicaux",
    month: "Janvier",
    corrections: [
      { heading: "Mission 1 - Propre ou figuré?", lines: ["1. P - sens propre", "2. F - sens figuré", "3. F - sens figuré"] },
      { heading: "Mission 2 - Du général au précis", lines: ["1. véhicule -> automobile, vélo", "2. champ lexical de la forêt -> arbre, sentier, mousse", "3. rapide -> synonyme : vite; antonyme : lent"] },
      { heading: "Défi éclair", lines: ["Avoir la tête dans les nuages signifie être distrait, rêveur ou peu attentif à ce qui se passe autour de soi."] },
    ],
  },
  {
    number: 26,
    title: "Le passé composé et ses auxiliaires",
    month: "Janvier",
    corrections: [
      { heading: "Mission 1 - Avoir ou être?", lines: ["1. nous avons mangé", "2. ils sont partis", "3. j'ai vu", "4. elles se sont levées"] },
      { heading: "Mission 2 - Fais l'accord avec être", lines: ["1. Les filles sont arrivées.", "2. Milo et Jade sont partis."] },
      { heading: "Défi éclair (modèle)", lines: ["Avec avoir : J'ai terminé mon projet.", "Avec être : Mes amies sont arrivées tôt."] },
    ],
  },
  {
    number: 27,
    title: "Révision : enrichir un récit au passé composé",
    month: "Janvier",
    corrections: [
      { heading: "Mission 1 - Enrichis et conjugue", lines: ["1. La corneille rusée a déposé le fromage.", "2. Les fourmis travailleuses ont préparé leurs réserves.", "3. La cigale affamée est arrivée près de la maison.", "4. Les grands arbres sont devenus silencieux."] },
      { heading: "Mission 2 - Sens propre ou figuré?", lines: ["1. FIGURÉ : le vent est présenté comme un animal dont le froid mord les joues.", "2. PROPRE : le loup utilise réellement ses dents pour mordre la branche."] },
      { heading: "Défi éclair (modèle)", lines: ["La peur a noué mon estomac lorsque j'ai entendu le bruit."] },
    ],
  },
  {
    number: 28,
    title: "Imparfait ou passé composé?",
    month: "Février",
    corrections: [
      { heading: "Mission 1 - Choisis le temps", lines: ["1. Pendant que nous marchions, la pluie a commencé.", "2. Tous les étés, ma famille visitait le Nord.", "3. Le ciel était sombre quand l'avion a décollé.", "4. Soudain, le chien a bondi hors du buisson."] },
      { heading: "Mission 2 - Justifie", lines: ["1. D - description à l'imparfait", "2. E - événement au passé composé"] },
      { heading: "Défi éclair (modèle)", lines: ["La nuit était sombre et silencieuse. Soudain, une étoile filante a traversé le ciel."] },
    ],
  },
  {
    number: 29,
    title: "La ponctuation du dialogue",
    month: "Février",
    corrections: [
      { heading: "Mission 1 - Répare le dialogue", lines: ["1. Maya demande : « Où est la carte? »", "2. « Je l'ai, répond Léo. Elle est dans mon sac. »"] },
      { heading: "Mission 2 - Verbes de parole précis", lines: ["1. « Je ne suis pas certain », murmure-t-il doucement.", "2. « Nous avons gagné! » s'écrie-t-elle."] },
      { heading: "Défi éclair (modèle)", lines: ["- As-tu trouvé l'indice? demande Lila.", "- Oui, il était caché sous la table! répond Amir."] },
    ],
  },
  {
    number: 30,
    title: "Le conditionnel présent",
    month: "Février",
    corrections: [
      { heading: "Mission 1 - Forme le conditionnel", lines: ["1. je voudrais", "2. tu pourrais", "3. elle serait", "4. vous feriez"] },
      { heading: "Mission 2 - Quel emploi?", lines: ["1. POLITESSE", "2. CONDITION"] },
      { heading: "Défi éclair (modèle)", lines: ["Si j'étais responsable de la cour d'école, j'ajouterais des zones calmes et davantage de jeux accessibles."] },
    ],
  },
  {
    number: 31,
    title: "La reprise de l'information",
    month: "Février",
    corrections: [
      { heading: "Mission 1 - Choisis une reprise", lines: ["1. Mila prend la carte. Elle l'ouvre.", "2. Le renard approche. L'animal écoute.", "3. J'adore les tulipes. Ces fleurs colorent le jardin.", "4. Le violon résonne. L'instrument accompagne la chanson."] },
      { heading: "Mission 2 - Évite l'ambiguïté", lines: ["1. Noah rejoint Sami. Sami porte le sac.", "2. Ava montre la photo à Lina. La photo est floue."] },
      { heading: "Défi éclair (modèle)", lines: ["Le renard roux avance dans la neige. L'animal écoute un bruit sous les branches. Il bondit soudainement."] },
    ],
  },
  {
    number: 32,
    title: "Révision : raconter clairement au passé",
    month: "Février",
    corrections: [
      { heading: "Mission 1 - Choisis le temps et la reprise", lines: ["1. Les explorateurs avançaient quand ils ont aperçu une lumière.", "2. Le chien dormait lorsqu'il a entendu un bruit.", "3. La guide expliquait le trajet quand elle a perdu la carte.", "4. Les flocons tourbillonnaient lorsqu'ils ont couvert le sentier."] },
      { heading: "Mission 2 - Fais entendre les voix", lines: ["Noé demande : « Où mène cette piste?", "- Je l'ignore, répond Lina, mais observons les traces. »"] },
      { heading: "Défi éclair (modèle)", lines: ["- Elle semble se diriger vers la rivière, remarque Noé.", "- Suivons-la prudemment, lui répond Lina."] },
    ],
  },
  {
    number: 33,
    title: "Le complément direct et le complément indirect",
    month: "Mars",
    corrections: [
      { heading: "Mission 1 - CD ou CI?", lines: ["1. à sa grand-mère -> CI", "2. une affiche -> CD", "3. de leur découverte -> CI", "4. tes voisins -> CD"] },
      { heading: "Mission 2 - Remplace par un pronom", lines: ["1. Nous leur écrivons.", "2. Il les achète."] },
      { heading: "Défi éclair (modèle)", lines: ["CD : Nous préparons notre présentation.", "CI : Nous parlons à notre enseignante."] },
    ],
  },
  {
    number: 34,
    title: "L'attribut du sujet",
    month: "Mars",
    corrections: [
      { heading: "Mission 1 - Trouve l'attribut", lines: ["1. paraissent -> efficaces", "2. est -> un musicien", "3. demeurent -> glissantes", "4. a l'air -> vraie"] },
      { heading: "Mission 2 - Attribut ou CD?", lines: ["1. un casque -> CD", "2. prudente -> ATTR."] },
      { heading: "Défi éclair", lines: ["Les expériences semblent réussies."] },
    ],
  },
  {
    number: 35,
    title: "La cohérence et l'accord sujet-verbe",
    month: "Mars",
    corrections: [
      { heading: "Mission 1 - Accorde le verbe", lines: ["1. préparent", "2. brillent", "3. avance", "4. choisissons"] },
      { heading: "Mission 2 - Répare la cohérence", lines: ["1. Le pont bouge; donc, il n'est pas sécuritaire.", "2. Maya vérifie le calcul; donc, elle corrige l'erreur."] },
      { heading: "Défi éclair (modèle)", lines: ["Au-dessus du lac volent trois grands hérons."] },
    ],
  },
  {
    number: 36,
    title: "Révision : les fonctions autour du verbe",
    month: "Mars",
    corrections: [
      { heading: "Mission 1 - Quelle fonction?", lines: ["1. AUX RESPONSABLES -> CI", "2. ÉQUITABLE -> ATTRIBUT", "3. UNE SOLUTION -> CD", "4. À LA QUESTION -> CI"] },
      { heading: "Mission 2 - Remplace et accorde", lines: ["1. La déléguée l'explique aux groupes.", "2. Les membres leur répondent."] },
      { heading: "Défi éclair (modèle)", lines: ["Attribut : Le ciel devient sombre.", "CI : Nous parlons à notre guide."] },
    ],
  },
  {
    number: 37,
    title: "Les pronoms et les mots de reprise",
    month: "Avril",
    corrections: [
      { heading: "Mission 1 - Le bon pronom", lines: ["1. Elle lui parle.", "2. Nous y allons.", "3. Il en mange.", "4. Nous préparons le décor."] },
      { heading: "Mission 2 - Relie avec qui", lines: ["1. La scientifique qui a fait la découverte explique.", "2. Le vélo qui roule très vite est rouge."] },
      { heading: "Défi éclair (modèle)", lines: ["La scientifique qui présente son invention nous l'explique."] },
    ],
  },
  {
    number: 38,
    title: "Les homophones grammaticaux",
    month: "Avril",
    corrections: [
      { heading: "Mission 1 - Choisis selon le sens", lines: ["1. Lina range ses pinceaux.", "2. C'est une excellente idée!", "3. Il met son manteau, mais il garde son foulard.", "4. Veux-tu du thé ou du lait?", "5. Les élèves présentent leurs projets."] },
      { heading: "Mission 2 - Utilise le remplacement", lines: ["1. On va à la piscine.", "2. Les élèves sont prêts et chacun prend son sac."] },
      { heading: "Défi éclair (modèle)", lines: ["Où ranges-tu ton livre?", "Veux-tu lire ou dessiner?"] },
    ],
  },
  {
    number: 39,
    title: "Les figures de style",
    month: "Avril",
    corrections: [
      { heading: "Mission 1 - Nomme l'effet", lines: ["1. C - comparaison", "2. O - onomatopée", "3. M - métaphore", "4. R - répétition"] },
      { heading: "Mission 2 - Crée une image", lines: ["1. Il court comme le vent.", "2. La ville danse toute la nuit."] },
      { heading: "Défi éclair (modèle)", lines: ["Dans mon sac, j'ai une carte, une boussole, une lampe, une corde et une gourde."] },
    ],
  },
  {
    number: 40,
    title: "Révision : reprises, homophones et images",
    month: "Avril",
    corrections: [
      { heading: "Mission 1 - Répare la cohérence", lines: ["1. Lina range ses affiches; elle les présentera demain.", "2. Leur équipe explique leur idée; la classe l'écoute.", "3. On protège la rivière; les bénévoles l'ont nettoyée.", "4. Où irons-nous : au parc ou près du lac?"] },
      { heading: "Mission 2 - Donne de la force au message", lines: ["1. La rivière serpente joyeusement entre les rochers.", "2. Les bénévoles sont rapides comme l'éclair."] },
      { heading: "Défi éclair (modèle)", lines: ["Notre planète est un trésor : protégeons-la!"] },
    ],
  },
  {
    number: 41,
    title: "Les terminaisons verbales homophones",
    month: "Mai",
    corrections: [
      { heading: "Mission 1 - -er, -é ou -ez?", lines: ["1. Vous regardez les élèves dessiner.", "2. Elle a oublié de fermer la porte.", "3. Pour gagner, vous devez pratiquer.", "4. Nous avons commencé à assembler."] },
      { heading: "Mission 2 - -ais, -ait ou -aient?", lines: ["1. Je regardais le ciel.", "2. On avançait lentement.", "3. Ils parlaient doucement."] },
      { heading: "Défi éclair", lines: ["Dans « Les joueuses préparaient leur stratégie », le sujet est à la 3e personne du pluriel et le verbe est à l'imparfait; on choisit donc -aient."] },
    ],
  },
  {
    number: 42,
    title: "La voix d'auteur et les adverbes",
    month: "Mai",
    corrections: [
      { heading: "Mission 1 - Classe les adverbes", lines: ["1. rapidement -> M", "2. ailleurs -> L", "3. bientôt -> T", "4. prudemment -> M"] },
      { heading: "Mission 2 - Change le ton", lines: ["1. Ce jeu coopératif est captivant.", "2. Il a assemblé le mécanisme."] },
      { heading: "Défi éclair (modèle)", lines: ["Le chien se dirige prudemment vers la porte."] },
    ],
  },
  {
    number: 43,
    title: "L'impératif présent",
    month: "Mai",
    corrections: [
      { heading: "Mission 1 - Conjugue sans sujet", lines: ["1. Ferme.", "2. Finissons.", "3. Prenez.", "4. Sois."] },
      { heading: "Mission 2 - Le trait d'union", lines: ["1. Va-y maintenant.", "2. Manges-en une petite quantité."] },
      { heading: "Défi éclair (modèle)", lines: ["Verse l'eau dans le bécher.", "Observons la réaction.", "Notez la température."] },
    ],
  },
  {
    number: 44,
    title: "L'accord du participe passé",
    month: "Mai",
    corrections: [
      { heading: "Mission 1 - Avec être", lines: ["1. Les équipes sont arrivées.", "2. Noah et Mia sont revenus.", "3. Elle est restée.", "4. Ils se sont levés."] },
      { heading: "Mission 2 - Avoir ou participe seul", lines: ["1. Les fenêtres sont fermées.", "2. Les filles ont gagné le match."] },
      { heading: "Défi éclair", lines: ["Les visiteuses sont entrées et ont observé les œuvres."] },
    ],
  },
  {
    number: 45,
    title: "Révision : verbes, consignes et voix d'auteur",
    month: "Mai",
    corrections: [
      { heading: "Mission 1 - Choisis et justifie", lines: [
        "1. Vous devez préparer trois questions. -> devez : sujet vous; préparer : infinitif après devoir.",
        "2. La personne invitée est arrivée tôt. -> avec être, le participe passé s'accorde avec personne, féminin singulier.",
        "3. Les élèves ont commencé à enregistrer. -> commencé : participe passé avec avoir; enregistrer : infinitif après à.",
        "4. Écoutez attentivement et notez les idées importantes. -> impératif, 2e personne du pluriel : -ez.",
      ] },
      { heading: "Mission 2 - Adapte la voix", lines: ["1. Pourriez-vous me décrire votre travail?", "2. Avez-vous aimé réaliser votre projet? Pourquoi?"] },
      { heading: "Défi éclair (modèle)", lines: ["Présentez clairement votre démarche.", "Qu'aimeriez-vous améliorer dans un prochain projet?"] },
    ],
  },
  {
    number: 46,
    title: "Consolidation : la grande enquête grammaticale",
    month: "Juin",
    corrections: [
      { heading: "Mission 1 - Analyse complète", lines: ["1. Sujet de P : nos équipes", "2. Prédicat de P : présenteront leurs inventions au gymnase", "3. Complément de P : Demain", "4. Verbe et temps : présenteront, futur simple"] },
      { heading: "Mission 2 - Corrige et explique", lines: ["1. Hier, les deux scientifiques sont arrivés et ont commencé à observer.", "2. Quels outils utiliseras-tu pour réussir l'expérience?"] },
      { heading: "Défi éclair (modèle)", lines: ["Je relis ma phrase parce que je veux vérifier tous les accords.", "Stratégie utilisée : j'ai repéré le sujet de chaque verbe, puis j'ai vérifié sa personne et son nombre."] },
    ],
  },
];

const months = ["Tous", "Septembre", "Octobre", "Novembre", "Décembre", "Janvier", "Février", "Mars", "Avril", "Mai", "Juin"];
let selectedNumber = 1;
let revealed = false;

const elements = {
  search: document.querySelector("#fiche-search"),
  month: document.querySelector("#month-filter"),
  count: document.querySelector("#result-count"),
  list: document.querySelector("#book-list"),
  meta: document.querySelector("#fiche-meta"),
  title: document.querySelector("#fiche-title"),
  layout: document.querySelector("#worksheet-layout"),
  link: document.querySelector("#fiche-link"),
  image: document.querySelector("#fiche-image"),
  answerSheet: document.querySelector("#answer-sheet"),
  reveal: document.querySelector("#reveal-button"),
  answer: document.querySelector("#answer-content"),
  previous: document.querySelector("#previous"),
  next: document.querySelector("#next"),
  current: document.querySelector("#current-number"),
};

function imagePath(number) {
  return "fiches/fiche-" + String(number).padStart(2, "0") + ".jpg";
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;",
  })[character]);
}

function filteredFiches() {
  const term = elements.search.value.trim().toLocaleLowerCase("fr");
  const month = elements.month.value;
  return fiches.filter((fiche) => {
    const matchesMonth = month === "Tous" || fiche.month === month;
    const text = (fiche.number + " " + fiche.title + " " + fiche.month).toLocaleLowerCase("fr");
    return matchesMonth && (!term || text.includes(term));
  });
}

function renderList() {
  const filtered = filteredFiches();
  elements.count.textContent = filtered.length + " fiche" + (filtered.length > 1 ? "s" : "");
  elements.list.innerHTML = filtered.map((fiche) => `
    <button class="book-tab ${fiche.number === selectedNumber ? "active" : ""}" data-number="${fiche.number}" ${fiche.number === selectedNumber ? 'aria-current="page"' : ""}>
      <span class="book-number">${String(fiche.number).padStart(2, "0")}</span>
      <span><strong>${escapeHtml(fiche.title)}</strong><small>${escapeHtml(fiche.month)}</small></span>
    </button>`).join("");
}

function renderAnswer(fiche) {
  elements.answer.innerHTML = `
    <div class="answer-intro"><p>Corrigé · Fiche ${fiche.number}</p><strong>Réponses complètes et modèles de niveau 4</strong></div>
    ${fiche.corrections.map((section) => `
      <section class="correction-section">
        <h3>${escapeHtml(section.heading)}</h3>
        <ol>${section.lines.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}</ol>
      </section>`).join("")}`;
}

function renderSelected() {
  const fiche = fiches.find((item) => item.number === selectedNumber) || fiches[0];
  const source = imagePath(fiche.number);
  elements.meta.textContent = "Fiche " + fiche.number + " · " + fiche.month;
  elements.title.textContent = fiche.title;
  elements.link.href = source;
  elements.image.src = source;
  elements.image.alt = "Fiche " + fiche.number + " - " + fiche.title;
  elements.current.textContent = fiche.number;
  elements.previous.disabled = fiche.number === 1;
  elements.next.disabled = fiche.number === 46;
  renderAnswer(fiche);
  updateReveal();
  renderList();
}

function updateReveal() {
  elements.answerSheet.classList.toggle("revealed", revealed);
  elements.layout.classList.toggle("with-correction", revealed);
  elements.reveal.setAttribute("aria-expanded", String(revealed));
  elements.reveal.innerHTML = `<span aria-hidden="true">${revealed ? "×" : "✓"}</span>${revealed ? "Masquer le corrigé" : "Afficher le corrigé"}`;
}

function choose(number) {
  selectedNumber = Math.min(46, Math.max(1, number));
  revealed = false;
  renderSelected();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

months.forEach((month) => {
  const option = document.createElement("option");
  option.value = month;
  option.textContent = month;
  elements.month.append(option);
});

elements.search.addEventListener("input", renderList);
elements.month.addEventListener("change", renderList);
elements.list.addEventListener("click", (event) => {
  const button = event.target.closest("[data-number]");
  if (button) choose(Number(button.dataset.number));
});
elements.reveal.addEventListener("click", () => { revealed = !revealed; updateReveal(); });
elements.previous.addEventListener("click", () => choose(selectedNumber - 1));
elements.next.addEventListener("click", () => choose(selectedNumber + 1));

renderSelected();
