# Akepson — Personal Portfolio

> **It's my portfolio.**  
> A personal space to explore the work, ideas and learning journey behind the code.

[English](README.md) · [Français](README.fr.md)

## A little about this project

People know me as **Akepson** — the codename I use. I'm a Computer Science student at **RPTU Kaiserslautern, Germany**. My curiosity about computing began with my first experience using a computer and has stayed with me ever since.

My strongest interest is **Artificial Intelligence and Machine Learning**, and my goal is to grow into an **AI Engineer**. Software development is an important supporting skill that helps me turn ideas and experiments into usable applications. I'm also an active member of **JustCode** and try to improve every day, even if it's only by 1%.

The refreshed visual direction uses a black canvas, cream serif typography, and restrained paper, blue, burgundy and warm-brown panels. The page structure follows an editorial portfolio rhythm while keeping the content and visitor-specific paths easy to explore. The aim is to make my direction, projects, contributions and availability easy to understand.

## The experience

- **A cover page with three separate experiences** — the root page shows only the “What brings you here?” question and the Recruiter, Developer and Curious mind choices. Each choice opens its own page, with content tailored to that visitor.
- **Recruiter** — background, selected projects, skills and contact information.
- **Developer** — implementation notes, technical context, technologies and project status.
- **Curious mind** — personal story, AI interests, the JustCode community and learning mindset.
- **GitHub in Numbers** — a live snapshot of public repositories, followers, stars and forks fetched from the GitHub public profile API.
- **Selected work** — individual and team projects with clear status and repository links.

## Selected work

### [LauternReach — 42 Hackathon team project](https://github.com/MrNague/lauternreach)

A geospatial data-analysis platform developed for the 42 Hackathon in Kaiserslautern. It combines VRN GTFS schedules, 2022 census population cells at 100-metre resolution and OpenStreetMap walking paths to estimate how access to scheduled bus departures changes throughout the day.

The model estimates that 97.35% of the analysed population could reach a suitable departure within 25 minutes on Friday, 27 November 2026 at 12:00, compared with 79.19% at 23:00. This corresponds to 18,195 residents losing that modelled access between the two snapshots. These are model-based results, not real-time service measurements.

**My contributions:** I contributed to the Streamlit dashboard. My merged pull requests cover dashboard implementation, source-driven jury-facing results and local context, and performance improvements to map rendering with PyDeck/WebGL and caching. This was team work; I do not claim sole authorship of the data-engineering or analysis work.

**Technologies and methods:** Python, Pandas, GeoPandas, NetworkX, Dijkstra, Streamlit, Folium, Plotly, PyDeck and pytest. This is geospatial analysis and algorithmic optimisation, not a machine-learning model.

### [SmartMensa — team project](https://gitlab.rhrk.uni-kl.de/ruw43piz/smart-mensa)

A university canteen initiative focused on digitalising parts of the canteen workflow and forecasting dish demand to support kitchen planning and help reduce food waste. The portfolio presents this as a collaborative university project. It is presented here as a shared team effort, with the public project repository providing the project context and implementation details.

**Project context:** team project · **Technologies shown in the portfolio:** Java, Spring Boot, REST API.

### [YAMOO DRIVE — vehicle-rental platform](https://github.com/aroldtsatio/Yamo_Drive)

YAMOO DRIVE is a vehicle-rental platform designed for an agency in Cameroon. It brings fleet management, customer bookings, payments and rental operations together, with a responsive customer website, mobile apps and an administration dashboard.

The README describes a Java 21 and Spring Boot backend with PostgreSQL and Flyway. Vehicle management, availability, booking workflows, authentication, and rental handover/return processes are implemented and verified locally. The administration dashboard uses React and TypeScript; the customer website uses Next.js and supports French and English.

**Still pending:** mobile device and release validation, real payment-provider activation (MTN, Orange and Visa/Mastercard are currently represented by an API/ledger contract and test simulation), external notification delivery, and verification of hosted CI.

**Technologies:** Java 21, Spring Boot, PostgreSQL, Flyway, Spring Security/JWT, React, TypeScript, Next.js, React Native, Expo.

### [Personal AI Assistant](https://github.com/Akepson/MyAssisstantBot)

A small Python command-line assistant that connects to Ollama, uses the `llama3` model by default and prints the reply as it is generated, token by token. Conversation context is held in memory while the script runs; the current implementation does not write a persistent chat transcript to a local history file.

**Technologies:** Python, Ollama, Llama 3. **Status:** early personal prototype.

### [Speech & LLM Quality Lab](https://github.com/MrNague/speech-llm-quality-lab)

A team research project exploring how speech-recognition mistakes can affect answers produced by an AI system. The same French question is tested as typed and spoken input; the spoken version passes through Whisper, and the intended evaluation compares BM25, dense and hybrid search over public French guides.

**Current status:** audio validation, a Whisper pilot and WER/CER evaluation are working. The interface design is ready but uses fictional sample data. Document search, AI answers and the connected interface are planned; there are no RAG evaluation results yet.

**Technologies and methods:** Python 3.11, Whisper, WER/CER; BM25, dense and hybrid retrieval are planned for comparison. **Status:** research prototype.

### [AKECARD — personal full-stack MVP](https://gitlab.rhrk.uni-kl.de/gil12xih)

A personal MVP for digital customer loyalty cards. The CV lists Next.js, TypeScript, PostgreSQL and Supabase, with email OTP authentication and Row Level Security (RLS) to protect business logic and data.

**Technologies:** Next.js, TypeScript, PostgreSQL, Supabase, email OTP and RLS.

The visitor selector uses photography to distinguish the Recruiter, Developer and Curious mind paths. The LauternReach and YAMOO DRIVE project cards also use contextual photos; these are illustrative visuals, not screenshots of the applications. On the YAMOO DRIVE card, an English “FOR RENT” label overlays the original French windshield sign in the page UI. The source photograph itself remains unchanged.

## Experience and education

- **JustCode Kaiserslautern** — active member since June 2025, contributing to Java and Python component development and testing, debugging, code reviews and technical documentation in team projects.
- **RPTU University Kaiserslautern-Landau** — Bachelor's studies in Computer Science, since September 2025.

The original CV PDF will be linked from the portfolio once it is added to the repository unchanged.

## Built with

- **React 19** for reusable, component-based pages and interface elements.
- **Vite 8** for the development server and optimized multi-page production build.
- **HTML5** for semantic entry pages.
- **CSS3** for layout, responsive styling and restrained interaction feedback.
- **JavaScript and JSX** for component logic, navigation and progressive enhancement.
- **Google Fonts** for the Space Grotesk and DM Sans typefaces.

The project is a static multi-page React site. Each visitor experience has its own HTML entry point, while shared components keep the navigation, project cards, skill cards and footer consistent.

## Run locally

Install [Node.js 22.12 or newer](https://nodejs.org/) and clone the repository:

```bash
git clone https://github.com/Akepson/FrontendProject.git
cd FrontendProject
npm install
npm run dev
```

Open the local address printed by Vite (normally [http://localhost:5173](http://localhost:5173)).

Create and preview a production build:

```bash
npm run build
npm run preview
```

## Project structure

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

## Keeping the portfolio honest and useful

A portfolio should make it easy to understand both the work and the person behind it. When updating this project:

1. Describe the problem or motivation before listing the technologies.
2. Be clear about whether work was done individually or with a team.
3. Distinguish finished work from experiments and ongoing learning.
4. Add measurable results only when they can be supported.
5. Keep links current and make sure each project card points to the right repository.
6. Prefer real screenshots and explanations over decorative claims.

The goal is to show progress with clarity and humility, while making it easy for visitors to start a conversation.

## Accessibility and maintenance

The pages use semantic landmarks, skip links, native links for navigation, disclosure widgets for project details and ARIA attributes for the mobile menu. Motion is limited to subtle section reveals and hover feedback, with reduced-motion preferences respected.

Before publishing a change, check all four pages at desktop and mobile widths, navigate using a keyboard, test each project/contact link and confirm that the mobile menus and links back to the cover page work.

## Deployment

The site is built with Vite and deployed to GitHub Pages using GitHub Actions. In the repository settings, choose **Settings → Pages → Build and deployment → Source → GitHub Actions**. The workflow builds the four HTML entry points and deploys the generated `dist` directory.

## Contact

- **GitHub:** [github.com/Akepson](https://github.com/Akepson)
- **LinkedIn:** [linkedin.com/in/akepson](https://www.linkedin.com/in/akepson/)
- **Email:** [blondelkepguie@yahoo.com](mailto:loicblondelkepguie@gmail.com)

Thoughtful feedback, collaboration ideas and conversations about software, AI or learning are welcome.

## License

No license has been specified for this repository yet. Please contact the owner before reusing or redistributing its contents.
