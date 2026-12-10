const preview = document.querySelector(".preview");
const magazine = preview.querySelector(".magazine");
const designWidth = Number.parseFloat(magazine.style.width);
const cover = preview.querySelector(".cover");
const coverStage = cover.querySelector(".cover-stage");
const journey = preview.querySelector(".journey");
const journeyStage = journey.querySelector(".journey-stage");
const dots = journey.querySelector(".journey-dots");
const journeyCar = new Image();
journeyCar.src = new URL("journey-red-bull.webp", document.baseURI).href;
journeyCar.addEventListener("load", scheduleScrollUpdate);
const childhoodDivider = magazine.querySelector('[data-node-id="293:682"]');
const childhoodDots = magazine.querySelector(".chapter-one-dots");
const childhoodDotContext = childhoodDots.getContext("2d");
const childhoodKart = new Image();
childhoodKart.addEventListener("load", scheduleScrollUpdate);
childhoodKart.src = new URL("childhood-kart.png", document.baseURI).href;
const childhoodMainPhoto = magazine.querySelector('[data-node-id="293:593"]');
const f3MainPhoto = magazine.querySelector(".f3-layout-hero");
const toroRossoHero = magazine.querySelector(".toro-rosso-hero");
const toroRossoCopy = magazine.querySelector(".toro-rosso-copy");
const redBull2016Hero = magazine.querySelector(".red-bull-2016-hero");
const championship2021Hero = magazine.querySelector(".championship-2021-hero");
const redBull2016Portrait = magazine.querySelector(".red-bull-2016-portrait");
const f3Stats = magazine.querySelector('[data-node-id="293:639"]');
const childhoodSidePortrait = magazine.querySelector('[data-node-id="293:573"]');
const childhoodCopy = magazine.querySelector('[data-node-id="293:574"]');
const nextChildhoodMainPhoto = magazine.querySelector('[data-node-id="293:595"]');
const kartingDivider = magazine.querySelector('[data-node-id="293:683"]');
const kartingTitle = magazine.querySelector('[data-node-id="293:592"]');
const kartingTitleRail = kartingTitle.parentElement;
const kartTimeline = magazine.querySelector(".kart-timeline");
const kartingSummary = magazine.querySelector('[data-node-id="293:579"]');
const kartingSummaryPhoto = magazine.querySelector('[data-node-id="293:580"]');
const articleAfterTimeline = magazine.querySelector(".article-after-timeline");
const timelineStage = kartTimeline.querySelector(".timeline-stage");
const timelineYears = [...timelineStage.querySelectorAll(".timeline-years [data-photo]")];
const timelineFigure = timelineStage.querySelector(".timeline-photo");
const timelineImage = timelineFigure.querySelector("img");
const timelineCaption = timelineFigure.querySelector("figcaption");

let activeTimelineYear = timelineYears[0];
const seasonsScene = magazine.querySelector(".seasons-scene");
const championshipGallery = magazine.querySelector(".championship-gallery");
const championshipGalleryStage = championshipGallery.querySelector(".championship-gallery-stage");
const championshipGalleryTrack = championshipGallery.querySelector(".championship-gallery-track");
const seasonsDots = seasonsScene.querySelector(".seasons-dots");
const seasonsDotContext = seasonsDots.getContext("2d");
const f3Divider = magazine.querySelector('[data-node-id="293:684"]');
const f3TitleDots = magazine.querySelector(".f3-title-dots");
const f3TitleDotContext = f3TitleDots.getContext("2d");
const f3TitleCar = new Image();
f3TitleCar.addEventListener("load", scheduleScrollUpdate);
f3TitleCar.src = new URL("f3-title-rb12.png", document.baseURI).href;
const redBullDivider = magazine.querySelector('[data-node-id="293:685"]');
const championshipDivider = magazine.querySelector('[data-node-id="293:686"]');
const championshipTitleDots = magazine.querySelector(".championship-title-dots");
const championshipTitleDotContext = championshipTitleDots.getContext("2d");
const championshipTitleCar = new Image();
championshipTitleCar.addEventListener("load", scheduleScrollUpdate);
championshipTitleCar.src = new URL("championship-rb16b.png", document.baseURI).href;
const comebackDivider = magazine.querySelector('[data-node-id="293:687"]');
const comeback2025Hero = magazine.querySelector(".comeback-2025-hero");
const comeback2026Hero = magazine.querySelector(".comeback-2026-hero");
const f3Flame = magazine.querySelector('[data-node-id="293:659"]');
const careerWheelScene = magazine.querySelector(".career-wheel-scene");
const careerWheelStage = careerWheelScene.querySelector(".career-wheel-stage");
const careerWheelCards = [...careerWheelScene.querySelectorAll(".career-wheel-card")];
const finaleTitle = magazine.querySelector('[data-node-id="293:698"]');
const dotContext = dots.getContext("2d");
const dotBandColors = ["#ae1c28", "#ffffff", "#21468b"];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const portrait = window.matchMedia("(max-aspect-ratio: 1/1)");
let pendingFrame = null;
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

function drawFlagDots(canvas, context, progress, textBand, car = canvas === dots ? journeyCar : null, mirrorCar = false, shortFlag = false) {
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
  const entering = shortFlag || progress < 0.5;
  const edgeProgress = shortFlag ? progress : entering ? progress * 2 : (progress - 0.5) * 2;
  const bandHeight = textBand?.height ?? height;
  const showCar = entering && car?.naturalWidth > 0;
  const carHeight = bandHeight * 1.15;
  const carWidth = showCar ? carHeight * car.naturalWidth / car.naturalHeight : 0;
  const carLead = carWidth * 0.73;
  const startEdge = width + Math.max(feather, carLead);
  const flagLength = shortFlag ? width * 0.5 : width + 2 * feather;
  const endEdge = -Math.max(feather, carWidth - carLead, shortFlag ? flagLength - feather : 0);
  const edge = startEdge + (endEdge - startEdge) * edgeProgress;
  const flagTail = edge - feather + flagLength;
  const firstColumn = Math.floor((Math.max(0, edge - feather) - spacing) / columnStep);
  const dotEnd = shortFlag ? flagTail : edge + feather;
  const lastColumn = Math.ceil((Math.min(width, dotEnd) + spacing) / columnStep);
  const bandTop = textBand?.top ?? 0;
  const stripeHeight = bandHeight / dotBandColors.length;

  dotBandColors.forEach((color, index) => {
    const top = bandTop + index * stripeHeight;
    const bottom = top + stripeHeight;
    context.save();
    context.beginPath();
    context.rect(0, top, width, stripeHeight);
    context.clip();
    context.fillStyle = color;
    const outerEdge = entering ? edge - feather : edge + feather;
    const paintedEdge = Math.min(width, Math.max(0, outerEdge));
    const stripeEnd = shortFlag ? Math.min(width, flagTail) : width;
    context.fillRect(entering ? paintedEdge : 0, top, entering ? Math.max(0, stripeEnd - paintedEdge) : paintedEdge, stripeHeight);

    // Perforate the same stripe from clear at its outer edge to solid inside.
    context.globalCompositeOperation = "destination-out";
    context.beginPath();
    for (let column = firstColumn; column <= lastColumn; column += 1) {
      const x = column * columnStep;
      const leadingDepth = entering ? x - outerEdge : outerEdge - x;
      const inside = shortFlag ? Math.min(leadingDepth, flagTail - x) : leadingDepth;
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

  if (showCar) {
    const carX = edge - carLead;
    const carY = bandTop + (bandHeight - carHeight) / 2 + bandHeight * 0.05;
    context.save();
    if (mirrorCar) {
      context.translate(2 * carX + carWidth, 0);
      context.scale(-1, 1);
    }
    context.drawImage(car, carX, carY, carWidth, carHeight);
    context.restore();
  }
  // Let the title show through the perforated tail while solid stripes still cover it.
  if (shortFlag) return clampProgress(1 - (flagTail - 2 * feather) / width);
}

function updateJourney() {
  const runway = Math.max(1, journey.offsetHeight - journeyStage.offsetHeight);
  const progress = reducedMotion.matches ? 1 : clampProgress(-journey.getBoundingClientRect().top / runway);
  const photos = clampProgress((progress - 0.06) / 0.80);
  const text = clampProgress((progress - 0.23) / 0.51);
  journeyStage.style.setProperty("--journey-shift", `${97 * (1 - photos)}cqw`);
  journeyStage.classList.toggle("is-quote", text >= 0.5);
  if (text > 0 && text < 1) {
    dots.hidden = false;
    const heading = journeyStage.querySelector(".journey-heading");
    const firstLine = heading.firstElementChild.getBoundingClientRect();
    const lastLine = heading.lastElementChild.getBoundingClientRect();
    const canvasTop = dots.getBoundingClientRect().top;
    drawFlagDots(dots, dotContext, text, {
      top: firstLine.top - canvasTop,
      height: lastLine.bottom - firstLine.top,
    });
  } else {
    drawFlagDots(dots, dotContext, text);
  }
}

function revealChapter(divider, visibleClass) {
  if (!magazine.classList.contains(visibleClass) &&
      divider.getBoundingClientRect().top < window.innerHeight * 0.88) {
    magazine.classList.add(visibleClass);
  }
}

function updateKartTimeline() {
  const bounds = kartTimeline.getBoundingClientRect();
  if (bounds.top < window.innerHeight * 0.75) {
    timelineStage.classList.add("is-entering");
  }
  const runway = bounds.height - timelineStage.getBoundingClientRect().height;
  const progress = clampProgress(-bounds.top / Math.max(1, runway));
  const index = Math.min(timelineYears.length - 1, Math.floor(progress * timelineYears.length));
  const year = timelineYears[index];
  if (year === activeTimelineYear) return;

  activeTimelineYear.removeAttribute("aria-current");
  year.setAttribute("aria-current", "step");
  activeTimelineYear = year;
  timelineStage.style.setProperty("--timeline-kart-travel", `${year.parentElement.offsetTop}px`);
  timelineImage.src = year.dataset.photo;
  timelineImage.alt = `Ảnh tư liệu karting của Max Verstappen ở mốc ${year.textContent}`;
  timelineCaption.textContent = year.dataset.description;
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
  if (seasonsStarted || reducedMotion.matches) return;
  const viewportHeight = window.innerHeight;
  if (redBull2016Portrait.getBoundingClientRect().bottom > viewportHeight * 0.18 ||
      seasonsScene.getBoundingClientRect().top >= viewportHeight * 0.88) return;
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

let galleryProgress;
let galleryTarget = 0;
let galleryViewportWidth = 0;
let galleryTrackWidth = 0;
let galleryFrame = null;
let galleryFrameTime = null;

function renderChampionshipGallery() {
  const shift = reducedMotion.matches ? 0 : galleryViewportWidth - galleryTrackWidth * galleryProgress;
  championshipGalleryTrack.style.setProperty("--gallery-shift", `${shift}px`);
  championshipGalleryStage.style.setProperty("--gallery-background-progress", `${galleryProgress * 100}%`);
}

function animateChampionshipGallery(now) {
  galleryFrame = null;
  const elapsed = now - (galleryFrameTime ?? now - 16.7);
  galleryProgress += (galleryTarget - galleryProgress) * (1 - Math.exp(-elapsed / 65));
  if (Math.abs(galleryTarget - galleryProgress) * galleryTrackWidth < 0.5) {
    galleryProgress = galleryTarget;
    galleryFrameTime = null;
  } else {
    galleryFrameTime = now;
    galleryFrame = requestAnimationFrame(animateChampionshipGallery);
  }
  renderChampionshipGallery();
}

function updateChampionshipGallery() {
  const scene = championshipGallery.getBoundingClientRect();
  const entrance = window.innerHeight * 0.5;
  galleryViewportWidth = championshipGalleryStage.clientWidth;
  galleryTrackWidth = championshipGalleryTrack.offsetWidth;
  const stageHeight = championshipGalleryStage.getBoundingClientRect().height;
  galleryTarget = reducedMotion.matches ? 0 : clampProgress((entrance - scene.top) / Math.max(1, entrance + scene.height - stageHeight));
  if (galleryProgress === undefined || reducedMotion.matches || scene.bottom <= 0 || scene.top >= window.innerHeight) {
    if (galleryFrame !== null) cancelAnimationFrame(galleryFrame);
    galleryFrame = null;
    galleryFrameTime = null;
    galleryProgress = galleryTarget;
    renderChampionshipGallery();
  } else if (galleryFrame === null) {
    galleryFrame = requestAnimationFrame(animateChampionshipGallery);
  }
}

function updateTitleFlag(divider, canvas, context, car, mirrorCar, clipProperty) {
  const viewportHeight = window.innerHeight;
  const top = divider.getBoundingClientRect().top;
  const progress = reducedMotion.matches ? 1 : clampProgress((0.96 - top / viewportHeight) / 0.84);
  const clearedWidth = drawFlagDots(canvas, context, progress, { top: 26, height: 98 }, car, mirrorCar, true) ?? progress;
  const titleReveal = clampProgress((clearedWidth - 0.0625) / 0.875);
  magazine.style.setProperty(clipProperty, `${100 * (1 - titleReveal)}%`);
}

function updateChildhoodPhotos(mainPhoto, nextSection, propertyPrefix, keepSidePhotosVisible = false, {
  initialSideDrop = 180,
  fadeStart = 0.86,
  fadeEnd = 0.58,
  fadeAmount = 0.95,
} = {}) {
  if (reducedMotion.matches) return;
  const viewportHeight = window.innerHeight;
  const mainTop = mainPhoto.getBoundingClientRect().top;
  const nextTop = nextSection.getBoundingClientRect().top;
  const firstGroup = mainPhoto === childhoodMainPhoto;
  if (firstGroup) {
    const fade = clampProgress((0.85 - nextTop / viewportHeight) / 0.28);
    magazine.style.setProperty("--childhood-first-photo-fade", 1 - fade * fade * (3 - 2 * fade));
    const nextFade = clampProgress((0.65 - nextTop / viewportHeight) / 0.25);
    magazine.style.setProperty("--childhood-second-photo-reveal", nextFade * nextFade * (3 - 2 * nextFade));
    const copyBottom = childhoodCopy.offsetTop + childhoodCopy.offsetHeight;
    const portraitBottom = childhoodSidePortrait.offsetTop + childhoodSidePortrait.offsetHeight;
    childhoodSidePortrait.style.setProperty("--portrait-lift-limit", `${copyBottom - portraitBottom}px`);
  }
  const start = mainTop - viewportHeight * 0.22;
  const middle = firstGroup
    ? Math.min(start + viewportHeight * 0.45, nextTop - viewportHeight * 0.73)
    : nextTop - viewportHeight * 0.58;
  const end = middle + viewportHeight * 0.43;
  const rise = clampProgress(-start / Math.max(1, middle - start));
  const leave = clampProgress(-middle / Math.max(1, end - middle));
  const focus = (rise * rise * (3 - 2 * rise)) * (1 - leave * leave * (3 - 2 * leave));
  const extraDrop = firstGroup ? 56 * (1 - leave) : 0;
  const offset = initialSideDrop * (1 - rise) - 520 * leave + extraDrop;
  magazine.style.setProperty(`${propertyPrefix}-lift`, `${offset}px`);
  const sideOpacity = firstGroup || keepSidePhotosVisible
    ? 0.7 + 0.3 * rise * rise * (3 - 2 * rise)
    : 0.7 + 0.3 * focus - 0.15 * leave;
  magazine.style.setProperty(`${propertyPrefix}-opacity`, sideOpacity);
  const mainFade = clampProgress((fadeStart - nextTop / viewportHeight) / (fadeStart - fadeEnd));
  const mainOpacity = firstGroup ? 1 - 0.32 * focus : 1 - fadeAmount * mainFade * mainFade * (3 - 2 * mainFade);
  magazine.style.setProperty(`${propertyPrefix}-main-opacity`, mainOpacity);
}

function updatePhotoEntrance(photo, propertyPrefix) {
  const top = photo.getBoundingClientRect().top / window.innerHeight;
  const entrance = clampProgress((0.65 - top) / 0.25);
  magazine.style.setProperty(`${propertyPrefix}-entrance`, entrance ** 2 * (3 - 2 * entrance));
}

let lastCareerProgress;

function updateCareerWheel() {
  if (reducedMotion.matches) return;
  const scene = careerWheelScene.getBoundingClientRect();
  const entrance = window.innerHeight * 0.58;
  const runway = scene.height - careerWheelStage.getBoundingClientRect().height;
  const progress = clampProgress((entrance - scene.top) / Math.max(1, entrance + runway));
  if (progress === lastCareerProgress) return;
  lastCareerProgress = progress;

  const fade = (start, duration) => {
    const phase = clampProgress((progress - start) / duration);
    return phase ** 2 * (3 - 2 * phase);
  };

  careerWheelScene.style.setProperty("--wheel-opacity", fade(0, 0.10));
  careerWheelScene.style.setProperty("--wheel-entry-lift", 1 - fade(0.10, 0.18));
  const firstTurn = 0.39;
  const stepDuration = 0.19;
  const turnDuration = 0.10;
  let turns = 0;
  careerWheelCards.forEach((card, index) => {
    const turnStart = firstTurn + index * stepDuration;
    if (index < careerWheelCards.length - 1) turns += fade(turnStart, turnDuration);
    const arrival = fade(index === 0 ? 0.30 : turnStart - stepDuration + turnDuration, 0.035);
    const departure = index === careerWheelCards.length - 1 ? 0 : fade(turnStart - 0.025, 0.025);
    const active = arrival * (1 - departure);
    card.style.setProperty("--card-opacity", fade(0.10 + index * 0.045, 0.055));
    card.style.setProperty("--card-lift", active);
    card.style.setProperty("--card-detail", active);
  });
  careerWheelScene.style.setProperty("--wheel-angle", `${-30 * turns}deg`);
}

function updateScrollScenes() {
  pendingFrame = null;
  updateCover();
  updateJourney();
  revealChapter(childhoodDivider, "is-childhood-visible");
  updateTitleFlag(childhoodDivider, childhoodDots, childhoodDotContext, childhoodKart, true, "--childhood-title-clip");
  updateTitleFlag(f3Divider, f3TitleDots, f3TitleDotContext, f3TitleCar, false, "--f3-title-clip");
  updateTitleFlag(championshipDivider, championshipTitleDots, championshipTitleDotContext, championshipTitleCar, true, "--championship-title-clip");
  updateChildhoodPhotos(childhoodMainPhoto, nextChildhoodMainPhoto, "--childhood-photo");
  updateChildhoodPhotos(nextChildhoodMainPhoto, kartTimeline, "--karting-photo");
  updateChildhoodPhotos(f3MainPhoto, f3Stats, "--f3-photo", true);
  updateChildhoodPhotos(toroRossoHero, redBullDivider, "--toro-rosso-photo", true);
  updateChildhoodPhotos(redBull2016Hero, seasonsScene, "--red-bull-2016-photo", true);
  updatePhotoEntrance(redBull2016Hero, "--red-bull-2016-photo");
  updateChildhoodPhotos(championship2021Hero, championshipGallery, "--championship-2021-photo", true, {
    initialSideDrop: 330,
    fadeStart: 0.94,
    fadeEnd: 0.74,
    fadeAmount: 1,
  });
  updatePhotoEntrance(championship2021Hero, "--championship-2021-photo");
  updateChildhoodPhotos(comeback2025Hero, comeback2026Hero, "--comeback-2025-photo", true, {
    initialSideDrop: 250,
    fadeStart: 1.05,
    fadeEnd: 0.80,
    fadeAmount: 1,
  });
  updatePhotoEntrance(comeback2025Hero, "--comeback-2025-photo");
  updateChildhoodPhotos(comeback2026Hero, careerWheelScene, "--comeback-2026-photo", true, {
    initialSideDrop: 250,
    fadeStart: 1.18,
    fadeEnd: 0.98,
    fadeAmount: 1,
  });
  updatePhotoEntrance(comeback2026Hero, "--comeback-2026-photo");
  revealChapter(kartingDivider, "is-karting-visible");
  revealChapter(kartingSummaryPhoto, "is-karting-summary-visible");
  revealChapter(f3Divider, "is-f3-visible");
  revealChapter(toroRossoHero, "is-toro-rosso-visible");
  revealChapter(redBullDivider, "is-red-bull-visible");
  revealChapter(championshipDivider, "is-championship-visible");
  revealChapter(comebackDivider, "is-comeback-visible");
  updateCareerWheel();
  revealChapter(finaleTitle, "is-finale-visible");
  updateKartTimeline();
  revealSeasons();
  updateChampionshipGallery();
}

function scheduleScrollUpdate() {
  if (pendingFrame === null) pendingFrame = requestAnimationFrame(updateScrollScenes);
}

f3Flame.addEventListener("animationend", event => {
  startCounters(event, ".f3-counter", "is-f3-counting", "is-f3-counted");
});
magazine.classList.add("has-childhood-motion", "has-timeline-motion", "has-season-motion", "has-gallery-motion", "has-career-wheel-motion");
const storyCopyHeights = new Map([
  [childhoodCopy, "--childhood-copy-height"],
  [magazine.querySelector('[data-node-id="293:578"]'), "--karting-copy-height"],
  [toroRossoCopy, "--toro-rosso-copy-height"],
  [magazine.querySelector(".championship-2021-copy"), "--championship-copy-height"],
  [magazine.querySelector(".comeback-2025-copy"), "--comeback-2025-copy-height"],
]);
const storyCopyObserver = new ResizeObserver(entries => {
  for (const { target, contentRect } of entries) {
    magazine.style.setProperty(storyCopyHeights.get(target), `${contentRect.height}px`);
  }
  scheduleScrollUpdate();
});
for (const copy of storyCopyHeights.keys()) storyCopyObserver.observe(copy);
fitKartingTitleRail();
updateScrollScenes();
window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
window.addEventListener("resize", scheduleScrollUpdate);
const sceneResizeObserver = new ResizeObserver(scheduleScrollUpdate);
sceneResizeObserver.observe(coverStage);
sceneResizeObserver.observe(journeyStage);
const kartingTitleResizeObserver = new ResizeObserver(fitKartingTitleRail);
kartingTitleResizeObserver.observe(magazine);
kartingTitleResizeObserver.observe(kartingTitle);
kartingTitleResizeObserver.observe(kartingSummary);
reducedMotion.addEventListener("change", scheduleScrollUpdate);

