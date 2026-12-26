# Akepson — Personal Portfolio

> **It's my portfolio.**  
> A personal space to explore the work, ideas and learning journey behind the code.

[English](README.md) · [Français](README.fr.md)

## A little about this project

Hi, I'm **Akepson**, a Computer Science student at **RPTU Kaiserslautern, Germany**.

I created this portfolio to share more than a list of technologies. It brings together the projects I work on, the skills I'm developing, the people I collaborate with and the questions that keep me curious.

My current interests are **Software Engineering, Artificial Intelligence and Machine Learning**. I learn by building, experimenting, asking questions and improving what I've made. This website is one part of that process.

The visual direction is built around a dark background, bold typography, red accents and illustrated project covers. The page is designed to feel personal and easy to explore, while keeping the focus on the work itself.

## The experience

- **A clear introduction** — who I am, what I study and what I'm working towards.
- **A cover page with three separate experiences** — the root page shows only the “What brings you here?” question and the Recruiter, Developer and Curious mind choices. Each choice opens its own page, with content tailored to that visitor. A link on every experience returns to the cover page.
- **Selected projects** — a visual overview of individual and team work, with links to the source repositories.
- **Skills and learning** — a snapshot of the tools I use and the areas I'm developing.
- **My journey** — context around my progression, rather than a list of unsupported claims.
- **Contact links** — a direct way to continue the conversation.

The interface also includes responsive layouts, a mobile navigation menu, subtle reveal transitions and support for the `prefers-reduced-motion` accessibility setting.

## Selected work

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

The cover illustrations in the portfolio are editorial artwork built for the page, not screenshots of the applications. Real interface captures can be added when verified screenshots become available.

## Built with

- **HTML5** for semantic page structure.
- **CSS3** for layout, responsive styling, visual effects and animation.
- **Vanilla JavaScript** for the responsive navigation, reveal transitions and small shared interactions.
- **Google Fonts** for the Space Grotesk and DM Sans typefaces.

There is currently no framework, package manager or build step. The site is designed to run as a lightweight static website.

## Run locally

Clone the repository:

```bash
git clone https://github.com/Akepson/FrontendProject.git
cd FrontendProject
```

Start a local web server:

```bash
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in your browser.

You can also use an editor extension such as Live Server. An internet connection is needed to load the hosted Google Fonts; the page structure and local stylesheets remain in the repository.

## Project structure

```text
FrontendProject/
├── index.html          # Profile-selection cover page
├── recruiter.html      # Overview, selected work and skills for recruiters
├── developer.html      # Technical project details and technologies
├── curious.html        # Personal story, interests and learning journey
├── portfolio.css       # Shared visual system and responsive layouts
├── portfolio.js        # Shared navigation and small interactions
├── images/             # Existing image assets (not all are used by the page)
├── Documents/          # Retained reference material
├── README.md           # Project documentation (English)
├── README.fr.md        # Documentation en français
└── .gitignore          # Local/editor files to keep out of Git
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

The pages use semantic landmarks, skip links, native links for navigation, disclosure widgets for project details and ARIA attributes for the mobile navigation. Reduced-motion preferences are respected in the stylesheet and interaction script.

Before publishing a change, check all four pages at desktop and mobile widths, navigate using a keyboard, test each project/contact link and confirm that the mobile menus and links back to the cover page work.

## Deployment

This repository is a static website and can be hosted with GitHub Pages:

1. Open the repository's **Settings**.
2. Select **Pages**.
3. Choose **Deploy from a branch**.
4. Select `main` and the `/(root)` folder, then save.

The live address depends on the repository's GitHub Pages configuration. No live URL is listed here until that deployment has been configured and verified.

## Contact

- **GitHub:** [github.com/Akepson](https://github.com/Akepson)
- **LinkedIn:** [linkedin.com/in/akepson](https://www.linkedin.com/in/akepson/)
- **Email:** [blondelkepguie@yahoo.com](mailto:blondelkepguie@yahoo.com)

Thoughtful feedback, collaboration ideas and conversations about software, AI or learning are welcome.

## License

No license has been specified for this repository yet. Please contact the owner before reusing or redistributing its contents.
