/* TRAVEL TIPS 화면: data/tips.js 를 읽어 여행 정보를 보여 줍니다. */

const TIP_SECTIONS = [
  ["arrive", UI_TEXT.arriveTitle],
  ["around", UI_TEXT.aroundTitle],
  ["phrases", UI_TEXT.phrasesTitle],
  ["food", UI_TEXT.foodTitle],
  ["help", UI_TEXT.helpTitle],
];

document.getElementById("jump-list").append(
  ...TIP_SECTIONS.map(([id, title]) => {
    const link = make("a", "", title);
    link.href = `#${id}`;
    const item = make("li");
    item.append(link);
    return item;
  })
);

// 제목과 설명이 이어지는 목록
function buildTipList(items, className) {
  const list = make("dl", className);
  items.forEach((item) => {
    const answer = make("dd", "", item.text);
    if (item.link) {
      const link = makeLink(item.link.text, item.link.url[currentLang]);
      setText(link, item.link.url, "href");
      const box = make("dd");
      box.append(link);
      list.append(wrapRow(item.name, answer, box));
    } else {
      list.append(wrapRow(item.name, answer));
    }
  });
  return list;
}

function wrapRow(name, ...answers) {
  const row = make("div");
  row.append(make("dt", "", name), ...answers);
  return row;
}

/* ---------- 오는 길, 시내 교통 ---------- */

const arriveFigure = make("figure", "place-figure");
arriveFigure.append(buildPhoto(ARRIVE.photo), make("figcaption", "", ARRIVE.caption));
document.getElementById("arrive-body").append(arriveFigure, buildTipList(ARRIVE.items, "tip-list"));
document.getElementById("around-body").append(buildTipList(AROUND, "faq-list"));

/* ---------- 한국어 표현 ---------- */

// 듣기 버튼: 기기에 한국어 음성이 있을 때만 보입니다. (브라우저에 들어 있는 무료 기능)
function findKoreanVoice() {
  return window.speechSynthesis?.getVoices().find((voice) => voice.lang.startsWith("ko"));
}

function showListenButtons() {
  document.getElementById("phrases").classList.toggle("can-listen", Boolean(findKoreanVoice()));
}

function speakKorean(words) {
  const speech = new SpeechSynthesisUtterance(words.replace(" / ", ", "));
  speech.lang = "ko-KR";
  speech.voice = findKoreanVoice();
  speech.rate = 0.85;
  speechSynthesis.cancel();
  speechSynthesis.speak(speech);
}

function buildPhrase([korean, sound, meaning]) {
  const row = make("div", "phrase");

  const words = make("dt");
  words.lang = "ko";
  words.textContent = korean;

  const help = make("dd");
  const say = make("span", "phrase-sound");
  say.lang = "ko-Latn";
  say.textContent = sound;
  const english = make("span");
  english.lang = "en";
  english.textContent = meaning;
  help.append(say, english);

  const listen = make("button", "listen", UI_TEXT.listen);
  listen.type = "button";
  setText(listen, { en: `Listen: ${meaning}`, ko: `듣기: ${korean}` }, "aria-label");
  listen.addEventListener("click", () => speakKorean(korean));
  const action = make("dd", "phrase-listen");
  action.append(listen);

  row.append(words, help, action);
  return row;
}

document.getElementById("phrase-groups").append(
  ...PHRASES.map((group) => {
    const list = make("dl");
    list.append(...group.lines.map(buildPhrase));
    const box = make("div");
    box.append(make("h3", "", group.title), list);
    return box;
  })
);
showListenButtons();
window.speechSynthesis?.addEventListener?.("voiceschanged", showListenButtons);

// 택시 기사에게 보여 줄 한국어 주소
document.getElementById("taxi-list").append(
  ...PLACES.map((place) => {
    const item = make("li");
    const name = make("strong");
    name.lang = "ko";
    name.textContent = place.name.ko;
    const address = make("span");
    address.lang = "ko";
    address.textContent = place.address.ko;
    item.append(name, address);
    const english = make("small");
    english.lang = "en";
    english.textContent = place.name.en;
    item.append(english);
    return item;
  })
);

/* ---------- 음식 ---------- */

function buildFood(food) {
  const item = make("li");
  if (food.photo) item.append(buildPhoto(food.photo));
  const korean = make("p", "food-korean");
  korean.lang = "ko";
  korean.textContent = food.korean;
  item.append(make("h3", "", food.name), korean, make("p", "", food.text));
  return item;
}

document.getElementById("food-photos").append(...FOODS.filter((food) => food.photo).map(buildFood));
document.getElementById("food-more").append(...FOODS.filter((food) => !food.photo).map(buildFood));

/* ---------- 전화번호와 알아 두면 좋은 것 ---------- */

document.getElementById("phone-list").append(
  ...PHONES.map((phone) => {
    const call = make("a", "sight-mark");
    call.href = `tel:${phone.number}`;
    call.textContent = phone.number;
    const item = make("li");
    item.append(call, make("h3", "", phone.name), make("p", "", phone.text));
    return item;
  })
);
document.getElementById("know-body").append(buildTipList(GOOD_TO_KNOW, "faq-list"));

buildFooter(TIPS_SOURCES, [
  { name: ARRIVE.caption, photos: [ARRIVE.photo] },
  ...FOODS.filter((food) => food.photo).map((food) => ({ name: food.name, photos: [food.photo] })),
]);

// 다른 페이지에서 tips.html#food 처럼 들어오면 그 부분으로 이동합니다.
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
