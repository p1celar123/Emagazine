const preview = document.querySelector(".preview");
const magazine = preview.querySelector(".magazine");
const designWidth = Number.parseFloat(magazine.style.width);
const cover = preview.querySelector(".cover");
const coverStage = cover.querySelector(".cover-stage");
const journey = preview.querySelector(".journey");
const journeyStage = journey.querySelector(".journey-stage");
const dots = journey.querySelector(".journey-dots");
const childhoodDivider = magazine.querySelector('[data-node-id="293:682"]');
const childhoodTitle = magazine.querySelector('[data-node-id="293:591"]');
const childhoodTopPhoto = magazine.querySelector('[data-node-id="293:590"]');
const childhoodPortrait = magazine.querySelector('[data-node-id="293:573"]');
const kartingDivider = magazine.querySelector('[data-node-id="293:683"]');
const kartingTitle = magazine.querySelector('[data-node-id="293:592"]');
const kartingTitleRail = kartingTitle.parentElement;
const kartTimeline = magazine.querySelector(".kart-timeline");
const kartingSummary = magazine.querySelector('[data-node-id="293:579"]');
const kartingSummaryPhoto = magazine.querySelector('[data-node-id="293:580"]');
const articleAfterTimeline = magazine.querySelector(".article-after-timeline");
const timelineStage = kartTimeline.querySelector(".timeline-stage");
const timelinePhotos = [...timelineStage.querySelectorAll(".timeline-photo")];
const seasonsScene = magazine.querySelector(".seasons-scene");
const championshipGallery = magazine.querySelector(".championship-gallery");
const championshipGalleryStage = championshipGallery.querySelector(".championship-gallery-stage");
const championshipGalleryTrack = championshipGallery.querySelector(".championship-gallery-track");
const seasonsDots = seasonsScene.querySelector(".seasons-dots");
const seasonsDotContext = seasonsDots.getContext("2d");
const f3Divider = magazine.querySelector('[data-node-id="293:684"]');
const redBullDivider = magazine.querySelector('[data-node-id="293:685"]');
const championshipDivider = magazine.querySelector('[data-node-id="293:686"]');
const comebackDivider = magazine.querySelector('[data-node-id="293:687"]');
const f3Flame = magazine.querySelector('[data-node-id="293:659"]');
const careerTrophy = magazine.querySelector('[data-node-id="293:670"]');
const careerDriver = magazine.querySelector('[data-node-id="293:690"]');
const finaleTitle = magazine.querySelector('[data-node-id="293:698"]');
const dotContext = dots.getContext("2d");
const dotBandColors = ["#ae1c28", "#ffffff", "#21468b"];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const portrait = window.matchMedia("(max-aspect-ratio: 1/1)");
let pendingFrame = null;
let timelineReady = false;
let seasonsStarted = false;

function fitFrame() {
  preview.style.setProperty("--preview-scale", preview.clientWidth / designWidth);
}

fitFrame();
new ResizeObserver(fitFrame).observe(preview);

function clampProgress(value) {
  return Math.min(1, Math.max(0, value));
}

function updateCover() {
  const height = coverStage.offsetHeight;
  const progress = clampProgress(-cover.getBoundingClientRect().top / Math.max(1, height));
  const nameProgress = clampProgress((progress - 0.05) / 0.85);
  const captionProgress = clampProgress((progress - 0.45) / 0.45);
  const nameEnd = portrait.matches ? 10 : -19;

  coverStage.style.setProperty("--photo-top", reducedMotion.matches ? "" : `${-30 * clampProgress(progress / 0.9)}%`);
  coverStage.style.setProperty("--name-top", reducedMotion.matches ? "" : `${106 + (nameEnd - 106) * nameProgress}%`);
  coverStage.style.setProperty("--caption-offset", reducedMotion.matches ? "" : `${115 * (1 - captionProgress)}%`);
  coverStage.style.setProperty("--shade-opacity", reducedMotion.matches ? "" : captionProgress);
}

function drawFlagDots(canvas, context, progress) {
  if (!context) return;
  const isWiping = progress > 0 && progress < 1;
  canvas.hidden = !isWiping;
  if (!isWiping) return;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const ratio = Math.min(2, window.devicePixelRatio || 1);
  const bitmapWidth = Math.round(width * ratio);
  const bitmapHeight = Math.round(height * ratio);
  if (canvas.width !== bitmapWidth || canvas.height !== bitmapHeight) {
    canvas.width = bitmapWidth;
    canvas.height = bitmapHeight;
  }
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, width, height);
  const spacing = Math.max(6, width / 108);
  const columnStep = spacing * Math.sqrt(3) / 2;
  const feather = spacing * 10;
  const entering = progress < 0.5;
  const edgeProgress = entering ? progress * 2 : (progress - 0.5) * 2;
  const edge = width + feather - (width + 2 * feather) * edgeProgress;
  const firstColumn = Math.floor((Math.max(0, edge - feather) - spacing) / columnStep);
  const lastColumn = Math.ceil((Math.min(width, edge + feather) + spacing) / columnStep);
  const stripeHeight = height / dotBandColors.length;

  dotBandColors.forEach((color, index) => {
    const top = index * stripeHeight;
    const bottom = top + stripeHeight;
    context.save();
    context.beginPath();
    context.rect(0, top, width, stripeHeight);
    context.clip();
    context.fillStyle = color;
    const outerEdge = entering ? edge - feather : edge + feather;
    const paintedEdge = Math.min(width, Math.max(0, outerEdge));
    context.fillRect(entering ? paintedEdge : 0, top, entering ? width - paintedEdge : paintedEdge, stripeHeight);

    // Perforate the same stripe from clear at its outer edge to solid inside.
    context.globalCompositeOperation = "destination-out";
    context.beginPath();
    for (let column = firstColumn; column <= lastColumn; column += 1) {
      const x = column * columnStep;
      const inside = entering ? x - outerEdge : outerEdge - x;
      const openness = 1 - clampProgress(inside / (2 * feather));
      const radius = spacing * 0.68 * openness ** 2 * (3 - 2 * openness);
      for (let y = top - spacing + (column % 2) * spacing / 2; y < bottom + spacing; y += spacing) {
        context.moveTo(x + radius, y);
        context.arc(x, y, radius, 0, 2 * Math.PI);
      }
    }
    context.fill();
    context.restore();
  });
}

function updateJourney() {
  const runway = Math.max(1, journey.offsetHeight - journeyStage.offsetHeight);
  const progress = reducedMotion.matches ? 1 : clampProgress(-journey.getBoundingClientRect().top / runway);
  const photos = clampProgress((progress - 0.06) / 0.80);
  const text = clampProgress((progress - 0.23) / 0.51);
  journeyStage.style.setProperty("--journey-shift", `${97 * (1 - photos)}cqw`);
  journeyStage.classList.toggle("is-quote", text >= 0.5);
  drawFlagDots(dots, dotContext, text);
}

function updateChapterTitle(title, topPhoto, chapterBottom) {
  const photoTop = topPhoto.getBoundingClientRect().top;
  const scale = magazine.getBoundingClientRect().width / designWidth;
  const distance = (window.innerHeight * 0.08 - photoTop) / scale;
  const limit = Math.max(0, chapterBottom - topPhoto.offsetTop - title.offsetHeight);
  const travel = reducedMotion.matches ? 0 : Math.max(0, Math.min(limit, distance));
  title.style.setProperty("--childhood-title-travel", `${travel}px`);
}

function revealChapter(divider, visibleClass) {
  if (!magazine.classList.contains(visibleClass) &&
      divider.getBoundingClientRect().top < window.innerHeight * 0.88) {
    magazine.classList.add(visibleClass);
  }
}

function updateKartTimeline() {
  if (reducedMotion.matches) {
    timelineStage.style.removeProperty("--car-travel");
    timelinePhotos.forEach(photo => photo.classList.remove("is-active"));
    return;
  }

  const bounds = kartTimeline.getBoundingClientRect();
  if (bounds.top < window.innerHeight * 0.75) {
    timelineStage.classList.add("is-entering");
  }

  const runway = bounds.height - timelineStage.getBoundingClientRect().height;
  const progress = timelineReady ? clampProgress(-bounds.top / Math.max(1, runway)) : 0;
  const reachedYear = Math.floor(progress * 9 + 0.00001);
  const activePhoto = Math.floor((reachedYear - 1) / 3);
  timelineStage.style.setProperty("--car-travel", `${738 * progress}px`);
  timelinePhotos.forEach((photo, index) => photo.classList.toggle("is-active", index === activePhoto));
}

function fitKartingTitleRail() {
  const kartingBottom = articleAfterTimeline.offsetTop + Math.max(
    kartingSummary.offsetTop + kartingSummary.offsetHeight,
    kartingSummaryPhoto.offsetTop + kartingSummaryPhoto.offsetHeight,
  );
  const height = Math.max(kartingTitle.offsetHeight, kartingBottom - kartingTitleRail.offsetTop);
  kartingTitleRail.style.setProperty("--karting-title-rail-height", `${height}px`);
}

function startCounters(event, selector, countingClass, completedClass) {
  if (event.animationName !== "childhood-reveal" || magazine.classList.contains(countingClass)) return;
  const counters = [...magazine.querySelectorAll(selector)].map(element => {
    const [, prefix, digits] = element.textContent.match(/^(\D*)(\d+)$/);
    return { element, prefix, target: Number(digits) };
  });
  magazine.classList.add(countingClass);
  const start = performance.now();

  function tick(now) {
    const progress = reducedMotion.matches ? 1 : clampProgress((now - start) / 1300);
    for (const { element, prefix, target } of counters) {
      const current = Math.floor(target * progress);
      element.textContent = prefix + (prefix ? Math.max(1, current) : current);
    }
    if (progress < 1) requestAnimationFrame(tick);
    else magazine.classList.add(completedClass);
  }

  tick(start);
}

function revealSeasons() {
  if (seasonsStarted || reducedMotion.matches ||
      seasonsScene.getBoundingClientRect().top >= window.innerHeight * 0.88) return;
  seasonsStarted = true;
  const start = performance.now();

  function wipe(now) {
    const progress = reducedMotion.matches ? 1 : clampProgress((now - start) / 750);
    if (progress === 1) {
      seasonsDots.hidden = true;
      seasonsScene.classList.add("is-ready");
      return;
    }
    drawFlagDots(seasonsDots, seasonsDotContext, progress * 0.5);
    requestAnimationFrame(wipe);
  }

  requestAnimationFrame(wipe);
}

function updateChampionshipGallery() {
  const scene = championshipGallery.getBoundingClientRect();
  const stage = championshipGalleryStage.getBoundingClientRect();
  const viewportWidth = championshipGalleryStage.clientWidth;
  const entrance = window.innerHeight * 0.5;
  const progress = reducedMotion.matches ? 0 : clampProgress((entrance - scene.top) / (entrance + scene.height - stage.height));
  const shift = reducedMotion.matches ? 0 : viewportWidth - championshipGalleryTrack.offsetWidth * progress;
  championshipGalleryTrack.style.setProperty("--gallery-shift", `${shift}px`);
  championshipGalleryStage.style.setProperty("--gallery-background-progress", `${progress * 100}%`);
}

function updateScrollScenes() {
  pendingFrame = null;
  updateCover();
  updateJourney();
  const childhoodBottom = childhoodPortrait.offsetTop + childhoodPortrait.offsetHeight;
  updateChapterTitle(childhoodTitle, childhoodTopPhoto, childhoodBottom);
  revealChapter(childhoodDivider, "is-childhood-visible");
  revealChapter(kartingDivider, "is-karting-visible");
  revealChapter(kartingSummary, "is-karting-summary-visible");
  revealChapter(f3Divider, "is-f3-visible");
  revealChapter(redBullDivider, "is-red-bull-visible");
  revealChapter(championshipDivider, "is-championship-visible");
  revealChapter(comebackDivider, "is-comeback-visible");
  revealChapter(careerTrophy, "is-career-visible");
  revealChapter(finaleTitle, "is-finale-visible");
  updateKartTimeline();
  revealSeasons();
  updateChampionshipGallery();
}

function scheduleScrollUpdate() {
  if (pendingFrame === null) pendingFrame = requestAnimationFrame(updateScrollScenes);
}

timelineStage.querySelector(".timeline-photos").addEventListener("animationend", event => {
  if (event.animationName !== "timeline-enter") return;
  timelineReady = true;
  scheduleScrollUpdate();
});
f3Flame.addEventListener("animationend", event => {
  startCounters(event, ".f3-counter", "is-f3-counting", "is-f3-counted");
});
careerDriver.addEventListener("animationend", event => {
  startCounters(event, '[data-career-step="counter"]', "is-career-counting", "is-career-counted");
});

magazine.classList.add("has-childhood-motion", "has-timeline-motion", "has-season-motion", "has-gallery-motion");
fitKartingTitleRail();
updateScrollScenes();
window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
window.addEventListener("resize", scheduleScrollUpdate);
const sceneResizeObserver = new ResizeObserver(scheduleScrollUpdate);
sceneResizeObserver.observe(coverStage);
sceneResizeObserver.observe(journeyStage);
sceneResizeObserver.observe(childhoodTitle);
const kartingTitleResizeObserver = new ResizeObserver(fitKartingTitleRail);
kartingTitleResizeObserver.observe(magazine);
kartingTitleResizeObserver.observe(kartingTitle);
kartingTitleResizeObserver.observe(kartingSummary);
reducedMotion.addEventListener("change", scheduleScrollUpdate);

