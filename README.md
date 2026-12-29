# Akepson — Personal Portfolio

> **It's my portfolio.**  
> A personal space to explore the work, ideas and learning journey behind the code.

[English](README.md) · [Français](README.fr.md)

## A little about this project

Hi, I'm **Akepson**, a Computer Science student at **RPTU Kaiserslautern, Germany**.

I created this portfolio to share more than a list of technologies. It brings together the projects I work on, the skills I'm developing, the people I collaborate with and the questions that keep me curious.

My current interests are **Software Engineering, Artificial Intelligence and Machine Learning**. I learn by building, experimenting, asking questions and improving what I've made. This website is one part of that process.

The visual direction is intentionally restrained: a light neutral background, a clear blue accent, consistent typography and a layout that gives the project information room to breathe. The aim is to make the background, technologies and project status easy to scan.

## The experience

- **A cover page with three separate experiences** — the root page shows only the “What brings you here?” question and the Recruiter, Developer and Curious mind choices. Each choice opens its own page, with content tailored to that visitor.
- **Recruiter** — background, selected projects, skills and contact information.
- **Developer** — implementation notes, technical context, technologies and project status.
- **Curious mind** — personal story, interests, experiments and the learning journey.
- **Selected work** — individual and team projects with links to their source repositories.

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
- **Email:** [blondelkepguie@yahoo.com](mailto:blondelkepguie@yahoo.com)

Thoughtful feedback, collaboration ideas and conversations about software, AI or learning are welcome.

## License

No license has been specified for this repository yet. Please contact the owner before reusing or redistributing its contents.
