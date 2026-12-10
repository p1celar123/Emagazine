const statsTrack = document.querySelector(".mobile-wheel-cards");
const mobileWheel = document.querySelector(".mobile-wheel");

function updateMobileWheel() {
  const step = statsTrack.children[1].offsetLeft - statsTrack.children[0].offsetLeft;
  if (step > 0) {
    mobileWheel.style.setProperty("--mobile-wheel-angle", `${-30 * statsTrack.scrollLeft / step}deg`);
  }
}

statsTrack.addEventListener("scroll", updateMobileWheel, { passive: true });
window.addEventListener("resize", updateMobileWheel);
updateMobileWheel();

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.replace("mobile-reveal-pending", "mobile-reveal-ready");
      revealObserver.unobserve(target);
    }
  });

  for (const target of document.querySelectorAll(".mobile-story > img, .story-pair")) {
    if (target.getBoundingClientRect().top < innerHeight) continue;
    target.classList.add("mobile-reveal-pending");
    revealObserver.observe(target);
  }
}
