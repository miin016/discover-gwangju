/* HOME 화면: data/places.js 를 읽어 관광지 카드를 만듭니다. */

function buildPlaceCard(place) {
  const card = make("li", "place");

  const more = make("a", "place-more", place.guideReady ? UI_TEXT.detailLink : UI_TEXT.exploreLink);
  more.href = placeLink(place);
  more.setAttribute("aria-describedby", `name-${place.id}`);

  const name = make("h3", "", place.name);
  name.id = `name-${place.id}`;

  card.append(buildPhoto(place.photo, place.color), name, make("p", "", place.summary), more);
  return card;
}

// 여행 코스 세 개로 가는 안내
function buildPlanCard([theme, text]) {
  const icon = make("img");
  icon.src = THEMES[theme].icon;
  icon.alt = "";
  const name = make("h3", "", THEMES[theme].label);
  name.id = `plan-${theme}`;
  const link = make("a", "", UI_TEXT.planCourseLink);
  link.href = `courses.html#${theme}`;
  link.setAttribute("aria-describedby", name.id);
  const card = make("li");
  card.append(icon, name, make("p", "", text), link);
  return card;
}

document.getElementById("plan-list").append(
  ...[["history", UI_TEXT.planHistory], ["art", UI_TEXT.planArt], ["nature", UI_TEXT.planNature]].map(buildPlanCard)
);
document.getElementById("place-list").append(...PLACES.map(buildPlaceCard));
buildFooter(
  [...HOME_SOURCES, ...PLACES.flatMap((place) => place.sources.slice(0, 1))],
  [
    { name: HERO_PHOTO.name, photos: [HERO_PHOTO] },
    ...PLACES.filter((place) => place.photo).map((place) => ({ name: place.name, photos: [place.photo] })),
    { name: UI_TEXT.filmTitle, photos: FILM_PHOTOS },
  ],
  UI_TEXT.photosEditedHome
);
