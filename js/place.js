/*
  관광지 상세 페이지 (place.html?id=acc 처럼 주소 끝의 id 로 관광지를 고릅니다)
  글은 data/guides 폴더에서, 이름과 주소는 data/places.js 에서 가져옵니다.
*/

const placeId = new URLSearchParams(location.search).get("id");
const place = PLACES.find((item) => item.id === placeId);
const guide = GUIDES[placeId];
const page = document.getElementById("place-page");

// 구역 하나: 제목이 있고, 위쪽 바로 가기 목록에서 찾아올 수 있습니다.
function buildSection(id, className, title) {
  const section = make("section", className);
  section.id = id;
  const wrap = make("div", "wrap");
  const heading = make("h2", "", title);
  wrap.append(heading);
  section.append(wrap);
  return { section, wrap, heading };
}

function buildOutsideLink(link) {
  const element = makeLink(link.text, link.url[currentLang]);
  setText(element, link.url, "href");
  return element;
}

/* ---------- 영어 글 + 한국어 번역 ---------- */

// 영어는 항상 보이고, 번역은 버튼으로 켜고 끕니다. 한국어 화면에서는 처음부터 켜져 있습니다.
function buildScript(paragraphs) {
  const script = make("div", "script");
  paragraphs.forEach((paragraph) => {
    const row = make("div", "script-row");
    ["en", "ko"].forEach((lang) => {
      const text = make("p", `script-${lang}`);
      text.lang = lang;
      text.textContent = paragraph[lang];
      row.append(text);
    });
    script.append(row);
  });

  const button = make("button", "translate-button");
  button.type = "button";
  let isOpen;
  const setOpen = (open) => {
    isOpen = open;
    script.classList.toggle("is-translated", open);
    button.textContent = (open ? UI_TEXT.translationHide : UI_TEXT.translationShow)[currentLang];
  };
  button.addEventListener("click", () => setOpen(!isOpen));
  translatedParts.push(() => setOpen(currentLang === "ko"));
  setOpen(currentLang === "ko");

  return { script, button };
}

/* ---------- 페이지의 각 부분 ---------- */

function buildPlaceHead(jumps) {
  const head = make("section", "page-head place-head");
  const wrap = make("div", "wrap");
  const text = make("div");

  const back = make("a", "back-link", UI_TEXT.backToExplore);
  back.href = place ? `explore.html#${place.id}` : "explore.html";
  text.append(back, make("h1", "", place ? place.name : UI_TEXT.placeMissing));
  if (place) text.append(make("p", "", place.summary));

  if (jumps.length > 0) {
    const nav = make("nav");
    setText(nav, UI_TEXT.pageJump, "aria-label");
    const list = make("ul", "jump-list");
    jumps.forEach(([id, title]) => {
      const link = make("a", "", title);
      link.href = `#${id}`;
      // "30초 소개"를 누르면 그 자리로 가서 영상을 바로 재생합니다.
      if (id === "intro") link.addEventListener("click", () => document.getElementById("intro-film")?.play().catch(() => {}));
      const item = make("li");
      item.append(link);
      list.append(item);
    });
    nav.append(list);
    text.append(nav);
  } else if (place) {
    text.append(make("p", "", UI_TEXT.detailSoon));
  }
  wrap.append(text);

  if (place) {
    const figure = make("figure", "place-figure");
    const photo = buildPhoto(place.photo, place.color);
    photo.loading = "eager";
    figure.append(photo);
    if (guide?.photoCaption) figure.append(make("figcaption", "", guide.photoCaption));
    wrap.append(figure);
  }
  head.append(wrap);
  return head;
}

// 30초 소개 영상. 재생 단추를 눌러야 내려받습니다.
function buildFilm(film) {
  const video = make("video");
  video.id = "intro-film";
  video.controls = true;
  video.playsInline = true;
  video.preload = "none";
  video.width = 1280;
  video.height = 720;
  video.poster = film.poster;
  video.src = film.src;
  setText(video, { en: `Video: ${place.name.en} in 30 seconds`, ko: `동영상: 30초로 만나는 ${place.name.ko}` }, "aria-label");
  return video;
}

function buildShort() {
  const { section, wrap, heading } = buildSection("intro", "guide-short", UI_TEXT.shortTitle);
  const { script, button } = buildScript(guide.short);
  const intro = make("div");
  intro.append(heading);
  if (guide.film) intro.append(buildFilm(guide.film));
  intro.append(script, button);

  const visit = make("div", "visit");
  const list = make("dl");
  [{ name: UI_TEXT.addressTitle, text: place.address }, ...guide.visit].forEach((item) => {
    const row = make("div");
    row.append(make("dt", "", item.name), make("dd", "", item.text));
    list.append(row);
  });
  visit.append(make("h2", "", UI_TEXT.visitTitle), list, buildOutsideLink(guide.website));

  wrap.append(intro, visit);
  return section;
}

function buildHistory() {
  const { section, wrap, heading } = buildSection("history", "about guide-history", UI_TEXT.historyTitle);
  wrap.classList.add("about-row");
  const intro = make("div", "about-intro");
  intro.append(heading, make("p", "", guide.history.text));

  const list = make("ol", "timeline");
  guide.history.events.forEach((event) => {
    const item = make("li");
    const year = make("strong", "", { en: event.year, ko: event.yearKo || event.year });
    item.append(year, make("p", "", event.text));
    list.append(item);
  });
  wrap.append(intro, list);
  return section;
}

function buildStory() {
  const { section, wrap, heading } = buildSection("story", "guide-story", UI_TEXT.storyTitle);
  const { script, button } = buildScript(guide.story);
  const top = make("div", "story-top");
  top.append(heading, button);
  wrap.append(top, script);
  return section;
}

// 볼거리의 사진. 사진이 없으면 mark(층 번호 같은 짧은 글)를 크게 보여 줍니다.
function buildSightTop(sight) {
  if (sight.photo) return buildPhoto(sight.photo, place.color);
  const mark = typeof sight.mark === "string" ? { en: sight.mark, ko: sight.mark } : sight.mark;
  return make("div", "sight-mark", mark);
}

function buildSights() {
  const { section, wrap } = buildSection("sights", "guide-sights", UI_TEXT.highlightsTitle);
  const list = make("ul", "sight-list");
  guide.sights.forEach((sight) => {
    const item = make("li");
    item.append(buildSightTop(sight), make("h3", "", sight.name), make("p", "", sight.text));
    list.append(item);
  });
  wrap.append(list);
  return section;
}

function buildFaq() {
  const { section, wrap } = buildSection("faq", "guide-faq", UI_TEXT.faqTitle);
  const list = make("dl", "faq-list");
  guide.faq.forEach((item) => {
    const row = make("div");
    const answer = make("dd");
    answer.append(make("p", "", item.a));
    if (item.link) answer.append(buildOutsideLink(item.link));
    row.append(make("dt", "", item.q), answer);
    list.append(row);
  });
  wrap.append(list);
  return section;
}

function buildOtherPlaces() {
  const { section, wrap } = buildSection("others", "guide-others", UI_TEXT.otherPlaces);
  const list = make("ul", "other-list");
  PLACES.filter((item) => item !== place).forEach((item) => {
    const link = make("a", "", item.name);
    link.href = placeLink(item);
    const row = make("li");
    row.append(link);
    list.append(row);
  });
  wrap.append(list);
  return section;
}

/* ---------- 페이지 만들기 ---------- */

if (place) {
  setText(document.querySelector("title"), {
    en: `${place.name.en}: Discover Gwangju`,
    ko: `${place.name.ko}: Discover Gwangju`,
  });

  // 검색엔진이 관광지 5곳을 서로 다른 페이지로 알아보게 설명과 대표 주소를 넣습니다.
  setText(document.querySelector('meta[name="description"]'), place.summary, "content");
  const canonical = make("link");
  canonical.rel = "canonical";
  canonical.href = `https://miin016.github.io/discover-gwangju/place.html?id=${place.id}`;
  document.head.append(canonical);
}

if (place && guide) {
  page.append(
    buildPlaceHead([
      ["intro", UI_TEXT.shortTitle],
      ["history", UI_TEXT.historyTitle],
      ["story", UI_TEXT.storyTitle],
      ["sights", UI_TEXT.highlightsTitle],
      ["faq", UI_TEXT.faqTitle],
    ]),
    buildShort(),
    buildHistory(),
    buildStory(),
    buildSights(),
    buildFaq(),
    buildOtherPlaces()
  );
  const photos = [place.photo, ...guide.sights.map((sight) => sight.photo)].filter(Boolean);
  buildFooter(guide.sources, [{ name: place.name, photos: [...photos, ...(guide.film?.photos ?? [])] }]);
} else {
  // 상세 안내가 아직 없거나 주소가 잘못된 경우
  page.append(buildPlaceHead([]), buildOtherPlaces());
  buildFooter(place ? place.sources : [], place?.photo ? [{ name: place.name, photos: [place.photo] }] : []);
}

// place.html?id=acc#faq 처럼 들어오면 그 구역으로 이동합니다.
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
