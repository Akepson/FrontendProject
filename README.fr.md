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
- **Une page de couverture avec trois expériences distinctes** — la page d'accueil affiche uniquement la question « What brings you here? » et les choix Recruiter, Developer et Curious mind. Chaque choix ouvre sa propre page, avec un contenu adapté à ce visiteur. Un lien permet de revenir à la page de couverture depuis chaque expérience.
- **Les projets sélectionnés** — une présentation visuelle de projets individuels et collectifs, avec des liens vers leurs dépôts.
- **Les compétences et l'apprentissage** — un aperçu des outils que j'utilise et des domaines que je développe.
- **Mon parcours** — du contexte sur ma progression, plutôt qu'une accumulation de déclarations invérifiables.
- **Des liens de contact** — pour poursuivre simplement la conversation.

L'interface comprend également une mise en page responsive, un menu mobile, des animations discrètes et la prise en compte du réglage d'accessibilité `prefers-reduced-motion`.

## Projets sélectionnés

### [SmartMensa — projet d'équipe](https://gitlab.rhrk.uni-kl.de/ruw43piz/smart-mensa)

Une initiative universitaire autour de la digitalisation de la restauration et de la prévision de la demande en plats, afin d'aider la cuisine à planifier sa production et à réduire le gaspillage alimentaire. Le portfolio le présente comme un projet collectif. Le portfolio le présente comme une réalisation collective ; le dépôt du projet permet d'en découvrir le contexte et les éléments techniques.

**Contexte :** projet d'équipe · **Technologies présentées dans le portfolio :** Java, Spring Boot, REST API.

### [YAMOO DRIVE — plateforme de location de véhicules](https://github.com/aroldtsatio/Yamo_Drive)

YAMOO DRIVE est une plateforme de location de véhicules pensée pour une agence au Cameroun. Elle rassemble la gestion du parc automobile, les réservations, les paiements et les opérations de location, avec un site client responsive, des applications mobiles et un tableau de bord d'administration.

Le README décrit un backend Java 21 et Spring Boot reposant sur PostgreSQL et Flyway. La gestion des véhicules, leur disponibilité, les réservations, l'authentification ainsi que les processus de remise et de retour sont indiqués comme implémentés et vérifiés localement. Le tableau de bord d'administration utilise React et TypeScript ; le site client repose sur Next.js et est bilingue français/anglais.

**Points encore en attente :** validation sur appareils et préparation des versions mobiles, activation des vrais prestataires de paiement (MTN, Orange et Visa/Mastercard disposent pour l'instant d'un contrat API/ledger et d'une simulation de test), livraison externe des notifications et vérification de la CI hébergée.

**Technologies :** Java 21, Spring Boot, PostgreSQL, Flyway, Spring Security/JWT, React, TypeScript, Next.js, React Native, Expo.

### [Assistant personnel basé sur l'IA](https://github.com/Akepson/MyAssisstantBot)

Un petit assistant Python en ligne de commande qui se connecte à Ollama, utilise le modèle `llama3` par défaut et affiche la réponse au fur et à mesure, jeton par jeton. Le contexte de conversation reste en mémoire pendant l'exécution du script ; l'implémentation actuelle n'écrit pas d'historique persistant dans un fichier local.

**Technologies :** Python, Ollama, Llama 3. **Statut :** premier prototype personnel.

### [Speech & LLM Quality Lab](https://github.com/MrNague/speech-llm-quality-lab)

Un projet de recherche en équipe qui étudie l'effet des erreurs de reconnaissance vocale sur les réponses produites par une IA. Une même question en français est testée à l'écrit et à l'oral ; la version parlée passe par Whisper, puis l'évaluation prévue compare les méthodes de recherche BM25, dense et hybride sur des guides publics en français.

**État actuel :** la validation audio, un pilote de transcription avec Whisper et l'évaluation WER/CER sont indiqués comme fonctionnels. Le design de l'interface est prêt, mais il utilise des données fictives. La recherche documentaire, les réponses de l'IA et l'interface connectée restent planifiées ; aucun résultat RAG n'est encore disponible.

**Technologies et méthodes :** Python 3.11, Whisper, WER/CER ; comparaison BM25, recherche dense et hybride prévue. **Statut :** prototype de recherche.

Les couvertures visuelles du portfolio sont des illustrations éditoriales créées pour le site, et non des captures d'écran des applications. De vraies captures pourront être ajoutées lorsqu'elles seront disponibles et vérifiées.

## Technologies

- **HTML5** pour une structure de page sémantique.
- **CSS3** pour la mise en page, le responsive, les effets visuels et les animations.
- **JavaScript natif** pour la navigation responsive, les animations d'apparition et les interactions communes.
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
├── index.html          # Page de couverture et choix du profil
├── recruiter.html      # Vue d'ensemble, projets et compétences pour les recruteurs
├── developer.html      # Détails techniques des projets et technologies
├── curious.html        # Présentation personnelle, intérêts et parcours d'apprentissage
├── portfolio.css       # Identité visuelle partagée et mise en page responsive
├── portfolio.js        # Navigation et interactions communes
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

Les pages utilisent des repères sémantiques, des liens d'accès direct au contenu, des liens natifs pour la navigation, des panneaux de détails natifs pour les projets et des attributs ARIA pour le menu mobile. Les préférences de réduction des animations sont également prises en compte dans les styles et le script.

Avant de publier une modification, vérifier les quatre pages sur ordinateur et mobile, naviguer au clavier, tester chaque lien de projet et de contact, puis contrôler les menus mobiles et les liens de retour vers la page de couverture.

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
