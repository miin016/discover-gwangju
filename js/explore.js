/* EXPLORE 화면: data/places.js 를 읽어 관광지 5곳을 차례로 보여 줍니다. */

function buildJumpLink(place) {
  const link = make("a", "", place.name);
  link.href = `#${place.id}`;
  const item = make("li");
  item.append(link);
  return item;
}

function buildPlaceSection(place) {
  const section = make("section", "spot");
  section.id = place.id;

  // 사진: 두 장이면 나란히, 한 장이면 넓게
  const photos = make("div", place.photo2 ? "spot-photos" : "spot-photos is-single");
  photos.append(buildPhoto(place.photo, place.color));
  if (place.photo2) photos.append(buildPhoto(place.photo2, place.color));

  // 왼쪽 글: 주제, 이름, 설명, 주소
  const theme = make("p", "spot-theme");
  const icon = make("img");
  icon.src = THEMES[place.theme].icon;
  icon.alt = "";
  theme.append(icon, make("span", "", THEMES[place.theme].label));

  const address = make("p", "spot-address");
  address.append(make("strong", "", UI_TEXT.addressTitle), make("span", "", place.address));

  const intro = make("div");
  intro.append(theme, make("h2", "", place.name), make("p", "spot-summary", place.summary), address);

  if (place.guideReady) {
    const button = make("a", "button", UI_TEXT.detailLink);
    button.href = placeLink(place);
    intro.append(button);
  } else {
    intro.append(make("p", "spot-soon", UI_TEXT.detailSoon));
  }

  // 오른쪽 글: 꼭 볼 것
  const list = make("dl", "spot-highlights");
  place.highlights.forEach((highlight) => {
    const item = make("div");
    item.append(make("dt", "", highlight.name), make("dd", "", highlight.text));
    list.append(item);
  });
  const see = make("div");
  see.append(make("h3", "", UI_TEXT.highlightsTitle), list);

  const text = make("div", "spot-text");
  text.append(intro, see);
  section.append(photos, text);
  return section;
}

document.getElementById("jump-list").append(...PLACES.map(buildJumpLink));
document.getElementById("spots").append(...PLACES.map(buildPlaceSection));

// 같은 자료를 여러 곳에서 썼으면 출처에는 한 번만 적습니다.
const exploreSources = new Map(PLACES.flatMap((place) => place.sources).map((source) => [source.url, source]));
const explorePhotos = PLACES.map((place) => ({ name: place.name, photos: [place.photo, place.photo2].filter(Boolean) }));
buildFooter([...exploreSources.values()], explorePhotos);

// 다른 페이지에서 explore.html#acc 처럼 들어오면 그 관광지로 이동합니다.
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
