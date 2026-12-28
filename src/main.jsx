import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./app.css";

const PROFILE_CHOICES = [
  {
    key: "recruiter",
    label: "Recruiter",
    hint: "See my background and the projects I’ve worked on",
    avatar: "R",
    className: "avatar-recruiter",
    href: "recruiter.html",
  },
  {
    key: "developer",
    label: "Developer",
    hint: "Look at the code, tools and project details",
    avatar: "{ }",
    className: "avatar-developer",
    href: "developer.html",
  },
  {
    key: "curious",
    label: "Curious mind",
    hint: "Find out what I’m learning and interested in",
    avatar: "✳",
    className: "avatar-explorer",
    href: "curious.html",
  },
];

const PROJECTS = [
  {
    id: "smart-mensa",
    title: "SmartMensa",
    art: "mensa",
    label: "Team project",
    status: "Team project",
    statusClass: "type-team",
    summary:
      "A university team project about using demand forecasts to help a canteen plan meals and reduce food waste.",
    tags: ["Java", "Spring Boot", "REST API"],
    href: "https://gitlab.rhrk.uni-kl.de/ruw43piz/smart-mensa",
    linkLabel: "View team repository",
    details: [
      {
        title: "The idea",
        text: "Meal demand changes, and planning how much to prepare is not always straightforward. The project looks at whether forecasting can give the canteen a better basis for those decisions.",
      },
      {
        title: "The approach",
        text: "The team is working on canteen digitalisation and demand forecasting, with the aim of making meal planning easier and helping reduce food waste.",
      },
      {
        title: "Team project",
        text: "This is a shared university project. The linked GitLab repository gives the fuller picture of the team's work.",
      },
    ],
  },
  {
    id: "yamoo-drive",
    title: "YAMOO DRIVE",
    art: "yamoo",
    label: "Vehicle rental platform",
    status: "In development",
    statusClass: "type-lab",
    summary:
      "A vehicle-rental platform for Cameroon, bringing vehicle listings, bookings and rental operations together for customers and agency staff.",
    tags: ["Java 21", "Spring Boot", "PostgreSQL", "Next.js", "React Native"],
    href: "https://github.com/aroldtsatio/Yamo_Drive",
    linkLabel: "View repository",
    details: [
      {
        title: "Backend",
        text: "The documented backend uses Java 21, Spring Boot and PostgreSQL. Vehicle management, availability checks, booking workflows, authentication and rental handover/return processes are implemented and verified locally.",
      },
      {
        title: "Customer and staff apps",
        text: "The project includes a bilingual Next.js customer website, a React and TypeScript administration dashboard, and an Expo mobile application. The website and dashboard are implemented; mobile device and release validation is still pending.",
      },
      {
        title: "Integration status",
        text: "MTN, Orange and card payments have an API/ledger contract and test simulation, but real payment providers are disabled. External notification delivery is also disabled, and the hosted CI result remains unverified.",
      },
    ],
  },
  {
    id: "personal-ai",
    title: "Personal AI Assistant",
    art: "assistant",
    label: "Personal experiment",
    status: "Prototype",
    statusClass: "type-lab",
    summary:
      "A small Python command-line assistant I made to try local language models. It sends messages to Ollama and prints the response as it arrives.",
    tags: ["Python", "Ollama", "Llama 3"],
    href: "https://github.com/Akepson/MyAssisstantBot",
    linkLabel: "View source code",
    details: [
      {
        title: "Why I started it",
        text: "I wanted to see what a basic local chat assistant actually needs. A short Python script seemed like a good place to start.",
      },
      {
        title: "How it works",
        text: "The Python script sends the conversation to Ollama and prints the answer as the model generates it. Messages are kept in memory while the program is running.",
      },
      {
        title: "Current limitation",
        text: "The current version does not write conversations to a history file. When the program closes, that in-memory chat history is gone.",
      },
      {
        title: "Possible next steps",
        text: "I’d like to make setup easier, add clearer configuration and handle situations such as Ollama not being available.",
      },
    ],
  },
  {
    id: "speech-lab",
    title: "Speech & LLM Quality Lab",
    art: "speech",
    label: "Team research project",
    status: "In progress",
    statusClass: "type-lab",
    summary:
      "A team project looking at what happens when Whisper mishears a spoken French question — and whether that changes what an AI system finds or answers.",
    tags: ["Python 3.11", "Whisper", "WER / CER"],
    href: "https://github.com/MrNague/speech-llm-quality-lab",
    linkLabel: "View research project",
    extraLinks: [
      {
        href: "https://github.com/MrNague/speech-llm-quality-lab/issues",
        label: "Open tasks",
      },
    ],
    details: [
      {
        title: "The question",
        text: "What happens when a spoken French question is transcribed incorrectly? For example, “six mois” can become “dix mois”. Even one changed word can lead a search system — and then an AI assistant — towards a different answer.",
      },
      {
        title: "What works now",
        text: "So far, the team has validated audio input, tried a Whisper transcription pilot and calculated WER/CER. The current interface overview still uses sample data.",
      },
      {
        title: "Planned comparison",
        text: "Next, the team plans to compare BM25, dense and hybrid search over public French guides, then check whether the retrieved passages affect the answer.",
      },
      {
        title: "Current limits",
        text: "Document search, AI answers and the connected interface are still planned. There are no RAG evaluation results yet. This is a team research project.",
      },
    ],
  },
];

const SKILLS = [
  {
    index: "01 — FOUNDATIONS",
    icon: "</>",
    title: "Programming",
    description: "Languages I've used in coursework and side projects.",
    tags: ["Python", "Java", "JavaScript"],
    featured: true,
  },
  {
    index: "02 — THE INTERFACE",
    icon: "▧",
    title: "Web Development",
    description: "Building and styling the web pages used in my projects.",
    tags: ["HTML", "CSS", "React"],
  },
  {
    index: "03 — THE ENGINE",
    icon: "⌘",
    title: "Backend",
    description: "Working with backend logic, endpoints and application data.",
    tags: ["Java", "Spring Boot", "REST APIs"],
  },
  {
    index: "04 — DATA & INTELLIGENCE",
    icon: "◈",
    title: "AI & Data",
    description: "Trying out data tools and learning how machine-learning systems work.",
    tags: ["NumPy", "Pandas", "Machine Learning"],
  },
  {
    index: "05 — COLLABORATION",
    icon: "⌘",
    title: "Tools & Databases",
    description: "Tools I've used to work with code, databases and version control.",
    tags: ["MySQL", "Git", "GitHub", "GitLab"],
  },
];

const JOURNEY = [
  {
    label: "GETTING STARTED",
    title: "Programming Foundations",
    text: "I started with small programs and learned a lot by making mistakes and fixing them.",
  },
  {
    label: "THINKING IT THROUGH",
    title: "Java, Algorithms & Data Structures",
    text: "Working through Java, algorithms and data structures, and getting used to breaking bigger problems into smaller ones.",
  },
  {
    label: "PUTTING IT INTO PRACTICE",
    title: "Software Engineering",
    text: "Using Spring Boot, REST APIs, databases and Git in projects. I'm still learning how to connect all the pieces well.",
  },
  {
    label: "RIGHT NOW",
    title: "Computer Science at RPTU",
    text: "I'm studying in Kaiserslautern and working on university projects, including SmartMensa with a team.",
  },
  {
    label: "WHAT I’M CURIOUS ABOUT",
    title: "Artificial Intelligence & Machine Learning",
    text: "I'd like to understand AI and machine learning better by trying small projects and seeing what actually happens.",
    next: true,
  },
];

function Brand({ home = false }) {
  return (
    <a
      className="brand"
      href="index.html"
      aria-label={home ? "Akepson — portfolio home" : "Akepson — back to profile selection"}
    >
      <span className="brand-mark">AK</span>
      <span className="brand-name">
        AKEPSON<span className="brand-dot">.</span>
      </span>
    </a>
  );
}

function CoverPage() {
  return (
    <main className="cover-screen" id="main">
      <header className="cover-header">
        <Brand home />
      </header>
      <div className="cover-main">
        <section
          className="profiles entry-screen"
          id="profiles"
          aria-labelledby="profilesTitle"
        >
          <div className="profiles-heading">
            <h1 id="profilesTitle">
              What brings you <span className="accent">here?</span>
            </h1>
          </div>
          <div className="profile-grid" aria-label="Choose a portfolio experience">
            {PROFILE_CHOICES.map((profile) => (
              <a className="profile-card" href={profile.href} key={profile.key} data-tilt>
                <span
                  className={`profile-avatar ${profile.className}`}
                  aria-hidden="true"
                >
                  <span>{profile.avatar}</span>
                  <i />
                </span>
                <span className="profile-label">{profile.label}</span>
                <span className="profile-hint">{profile.hint}</span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

const NAVIGATION = {
  recruiter: [
    ["Overview", "#overview"],
    ["Background", "#background"],
    ["Selected work", "#work"],
    ["Skills", "#skills"],
  ],
  developer: [
    ["Approach", "#approach"],
    ["Projects", "#projects"],
    ["Technologies", "#stack"],
  ],
  curious: [
    ["My story", "#story"],
    ["The journey", "#journey"],
    ["Things I explore", "#curiosities"],
  ],
};

function SiteHeader({ page }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const items = NAVIGATION[page] ?? [];
  const views = [
    { label: "Recruiter", href: "recruiter.html", key: "recruiter" },
    { label: "Developer", href: "developer.html", key: "developer" },
    { label: "Curious mind", href: "curious.html", key: "curious" },
  ];

  return (
    <header className="site-header">
      <Brand />
      <nav
        className={`main-nav${menuOpen ? " is-open" : ""}`}
        id="mainNav"
        aria-label={`${page} navigation`}
      >
        {items.map(([label, href]) => (
          <a href={href} key={href} onClick={() => setMenuOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <details className="view-switcher">
          <summary className="view-switcher__trigger">
            Change view <span aria-hidden="true">⌄</span>
          </summary>
          <div className="view-switcher__panel">
            <a href="index.html">Profile selection</a>
            {views.map((view) => (
              <a
                href={view.href}
                key={view.key}
                aria-current={page === view.key ? "page" : undefined}
              >
                {view.label}
                {page === view.key ? <span>Current</span> : null}
              </a>
            ))}
          </div>
        </details>
        <button
          className="menu-toggle"
          id="menuToggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mainNav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

function HeroNotes({ snapshot }) {
  return (
    <aside className="hero-art personal-note" aria-label={snapshot.ariaLabel}>
      <div className="personal-note__topline">
        <span>{snapshot.kicker}</span>
        <span>{snapshot.number}</span>
      </div>
      <h2>{snapshot.title}</h2>
      <p className="personal-note__intro">{snapshot.intro}</p>
      <dl className="personal-note__list">
        {snapshot.items.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
      <p className="personal-note__foot">{snapshot.footnote}</p>
    </aside>
  );
}

function Hero({ page, config }) {
  return (
    <section className="hero" id={config.id} aria-labelledby="heroTitle">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="live-dot" />
          {config.eyebrow}
          <span className="eyebrow-year">— {config.location}</span>
        </p>
        <h1 id="heroTitle">
          {config.titleTop}
          <br />
          <span className="hero-main-title">{config.titleMain}</span>
          <span className="hero-portfolio">{config.titleAccent}</span>
        </h1>
        <div className="hero-identity">
          <span className="identity-rule" />
          <div>
            <p className="identity-name">AKEPSON</p>
            <p className="identity-role">
              {config.identity} <span>·</span> {config.focus}
            </p>
          </div>
        </div>
        <p className="hero-description">{config.description}</p>
        <div className="hero-actions">
          <a className="button button-primary magnetic-button" data-magnetic href={config.primary.href}>
            {config.primary.label} <span aria-hidden="true">↘</span>
          </a>
          <a className="button button-quiet magnetic-button" data-magnetic href={config.secondary.href}>
            {config.secondary.label} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <HeroNotes snapshot={config.snapshot} />
    </section>
  );
}

function SectionTopline({ index, aside }) {
  return (
    <div className="section-topline">
      <span className="section-index">{index}</span>
      <span className="section-aside">{aside}</span>
    </div>
  );
}

function SectionHeading({ eyebrow, title, accent, intro, count }) {
  return (
    <div className="section-heading-row">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>
          {title} <span className="accent">{accent}</span>
        </h2>
      </div>
      {count ? <span className="project-count">{count}</span> : null}
      {intro ? <p className="skills-intro">{intro}</p> : null}
    </div>
  );
}

function FactList({ facts }) {
  return (
    <div className="story-facts">
      {facts.map((fact) => (
        <div className="fact-item" key={fact.label}>
          <span className="fact-symbol">{fact.symbol}</span>
          <div>
            <span className="fact-label">{fact.label}</span>
            <strong>{fact.value}</strong>
          </div>
        </div>
      ))}
    </div>
  );
}

function StorySection({ variant = "recruiter" }) {
  const isCurious = variant === "curious";
  const facts = [
    { symbol: "⌖", label: "BASED IN", value: "Kaiserslautern, Germany" },
    {
      symbol: "◎",
      label: isCurious ? "INTERESTS" : "CURRENT FOCUS",
      value: isCurious
        ? "Software · AI · Machine Learning"
        : "Software Engineering · AI · ML",
    },
    {
      symbol: "文",
      label: "LANGUAGES",
      value: "French · English · German · Spanish (learning)",
    },
  ];

  return (
    <section className="story section-shell" id={isCurious ? "story" : "background"} aria-labelledby="storyTitle">
      <SectionTopline
        index={isCurious ? "01 / THE STORY SO FAR" : "01 / BACKGROUND"}
        aside={isCurious ? "A LITTLE CONTEXT" : "A LITTLE ABOUT ME"}
      />
      <div className="story-layout">
        <div className="story-heading">
          <p className="eyebrow">{isCurious ? "OUTSIDE THE CODE" : "A QUICK INTRODUCTION"}</p>
          <h2 id="storyTitle">
            {isCurious ? (
              <>
                I’m curious about
                <br />
                <span className="muted-title">how things work.</span>
              </>
            ) : (
              <>
                Most of my learning
                <br />
                <span className="muted-title">happens by doing.</span>
              </>
            )}
          </h2>
          <p className="story-lead">
            I usually understand something better once I've tried it myself — even when the first attempt doesn't work.
          </p>
          <a className="text-link" href={isCurious ? "developer.html" : "curious.html"}>
            {isCurious ? "See the technical side" : "Explore my journey"}{" "}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="story-content">
          {isCurious ? (
            <>
              <p>
                I’m studying <strong>Computer Science at RPTU in Kaiserslautern</strong>. I'm still finding out which parts of the subject I enjoy most. So far, that has meant spending time with Java and Spring Boot, writing Python scripts, building web pages and trying a few AI tools.
              </p>
              <p>
                I often learn by making a small version first. Sometimes it works; sometimes I spend longer fixing it than I expected. Either way, I usually come away understanding the problem a little better.
              </p>
              <p>
                Some of the work here is collaborative. <strong>SmartMensa</strong>, for example, is a university team project about using demand forecasts to help a canteen plan meals and reduce food waste.
              </p>
            </>
          ) : (
            <>
              <p>
                I’m studying <strong>Computer Science at RPTU in Kaiserslautern</strong>. I like seeing an idea move from a rough sketch to a working prototype. My projects have given me a chance to work with Java and Spring Boot, web technologies, Python and a few AI tools.
              </p>
              <p>
                Some of the projects here are individual experiments; others are team efforts. I try to make that clear, and to say when something is still a work in progress.
              </p>
            </>
          )}
          <FactList facts={facts} />
        </div>
      </div>
    </section>
  );
}

function ProjectArtwork({ project, index }) {
  return (
    <a
      className={`project-art project-art-simple art-${project.art}`}
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${project.title} project repository`}
    >
      <div className="project-art-top">
        <span className="art-label">{project.label}</span>
        <span className="art-number">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <span className="project-art-title">{project.title}</span>
      <span className="art-open" aria-hidden="true">↗</span>
    </a>
  );
}

function TagList({ tags, className = "tag-list" }) {
  return (
    <div className={className}>
      {tags.map((tag) => <span key={tag}>{tag}</span>)}
    </div>
  );
}

function ProjectDetails({ details, title = "Behind the project" }) {
  return (
    <details className="project-details">
      <summary>
        {title} <span aria-hidden="true">＋</span>
      </summary>
      <div className="project-detail-body">
        {details.map((detail) => (
          <div key={detail.title}>
            <b>{detail.title}</b>
            <p>{detail.text}</p>
          </div>
        ))}
      </div>
    </details>
  );
}

function ProjectCard({ project, index }) {
  return (
    <article className={`project-card${index === 3 ? " project-card-featured" : ""}`} data-tilt>
      <ProjectArtwork project={project} index={index} />
      <div className="project-info">
        <div className="project-title-line">
          <h3>{project.title}</h3>
          <span className={`project-type ${project.statusClass}`}>{project.status}</span>
        </div>
        <p>{project.summary}</p>
        <TagList tags={project.tags} />
        <ProjectDetails details={project.details} />
        <div className="project-link-row">
          <a className="project-link" href={project.href} target="_blank" rel="noopener noreferrer">
            {project.linkLabel} <span aria-hidden="true">↗</span>
          </a>
          {project.extraLinks?.map((link) => (
            <a className="project-link" href={link.href} target="_blank" rel="noopener noreferrer" key={link.href}>
              {link.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

function ProjectShelf() {
  return (
    <div className="project-shelf" aria-label="Selected project stories">
      {PROJECTS.map((project, index) => (
        <ProjectCard project={project} index={index} key={project.id} />
      ))}
    </div>
  );
}

function OverviewCard({ kicker, title, description, tags, href, linkLabel, featured }) {
  return (
    <article className={`overview-card${featured ? " overview-card-featured" : ""}`} data-tilt>
      <span className="overview-kicker">{kicker}</span>
      <h3>{title}</h3>
      <p>{description}</p>
      <TagList tags={tags} />
      <a className="project-link" href={href} target="_blank" rel="noopener noreferrer">
        {linkLabel} <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}

function OverviewProjects() {
  const items = [
    {
      kicker: "01 · TEAM PROJECT",
      title: "SmartMensa",
      description: "A university project exploring how demand forecasts could help a canteen plan meals and avoid preparing more food than needed.",
      tags: ["Java", "Spring Boot", "REST API"],
      href: "https://gitlab.rhrk.uni-kl.de/ruw43piz/smart-mensa",
      linkLabel: "Explore the team project",
    },
    {
      kicker: "02 · IN DEVELOPMENT",
      title: "YAMOO DRIVE",
      description: "A vehicle-rental platform for Cameroon, bringing vehicle listings, bookings and rental operations together for customers and agency staff.",
      tags: ["Java 21", "Spring Boot", "PostgreSQL", "Next.js"],
      href: "https://github.com/aroldtsatio/Yamo_Drive",
      linkLabel: "Explore the project",
    },
    {
      kicker: "03 · PERSONAL PROTOTYPE",
      title: "Personal AI Assistant",
      description: "A small Python command-line assistant that sends messages to Ollama and prints the response as it is generated.",
      tags: ["Python", "Ollama", "Llama 3"],
      href: "https://github.com/Akepson/MyAssisstantBot",
      linkLabel: "Explore the source code",
    },
    {
      kicker: "04 · TEAM RESEARCH · IN PROGRESS",
      title: "Speech & LLM Quality Lab",
      description: "A team project studying whether speech-to-text mistakes change the information an AI system retrieves or the answer it gives.",
      tags: ["Python", "Whisper", "WER / CER"],
      href: "https://github.com/MrNague/speech-llm-quality-lab",
      linkLabel: "Explore the research project",
      featured: true,
    },
  ];
  return (
    <div className="overview-grid">
      {items.map((item) => <OverviewCard {...item} key={item.title} />)}
    </div>
  );
}

function SkillsSection({ developer = false }) {
  const skills = developer
    ? [
        { index: "01 — PROGRAMMING", icon: "</>", title: "Languages", description: "Languages used across coursework, experiments and projects.", tags: ["Python", "Java", "JavaScript"], featured: true },
        { index: "02 — FRONTEND", icon: "▧", title: "Web", description: "Web interfaces and responsive layouts.", tags: ["HTML", "CSS", "React", "Next.js"] },
        { index: "03 — BACKEND", icon: "⌘", title: "Services & APIs", description: "Backend services and API development.", tags: ["Spring Boot", "REST APIs"] },
        { index: "04 — DATA & AI", icon: "◈", title: "AI & Data", description: "Small experiments with local models, data and speech.", tags: ["Ollama", "Whisper", "NumPy", "Pandas"] },
        { index: "05 — STORAGE & COLLABORATION", icon: "⌘", title: "Tools", description: "Databases and version control in project work.", tags: ["PostgreSQL", "MySQL", "Git", "GitHub", "GitLab"] },
      ]
    : SKILLS;
  return (
    <section className="skills section-shell" id={developer ? "stack" : "skills"} aria-labelledby="skillsTitle">
      <SectionTopline
        index={developer ? "02 / TOOLS" : "03 / THINGS I'VE USED"}
        aside="COURSEWORK, TEAM WORK AND PERSONAL EXPERIMENTS"
      />
      <div className="section-heading-row">
        <div>
          <p className="eyebrow">{developer ? "TOOLS IN THESE PROJECTS" : "A FEW THINGS I’VE USED"}</p>
          <h2 id="skillsTitle">
            {developer ? "Tools in the" : "Tools I’ve"}
            <br />
            <span className="muted-title">{developer ? "projects." : "used so far."}</span>
          </h2>
        </div>
        <p className="skills-intro">
          {developer
            ? "This is a record of what I've used or tried in the projects below — not a claim that I know all of it equally well."
            : "These are tools I've used so far. I know some better than others, and I'm still adding to the list."}
        </p>
      </div>
      <div className="skill-grid">
        {skills.map((skill) => (
          <article className={`skill-card${skill.featured ? " skill-feature" : ""}`} key={skill.title} data-tilt>
            <span className="skill-card-index">{skill.index}</span>
            <span className="skill-icon" aria-hidden="true">{skill.icon}</span>
            <h3>{skill.title}</h3>
            <p>{skill.description}</p>
            <TagList tags={skill.tags} className="skill-tags" />
          </article>
        ))}
      </div>
      {!developer ? (
        <p className="skills-footnote"><span className="accent">*</span> I'm still learning these tools, and there are plenty I haven't tried yet.</p>
      ) : null}
    </section>
  );
}

function JourneySection() {
  return (
    <section className="journey section-shell" id="journey" aria-labelledby="journeyTitle">
      <SectionTopline index="02 / WHAT I'VE BEEN LEARNING" aside="JUST A FEW MILESTONES" />
      <div className="journey-layout">
        <div className="journey-heading">
          <p className="eyebrow">A QUICK LOOK BACK</p>
          <h2 id="journeyTitle">
            A few things
            <br />
            I've learned <span className="accent">so far.</span>
          </h2>
          <p>This isn't a career plan. It's just a few things I've studied, tried and would like to understand better.</p>
        </div>
        <div className="timeline">
          {JOURNEY.map((item, index) => (
            <article className={`timeline-item${item.next ? " timeline-next" : ""}`} key={item.title}>
              <span className="timeline-marker">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <span className="timeline-label">{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CuriositySection() {
  return (
    <section className="section-shell curiosities" id="curiosities" aria-labelledby="curiositiesTitle">
      <SectionTopline index="03 / THINGS I’M EXPLORING" aside="A FEW THINGS I'VE BEEN LOOKING INTO" />
      <div className="section-heading-row">
        <div>
          <p className="eyebrow">QUESTIONS I'VE BEEN EXPLORING</p>
          <h2 id="curiositiesTitle">
            A couple of things
            <br />
            I've wanted to <span className="accent">test.</span>
          </h2>
        </div>
      </div>
      <div className="curiosity-grid">
        <article className="curiosity-card" data-tilt>
          <span className="overview-kicker">TEAM RESEARCH · IN PROGRESS</span>
          <h3>Can a small speech-recognition error change an AI answer?</h3>
          <p>
            We're testing the same French question as typed and spoken input, then checking how Whisper transcribes the audio. The current work includes audio validation, a transcription pilot and WER/CER evaluation. Document search and RAG evaluation are still planned, so we don't have those results yet.
          </p>
          <TagList tags={["Whisper", "WER / CER", "BM25 · Dense · Hybrid (planned)"]} />
          <a className="project-link" href="https://github.com/MrNague/speech-llm-quality-lab" target="_blank" rel="noopener noreferrer">
            See the team repository <span aria-hidden="true">↗</span>
          </a>
        </article>
        <article className="curiosity-card">
          <span className="overview-kicker">PERSONAL EXPERIMENT</span>
          <h3>What does a local AI assistant need to work?</h3>
          <p>
            My Python script sends a conversation to Ollama using Llama 3 and prints the response as it arrives. The conversation stays in memory while the script runs; it isn't saved when the program closes.
          </p>
          <TagList tags={["Python", "Ollama", "Llama 3"]} />
          <a className="project-link" href="https://github.com/Akepson/MyAssisstantBot" target="_blank" rel="noopener noreferrer">
            See the code <span aria-hidden="true">↗</span>
          </a>
        </article>
      </div>
      <p className="project-note">
        <span>✳</span> Both are works in progress. I've linked the repositories so you can see what is there so far.
      </p>
    </section>
  );
}

function ContactSection({ variant = "recruiter" }) {
  const text = {
    recruiter: {
      eyebrow: "GET IN TOUCH",
      title: <>Thanks for stopping by.</>,
      paragraph: "If you'd like to talk about an opportunity, a project or my studies, you can reach me by email.",
      button: "Send me an email",
    },
    developer: {
      eyebrow: "SOMETHING TO DISCUSS?",
      title: <>Let's talk about<br /><span>a project.</span></>,
      paragraph: "Found something interesting, have a question about the code, or spotted something I could improve? Feel free to get in touch.",
      button: "Send me an email",
    },
    curious: {
      eyebrow: "BEFORE YOU GO",
      title: <>Want to compare<br /><span>notes?</span></>,
      paragraph: "Have a question or want to talk about something you've been learning too? I'd be glad to hear from you.",
      button: "Say hello",
    },
  }[variant];

  return (
    <section className="contact section-shell" id="contact">
      <div className="contact-panel">
        <div className="contact-content">
          <p className="eyebrow"><span className="live-dot" /> {text.eyebrow}</p>
          <h2>{text.title}</h2>
          <p>{text.paragraph}</p>
          <div className="contact-actions">
            <a className="button button-primary" href="mailto:blondelkepguie@yahoo.com">
              {text.button} <span aria-hidden="true">↗</span>
            </a>
            <a className="social-link" href="https://www.linkedin.com/in/akepson/" target="_blank" rel="noopener noreferrer">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a className="social-link" href="https://github.com/Akepson" target="_blank" rel="noopener noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <a className="footer-brand" href="index.html">AKEPSON<span>.</span></a>
      <p>Computer Science student at RPTU · Kaiserslautern</p>
      <a className="footer-view-link" href="index.html">← Back to the choices</a>
      <span>© {new Date().getFullYear()} Akepson</span>
    </footer>
  );
}

const HERO_CONFIG = {
  recruiter: {
    id: "overview",
    eyebrow: "A BIT ABOUT ME",
    location: "RPTU KAISERSLAUTERN",
    titleTop: "Computer science",
    titleMain: "student.",
    titleAccent: "Learning through projects.",
    identity: "Computer Science Student",
    focus: "RPTU Kaiserslautern",
    description:
      "I’m studying Computer Science at RPTU in Kaiserslautern. Most of my learning happens when I try to build something, get stuck, and work out why it isn't behaving the way I expected.",
    primary: { href: "#work", label: "See what I've worked on" },
    secondary: { href: "#background", label: "More about me" },
    snapshot: {
      ariaLabel: "A few details about my studies and interests",
      kicker: "A QUICK NOTE",
      number: "01",
      title: "What I'm doing at the moment",
      intro: "I'm studying at RPTU and learning a lot by making things, not just reading about them.",
      items: [
        { label: "Studying", value: "Computer Science at RPTU, Kaiserslautern" },
        { label: "Building", value: "Java and Spring Boot projects, plus smaller Python and web experiments" },
        { label: "Interested in", value: "Software engineering, AI and machine learning" },
      ],
      footnote: "This portfolio is a snapshot of what I've worked on so far — not a finished list.",
    },
  },
  developer: {
    id: "approach",
    eyebrow: "PROJECTS & CODE",
    location: "WHAT I'VE BEEN WORKING ON",
    titleTop: "A look at",
    titleMain: "my projects.",
    titleAccent: "What works and what I'm still learning.",
    identity: "Computer Science Student",
    focus: "Software and AI projects",
    description:
      "Here are the projects I've been working on, along with the tools behind them. I try to be clear about what is implemented, what still needs work and what I learned while putting the pieces together.",
    primary: { href: "#projects", label: "Browse the projects" },
    secondary: { href: "#stack", label: "Tools I've used" },
    snapshot: {
      ariaLabel: "Technologies used in projects",
      kicker: "TOOLS I'VE USED",
      number: "02",
      title: "A mix of coursework and experiments",
      intro: "These are technologies I've actually used or tried in the projects on this page.",
      items: [
        { label: "Backend", value: "Java, Spring Boot, REST APIs and PostgreSQL" },
        { label: "Frontend", value: "HTML, CSS, JavaScript and React" },
        { label: "Experiments", value: "Python, Ollama, Whisper and speech evaluation" },
      ],
      footnote: "I'm more comfortable with some of these than others. The project notes give a bit more context.",
    },
  },
  curious: {
    id: "top",
    eyebrow: "QUESTIONS & SIDE PROJECTS",
    location: "THINGS I'M STILL FIGURING OUT",
    titleTop: "I like asking",
    titleMain: "why?",
    titleAccent: "Then trying to find out.",
    identity: "Computer Science Student",
    focus: "Curiosity and small experiments",
    description:
      "I get interested in the small questions that come up while coding: why did the transcript change that word? How does a local model produce an answer? What happens if I change one part of the system? Some of those questions turn into projects.",
    primary: { href: "#story", label: "A bit about me" },
    secondary: { href: "#journey", label: "My learning path" },
    snapshot: {
      ariaLabel: "Questions and topics that interest me",
      kicker: "THINGS ON MY MIND",
      number: "03",
      title: "Questions I keep coming back to",
      intro: "I like following a question until it turns into something I can test.",
      items: [
        { label: "Speech", value: "What changes when a spoken question is transcribed incorrectly?" },
        { label: "AI", value: "How does a model use context to produce an answer?" },
        { label: "Building", value: "What can I understand by making a small version myself?" },
      ],
      footnote: "A few of these questions have already turned into projects on this site.",
    },
  },
};

function RecruiterPage() {
  return (
    <>
      <SiteHeader page="recruiter" />
      <main id="main">
        <Hero page="recruiter" config={HERO_CONFIG.recruiter} />
        <StorySection variant="recruiter" />
        <section className="projects section-shell" id="work" aria-labelledby="workTitle">
          <SectionTopline index="02 / SELECTED WORK" aside="INDIVIDUAL AND TEAM PROJECTS" />
          <SectionHeading
            eyebrow="A FEW PROJECTS"
            title="Projects I’ve"
            accent="worked on."
            count={<>04 PROJECTS <span>·</span> IN DIFFERENT STAGES</>}
          />
          <p className="projects-intro">
            A mix of university work, team projects and personal experiments. Each one is at a different stage, and I've marked that where it matters.
          </p>
          <OverviewProjects />
          <p className="project-note">
            <span>✳</span> The covers are simple illustrations made for this page; they aren't screenshots of the applications.
          </p>
        </section>
        <SkillsSection />
        <ContactSection variant="recruiter" />
      </main>
      <SiteFooter />
    </>
  );
}

function DeveloperPage() {
  return (
    <>
      <SiteHeader page="developer" />
      <main id="main">
        <Hero page="developer" config={HERO_CONFIG.developer} />
        <section className="projects section-shell" id="projects" aria-labelledby="projectsTitle">
          <SectionTopline index="01 / PROJECT BREAKDOWN" aside="WHAT IT DOES, WHAT I USED, WHAT IS LEFT" />
          <div className="section-heading-row">
            <div>
              <p className="eyebrow">PROJECT DETAILS</p>
              <h2 id="projectsTitle">
                A closer look
                <br />
                <span className="accent">at each project.</span>
              </h2>
            </div>
            <span className="project-count">04 PROJECTS <span>·</span> DIFFERENT STAGES</span>
          </div>
          <p className="projects-intro">
            Open a project to see what it is for, which technologies it uses and what is already working versus still planned.
          </p>
          <ProjectShelf />
          <div className="progress-strip">
            <span className="progress-kicker">WHERE THINGS STAND</span>
            <p>
              Some of these are still in progress. I've tried to be clear about what is finished and what isn't.
            </p>
          </div>
        </section>
        <SkillsSection developer />
        <ContactSection variant="developer" />
      </main>
      <SiteFooter />
    </>
  );
}

function CuriousPage() {
  return (
    <>
      <SiteHeader page="curious" />
      <main id="main">
        <Hero page="curious" config={HERO_CONFIG.curious} />
        <StorySection variant="curious" />
        <JourneySection />
        <CuriositySection />
        <ContactSection variant="curious" />
      </main>
      <SiteFooter />
    </>
  );
}

function useScrollReveals(page) {
  useEffect(() => {
    const selectors = [
      ".hero-copy",
      ".personal-note",
      ".section-topline",
      ".story-heading",
      ".story-content",
      ".section-heading-row",
      ".projects-intro",
      ".project-card",
      ".overview-card",
      ".curiosity-card",
      ".skill-card",
      ".timeline-item",
      ".contact-panel",
      ".site-footer",
    ];
    const elements = document.querySelectorAll(selectors.join(", "));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!("IntersectionObserver" in window) || reduceMotion) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries, activeObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            activeObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -35px 0px" },
    );

    elements.forEach((element, index) => {
      element.classList.add("reveal");
      element.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 70}ms`);
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [page]);
}

function useInteractionEffects(page) {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (reduceMotion || !finePointer) return undefined;

    const root = document.documentElement;
    const magneticElements = Array.from(document.querySelectorAll("[data-magnetic]"));
    const tiltElements = Array.from(document.querySelectorAll("[data-tilt]"));
    const cleanups = [];

    const handleSpotlight = (event) => {
      root.style.setProperty("--pointer-x", `${event.clientX}px`);
      root.style.setProperty("--pointer-y", `${event.clientY}px`);
      root.classList.add("has-cursor-spotlight");
    };
    window.addEventListener("pointermove", handleSpotlight, { passive: true });
    cleanups.push(() => {
      window.removeEventListener("pointermove", handleSpotlight);
      root.classList.remove("has-cursor-spotlight");
      root.style.removeProperty("--pointer-x");
      root.style.removeProperty("--pointer-y");
    });

    magneticElements.forEach((element) => {
      const handleMove = (event) => {
        if (event.pointerType !== "mouse") return;
        const rect = element.getBoundingClientRect();
        const offsetX = (event.clientX - rect.left - rect.width / 2) / rect.width;
        const offsetY = (event.clientY - rect.top - rect.height / 2) / rect.height;
        element.style.setProperty("--mag-x", `${offsetX * 7}px`);
        element.style.setProperty("--mag-y", `${offsetY * 5}px`);
      };
      const reset = () => {
        element.style.setProperty("--mag-x", "0px");
        element.style.setProperty("--mag-y", "0px");
      };
      element.addEventListener("pointermove", handleMove);
      element.addEventListener("pointerleave", reset);
      element.addEventListener("pointerdown", reset);
      cleanups.push(() => {
        element.removeEventListener("pointermove", handleMove);
        element.removeEventListener("pointerleave", reset);
        element.removeEventListener("pointerdown", reset);
        element.style.removeProperty("--mag-x");
        element.style.removeProperty("--mag-y");
      });
    });

    tiltElements.forEach((element) => {
      const handleMove = (event) => {
        if (event.pointerType !== "mouse") return;
        const rect = element.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        const rotateY = Math.max(-4, Math.min(4, x * 8));
        const rotateX = Math.max(-4, Math.min(4, y * -8));
        element.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
        element.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
      };
      const reset = () => {
        element.style.setProperty("--tilt-x", "0deg");
        element.style.setProperty("--tilt-y", "0deg");
      };
      element.addEventListener("pointermove", handleMove);
      element.addEventListener("pointerleave", reset);
      element.addEventListener("pointerdown", reset);
      cleanups.push(() => {
        element.removeEventListener("pointermove", handleMove);
        element.removeEventListener("pointerleave", reset);
        element.removeEventListener("pointerdown", reset);
        element.style.removeProperty("--tilt-x");
        element.style.removeProperty("--tilt-y");
      });
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, [page]);
}

function App() {
  const page = document.body.dataset.page || "cover";
  useScrollReveals(page);
  useInteractionEffects(page);

  if (page === "recruiter") return <RecruiterPage />;
  if (page === "developer") return <DeveloperPage />;
  if (page === "curious") return <CuriousPage />;
  return <CoverPage />;
}

createRoot(document.getElementById("root")).render(
  <App />,
);
