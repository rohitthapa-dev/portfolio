import "./theme.js";
import "./projects.js";
import "./contact.js";

document.addEventListener("DOMContentLoaded", () => {
  initSmoothScroll();
  initReveal();
  initProgress();
  initMobileMenu();
  initScramble();
});

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("show");
      });
    },
    { threshold: 0.08 },
  );

  document.querySelectorAll(".rw, .stagger").forEach((el) => {
    observer.observe(el);
  });
}

function initProgress() {
  const progressBar = document.getElementById("prog");

  function updateProgress() {
    const scrollPosition = Math.max(
      0,
      document.body.scrollHeight - window.innerHeight,
    );
    if (scrollPosition <= 0) {
      progressBar.style.width = "0%";
      return;
    }
    const percent = (window.scrollY / scrollPosition) * 100;
    progressBar.style.width = percent + "%";
  }

  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();
}

function initMobileMenu() {
  const ham = document.getElementById("ham");
  const mob = document.getElementById("mob");
  if (!ham || !mob) return;

  ham.addEventListener("click", () => {
    mob.classList.toggle("open");
  });

  mob.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mob.classList.remove("open");
    });
  });
}

function initScramble() {
  const element = document.getElementById("scramble-web");
  if (!element) return;

  const finalText = "Web";
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  const duration = 1000;
  const delay = 600;

  setTimeout(() => {
    const startTime = performance.now();

    function animate(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const revealedCount = Math.floor(progress * finalText.length);

      let result = "";
      for (let i = 0; i < finalText.length; i++) {
        if (i < revealedCount) {
          result += finalText[i];
        } else if (finalText[i] === " ") {
          result += " ";
        } else {
          result += characters[Math.floor(Math.random() * characters.length)];
        }
      }

      element.textContent = result;

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        element.textContent = finalText;
      }
    }

    requestAnimationFrame(animate);
  }, delay);
}
