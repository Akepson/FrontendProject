# Akepson — Portfolio personnel

> **Des projets, des idées et un parcours en construction.**  
> Un espace personnel pour découvrir les projets, les idées et le parcours d'apprentissage derrière le code.

[English](README.md) · [Français](README.fr.md)

## À propos du projet

On me connaît sous le nom d'**Akepson** — c'est mon nom de code. Je suis étudiant en informatique à la **RPTU de Kaiserslautern, en Allemagne**. Ma curiosité pour l'informatique est née lors de ma toute première expérience avec un ordinateur et ne m'a jamais quitté.

Mon intérêt principal se porte sur l'**intelligence artificielle et le machine learning**, avec l'objectif de devenir **AI Engineer**. Le développement logiciel est une compétence complémentaire qui me permet de transformer des idées et des expérimentations en applications utiles. Je suis également membre actif de **JustCode** et j'essaie de progresser chaque jour, même si ce n'est que de 1 %.

La nouvelle identité visuelle adopte un fond noir, de grands titres serif couleur crème et des panneaux éditoriaux crème, bleu pâle, bordeaux et brun. La page d'entrée utilise trois photos pour distinguer les parcours Recruiter, Developer et Curious mind.

## Les expériences proposées

- **Une page de couverture** — elle affiche uniquement la question « What brings you here? » et les trois choix Recruiter, Developer et Curious mind.
- **Recruiter** — une vue d'ensemble du profil, des projets sélectionnés, des compétences et des moyens de contact.
- **Developer** — les détails techniques, les choix d'implémentation, les technologies et l'état d'avancement des projets.
- **Curious mind** — mon histoire, mes intérêts pour l'IA, la communauté JustCode et mon état d'esprit d'apprentissage.
- **GitHub in Numbers** — un aperçu en direct des dépôts publics, abonnés, étoiles et forks, récupéré depuis l'API publique GitHub.

Chaque expérience est une page distincte. Les composants React partagés permettent de garder une navigation et des éléments d'interface cohérents. Les animations sont volontairement limitées à de légères apparitions au défilement et à des retours visuels discrets au survol ; la préférence de réduction des animations est respectée.

## Projets sélectionnés

### [LauternReach — projet d'équipe du 42 Hackathon](https://github.com/MrNague/lauternreach)

Une plateforme d'analyse géospatiale développée dans le cadre du 42 Hackathon à Kaiserslautern. Elle combine les horaires VRN au format GTFS, les données de population du recensement 2022 (grille de 100 mètres) et les chemins piétonniers d'OpenStreetMap afin d'estimer comment l'accès aux départs de bus évolue au fil de la journée.

Le modèle estime que 97,35 % de la population analysée pouvait atteindre un départ de bus adapté en 25 minutes le vendredi 27 novembre 2026 à 12 h, contre 79,19 % à 23 h. Cela correspond à 18 195 habitants qui perdent cet accès modélisé entre les deux instantanés. Il s'agit de résultats issus d'un modèle, et non de mesures du service en temps réel.

**Mes contributions :** j'ai contribué au dashboard Streamlit. Mes pull requests fusionnées portent sur la mise en place du dashboard, la présentation de résultats issus des données et du contexte local, ainsi que l'amélioration des performances cartographiques avec PyDeck/WebGL et du cache. C'était un travail d'équipe ; je ne revendique pas seul la partie data engineering ni l'ensemble de l'analyse.

**Technologies et méthodes :** Python, Pandas, GeoPandas, NetworkX, Dijkstra, Streamlit, Folium, Plotly, PyDeck et pytest. Il s'agit d'analyse géospatiale et d'optimisation algorithmique, pas d'un modèle de machine learning.

### [SmartMensa — projet d'équipe](https://gitlab.rhrk.uni-kl.de/ruw43piz/smart-mensa)

Une initiative universitaire autour de la digitalisation de la restauration et de la prévision de la demande en plats, afin d'aider la cuisine à planifier sa production et à réduire le gaspillage alimentaire. Il s'agit d'un projet collectif ; le dépôt permet d'en découvrir le contexte et les éléments techniques.

**Contexte :** projet d'équipe · **Technologies présentées dans le portfolio :** Java, Spring Boot, REST API.

### [YAMOO DRIVE — plateforme de location de véhicules](https://github.com/aroldtsatio/Yamo_Drive)

YAMOO DRIVE est une plateforme de location de véhicules pensée pour une agence au Cameroun. Elle rassemble la gestion du parc automobile, les réservations, les paiements et les opérations de location, avec un site client responsive, des applications mobiles et un tableau de bord d'administration.

Le README décrit un backend Java 21 et Spring Boot reposant sur PostgreSQL et Flyway. La gestion des véhicules, leur disponibilité, les réservations, l'authentification ainsi que les processus de remise et de retour sont indiqués comme implémentés et vérifiés localement. Le tableau de bord d'administration utilise React et TypeScript ; le site client repose sur Next.js et est bilingue français/anglais.

**Points encore en attente :** validation sur appareils et préparation des versions mobiles, activation des vrais prestataires de paiement (MTN, Orange et Visa/Mastercard disposent pour l'instant d'un contrat API/ledger et d'une simulation de test), livraison externe des notifications et vérification de la CI hébergée.

### [Assistant personnel basé sur l'IA](https://github.com/Akepson/MyAssisstantBot)

Un petit assistant Python en ligne de commande qui se connecte à Ollama, utilise le modèle `llama3` par défaut et affiche la réponse au fur et à mesure. Le contexte de conversation reste en mémoire pendant l'exécution ; l'implémentation actuelle n'écrit pas d'historique persistant dans un fichier local.

### [Speech & LLM Quality Lab](https://github.com/MrNague/speech-llm-quality-lab)

Un projet de recherche en équipe qui étudie l'effet des erreurs de reconnaissance vocale sur les réponses produites par une IA. Une même question en français est testée à l'écrit et à l'oral ; la version parlée passe par Whisper, puis l'évaluation prévue compare les méthodes BM25, dense et hybride sur des guides publics en français.

**État actuel :** la validation audio, un pilote de transcription avec Whisper et l'évaluation WER/CER sont indiqués comme fonctionnels. Le design de l'interface est prêt, mais il utilise des données fictives. La recherche documentaire, les réponses de l'IA et l'interface connectée restent planifiées ; aucun résultat RAG n'est encore disponible.

### [AKECARD — MVP full-stack personnel](https://gitlab.rhrk.uni-kl.de/gil12xih)

Un MVP personnel de cartes de fidélité numériques. Le CV indique une interface Next.js et TypeScript, PostgreSQL et Supabase, avec authentification par code à usage unique envoyé par e-mail (OTP) et Row Level Security (RLS) pour protéger les données et la logique métier.

**Technologies :** Next.js, TypeScript, PostgreSQL, Supabase, email OTP et RLS.


## Visuels

Les cartes des projets LauternReach et YAMOO DRIVE utilisent les deux photos fournies pour donner un contexte visuel aux projets. Ce sont des images d'illustration, pas des captures des applications. Sur la carte YAMOO DRIVE, le texte anglais « FOR RENT » recouvre le panneau français de la photo dans l'interface du portfolio ; le fichier photo source reste inchangé.

## Expérience et formation

- **JustCode Kaiserslautern** — membre actif depuis juin 2025, participation au développement et aux tests de composants Java et Python, au debugging, aux code reviews et à la documentation technique en équipe.
- **RPTU University Kaiserslautern-Landau** — Bachelor en informatique, depuis septembre 2025.

Le CV original sera ajouté au portfolio comme téléchargement, sans aucune modification, dès que le fichier source sera placé dans le dépôt.

## Stack technique

- **React 19** pour construire les pages à partir de composants réutilisables.
- **Vite 8** pour le serveur de développement et la génération du site multi-pages.
- **HTML5** pour les points d'entrée et la structure sémantique.
- **CSS3** pour la mise en page responsive et des interactions discrètes.
- **JavaScript et JSX** pour la logique des composants, la navigation et les interactions.

## Lancer le projet en local

Installer [Node.js 22.12 ou une version plus récente](https://nodejs.org/), puis cloner le dépôt :

```bash
git clone https://github.com/Akepson/FrontendProject.git
cd FrontendProject
npm install
npm run dev
```

Ouvrir l'adresse locale affichée par Vite (généralement [http://localhost:5173](http://localhost:5173)).

Pour créer et prévisualiser une version de production :

```bash
npm run build
npm run preview
```

## Structure du projet

```text
FrontendProject/
├── index.html
├── recruiter.html
├── developer.html
├── curious.html
├── src/
│   ├── main.jsx
│   └── app.css
├── portfolio.css
├── vite.config.js
├── package.json
├── .github/workflows/
│   ├── validate.yml
│   └── deploy.yml
├── images/
├── Documents/
├── README.md
└── README.fr.md
```

## Garder le portfolio sincère et utile

Un portfolio doit permettre de comprendre le travail présenté et la personne qui le réalise. Pour faire évoluer ce projet :

1. Présenter le problème ou la motivation avant d'énumérer les technologies.
2. Préciser ce qui a été réalisé individuellement et ce qui relève d'un travail d'équipe.
3. Distinguer les projets terminés des expérimentations et des apprentissages en cours.
4. Ajouter des résultats mesurables uniquement lorsqu'ils sont vérifiables.
5. Garder les liens à jour et vérifier que chaque carte mène au bon dépôt.
6. Privilégier les vraies captures d'écran et les explications aux affirmations décoratives.

L'objectif est de montrer une progression avec clarté et humilité.

## Déploiement

Le site est construit avec Vite et déployé sur GitHub Pages via GitHub Actions. Dans les paramètres du dépôt, ouvrir **Settings → Pages → Build and deployment → Source**, puis choisir **GitHub Actions**. Le workflow compile les quatre points d'entrée HTML et publie le dossier généré `dist`.

## Contact

- **GitHub :** [github.com/Akepson](https://github.com/Akepson)
- **LinkedIn :** [linkedin.com/in/akepson](https://www.linkedin.com/in/akepson/)
- **E-mail :** [blondelkepguie@yahoo.com](mailto:loicblondelkepguie@gmail.com)

Les retours constructifs, les idées de collaboration et les échanges autour du logiciel, de l'IA et de l'apprentissage sont les bienvenus.

## Licence

Aucune licence n'a encore été définie pour ce dépôt. Merci de contacter son propriétaire avant toute réutilisation ou redistribution de son contenu.
