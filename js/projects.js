const projectTrack = document.getElementById("projTrack");
const projectWrap = document.getElementById("projWrap");

const projects = [
  {
    type: "Web Application",
    title: "Afnoghar<br />Real Estate",
    image: "assets/preview-afnoghar.png",
    alt: "Afnoghar Real Estate preview",
    description:
      "A full-stack real estate marketplace connecting buyers, sellers, and administrators. Buyers can search properties using natural language (powered by Google Gemini AI), explore them on an interactive Leaflet map, save favorites, and book property tours. Sellers can list and manage properties with admin approval, while administrators have full oversight of users and property moderation.",
    chips: ["Angular 19", "Node.js/Express 5", "Google Gemini AI"],
    links: [
      {
        label: "View live",
        href: "https://afnogharnepal.onrender.com",
        variant: "btn btn-fill btn-sm",
      },
      {
        label: "GitHub &#8250;",
        href: "https://github.com/rohitthapa-dev/Afnoghar",
        variant: "lnk",
      },
    ],
  },
  {
    type: "Browser Game",
    title: "Flappy Bird<br />Clone",
    image: "assets/preview-flappy.png",
    alt: "Flappy Bird game preview",
    description:
      "A browser game built from scratch with vanilla JavaScript and Canvas, focused on responsive controls and smooth movement.",
    chips: ["JavaScript", "Canvas API", "HTML5"],
    links: [
      {
        label: "Play now",
        href: "http://j-26-02.pages.bajratechnologies.com/j-26-02-angular/rohit-magar/flappy-bird-canvas/",
        variant: "btn btn-fill btn-sm",
      },
      {
        label: "GitLab &#8250;",
        href: "https://git.bajratechnologies.com/j-26-02/j-26-02-angular/rohit-magar/flappy-bird-canvas",
        variant: "lnk",
      },
    ],
  },
  {
    type: "Web Application",
    title: "Angular<br />Projects",
    image: "assets/preview-angular.png",
    alt: "Angular Projects preview",
    description:
      "A set of Angular assignments that cover the pieces I kept using in practice: components, services, routing, forms, signals, and data flow.",
    chips: ["Angular", "TypeScript", "RxJS"],
    links: [
      {
        label: "GitLab &#8250;",
        href: "https://git.bajratechnologies.com/j-26-02/j-26-02-angular/rohit-magar",
        variant: "lnk",
      },
    ],
  },
  {
    type: "Figma to Code",
    title: "Figma Design<br />Implementation",
    image: "assets/preview-figma.png",
    alt: "Figma Design Implementation preview",
    description:
      "A pixel-checked build from a Figma layout into a responsive site, with spacing and interaction tuned to match the original design closely.",
    chips: ["HTML5", "CSS3", "Figma"],
    links: [
      {
        label: "View live",
        href: "https://figma-html-assignment-6a4d43.pages.bajratechnologies.com/",
        variant: "btn btn-fill btn-sm",
      },
      {
        label: "GitLab &#8250;",
        href: "https://git.bajratechnologies.com/j-26-02/j-26-02-angular/rohit-magar/figma-html-assignment",
        variant: "lnk",
      },
    ],
  },
  {
    type: "Web Application",
    title: "Patient Data<br />Dashboard",
    image: "assets/preview-patient.png",
    alt: "Patient Data Dashboard preview",
    description:
      "A CRUD dashboard with pagination, optimistic updates, and live API sync built to stay responsive while the data changes.",
    chips: ["JavaScript", "REST API", "CRUD"],
    links: [
      {
        label: "View live",
        href: "http://iterative-module-development-47064c.pages.bajratechnologies.com/",
        variant: "btn btn-fill btn-sm",
      },
      {
        label: "GitLab &#8250;",
        href: "https://git.bajratechnologies.com/j-26-02/j-26-02-angular/rohit-magar/iterative-module-development/-/tree/feat/hms_module_development",
        variant: "lnk",
      },
    ],
  },
  {
    type: "CLI Tool",
    title: "Phone<br />Directory",
    image: "assets/preview-cli.png",
    alt: "Phone Directory preview",
    description:
      "A Bash tool for managing contacts from the terminal, covering add, search, update, and delete flows.",
    chips: ["Bash", "Linux", "CLI"],
    links: [
      {
        label: "GitLab &#8250;",
        href: "https://git.bajratechnologies.com/j-26-02/j-26-02-angular/rohit-magar/linuxassignment-repo",
        variant: "lnk",
      },
    ],
  },
];

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function renderProjectCard(project) {
  const chips = project.chips
    .map((chip) => `<span class="chip">${escapeHtml(chip)}</span>`)
    .join("");

  const links = project.links
    .map(
      (link) => `
        <a
          href="${link.href}"
          target="_blank"
          rel="noopener"
          class="${link.variant}"
        >${link.label}</a>
      `,
    )
    .join("");

  return `
    <article class="pcard">
      <div class="pcard-header pcard-header-img">
        <img
          src="${project.image}"
          alt="${project.alt}"
          class="pcard-preview"
        />
        <div class="pcard-header-overlay">
          <div class="pcard-header-left">
            <span class="pcard-type">${escapeHtml(project.type)}</span>
            <h3 class="pcard-title">${project.title}</h3>
          </div>
          <div class="pcard-status"></div>
        </div>
      </div>
      <div class="pcard-body">
        <p class="pcard-desc">${escapeHtml(project.description)}</p>
        <div class="pcard-chips">${chips}</div>
        <div class="pcard-links">${links}</div>
      </div>
    </article>
  `;
}

function renderProjects() {
  if (!projectTrack) return;
  projectTrack.innerHTML = projects.map(renderProjectCard).join("");
}

let isDragging = false;
let startX = 0;
let currentScroll = 0;
let velocity = 0;
let lastX = 0;
let touchVelocity = 0;
let lastTouchX = 0;
let animationFrame = null;

function checkFit() {
  if (!projectTrack || !projectWrap) return;

  projectTrack.classList.remove("few");
  projectWrap.classList.remove("no-drag");
  projectTrack.style.transform = "";
  currentScroll = 0;

  const cardCount = projectTrack.querySelectorAll(".pcard").length;
  const hasOverflow = projectTrack.scrollWidth > projectWrap.offsetWidth + 2;

  if (!hasOverflow && cardCount <= 2) {
    projectTrack.classList.add("few");
    projectWrap.classList.add("no-drag");
  }
}

function handleMouseDown(e) {
  if (projectWrap.classList.contains("no-drag")) return;
  isDragging = true;
  startX = e.pageX;
  currentScroll = projectTrack._scrollPosition || 0;
  velocity = 0;
  lastX = e.pageX;
  if (animationFrame) cancelAnimationFrame(animationFrame);
}

function handleMouseMove(e) {
  if (!isDragging) return;
  velocity = e.pageX - lastX;
  lastX = e.pageX;

  const maxScroll = projectTrack.scrollWidth - projectWrap.offsetWidth;
  projectTrack._scrollPosition = Math.max(
    0,
    Math.min(currentScroll - (e.pageX - startX), maxScroll),
  );
  projectTrack.style.transform = `translateX(-${projectTrack._scrollPosition}px)`;
}

function handleMouseUp() {
  if (!isDragging) return;
  isDragging = false;

  function momentumStep() {
    velocity *= 0.9;
    if (Math.abs(velocity) < 0.5) return;

    const maxScroll = projectTrack.scrollWidth - projectWrap.offsetWidth;
    projectTrack._scrollPosition = Math.max(
      0,
      Math.min(projectTrack._scrollPosition + velocity, maxScroll),
    );
    projectTrack.style.transform = `translateX(-${projectTrack._scrollPosition}px)`;
    animationFrame = requestAnimationFrame(momentumStep);
  }

  momentumStep();
}

function handleTouchStart(e) {
  if (projectWrap.classList.contains("no-drag")) return;
  startX = e.touches[0].pageX;
  lastTouchX = e.touches[0].pageX;
  currentScroll = projectTrack._scrollPosition || 0;
  touchVelocity = 0;
  if (animationFrame) cancelAnimationFrame(animationFrame);
}

function handleTouchMove(e) {
  touchVelocity = lastTouchX - e.touches[0].pageX;
  lastTouchX = e.touches[0].pageX;
  const maxScroll = projectTrack.scrollWidth - projectWrap.offsetWidth;
  projectTrack._scrollPosition = Math.max(
    0,
    Math.min(currentScroll - (startX - e.touches[0].pageX), maxScroll),
  );
  projectTrack.style.transform = `translateX(-${projectTrack._scrollPosition}px)`;
}

function handleTouchEnd() {
  const momentum = touchVelocity * 3;

  function momentumStep() {
    touchVelocity *= 0.92;
    if (Math.abs(touchVelocity) < 0.3) return;

    const maxScroll = projectTrack.scrollWidth - projectWrap.offsetWidth;
    projectTrack._scrollPosition = Math.max(
      0,
      Math.min(projectTrack._scrollPosition + momentum, maxScroll),
    );
    projectTrack.style.transform = `translateX(-${projectTrack._scrollPosition}px)`;

    animationFrame = requestAnimationFrame(momentumStep);
  }

  momentumStep();
}

function initDragScroll() {
  renderProjects();
  checkFit();
  window.addEventListener("resize", checkFit);

  if (!projectWrap || !projectTrack) return;

  projectTrack._scrollPosition = 0;

  projectWrap.addEventListener("mousedown", handleMouseDown, { passive: true });
  window.addEventListener("mousemove", handleMouseMove, { passive: true });
  window.addEventListener("mouseup", handleMouseUp);

  projectWrap.addEventListener("touchstart", handleTouchStart, {
    passive: true,
  });
  projectWrap.addEventListener("touchmove", handleTouchMove, { passive: true });
  projectWrap.addEventListener("touchend", handleTouchEnd, { passive: true });
}

initDragScroll();
