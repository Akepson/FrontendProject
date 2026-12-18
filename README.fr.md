# Akepson — Portfolio personnel

> **Des projets, des idées et un parcours en construction.**  
> Un espace personnel pour découvrir les projets, les idées et le parcours d'apprentissage derrière le code.

[English](README.md) · [Français](README.fr.md)

## À propos du projet

Bonjour, je suis **Akepson**, étudiant en informatique à la **RPTU de Kaiserslautern, en Allemagne**.

J'ai créé ce portfolio pour présenter davantage qu'une simple liste de technologies. Il rassemble les projets auxquels je contribue, les compétences que je développe, les collaborations auxquelles je prends part et les sujets qui nourrissent ma curiosité.

Mes centres d'intérêt actuels sont le **génie logiciel, l'intelligence artificielle et le machine learning**. J'apprends en construisant, en expérimentant, en posant des questions et en améliorant ce que je réalise. Ce site fait lui-même partie de cette démarche.

L’identité visuelle repose sur un fond sombre, une typographie affirmée, des accents rouges et des illustrations créées pour les projets. L’idée est de proposer une page personnelle, facile à parcourir, qui laisse le travail au premier plan.

## L'expérience proposée

- **Une introduction claire** — qui je suis, ce que j'étudie et vers quoi je souhaite évoluer.
- **Une page d'accueil par profils** — les visiteurs choisissent Recruiter, Developer ou Curious mind et sont dirigés vers les rubriques du portfolio qui correspondent le mieux à leur intérêt. Il s'agit d'une navigation, pas de comptes utilisateurs ni d'un système d'authentification.
- **Les projets sélectionnés** — une présentation visuelle de projets individuels et collectifs, avec des liens vers leurs dépôts.
- **Les compétences et l'apprentissage** — un aperçu des outils que j'utilise et des domaines que je développe.
- **Mon parcours** — du contexte sur ma progression, plutôt qu'une accumulation de déclarations invérifiables.
- **Des liens de contact** — pour poursuivre simplement la conversation.

L'interface comprend également une mise en page responsive, un menu mobile, des animations discrètes et la prise en compte du réglage d'accessibilité `prefers-reduced-motion`.

## Projets sélectionnés

### [SmartMensa — projet d'équipe](https://gitlab.rhrk.uni-kl.de/ruw43piz/smart-mensa)

Une initiative universitaire autour de la digitalisation de la restauration et de la prévision de la demande en plats, afin d'aider la cuisine à planifier sa production et à réduire le gaspillage alimentaire. Le portfolio le présente comme un projet collectif. Le portfolio le présente comme une réalisation collective ; le dépôt du projet permet d'en découvrir le contexte et les éléments techniques.

**Contexte :** projet d'équipe · **Technologies présentées dans le portfolio :** Java, Spring Boot, REST API.

### [Employee Management API](https://github.com/Akepson/JavaSprintBoot)

Un projet personnel d'apprentissage du backend Java, centré sur la gestion de fiches employés. Le dépôt contient un `EmployeeController`, un `EmployeeService` et un repository Spring Data JPA. Le contrôleur expose des routes de création, de liste, de consultation par identifiant et de mise à jour.

**Configuration actuelle des données :** le fichier `application.properties` vérifié configure une base H2 en mémoire. Le connecteur MySQL est présent dans les dépendances Maven, mais MySQL n'est pas la source de données active dans cette configuration. Une méthode de suppression existe dans le service, mais le contrôleur n'expose pas encore de route DELETE.

**Technologies :** Java, Spring Boot, Spring Data JPA, H2.

### [Assistant personnel basé sur l'IA](https://github.com/Akepson/MyAssisstantBot)

Un petit assistant Python en ligne de commande qui se connecte à Ollama, utilise le modèle `llama3` par défaut et affiche la réponse au fur et à mesure, jeton par jeton. Le contexte de conversation reste en mémoire pendant l'exécution du script ; l'implémentation actuelle n'écrit pas d'historique persistant dans un fichier local.

**Technologies :** Python, Ollama, Llama 3. **Statut :** premier prototype personnel.

### [ASCII Christmas Animation](https://github.com/Akepson/ascii-christmas-animation)

Un projet d'ingénierie créative qui transforme une référence visuelle en animation ASCII au format portrait. La [PR de travail #11](https://github.com/Akepson/ascii-christmas-animation/pull/11) décrit une composition de 1080 × 1920, une cible de 60 FPS, une séquence d'environ 18 secondes, une révélation par particules, des éléments animés et un export H.264.

La PR indique **87 tests réussis sur Python 3.10, 3.11 et 3.12**. Le rendu maître en pleine résolution doit encore être inspecté visuellement et les performances doivent être profilées ; le projet est donc présenté comme étant en cours de développement.

**Technologies :** Python, Pillow, NumPy, FFmpeg. **Statut :** développement actif.

Les couvertures visuelles du portfolio sont des illustrations éditoriales créées pour le site, et non des captures d'écran des applications. De vraies captures pourront être ajoutées lorsqu'elles seront disponibles et vérifiées.

## Technologies

- **HTML5** pour une structure de page sémantique.
- **CSS3** pour la mise en page, le responsive, les effets visuels et les animations.
- **JavaScript natif** pour les interactions des profils, la navigation et les comportements progressifs.
- **Google Fonts** pour les polices Space Grotesk et DM Sans.

Le projet ne dépend actuellement d'aucun framework, gestionnaire de paquets ou étape de compilation. Il s'agit d'un site statique léger.

## Lancer le site en local

Cloner le dépôt :

```bash
git clone https://github.com/Akepson/FrontendProject.git
cd FrontendProject
```

Démarrer un serveur local :

```bash
python -m http.server 8000
```

Ouvrir ensuite [http://localhost:8000](http://localhost:8000) dans un navigateur.

Une extension d'éditeur telle que Live Server convient également. Une connexion Internet est nécessaire pour charger les polices hébergées par Google Fonts ; la structure et les feuilles de style locales restent dans le dépôt.

## Structure du projet

```text
FrontendProject/
├── index.html          # Page principale et contenu du portfolio
├── portfolio.css       # Identité visuelle et mise en page responsive
├── portfolio.js        # Interactions légères
├── images/             # Images déjà présentes (certaines ne sont pas utilisées)
├── Documents/          # Documents de référence conservés
├── README.md           # Documentation du projet (anglais)
├── README.fr.md        # Documentation en français
└── .gitignore          # Fichiers locaux et éditeurs à ignorer
```

## Garder un portfolio sincère et utile

Un portfolio doit permettre de comprendre le travail présenté et la personne qui le réalise. Pour faire évoluer ce projet :

1. Présenter le problème ou la motivation avant d'énumérer les technologies.
2. Préciser ce qui a été réalisé individuellement et ce qui relève d'un travail d'équipe.
3. Distinguer les projets terminés des expérimentations et des apprentissages en cours.
4. Ajouter des résultats mesurables uniquement lorsqu'ils sont vérifiables.
5. Garder les liens à jour et vérifier que chaque carte mène au bon dépôt.
6. Privilégier les vraies captures d'écran et les explications aux affirmations décoratives.

L'objectif est de montrer une progression avec clarté et humilité, tout en facilitant la prise de contact.

## Accessibilité et maintenance

La page utilise des repères sémantiques, un lien d'accès direct au contenu, des boutons natifs pour les profils interactifs, des panneaux de détails natifs pour les projets et des attributs ARIA pour le menu mobile et l'état du profil sélectionné. Les préférences de réduction des animations sont également prises en compte dans les styles et le script.

Avant de publier une modification, vérifier le rendu sur ordinateur et mobile, naviguer au clavier, tester chaque lien de projet et de contact, puis contrôler le menu mobile et les profils.

## Déploiement

Ce dépôt contient un site statique qui peut être hébergé avec GitHub Pages :

1. Ouvrir les **Settings** du dépôt.
2. Sélectionner **Pages**.
3. Choisir **Deploy from a branch**.
4. Sélectionner la branche `main` et le dossier `/(root)`, puis enregistrer.

L'adresse publique dépend de la configuration GitHub Pages du dépôt. Aucune URL de démonstration n'est indiquée tant que le déploiement n'a pas été configuré et vérifié.

## Contact

- **GitHub :** [github.com/Akepson](https://github.com/Akepson)
- **LinkedIn :** [linkedin.com/in/akepson](https://www.linkedin.com/in/akepson/)
- **E-mail :** [blondelkepguie@yahoo.com](mailto:blondelkepguie@yahoo.com)

Les retours constructifs, les idées de collaboration et les échanges autour du logiciel, de l'IA et de l'apprentissage sont les bienvenus.

## Licence

Aucune licence n'a encore été définie pour ce dépôt. Merci de contacter son propriétaire avant toute réutilisation ou redistribution de son contenu.
