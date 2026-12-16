const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    mainNav.classList.toggle("is-open", !isOpen);
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      mainNav.classList.remove("is-open");
    });
  });
}

const profileSettings = {
  recruiter: {
    message: "See the projects, skills and experiences that show how I approach problems and work with others.",
    link: "#projects",
    label: "Explore selected work"
  },
  developer: {
    message: "Go straight to the stack: code, backend projects, web development and the tools I use to build.",
    link: "#skills",
    label: "Explore my toolkit"
  },
  explorer: {
    message: "Take the longer route through my story, motivations and the chapters that are shaping my next steps.",
    link: "#journey",
    label: "Follow my journey"
  }
};

const profileButtons = document.querySelectorAll(".profile-card");
const profileMessage = document.getElementById("profileMessage");
const profileLink = document.getElementById("profileLink");

profileButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const profile = button.dataset.profile;
    const settings = profileSettings[profile];
    if (!settings) return;

    profileButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-selected", selected);
      item.setAttribute("aria-pressed", String(selected));
    });

    profileMessage.textContent = settings.message;
    profileLink.href = settings.link;
    profileLink.firstChild.textContent = settings.label + " ";
  });
});

const yearElement = document.getElementById("currentYear");
if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

const revealItems = document.querySelectorAll(
  ".story-heading, .story-content, .project-card, .skill-card, .timeline-item, .contact-panel"
);

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => {
    item.classList.add("reveal");
    revealObserver.observe(item);
  });
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
