import { useEffect, useId, useState } from "react";
import { createRoot } from "react-dom/client";
import "./app.css";
import recruiterImage from "./assets/recruiter.webp";
import developerImage from "./assets/developer.webp";
import curiousImage from "./assets/curious.webp";
// The project photographs are served from their original Pexels CDN assets.
const lauternReachImage =
  "https://images.pexels.com/photos/41390907/pexels-photo-41390907.jpeg?auto=compress&cs=tinysrgb&w=1260";
const yamooDriveImage =
  "https://images.pexels.com/photos/32775579/pexels-photo-32775579.jpeg?auto=compress&cs=tinysrgb&w=1260";
const smartMensaImage =
  "https://images.pexels.com/photos/33898006/pexels-photo-33898006.jpeg?auto=compress&cs=tinysrgb&w=1260";
const akecardImage =
  "https://images.pexels.com/photos/8937449/pexels-photo-8937449.jpeg?auto=compress&cs=tinysrgb&w=1260";
const personalAssistantImage =
  "https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=1260";

const PROFILE_CHOICES = [
  {
    key: "recruiter",
    label: "Recruiter",
    category: "CAREER & OPPORTUNITIES",
    kicker: "LET'S TALK ABOUT WHAT'S NEXT",
    hint: "My background, AI focus and the opportunities I'm looking for.",
    image: recruiterImage,
    href: "recruiter.html",
  },
  {
    key: "developer",
    label: "Developer",
    category: "CODE & SYSTEMS",
    kicker: "LOOK UNDER THE HOOD",
    hint: "The projects, tools and technical decisions behind my work.",
    image: developerImage,
    href: "developer.html",
  },
  {
    key: "curious",
    label: "Curious mind",
    category: "IDEAS & QUESTIONS",
    kicker: "FOLLOW THE THREAD",
    hint: "The questions, experiments and ideas that keep me learning.",
    image: curiousImage,
    href: "curious.html",
  },
];

const PROJECTS = [
  {
    id: "lautern-reach",
    title: "LauternReach",
    art: "lautern",
    image: lauternReachImage,
    imageKind: "lautern",
    imageAlt: "A blue city bus on an urban street",
    label: "42 Hackathon · team project",
    status: "Team project",
    statusClass: "type-team",
    summary:
      "A geospatial data-analysis platform that reveals how access to scheduled buses in Kaiserslautern changes throughout the day.",
    tags: ["Python", "GeoPandas", "NetworkX", "Streamlit", "PyDeck", "Plotly"],
    href: "https://github.com/MrNague/lauternreach",
    linkLabel: "View team repository",
    details: [
      {
        title: "The question",
        text: "A nearby bus stop does not automatically mean good mobility. LauternReach studies whether residents can reach a suitable scheduled bus departure within 25 minutes, at different times of day.",
      },
      {
        title: "The approach",
        text: "The team combines VRN GTFS schedules, 2022 census population cells at 100-metre resolution and OpenStreetMap walking paths. Dijkstra's algorithm estimates walking distances; schedule lookup identifies the earliest reachable departure; results are weighted by population.",
      },
      {
        title: "A key finding",
        text: "For Friday, 27 November 2026, the model estimates that 97.35% of the analysed population can reach a suitable departure within 25 minutes at 12:00, compared with 79.19% at 23:00. That is 18,195 residents who lose that modeled access between those two snapshots.",
      },
      {
        title: "My contributions",
        text: "I contributed to the team's Streamlit dashboard. My merged pull requests cover the dashboard implementation, making jury-facing results source-driven and more locally specific, and improving map rendering and dashboard performance with PyDeck/WebGL and caching.",
      },
      {
        title: "Scope and limits",
        text: "This is geospatial data analysis and algorithmic optimisation, not a machine-learning model. The analysis estimates access to a scheduled bus departure, not a complete journey to a destination or real-time service conditions. The additional bus journeys in Mobility Lab are hypothetical scenarios, not operational recommendations.",
      },
    ],
  },
  {
    id: "akecard",
    title: "AKECARD",
    art: "akecard",
    image: akecardImage,
    imageKind: "akecard",
    imageAlt: "A payment card and eyeglasses resting on a laptop",
    label: "Personal full-stack MVP",
    status: "MVP",
    statusClass: "type-lab",
    summary:
      "A personal full-stack MVP for digital customer loyalty cards, combining a Next.js interface with Supabase-backed data and protected business logic.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "Email OTP", "RLS"],
    href: "https://gitlab.rhrk.uni-kl.de/gil12xih",
    linkLabel: "View GitLab project",
    details: [
      {
        title: "The idea",
        text: "A digital customer-card MVP designed to make loyalty-card access and management more convenient.",
      },
      {
        title: "Implementation",
        text: "The CV lists Next.js, TypeScript, PostgreSQL and Supabase, with email one-time-password authentication and Row Level Security (RLS) to protect business data.",
      },
      {
        title: "Project context",
        text: "This is a personal full-stack MVP. The public GitLab project link provides the implementation context.",
      },
    ],
  },
  {
    id: "smart-mensa",
    title: "SmartMensa",
    art: "mensa",
    image: smartMensaImage,
    imageKind: "mensa",
    imageAlt: "A bright modern university cafeteria with a large dining area",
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
        title: "Project period",
        text: "Listed in my CV as an ongoing team project since April 2025.",
      },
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
    image: yamooDriveImage,
    imageKind: "yamoo",
    imageAlt: "A white classic car displayed for rental",
    rentSign: true,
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
    image: personalAssistantImage,
    imageKind: "assistant",
    imageAlt: "A white interactive service robot",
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
    index: "01 — PRIMARY INTEREST",
    icon: "◈",
    title: "AI & Machine Learning",
    description: "Developing practical foundations in AI, machine learning and language-model workflows.",
    tags: ["Python", "PyTorch", "Ollama", "Llama 3", "Whisper", "NumPy"],
    featured: true,
  },
  {
    index: "02 — DATA ENGINEERING",
    icon: "⌁",
    title: "Data & Analytics",
    description: "Working with structured and geospatial data, data processing and visualisation.",
    tags: ["Pandas", "GeoPandas", "SciPy", "NetworkX", "Streamlit", "Plotly"],
  },
  {
    index: "03 — PROGRAMMING",
    icon: "</>",
    title: "Programming",
    description: "Languages used across coursework, personal experiments and collaborative projects.",
    tags: ["Python", "Java", "JavaScript", "TypeScript", "Shell", "PL/pgSQL"],
  },
  {
    index: "04 — SOFTWARE AS AN ENABLER",
    icon: "▧",
    title: "Web & Backend",
    description: "Building application interfaces, APIs and secure data-backed workflows.",
    tags: ["HTML", "CSS", "React", "Next.js", "Spring Boot", "FastAPI"],
  },
  {
    index: "05 — DATA PLATFORMS",
    icon: "◫",
    title: "Databases",
    description: "Working with relational databases and managed backend services.",
    tags: ["PostgreSQL", "MySQL", "Supabase"],
  },
  {
    index: "06 — ENGINEERING PRACTICE",
    icon: "⌘",
    title: "Tools & Collaboration",
    description: "Version control, testing, IDEs and teamwork practices used in projects.",
    tags: ["Git", "GitHub", "GitLab", "Pytest", "Jira", "Scrum"],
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
        <span className="cover-header-note">COMPUTER SCIENCE · RPTU KAISERSLAUTERN</span>
      </header>
      <div className="cover-main">
        <section
          className="profiles entry-screen"
          id="profiles"
          aria-labelledby="profilesTitle"
        >
          <div className="cover-intro">
            <div className="cover-intro-meta">
              <p className="cover-kicker">AKEPSON · A PERSONAL PORTFOLIO</p>
              <p className="cover-intro-side">THREE PERSPECTIVES. ONE JOURNEY.</p>
            </div>
            <h1 id="profilesTitle">
              What brings you <span className="accent">here?</span>
            </h1>
            <div className="cover-intro-bottom">
              <p className="cover-description">
                Every visitor comes with a different question. Choose the perspective that fits you, and explore the parts of my journey that matter most.
              </p>
              <span className="cover-select-note">CHOOSE YOUR EXPERIENCE <span aria-hidden="true">↓</span></span>
            </div>
          </div>
          <div className="profile-grid" aria-label="Choose a portfolio experience">
            {PROFILE_CHOICES.map((profile, index) => (
              <a className={`profile-card profile-card--${profile.key}`} href={profile.href} key={profile.key}>
                <img
                  className="profile-image"
                  src={profile.image}
                  alt=""
                  aria-hidden="true"
                  loading="eager"
                  decoding="async"
                />
                <span className="profile-image-shade" aria-hidden="true" />
                <span className="profile-card-top">
                  <span>0{index + 1}</span>
                  <span>{profile.category}</span>
                </span>
                <span className="profile-card-content">
                  <span className="profile-card-kicker">{profile.kicker}</span>
                  <span className="profile-label">{profile.label}</span>
                  <span className="profile-hint">{profile.hint}</span>
                </span>
                <span className="profile-open">
                  Enter this experience <span aria-hidden="true">↗</span>
                </span>
              </a>
            ))}
          </div>
        </section>
      </div>
      <footer className="cover-bottom">
        <span>Artificial Intelligence · Machine Learning · Software</span>
        <span>Keep learning. Keep building. © {new Date().getFullYear()} Akepson</span>
      </footer>
    </main>
  );
}
const NAVIGATION = {
  recruiter: [
    ["About", "#background"],
    ["CV", "#cv"],
    ["Projects", "#work"],
    ["Hackathon", "#hackathon"],
    ["Stats", "#github"],
    ["Skills", "#skills"],
    ["Contact", "#contact"],
  ],
  developer: [
    ["About", "#approach"],
    ["CV", "#cv"],
    ["Projects", "#projects"],
    ["Hackathon", "#hackathon"],
    ["Stats", "#github"],
    ["Skills", "#stack"],
    ["Contact", "#contact"],
  ],
  curious: [
    ["About", "#story"],
    ["CV", "#cv"],
    ["Projects", "#curiosities"],
    ["Hackathon", "#hackathon"],
    ["Stats", "#github"],
    ["Skills", "#skills"],
    ["Contact", "#contact"],
  ],
};
function SiteHeader({ page }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const items = NAVIGATION[page] ?? [];
  const [activeHref, setActiveHref] = useState(items[0]?.[1] ?? "");

  useEffect(() => {
    const targets = items
      .map(([, href]) => document.querySelector(href))
      .filter(Boolean);
    if (!("IntersectionObserver" in window) || targets.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (current) setActiveHref(`#${current.target.id}`);
      },
      { rootMargin: "-18% 0px -70% 0px", threshold: 0 },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [page]);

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
          <a href={href} key={href} aria-current={activeHref === href ? "location" : undefined} onClick={() => setMenuOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <details className="view-switcher">
          <summary className="view-switcher__trigger">
            Explore view <span aria-hidden="true">⌄</span>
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
          <a className="button button-primary" href={config.primary.href}>
            {config.primary.label} <span aria-hidden="true">↘</span>
          </a>
          <a className="button button-quiet" href={config.secondary.href}>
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
      label: "DIRECTION",
      value: "Aspiring AI Engineer · AI & Machine Learning",
    },
    {
      symbol: "↗",
      label: "COMMUNITY & MINDSET",
      value: "Active JustCode member · 1% better every day",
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
                Curious by nature.
                <br />
                <span className="muted-title">Learning by building.</span>
              </>
            ) : (
              <>
                A little progress,
                <br />
                <span className="muted-title">every single day.</span>
              </>
            )}
          </h2>
          <p className="story-lead">
            I believe consistent small steps compound. Even a 1% improvement matters when you keep showing up.
          </p>
          <a className="text-link" href={isCurious ? "developer.html" : "curious.html"}>
            {isCurious ? "See the technical side" : "Explore what drives me"}{" "}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="story-content">
          <p>
            People know me as <strong>Akepson</strong> — the codename I use. I’m a Computer Science student at <strong>RPTU in Kaiserslautern</strong>. My fascination with computing started with my very first experience using a computer, and that curiosity has stayed with me ever since.
          </p>
          <p>
            Today, my strongest interest is <strong>Artificial Intelligence and Machine Learning</strong>. I’m working towards becoming an AI Engineer, learning through experiments, research-oriented projects and collaboration. Software development is an important supporting skill: it helps me turn ideas into tools people can use.
          </p>
          <p>
            I’m an active member of <strong>JustCode</strong>, and I try to get a little better every day — even if it is only by 1%. I value curiosity, consistency, sharing knowledge and learning from the people around me.
          </p>
          <FactList facts={facts} />
        </div>
      </div>
    </section>
  );
}

function ExperienceEducationSection() {
  return (
    <>
      <section className="experience section-shell" id="experience" aria-labelledby="experienceTitle">
        <SectionTopline index="02 / EXPERIENCE" aside="TEAMWORK · SOFTWARE ENGINEERING · COMMUNITY" />
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">CURRENT EXPERIENCE</p>
            <h2 id="experienceTitle">Learning through <span className="accent">collaboration.</span></h2>
          </div>
          <span className="project-count">JUNE 2025 — PRESENT</span>
        </div>
        <article className="experience-card">
          <div className="experience-card-head">
            <div>
              <span className="overview-kicker">ACTIVE MEMBER</span>
              <h3>JustCode Kaiserslautern</h3>
            </div>
            <span className="experience-date">06/2025 — Present</span>
          </div>
          <p>
            I take part in team-based software work and keep learning through implementation, testing and shared problem-solving.
          </p>
          <ul>
            <li>Developing and testing software components in Java and Python.</li>
            <li>Contributing to implementation, debugging, code reviews and technical documentation.</li>
            <li>Applying core software-engineering practices in collaborative project settings.</li>
          </ul>
        </article>
      </section>
      <section className="education section-shell" id="education" aria-labelledby="educationTitle">
        <SectionTopline index="03 / EDUCATION" aside="ACADEMIC FOUNDATIONS" />
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">EDUCATION</p>
            <h2 id="educationTitle">Building the <span className="muted-title">foundations.</span></h2>
          </div>
        </div>
        <div className="education-grid">
          <article className="education-card">
            <span className="overview-kicker">09/2025 — PRESENT</span>
            <h3>Bachelor’s in Computer Science</h3>
            <p>RPTU University Kaiserslautern-Landau · Kaiserslautern, Germany</p>
            <span className="education-note">Programming fundamentals · Project work · Digital and computer architecture</span>
          </article>
          <article className="education-card">
            <span className="overview-kicker">2023</span>
            <h3>General Certificate of Education</h3>
            <p>Cameroon</p>
            <span className="education-note">Mathematics · Physics · Chemistry</span>
          </article>
        </div>
      </section>
    </>
  );
}


function CVSection() {
  return (
    <section className="cv-section section-shell" id="cv" aria-labelledby="cvTitle">
      <div className="cv-rail">
        <span className="cv-kind">CURRICULUM VITAE</span>
        <p>Studies, experience and selected work.</p>
        <span className="cv-format">Original document · PDF</span>
      </div>
      <div className="cv-main">
        <div className="cv-copy">
          <p className="eyebrow">A QUICK OVERVIEW</p>
          <h2 id="cvTitle">My CV</h2>
          <p>
            My Computer Science studies, collaborative experience, personal projects
            and technical background — gathered in one document.
          </p>
          <div className="cv-facts">
            <span>RPTU Kaiserslautern</span>
            <span>JustCode</span>
            <span>AI &amp; Machine Learning</span>
          </div>
          <a className="button button-dark" href="mailto:loicblondelkepguie@gmail.com?subject=CV%20request">
            Request the original CV <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="cv-preview" aria-label="CV summary preview">
          <div className="cv-preview-head">
            <span>AKEPSON</span>
            <span>COMPUTER SCIENCE</span>
          </div>
          <div className="cv-preview-name">Akepson</div>
          <div className="cv-preview-role">Aspiring AI Engineer</div>
          <div className="cv-preview-rule" />
          <div className="cv-preview-columns">
            <div>
              <b>EDUCATION</b>
              <span>BSc Computer Science</span>
              <span>RPTU Kaiserslautern</span>
              <b>COMMUNITY</b>
              <span>JustCode member</span>
            </div>
            <div>
              <b>FOCUS</b>
              <span>Artificial Intelligence</span>
              <span>Machine Learning</span>
              <b>SELECTED WORK</b>
              <span>LauternReach</span>
              <span>Personal AI Assistant</span>
            </div>
          </div>
          <span className="cv-preview-foot">A concise snapshot · Full details by request</span>
        </div>
      </div>
    </section>
  );
}

function HackathonSection() {
  return (
    <section className="hackathon-section section-shell" id="hackathon" aria-labelledby="hackathonTitle">
      <div className="hackathon-rail">
        <span>42 HACKATHON</span>
        <strong>Kaiserslautern</strong>
        <span>Track 1 · Data</span>
        <span>November 2026</span>
      </div>
      <div className="hackathon-main">
        <div className="hackathon-story">
          <p className="eyebrow">TEAM PROJECT · GEOSPATIAL DATA</p>
          <h2 id="hackathonTitle">LauternReach</h2>
          <p className="hackathon-lead">
            How easy is it for people in Kaiserslautern to reach a suitable scheduled
            bus departure — and how does that change over the course of a day?
          </p>
          <p>
            Our team combined VRN timetable data, 2022 population cells and the
            OpenStreetMap walking network. The analysis estimates whether a resident
            can reach a suitable departure within 25 minutes.
          </p>
          <a className="button button-light" href="https://github.com/MrNague/lauternreach" target="_blank" rel="noopener noreferrer">
            View the team repository <span aria-hidden="true">↗</span>
          </a>
          <div className="hackathon-tools">
            <b>Built with</b>
            <span>Python · GeoPandas · NetworkX · Streamlit · PyDeck</span>
          </div>
        </div>
        <div className="hackathon-contribution">
          <h3>My contribution</h3>
          <ul>
            <li>Contributed to the Streamlit dashboard and its visual structure.</li>
            <li>Made jury-facing results more source-driven and locally specific.</li>
            <li>Improved map rendering and performance using PyDeck/WebGL and caching.</li>
          </ul>
          <div className="hackathon-note">
            Shared team work. I do not claim sole authorship of the data engineering
            or the full geospatial analysis.
          </div>
        </div>
        <div className="hackathon-results">
          <div className="hackathon-result">
            <strong>97.35%</strong>
            <span>Modelled access · Friday 27 Nov 2026 · 12:00</span>
          </div>
          <div className="hackathon-result">
            <strong>79.19%</strong>
            <span>Modelled access · Friday 27 Nov 2026 · 23:00</span>
          </div>
          <p>
            Model estimates for reaching a suitable scheduled departure within
            25 minutes — not real-time measurements or complete door-to-door journeys.
          </p>
        </div>
      </div>
    </section>
  );
}

function RentSignOverlay() {
  const maskId = useId();

  return (
    <svg
      className="rent-sign-overlay"
      viewBox="0 0 2048 1433"
      preserveAspectRatio="none"
      role="img"
      aria-label="For rent sign in English"
      focusable="false"
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="2048" height="1433">
          <rect x="0" y="0" width="2048" height="1433" fill="black" />
          <polygon points="908,342 1097,338 1083,479 904,481" fill="white" />
          <path
            d="M 895 414 L 1110 505"
            fill="none"
            stroke="black"
            strokeWidth="11"
            strokeLinecap="round"
          />
        </mask>
      </defs>

      <polygon
        points="908,342 1097,338 1083,479 904,481"
        fill="#252525"
        mask={`url(#${maskId})`}
      />
      <polygon
        points="926,350 1087,346 1072,466 918,471"
        fill="#f1efe6"
        mask={`url(#${maskId})`}
      />
      <path
        d="M 940 360 L 1076 356 L 1064 456 L 927 461 Z"
        fill="none"
        stroke="#686761"
        strokeWidth="2"
        mask={`url(#${maskId})`}
      />

      <g
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight="900"
        fill="#171717"
        transform="rotate(-1.5 1000 410)"
        mask={`url(#${maskId})`}
      >
        <text x="1000" y="410" fontSize="33" letterSpacing="1">FOR</text>
        <text x="1000" y="451" fontSize="36" letterSpacing="1">RENT</text>
      </g>
    </svg>
  );
}

function ProjectArtwork({ project, index }) {
  if (project.image) {
    return (
      <div className={`project-art project-art-photo project-art-photo--${project.imageKind}`}>
        <img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" />
        {project.rentSign ? (
          <RentSignOverlay />
        ) : null}
        <div className="project-art-top">
          <span className="art-label">{project.label}</span>
          <span className="art-number">{String(index + 1).padStart(2, "0")}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="project-art project-art-simple">
      <div className="project-art-top">
        <span className="art-label">{project.label}</span>
        <span className="art-number">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <span className="project-art-title">{project.title}</span>
    </div>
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
    <article id={project.id === "lautern-reach" ? "hackathon-project" : undefined} className={`project-card${index === 0 ? " project-card-featured" : ""}`}>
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

function OverviewCard({
  kicker,
  title,
  description,
  tags,
  href,
  linkLabel,
  featured,
  image,
  imageKind,
  imageAlt,
  rentSign,
}) {
  return (
    <article className={`overview-card${featured ? " overview-card-featured" : ""}`}>
      {image ? (
        <div className={`overview-art overview-art--${imageKind}`}>
          <img src={image} alt={imageAlt} loading="lazy" decoding="async" />
          {rentSign ? (
            <RentSignOverlay />
          ) : null}
        </div>
      ) : null}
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
      kicker: "01 · 42 HACKATHON · TEAM PROJECT",
      title: "LauternReach",
      description: "A geospatial analysis of how access to scheduled buses in Kaiserslautern changes by time of day, using population, timetable and walking-network data.",
      tags: ["Python", "GeoPandas", "NetworkX", "Streamlit", "PyDeck"],
      href: "https://github.com/MrNague/lauternreach",
      linkLabel: "Explore the hackathon project",
      image: lauternReachImage,
      imageKind: "lautern",
      imageAlt: "A blue city bus on an urban street",
      featured: true,
    },
    {
      kicker: "02 · TEAM RESEARCH · IN PROGRESS",
      title: "Speech & LLM Quality Lab",
      description: "A team project evaluating French speech-to-text output with Whisper and WER/CER, with RAG search and LLM answer comparison planned.",
      tags: ["Python", "Whisper", "WER / CER"],
      href: "https://github.com/MrNague/speech-llm-quality-lab",
      linkLabel: "Explore the research project",
    },
    {
      kicker: "03 · PERSONAL AI PROTOTYPE",
      title: "Personal AI Assistant",
      description: "A small Python command-line assistant that sends messages to Ollama and prints the response as it is generated.",
      tags: ["Python", "Ollama", "Llama 3"],
      href: "https://github.com/Akepson/MyAssisstantBot",
      linkLabel: "Explore the source code",
      image: personalAssistantImage,
      imageKind: "assistant",
      imageAlt: "A white interactive service robot",
    },
    {
      kicker: "04 · PERSONAL FULL-STACK MVP",
      title: "AKECARD",
      description: "A digital customer loyalty-card MVP built with Next.js, TypeScript and Supabase, with email OTP and protected business logic.",
      tags: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "RLS"],
      href: "https://gitlab.rhrk.uni-kl.de/gil12xih",
      linkLabel: "Explore the GitLab project",
      image: akecardImage,
      imageKind: "akecard",
      imageAlt: "A payment card and eyeglasses resting on a laptop",
    },
    {
      kicker: "05 · TEAM PROJECT",
      title: "SmartMensa",
      description: "A university project exploring how demand forecasts could help a canteen plan meals and reduce food waste.",
      tags: ["Java", "Spring Boot", "REST API"],
      href: "https://gitlab.rhrk.uni-kl.de/ruw43piz/smart-mensa",
      linkLabel: "Explore the team project",
      image: smartMensaImage,
      imageKind: "mensa",
      imageAlt: "A bright modern university cafeteria with a large dining area",
    },
    {
      kicker: "06 · SOFTWARE PROJECT · IN DEVELOPMENT",
      title: "YAMOO DRIVE",
      description: "A vehicle-rental platform for Cameroon, bringing vehicle listings, bookings and rental operations together for customers and agency staff.",
      tags: ["Java 21", "Spring Boot", "PostgreSQL", "Next.js"],
      href: "https://github.com/aroldtsatio/Yamo_Drive",
      linkLabel: "Explore the project",
      image: yamooDriveImage,
      imageKind: "yamoo",
      imageAlt: "A white classic car displayed for rental",
      rentSign: true,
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
        { index: "01 — AI & MACHINE LEARNING", icon: "◈", title: "AI & Model Workflows", description: "Hands-on exploration of local language models, speech recognition and ML foundations.", tags: ["Python", "PyTorch", "Ollama", "Llama 3", "Whisper", "NumPy"], featured: true },
        { index: "02 — DATA ENGINEERING", icon: "⌁", title: "Data & Geospatial Analysis", description: "Processing structured and geospatial data, graph algorithms and visual analysis.", tags: ["Pandas", "GeoPandas", "SciPy", "NetworkX", "Dijkstra"] },
        { index: "03 — PROGRAMMING", icon: "</>", title: "Programming", description: "Languages used in coursework, collaborative work and personal experiments.", tags: ["Python", "Java", "JavaScript", "TypeScript", "Shell", "PL/pgSQL"] },
        { index: "04 — SOFTWARE ENGINEERING", icon: "▧", title: "Web & APIs", description: "Building application interfaces, APIs and secure data-backed workflows.", tags: ["HTML", "CSS", "React", "Next.js", "Spring Boot", "FastAPI"] },
        { index: "05 — DATA PLATFORMS", icon: "◫", title: "Databases", description: "Relational databases and managed backend services.", tags: ["PostgreSQL", "MySQL", "Supabase"] },
        { index: "06 — TOOLS & COLLABORATION", icon: "⌘", title: "Engineering Practice", description: "Version control, testing, IDEs and teamwork practices.", tags: ["Git", "GitHub", "GitLab", "Pytest", "Jira", "Scrum"] },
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
        <p className="skills-footnote"><span className="accent">*</span> I'm still learning these tools, and there are plenty I haven't tried yet.</p>
      ) : null}
    </section>
  );
}

function JourneySection() {
  const areas = [
    {
      title: "Artificial Intelligence & Machine Learning",
      text: "Building a stronger foundation in AI and ML through practical experiments, reading and project work.",
      tags: ["Machine Learning", "LLMs", "AI engineering"],
    },
    {
      title: "Language models & speech",
      text: "Exploring local language models and studying how speech transcription quality can influence downstream AI systems.",
      tags: ["Ollama", "Llama 3", "Whisper", "WER / CER"],
    },
    {
      title: "Data, algorithms & optimisation",
      text: "Working with structured and geospatial data, graph algorithms and population-weighted optimisation.",
      tags: ["Python", "Pandas", "NetworkX", "Dijkstra"],
    },
    {
      title: "Software as an enabler",
      text: "Using web and backend development to turn ideas and experiments into interfaces and useful applications.",
      tags: ["JavaScript", "React", "HTML", "CSS"],
    },
  ];

  return (
    <section className="journey section-shell" id="journey" aria-labelledby="journeyTitle">
      <SectionTopline index="02 / AREAS OF INTEREST" aside="WHAT I'M LEARNING THROUGH PRACTICE" />
      <div className="section-heading-row">
        <div>
          <p className="eyebrow">CURRENT FOCUS</p>
          <h2 id="journeyTitle">
            Areas I'm
            <br />
            <span className="muted-title">working on.</span>
          </h2>
        </div>
        <p className="skills-intro">
          These areas overlap in my coursework and projects. Some are familiar; others are still new to me.
        </p>
      </div>
      <div className="learning-grid">
        {areas.map((area, index) => (
          <article className="learning-card" key={area.title}>
            <span className="learning-index">0{index + 1}</span>
            <h3>{area.title}</h3>
            <p>{area.text}</p>
            <TagList tags={area.tags} />
          </article>
        ))}
      </div>
    </section>
  );
}

function CuriositySection() {
  return (
    <section className="section-shell curiosities" id="curiosities" aria-labelledby="curiositiesTitle">
      <SectionTopline index="03 / THINGS I’M EXPLORING" aside="QUESTIONS THAT KEEP ME LEARNING" />
      <div className="section-heading-row">
        <div>
          <p className="eyebrow">FOLLOWING MY CURIOSITY</p>
          <h2 id="curiositiesTitle">
            Questions worth
            <br />
            <span className="accent">exploring.</span>
          </h2>
        </div>
      </div>
      <div className="curiosity-grid">
        <article className="curiosity-card">
          <span className="overview-kicker">TEAM RESEARCH · IN PROGRESS</span>
          <h3>Can a speech-recognition error change an AI answer?</h3>
          <p>
            We are testing the same French question as typed and spoken input, then checking how Whisper transcribes the audio. The current work includes audio validation, a transcription pilot and WER/CER evaluation. Document search and RAG evaluation are still planned.
          </p>
          <TagList tags={["Whisper", "WER / CER", "BM25 · Dense · Hybrid (planned)"]} />
          <a className="project-link" href="https://github.com/MrNague/speech-llm-quality-lab" target="_blank" rel="noopener noreferrer">
            See the team repository <span aria-hidden="true">↗</span>
          </a>
        </article>
        <article className="curiosity-card">
          <span className="overview-kicker">PERSONAL EXPERIMENT</span>
          <h3>What does a local AI assistant need?</h3>
          <p>
            My Python prototype sends a conversation to Ollama using Llama 3 and prints the response as it arrives. Conversation context stays in memory while the script runs; it is not saved when the program closes.
          </p>
          <TagList tags={["Python", "Ollama", "Llama 3"]} />
          <a className="project-link" href="https://github.com/Akepson/MyAssisstantBot" target="_blank" rel="noopener noreferrer">
            See the code <span aria-hidden="true">↗</span>
          </a>
        </article>
      </div>
      <p className="project-note">
        <span>✳</span> I share both individual experiments and team research, with their current stage made clear.
      </p>
    </section>
  );
}


function GitHubNumbers() {
  const [stats, setStats] = useState(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadStats() {
      try {
        const headers = { Accept: "application/vnd.github+json" };
        const [profileResponse, repositoriesResponse] = await Promise.all([
          fetch("https://api.github.com/users/Akepson", { headers }),
          fetch("https://api.github.com/users/Akepson/repos?type=owner&per_page=100", { headers }),
        ]);

        if (!profileResponse.ok || !repositoriesResponse.ok) {
          throw new Error("GitHub public API request failed");
        }

        const profile = await profileResponse.json();
        const repositories = await repositoriesResponse.json();

        if (!Array.isArray(repositories)) {
          throw new Error("Unexpected GitHub repository response");
        }

        const totalStars = repositories.reduce(
          (sum, repository) => sum + (Number(repository.stargazers_count) || 0),
          0,
        );
        const totalForks = repositories.reduce(
          (sum, repository) => sum + (Number(repository.forks_count) || 0),
          0,
        );

        if (active) {
          setStats({
            repositories: Number(profile.public_repos) || repositories.length,
            followers: Number(profile.followers) || 0,
            stars: totalStars,
            forks: totalForks,
          });
        }
      } catch {
        if (active) setHasError(true);
      }
    }

    loadStats();
    return () => {
      active = false;
    };
  }, []);

  const metrics = [
    { label: "Public repositories", value: stats ? stats.repositories : "—" },
    { label: "GitHub followers", value: stats ? stats.followers : "—" },
    { label: "Stars across public repos", value: stats ? stats.stars : "—" },
    { label: "Forks across public repos", value: stats ? stats.forks : "—" },
  ];

  return (
    <section className="github-numbers section-shell" id="github" aria-labelledby="githubNumbersTitle">
      <SectionTopline index="04 / OPEN SOURCE ACTIVITY" aside="PUBLIC PROFILE SNAPSHOT" />
      <div className="section-heading-row">
        <div>
          <p className="eyebrow">GITHUB IN NUMBERS</p>
          <h2 id="githubNumbersTitle">
            A work in
            <br />
            <span className="muted-title">progress.</span>
          </h2>
        </div>
        <p className="skills-intro">
          A live snapshot of my public GitHub profile. The numbers update from GitHub rather than being manually typed into this page.
        </p>
      </div>
      <div className="github-metrics" aria-live="polite">
        {metrics.map((metric, index) => (
          <article className="github-metric" key={metric.label}>
            <span className="github-metric-index">0{index + 1}</span>
            <strong>{typeof metric.value === "number" ? metric.value.toLocaleString("en") : metric.value}</strong>
            <span>{metric.label}</span>
          </article>
        ))}
      </div>
      <div className="github-footer">
        <span>{hasError ? "Live stats are temporarily unavailable." : stats ? "Live data · GitHub public profile API" : "Loading public profile data…"}</span>
        <a className="text-link" href="https://github.com/Akepson" target="_blank" rel="noopener noreferrer">
          Explore my GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

function ContactSection({ variant = "recruiter" }) {
  const text = {
    recruiter: {
      eyebrow: "OPEN TO STUDENT OPPORTUNITIES",
      title: <>Thanks for stopping by.</>,
      paragraph: "I’m open to internships, working-student roles (Werkstudent), student positions and opportunities to contribute to AI/ML or software projects. If you think there could be a fit, I’d be glad to hear from you.",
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
            <a className="button button-primary" href="mailto:loicblondelkepguie@gmail.com">
              {text.button} <span aria-hidden="true">↗</span>
            </a>
            <a className="social-link" href="tel:+4915565150260">
              Phone <span aria-hidden="true">↗</span>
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
      <p>Aspiring AI Engineer · Computer Science at RPTU · Kaiserslautern</p>
      <a className="footer-view-link" href="index.html">← Back to the choices</a>
      <span>© {new Date().getFullYear()} Akepson</span>
    </footer>
  );
}

const HERO_CONFIG = {
  recruiter: {
    id: "overview",
    eyebrow: "ASPIRING AI ENGINEER",
    location: "RPTU KAISERSLAUTERN",
    titleTop: "Building towards",
    titleMain: "AI engineering.",
    titleAccent: "Computer Science student focused on AI & Machine Learning.",
    identity: "Computer Science Student",
    focus: "Artificial Intelligence · Machine Learning",
    description:
      "I’m Akepson, a Computer Science student driven by a long-standing curiosity about computing. I’m focused on growing into an AI Engineer through hands-on experiments, team projects and continuous learning.",
    primary: { href: "#work", label: "Explore selected work" },
    secondary: { href: "#contact", label: "Discuss an opportunity" },
    snapshot: {
      ariaLabel: "Profile summary",
      kicker: "AT A GLANCE",
      number: "01",
      title: "What drives me",
      intro: "My current direction, community and learning mindset.",
      items: [
        { label: "Education", value: "Computer Science · RPTU Kaiserslautern" },
        { label: "Career direction", value: "AI Engineering · Machine Learning" },
        { label: "Community", value: "Active member of JustCode" },
      ],
      footnote: "Open to internships, student positions and working-student opportunities.",
    },
  },
  developer: {
    id: "approach",
    eyebrow: "TECHNICAL WORK & EXPERIMENTS",
    location: "AI · DATA · SOFTWARE",
    titleTop: "Learning by",
    titleMain: "building things.",
    titleAccent: "A closer look at the experiments, systems and implementation.",
    identity: "Aspiring AI Engineer",
    focus: "Python · Data · Software",
    description:
      "I’m most interested in AI and Machine Learning. This view explores the experiments and team projects where I work with models, speech, data, algorithms and the software that connects them.",
    primary: { href: "#projects", label: "Explore project details" },
    secondary: { href: "#stack", label: "Explore technologies" },
    snapshot: {
      ariaLabel: "Technologies used across the projects",
      kicker: "TECHNICAL OVERVIEW",
      number: "02",
      title: "Tools in practice",
      intro: "A practical snapshot of technologies used across my projects.",
      items: [
        { label: "AI experiments", value: "Python, Ollama, Llama 3, Whisper" },
        { label: "Data & algorithms", value: "Pandas, GeoPandas, NetworkX, Dijkstra" },
        { label: "Software", value: "JavaScript, React, HTML, CSS, Java, Spring Boot" },
      ],
      footnote: "The project notes distinguish hands-on work from planned features.",
    },
  },
  curious: {
    id: "top",
    eyebrow: "CURIOSITY · CONSISTENCY · COMMUNITY",
    location: "BEYOND THE CODE",
    titleTop: "Always curious.",
    titleMain: "Always learning.",
    titleAccent: "A little better every day — even if it’s just 1%.",
    identity: "Computer Science Student",
    focus: "AI & Machine Learning",
    description:
      "My interest in computing began with my first experience using a computer. Since then, I’ve kept exploring how technology works, what AI can do and what I might learn next.",
    primary: { href: "#story", label: "My story" },
    secondary: { href: "#journey", label: "What I’m exploring" },
    snapshot: {
      ariaLabel: "Current interests",
      kicker: "CURRENT CURIOSITY",
      number: "03",
      title: "Questions I follow",
      intro: "A few directions that keep me experimenting and learning.",
      items: [
        { label: "AI", value: "How intelligent systems learn and respond" },
        { label: "Machine Learning", value: "Building the foundations step by step" },
        { label: "Community", value: "Learning with others at JustCode" },
      ],
      footnote: "Small steps, steady practice and a willingness to ask questions.",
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
        <ExperienceEducationSection />
        <CVSection />
        <section className="projects section-shell" id="work" aria-labelledby="workTitle">
          <SectionTopline index="02 / SELECTED WORK" aside="INDIVIDUAL AND TEAM PROJECTS" />
          <SectionHeading
            eyebrow="A FEW PROJECTS"
            title="Selected projects"
            accent=""
            count={<>06 PROJECTS <span>·</span> IN DIFFERENT STAGES</>}
          />
          <p className="projects-intro">
            University, team and personal projects. Each entry includes its current status and a link to the source repository.
          </p>
          <OverviewProjects />
          <p className="project-note">
            <span>✳</span> Project descriptions reflect the current state of each repository.
          </p>
        </section>
        <HackathonSection />
        <GitHubNumbers />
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
        <CVSection />
        <section className="projects section-shell" id="projects" aria-labelledby="projectsTitle">
          <SectionTopline index="01 / PROJECT BREAKDOWN" aside="WHAT IT DOES, WHAT I USED, WHAT IS LEFT" />
          <div className="section-heading-row">
            <div>
              <p className="eyebrow">PROJECT DETAILS</p>
              <h2 id="projectsTitle">
                Project details
              </h2>
            </div>
            <span className="project-count">06 PROJECTS <span>·</span> DIFFERENT STAGES</span>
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
        <HackathonSection />
        <GitHubNumbers />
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
        <CVSection />
        <JourneySection />
        <CuriositySection />
        <HackathonSection />
        <GitHubNumbers />
        <SkillsSection />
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
      ".learning-card",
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
