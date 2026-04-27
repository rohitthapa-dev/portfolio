const projectTrack = document.getElementById("projTrack");
const projectWrap = document.getElementById("projWrap");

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
