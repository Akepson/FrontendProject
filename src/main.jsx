import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./app.css";

const PROFILE_CHOICES = [
  {
    key: "recruiter",
    label: "Recruiter",
    hint: "A clear overview of my profile and work",
    avatar: "R",
    className: "avatar-recruiter",
    href: "recruiter.html",
  },
  {
    key: "developer",
    label: "Developer",
    hint: "Projects, technologies and implementation details",
    avatar: "{ }",
    className: "avatar-developer",
    href: "developer.html",
  },
  {
    key: "curious",
    label: "Curious mind",
    hint: "My story, interests and learning journey",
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
    label: "TEAM PROJECT",
    status: "TEAM",
    statusClass: "type-team",
    summary:
      "A university team project exploring how demand forecasts could help the canteen plan meals and avoid preparing more food than needed.",
    tags: ["Java", "Spring Boot", "REST API"],
    href: "https://gitlab.rhrk.uni-kl.de/ruw43piz/smart-mensa",
    linkLabel: "Explore the team repository",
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
        text: "This was developed collaboratively as a university project. The linked GitLab repository contains the team’s project materials and implementation; this portfolio does not claim individual ownership of the team’s work.",
      },
    ],
  },
  {
    id: "yamoo-drive",
    title: "YAMOO DRIVE",
    art: "yamoo",
    label: "VEHICLE RENTAL PLATFORM",
    status: "IN DEVELOPMENT",
    statusClass: "type-lab",
    summary:
      "A vehicle-rental platform for Cameroon, bringing vehicle listings, bookings and rental operations together for customers and agency staff.",
    tags: ["Java 21", "Spring Boot", "PostgreSQL", "Next.js", "React Native"],
    href: "https://github.com/aroldtsatio/Yamo_Drive",
    linkLabel: "Explore the repository",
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
    label: "PERSONAL EXPERIMENT",
    status: "PROTOTYPE",
    statusClass: "type-lab",
    summary:
      "A small Python assistant I made to try out local language models. It talks to Ollama and prints the reply as it arrives.",
    tags: ["Python", "Ollama", "Llama 3"],
    href: "https://github.com/Akepson/MyAssisstantBot",
    linkLabel: "Explore the source code",
    details: [
      {
        title: "Why I started it",
        text: "I wanted to understand the pieces behind a simple chat assistant instead of hiding everything behind a finished interface.",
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
    label: "TEAM RESEARCH PROJECT",
    status: "IN PROGRESS",
    statusClass: "type-lab",
    summary:
      "A team research project exploring how speech-recognition mistakes can affect AI answers — and which search method can best resist those errors.",
    tags: ["Python 3.11", "Whisper", "WER / CER"],
    href: "https://github.com/MrNague/speech-llm-quality-lab",
    linkLabel: "Explore the research project",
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
        text: "The README reports audio validation, a Whisper transcription pilot and WER/CER evaluation as working. The interface design is ready, but its overview uses fictional sample data.",
      },
      {
        title: "Planned comparison",
        text: "The same question will be tested as typed and spoken input. The planned document-retrieval comparison uses BM25, dense and hybrid search over public French guides, followed by a comparison of retrieved passages and AI answers.",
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
    description: "Languages I use to test ideas and solve problems.",
    tags: ["Python", "Java", "JavaScript"],
    featured: true,
  },
  {
    index: "02 — THE INTERFACE",
    icon: "▧",
    title: "Web Development",
    description: "Making web pages that are clear, responsive and easy to use.",
    tags: ["HTML", "CSS", "React"],
  },
  {
    index: "03 — THE ENGINE",
    icon: "⌘",
    title: "Backend",
    description: "Writing backend logic and APIs that make an app work.",
    tags: ["Java", "Spring Boot", "REST APIs"],
  },
  {
    index: "04 — DATA & INTELLIGENCE",
    icon: "◈",
    title: "AI & Data",
    description: "Learning how data and models can be used in practical applications.",
    tags: ["NumPy", "Pandas", "Machine Learning"],
  },
  {
    index: "05 — COLLABORATION",
    icon: "⌘",
    title: "Tools & Databases",
    description: "Tools I use to manage code, data and changes.",
    tags: ["MySQL", "Git", "GitHub", "GitLab"],
  },
];

const JOURNEY = [
  {
    label: "GETTING STARTED",
    title: "Programming Foundations",
    text: "Getting comfortable with the basics by writing small programs, making mistakes and learning from them.",
  },
  {
    label: "THINKING IT THROUGH",
    title: "Java, Algorithms & Data Structures",
    text: "Spending more time with Java, algorithms and data structures, and learning to break problems into smaller steps.",
  },
  {
    label: "PUTTING IT INTO PRACTICE",
    title: "Software Engineering",
    text: "Using Spring Boot, REST APIs, databases and Git in projects — and getting a better feel for how the pieces fit together.",
  },
  {
    label: "RIGHT NOW",
    title: "Computer Science at RPTU",
    text: "I’m studying in Kaiserslautern and taking part in university work, including the SmartMensa team project.",
  },
  {
    label: "WHAT I’M CURIOUS ABOUT",
    title: "Artificial Intelligence & Machine Learning",
    text: "I’d like to explore AI and machine learning in more depth, especially by building practical things I can test and learn from.",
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
              <a className="profile-card" href={profile.href} key={profile.key}>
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
        <a className="header-contact" href="index.html">
          Change view <span aria-hidden="true">↗</span>
        </a>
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

function HeroArtwork({ page, poster }) {
  return (
    <div className="hero-art" aria-label={poster.ariaLabel}>
      <div className="art-glow" />
      <div className="feature-poster">
        <div className="poster-topline">
          <span className="poster-kicker">{poster.kicker}</span>
          <span className="poster-index">{poster.index}</span>
        </div>
        <div className="poster-grid" aria-hidden="true" />
        <div className="poster-monogram" aria-hidden="true">
          {poster.monogram}
        </div>
        <div className="poster-orbit orbit-one" aria-hidden="true" />
        <div className="poster-orbit orbit-two" aria-hidden="true" />
        <div className="poster-bottom">
          <p className="poster-subtitle">{poster.subtitle}</p>
          <h2>
            {poster.title}
            <br />
            <span>{poster.accent}</span>
          </h2>
          <div className="poster-meta">
            {poster.meta.map((item, index) => (
              <FragmentDot key={item} item={item} showDot={index > 0} />
            ))}
          </div>
        </div>
        <span className="poster-side-label">AKEPSON — {page.toUpperCase()} VIEW</span>
      </div>
      <div className="floating-note note-top">
        <span className="note-symbol">{poster.noteSymbol}</span>
        <span>{poster.noteTop}</span>
      </div>
      <div className="floating-note note-bottom">
        <span className="note-code">{poster.noteCode}</span>
        <span>{poster.noteBottom}</span>
      </div>
      <p className="art-caption">
        <span className="caption-dot" />
        {poster.caption}
        <span> — {poster.captionTail}</span>
      </p>
    </div>
  );
}

function FragmentDot({ item, showDot }) {
  return (
    <>
      {showDot ? <i /> : null}
      <span>{item}</span>
    </>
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
          <a className="button button-primary" href={config.primary.href}>
            {config.primary.label} <span aria-hidden="true">↘</span>
          </a>
          <a className="button button-quiet" href={config.secondary.href}>
            {config.secondary.label} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="hero-footnote">
          <span>{config.footnote[0]}</span>
          <span className="footnote-line" />
          <span>{config.footnote[1]}</span>
        </div>
      </div>
      <HeroArtwork page={page} poster={config.poster} />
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
        aside={isCurious ? "A LITTLE CONTEXT" : "THE PERSON BEHIND THE PROJECTS"}
      />
      <div className="story-layout">
        <div className="story-heading">
          <p className="eyebrow">{isCurious ? "BEHIND THE SCREEN" : "A QUICK INTRODUCTION"}</p>
          <h2 id="storyTitle">
            {isCurious ? (
              <>
                I’m curious about
                <br />
                <span className="muted-title">how things work.</span>
              </>
            ) : (
              <>
                Learning by
                <br />
                <span className="muted-title">doing the work.</span>
              </>
            )}
          </h2>
          <p className="story-lead">
            I learn best by trying things out, getting stuck, and working out how to make them better.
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
                I’m studying <strong>Computer Science at RPTU in Kaiserslautern</strong>. I’m interested in software engineering and curious about how AI and machine learning can be used in practical ways.
              </p>
              <p>
                Most of what I learn comes from making things: trying out Java and Spring Boot, writing Python, building web pages and figuring things out as I go. Some experiments work first time; others take a few attempts. Both teach me something.
              </p>
              <p>
                Not everything here is a solo project. <strong>SmartMensa</strong>, for example, is a university team project exploring how digital tools and demand forecasting could help a canteen plan better and waste less food.
              </p>
            </>
          ) : (
            <>
              <p>
                I’m studying <strong>Computer Science at RPTU in Kaiserslautern</strong>. I’m interested in software engineering and curious about how AI and machine learning can be used in practical ways.
              </p>
              <p>
                My project work ranges from Java and Spring Boot backends to Python experiments and web applications. I value understanding how the pieces fit together, being clear about what is complete and what is still in progress, and learning from collaborative work.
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
  const artClass = `project-art art-${project.art}`;
  return (
    <a
      className={artClass}
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${project.title} project repository`}
    >
      <span className="art-label">{project.label}</span>
      <span className="art-number">{String(index + 1).padStart(2, "0")}</span>
      {project.art === "mensa" ? (
        <>
          <span className="art-title">
            SMART<span>MENSA</span>
          </span>
          <span className="art-stamp">
            LESS WASTE.
            <br />
            BETTER PLANNING.
          </span>
        </>
      ) : null}
      {project.art === "yamoo" ? (
        <>
          <span className="yamoo-route" aria-hidden="true">
            <i />
            <b />
            <em />
          </span>
          <span className="yamoo-car" aria-hidden="true">
            <i />
            <b />
          </span>
          <span className="yamoo-title">
            YAMOO
            <br />
            <strong>DRIVE</strong>
          </span>
        </>
      ) : null}
      {project.art === "assistant" ? (
        <>
          <span className="art-orb" aria-hidden="true">
            <i />
            <b />
            <em />
          </span>
          <span className="art-title art-title-light">
            LOCAL
            <br />
            ASSISTANT<span>.</span>
          </span>
        </>
      ) : null}
      {project.art === "speech" ? (
        <>
          <span className="speech-wave" aria-hidden="true">
            {Array.from({ length: 15 }, (_, n) => <i key={n} />)}
          </span>
          <span className="speech-comparison" aria-hidden="true">
            <span>“six mois”</span>
            <b>→</b>
            <strong>“dix mois”</strong>
          </span>
          <span className="speech-title">
            SPEECH &amp; LLM
            <br />
            <b>QUALITY LAB</b>
          </span>
          <span className="speech-meta">WHISPER · WER / CER · RETRIEVAL RESEARCH</span>
        </>
      ) : null}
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
    <article className={`project-card${index === 3 ? " project-card-featured" : ""}`}>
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
    <article className={`overview-card${featured ? " overview-card-featured" : ""}`}>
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
      description: "A small Python assistant connected to Ollama, created to explore local language models and streamed responses.",
      tags: ["Python", "Ollama", "Llama 3"],
      href: "https://github.com/Akepson/MyAssisstantBot",
      linkLabel: "Explore the source code",
    },
    {
      kicker: "04 · TEAM RESEARCH · IN PROGRESS",
      title: "Speech & LLM Quality Lab",
      description: "A team research project exploring how speech-recognition mistakes can affect AI answers and how retrieval methods may resist those errors.",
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
        { index: "01 — PROGRAMMING", icon: "</>", title: "Languages", description: "Building blocks for prototypes, coursework and applications.", tags: ["Python", "Java", "JavaScript"], featured: true },
        { index: "02 — FRONTEND", icon: "▧", title: "Web", description: "Interfaces and responsive web experiences.", tags: ["HTML", "CSS", "React", "Next.js"] },
        { index: "03 — BACKEND", icon: "⌘", title: "Services & APIs", description: "Backend services and application logic.", tags: ["Spring Boot", "REST APIs"] },
        { index: "04 — DATA & AI", icon: "◈", title: "AI & Data", description: "Exploring models, data processing and speech evaluation.", tags: ["Ollama", "Whisper", "NumPy", "Pandas"] },
        { index: "05 — STORAGE & COLLABORATION", icon: "⌘", title: "Tools", description: "Working with databases and version control.", tags: ["PostgreSQL", "MySQL", "Git", "GitHub", "GitLab"] },
      ]
    : SKILLS;
  return (
    <section className="skills section-shell" id={developer ? "stack" : "skills"} aria-labelledby="skillsTitle">
      <SectionTopline
        index={developer ? "02 / TECHNOLOGIES" : "03 / SKILLS IN DEVELOPMENT"}
        aside="TOOLS USED IN COURSEWORK AND PROJECTS"
      />
      <div className="section-heading-row">
        <div>
          <p className="eyebrow">{developer ? "THE CURRENT TOOLKIT" : "MY TOOLKIT"}</p>
          <h2 id="skillsTitle">
            {developer ? "A growing" : "The tools behind"}
            <br />
            <span className="muted-title">{developer ? "set of tools." : "the ideas."}</span>
          </h2>
        </div>
        <p className="skills-intro">
          {developer
            ? "A practical snapshot, not a claim of mastery. These are technologies I have used or explored in the projects shown here."
            : "These are tools I’ve used in coursework and projects. I’m still learning, so this list will keep changing."}
        </p>
      </div>
      <div className="skill-grid">
        {skills.map((skill) => (
          <article className={`skill-card${skill.featured ? " skill-feature" : ""}`} key={skill.title}>
            <span className="skill-card-index">{skill.index}</span>
            <span className="skill-icon" aria-hidden="true">{skill.icon}</span>
            <h3>{skill.title}</h3>
            <p>{skill.description}</p>
            <TagList tags={skill.tags} className="skill-tags" />
          </article>
        ))}
      </div>
      {!developer ? (
        <p className="skills-footnote"><span className="accent">*</span> My toolkit continues to evolve as I study, experiment and build.</p>
      ) : null}
    </section>
  );
}

function JourneySection() {
  return (
    <section className="journey section-shell" id="journey" aria-labelledby="journeyTitle">
      <SectionTopline index="02 / THE LEARNING JOURNEY" aside="NOT A FINISHED ROADMAP" />
      <div className="journey-layout">
        <div className="journey-heading">
          <p className="eyebrow">HOW IT'S GOING</p>
          <h2 id="journeyTitle">
            A few steps
            <br />
            along the <span className="accent">way.</span>
          </h2>
          <p>This isn’t a fixed roadmap. It’s a snapshot of what I’ve been learning and what I’m curious to explore next.</p>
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
      <SectionTopline index="03 / THINGS I’M EXPLORING" aside="QUESTIONS THAT TURN INTO PROJECTS" />
      <div className="section-heading-row">
        <div>
          <p className="eyebrow">CURIOSITY IN PRACTICE</p>
          <h2 id="curiositiesTitle">
            A few questions
            <br />
            <span className="accent">worth exploring.</span>
          </h2>
        </div>
      </div>
      <div className="curiosity-grid">
        <article className="curiosity-card">
          <span className="overview-kicker">TEAM RESEARCH · IN PROGRESS</span>
          <h3>Can a small speech-recognition error change an AI answer?</h3>
          <p>
            Speech &amp; LLM Quality Lab explores how spoken French questions can be transcribed differently from what was said, and how retrieval methods may reduce the impact on the final answer. The project currently has an audio-validation and Whisper pilot with WER/CER evaluation; document search and RAG results are still planned.
          </p>
          <TagList tags={["Whisper", "WER / CER", "BM25 · Dense · Hybrid (planned)"]} />
          <a className="project-link" href="https://github.com/MrNague/speech-llm-quality-lab" target="_blank" rel="noopener noreferrer">
            Explore the team research <span aria-hidden="true">↗</span>
          </a>
        </article>
        <article className="curiosity-card">
          <span className="overview-kicker">PERSONAL EXPERIMENT</span>
          <h3>What does a local AI assistant need to work?</h3>
          <p>
            My small Python assistant connects to Ollama and streams a Llama 3 response. Building it helped me look beyond a finished chat interface and think about conversation context, local models and what happens when the program stops.
          </p>
          <TagList tags={["Python", "Ollama", "Llama 3"]} />
          <a className="project-link" href="https://github.com/Akepson/MyAssisstantBot" target="_blank" rel="noopener noreferrer">
            Explore the experiment <span aria-hidden="true">↗</span>
          </a>
        </article>
      </div>
      <p className="project-note">
        <span>✳</span> These are learning projects, not finished research claims. Their current status is described on the project pages.
      </p>
    </section>
  );
}

function ContactSection({ variant = "recruiter" }) {
  const text = {
    recruiter: {
      decoration: <>LET'S<br />MAKE<br /><span>IT.</span></>,
      eyebrow: "BEFORE YOU GO...",
      title: <>Let’s talk<br /><span>about tech.</span></>,
      paragraph: "For opportunities, project conversations or an exchange of ideas, feel free to get in touch.",
      button: "Get in touch",
    },
    developer: {
      decoration: <>LET'S<br />BUILD<br /><span>IT.</span></>,
      eyebrow: "KEEP THE CONVERSATION GOING",
      title: <>Have a project<br /><span>in mind?</span></>,
      paragraph: "I’m always glad to talk about software, implementation ideas and things worth experimenting with.",
      button: "Get in touch",
    },
    curious: {
      decoration: <>STAY<br />CUR<br /><span>IOUS.</span></>,
      eyebrow: "THAT'S NOT THE END",
      title: <>Good ideas<br /><span>start with a chat.</span></>,
      paragraph: "Have a question, a different perspective or an idea worth exploring? I’d be happy to hear from you.",
      button: "Say hello",
    },
  }[variant];

  return (
    <section className="contact section-shell" id="contact">
      <div className="contact-panel">
        <div className="contact-decoration" aria-hidden="true">{text.decoration}</div>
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
        <span className="contact-watermark" aria-hidden="true">AK</span>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <a className="footer-brand" href="index.html">AKEPSON<span>.</span></a>
      <p>Made while learning. Improved one commit at a time.</p>
      <a className="footer-view-link" href="index.html">← Back to profile selection</a>
      <span>© {new Date().getFullYear()} Akepson</span>
    </footer>
  );
}

const HERO_CONFIG = {
  recruiter: {
    id: "overview",
    eyebrow: "COMPUTER SCIENCE STUDENT",
    location: "RPTU KAISERSLAUTERN",
    titleTop: "Curious by",
    titleMain: "nature.",
    titleAccent: "Learning by building.",
    identity: "Computer Science Student",
    focus: "Software, AI & Machine Learning",
    description: (
      <>
        I’m studying Computer Science at <strong>RPTU Kaiserslautern</strong>. I enjoy turning ideas into practical projects, learning through collaboration and understanding how software can solve real problems.
      </>
    ),
    primary: { href: "#work", label: "View selected work" },
    secondary: { href: "#contact", label: "Get in touch" },
    footnote: ["SOFTWARE ENGINEERING", "AI & MACHINE LEARNING"],
    poster: {
      ariaLabel: "Portfolio artwork about curiosity and learning",
      kicker: "A LITTLE ABOUT ME",
      index: "01 / 03",
      monogram: "AK",
      subtitle: "WHAT DRIVES ME",
      title: "Built by",
      accent: "curiosity.",
      meta: ["SOFTWARE", "AI & ML", "CREATIVITY"],
      noteSymbol: "✳",
      noteTop: <>LEARNING<br />BY DOING</>,
      noteCode: "</>",
      noteBottom: <>CODE. LEARN.<br />REPEAT.</>,
      caption: "A LITTLE ABOUT ME",
      captionTail: "AND WHAT I’M BUILDING",
    },
  },
  developer: {
    id: "approach",
    eyebrow: "DEVELOPER VIEW",
    location: "PROJECTS & IMPLEMENTATION",
    titleTop: "Under the",
    titleMain: "surface.",
    titleAccent: "Ideas, code and trade-offs.",
    identity: "Computer Science Student",
    focus: "Exploring software and AI",
    description: (
      <>
        This view goes deeper into the projects: what each one is trying to do, the technologies documented and what is implemented versus still planned. I’m interested in how the interface, backend, data and models fit together.
      </>
    ),
    primary: { href: "#projects", label: "Go to the projects" },
    secondary: { href: "#stack", label: "Browse technologies" },
    footnote: ["HTML · CSS · JAVASCRIPT", "JAVA · PYTHON · AI"],
    poster: {
      ariaLabel: "Abstract artwork about software development",
      kicker: "THE BUILDING BLOCKS",
      index: "02 / 03",
      monogram: "{ }",
      subtitle: "FROM QUESTION TO IMPLEMENTATION",
      title: "Build.",
      accent: "Understand.",
      meta: ["BACKEND", "WEB", "AI"],
      noteSymbol: "⌘",
      noteTop: <>BREAK IT<br />INTO PARTS</>,
      noteCode: "</>",
      noteBottom: <>TEST. LEARN.<br />IMPROVE.</>,
      caption: "PROJECT NOTES",
      captionTail: "NOT JUST A TECH LIST",
    },
  },
  curious: {
    id: "top",
    eyebrow: "CURIOUS MIND VIEW",
    location: "QUESTIONS, IDEAS & DISCOVERY",
    titleTop: "Curious by",
    titleMain: "nature.",
    titleAccent: "Always learning.",
    identity: "Computer Science Student",
    focus: "Kaiserslautern, Germany",
    description: (
      <>
        I like understanding why things work, what happens when they fail and what could be tried differently. This part of my portfolio is about the ideas, experiences and questions that keep me moving.
      </>
    ),
    primary: { href: "#story", label: "Get to know me" },
    secondary: { href: "#journey", label: "Follow the journey" },
    footnote: ["ASK QUESTIONS", "TRY THINGS OUT"],
    poster: {
      ariaLabel: "Portfolio artwork about curiosity and discovery",
      kicker: "WHAT KEEPS ME CURIOUS",
      index: "03 / 03",
      monogram: "?",
      subtitle: "THE PROCESS",
      title: "Explore.",
      accent: "Experiment.",
      meta: ["LEARN", "BUILD", "REFLECT"],
      noteSymbol: "✳",
      noteTop: <>STAY<br />CURIOUS</>,
      noteCode: "?",
      noteBottom: <>WHAT IF<br />I TRY THIS?</>,
      caption: "QUESTIONS FIRST",
      captionTail: "ANSWERS THROUGH PRACTICE",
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
            eyebrow="A FEW EXAMPLES"
            title="Work that keeps me"
            accent="learning."
            count={<>04 PROJECTS <span>·</span> IN DIFFERENT STAGES</>}
          />
          <p className="projects-intro">
            A selection of university, collaborative and personal work. The descriptions distinguish team projects, prototypes and work that is still in progress.
          </p>
          <OverviewProjects />
          <p className="project-note">
            <span>✳</span> Project covers and visual elements are illustrations, not screenshots of the applications.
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
          <SectionTopline index="01 / PROJECT BREAKDOWN" aside="OPEN EACH PROJECT FOR MORE CONTEXT" />
          <div className="section-heading-row">
            <div>
              <p className="eyebrow">SELECTED PROJECTS</p>
              <h2 id="projectsTitle">
                What’s happening
                <br />
                <span className="accent">under the hood.</span>
              </h2>
            </div>
            <span className="project-count">04 PROJECTS <span>·</span> DIFFERENT STAGES</span>
          </div>
          <p className="projects-intro">
            The notes below are based on the project descriptions and READMEs. They separate implemented work from plans, experiments and team contributions.
          </p>
          <ProjectShelf />
          <div className="progress-strip">
            <span className="progress-kicker">A NOTE ON STATUS</span>
            <p>
              Not every project is finished. The cards describe the current stage as accurately as possible, including work that remains planned or unverified.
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
      ".story-heading",
      ".story-content",
      ".project-card",
      ".overview-card",
      ".curiosity-card",
      ".skill-card",
      ".timeline-item",
      ".contact-panel",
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
      { threshold: 0.12 },
    );

    elements.forEach((element) => {
      element.classList.add("reveal");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [page]);
}

function App() {
  const page = document.body.dataset.page || "cover";
  useScrollReveals(page);

  if (page === "recruiter") return <RecruiterPage />;
  if (page === "developer") return <DeveloperPage />;
  if (page === "curious") return <CuriousPage />;
  return <CoverPage />;
}

createRoot(document.getElementById("root")).render(
  <App />,
);
