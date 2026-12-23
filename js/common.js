/*
  모든 페이지가 함께 쓰는 기능
  1) 영어/한국어 전환   2) 상단 메뉴   3) "준비 중" 안내   4) 맨 아래 영역
*/

/* ---------- 1) 영어/한국어 전환 ---------- */

const LANG_KEY = "discover-gwangju-lang";
let currentLang = readSavedLang();

// 언어가 바뀔 때 다시 써야 하는 글들을 모아 두는 목록
const translatedParts = [];

function readSavedLang() {
  try {
    return localStorage.getItem(LANG_KEY) === "ko" ? "ko" : "en";
  } catch {
    return "en"; // 저장 기능이 막힌 브라우저에서는 영어로 시작
  }
}

// 글자를 넣고, 언어가 바뀌면 자동으로 다시 쓰게 등록합니다.
// attribute 를 적으면 글자 대신 그 속성(aria-label, alt 등)에 넣습니다.
function setText(element, text, attribute) {
  const write = () => {
    // "1 p.m." 같은 시간이 두 줄로 갈라지지 않게 붙여 둡니다.
    const words = text[currentLang].replace(/(\d) ([ap]\.m\.)/g, "$1\u00a0$2");
    if (attribute) element.setAttribute(attribute, words);
    else element.textContent = words;
  };
  translatedParts.push(write);
  write();
  return element;
}

function changeLanguage(lang) {
  currentLang = lang;
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    // 저장이 안 되어도 지금 화면의 언어는 바뀝니다.
  }
  document.documentElement.lang = lang;
  translatedParts.forEach((write) => write());
}

// 새 요소를 만드는 도우미
function make(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) setText(element, text);
  return element;
}

// 관광지 사진 (사진이 아직 없으면 색 배경으로 자리를 잡아 둡니다)
function buildPhoto(photo, color, className = "place-photo") {
  if (!photo) {
    const empty = make("div", className, UI_TEXT.photoSoon);
    empty.style.setProperty("--place-color", color);
    return empty;
  }
  const image = make("img", className);
  image.src = photo.src;
  image.loading = "lazy";
  return setText(image, photo.alt, "alt");
}

// 관광지로 가는 주소: 상세 안내가 있으면 상세 페이지, 없으면 EXPLORE 화면의 그 관광지
function placeLink(place) {
  return place.guideReady ? `place.html?id=${place.id}` : `explore.html#${place.id}`;
}

/* ---------- 2) 상단 메뉴 ---------- */

function buildHeader() {
  const row = make("div", "wrap header-row");

  const siteName = make("a", "site-name", UI_TEXT.siteName);
  siteName.href = "index.html";

  const menu = make("nav", "menu");
  menu.id = "main-menu";
  setText(menu, UI_TEXT.menuLabel, "aria-label");
  MENU.forEach((item) => menu.append(buildMenuItem(item)));

  const language = make("div", "language");
  language.setAttribute("role", "group");
  setText(language, UI_TEXT.languageLabel, "aria-label");
  [["en", "EN"], ["ko", "한국어"]].forEach(([lang, label]) => {
    const button = make("button");
    button.type = "button";
    button.lang = lang;
    button.textContent = label;
    button.setAttribute("aria-pressed", String(lang === currentLang));
    button.addEventListener("click", () => {
      changeLanguage(lang);
      language.querySelectorAll("button").forEach((other) => {
        other.setAttribute("aria-pressed", String(other === button));
      });
    });
    language.append(button);
  });

  // 휴대폰과 태블릿에서만 보이는 메뉴 버튼
  const toggle = make("button", "menu-toggle");
  toggle.type = "button";
  toggle.setAttribute("aria-controls", "main-menu");
  let isOpen = false;
  const writeToggle = () => {
    toggle.textContent = (isOpen ? UI_TEXT.menuClose : UI_TEXT.menuOpen)[currentLang];
  };
  translatedParts.push(writeToggle);
  const setOpen = (open) => {
    isOpen = open;
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    writeToggle();
  };
  setOpen(false);
  toggle.addEventListener("click", () => setOpen(!isOpen));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen) {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (isOpen && !row.contains(event.target)) setOpen(false);
  });

  row.append(siteName, menu, language, toggle);
  document.getElementById("site-header").append(row);
}

function buildMenuItem(item) {
  if (item.ready) {
    const link = make("a", "menu-item", item.label);
    link.href = item.href;
    if (item.id === document.body.dataset.page) link.setAttribute("aria-current", "page");
    if (item.id === document.body.dataset.parent) link.setAttribute("aria-current", "true");
    return link;
  }
  const button = make("button", "menu-item is-soon");
  button.type = "button";
  button.append(make("span", "", item.label), make("small", "", UI_TEXT.soon));
  button.addEventListener("click", () => showSoonNotice(item.label));
  return button;
}

/* ---------- 3) "준비 중" 안내 ---------- */

let noticeTimer;

function showSoonNotice(label) {
  const notice = document.getElementById("notice");
  notice.textContent = `${label[currentLang]} ${UI_TEXT.soonNotice[currentLang]}`;
  notice.classList.add("is-visible");
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => notice.classList.remove("is-visible"), 3000);
}

function buildNotice() {
  const notice = make("p", "notice");
  notice.id = "notice";
  notice.setAttribute("role", "status");
  document.body.append(notice);
}

/* ---------- 4) 맨 아래 영역 ---------- */

function makeLink(text, url) {
  const link = make("a", "", text);
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener";
  return link;
}

// 공공누리 조건에 맞게 촬영자와 촬영 연도를 적습니다. 예: 이창훈 (2026), 김찬영 (2025, 2026)
function photoCredit(photos) {
  const years = new Map();
  photos.forEach(({ by, taken }) => years.set(by, (years.get(by) ?? new Set()).add(taken.slice(0, 4))));
  return [...years].map(([by, list]) => `${by} (${[...list].sort().join(", ")})`).join(", ");
}

// 각 페이지가 자기 출처 목록과 사진 목록을 넘겨주면 맨 아래에 보여 줍니다.
// photos 의 한 줄은 { name: 이름, photos: [사진, ...] } 입니다.
function buildFooter(sources, photos = [], photoNote = UI_TEXT.photosEdited) {
  const row = make("div", "wrap footer-row");

  const about = make("div");
  about.append(make("p", "footer-name", UI_TEXT.siteName), make("p", "footer-slogan", UI_TEXT.heroTitle));
  row.append(about);

  if (sources.length > 0) {
    const box = make("div");
    const list = make("ul", "source-list");
    sources.forEach((source) => {
      const item = make("li");
      item.append(makeLink(source.title, source.url));
      list.append(item);
    });

    // 여러 자료 가운데 가장 오래전에 확인한 날짜를 보여 줍니다.
    const oldest = sources.map((source) => source.checked).sort()[0];
    const [year, month, day] = oldest.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    const format = (locale) => date.toLocaleDateString(locale, { year: "numeric", month: "long", day: "numeric" });

    box.append(
      make("h2", "", UI_TEXT.sourcesTitle),
      list,
      make("p", "source-date", {
        en: `${UI_TEXT.sourcesChecked.en} ${format("en-US")}`,
        ko: `${UI_TEXT.sourcesChecked.ko}: ${format("ko-KR")}`,
      })
    );
    row.append(box);
  }

  if (photos.length > 0) {
    const box = make("div");
    const list = make("ul", "source-list");
    photos.forEach(({ name, photos: shots }) => {
      const credit = photoCredit(shots);
      list.append(make("li", "", { en: `${name.en}: ${credit}`, ko: `${name.ko}: ${credit}` }));
    });
    const from = make("p", "source-date");
    from.append(
      makeLink(UI_TEXT.photosFrom, "https://conlab.visitkorea.or.kr/"),
      make("br"),
      makeLink(UI_TEXT.photosLicense, "https://www.kogl.or.kr/info/license.do")
    );
    box.append(make("h2", "", UI_TEXT.photosTitle), list, from, make("p", "source-date", photoNote), make("p", "source-date", UI_TEXT.photosNotSponsored));
    row.append(box);
  }

  document.getElementById("site-footer").append(row);
}

/* ---------- 페이지를 열 때 실행 ---------- */

document.documentElement.lang = currentLang;
document.querySelectorAll("[data-text]").forEach((element) => {
  setText(element, UI_TEXT[element.dataset.text]);
});
document.querySelectorAll("[data-alt]").forEach((element) => {
  setText(element, UI_TEXT[element.dataset.alt], "alt");
});
document.querySelectorAll("[data-label]").forEach((element) => {
  setText(element, UI_TEXT[element.dataset.label], "aria-label");
});
setText(document.querySelector("title"), UI_TEXT[document.body.dataset.title]);
buildHeader();
buildNotice();
