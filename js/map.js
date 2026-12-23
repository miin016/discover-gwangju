/* MAP 화면: data/map.js 를 읽어 지도 두 장과 관광지 목록을 보여 줍니다. */

// 위도와 경도를 지도 그림 위의 위치(%)로 바꿉니다.
function putOnMap(element, [lat, lng], { west, east, south, north }) {
  const flat = (value) => Math.log(Math.tan(Math.PI / 4 + (value * Math.PI) / 360));
  element.style.left = `${((lng - west) / (east - west)) * 100}%`;
  element.style.top = `${((flat(north) - flat(lat)) / (flat(north) - flat(south))) * 100}%`;
  return element;
}

function buildSpot(spot) {
  const place = PLACES.find((one) => one.id === spot.place);
  const number = PLACES.indexOf(place) + 1;

  const pin = make("a", "map-pin");
  pin.href = `#${place.id}`;
  pin.textContent = number;
  setText(pin, place.name, "aria-label");

  const item = make("li", "map-place");
  item.id = place.id;
  const badge = make("span", "map-number");
  badge.textContent = number;
  const guide = make("a", "map-guide", UI_TEXT.detailLink);
  guide.href = placeLink(place);

  const [lat, lng] = spot.at;
  const ways = make("p", "map-ways");
  ways.append(
    make("span", "", UI_TEXT.mapDirections),
    makeLink({ en: "Google Maps", ko: "구글 지도" }, `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`),
    makeLink({ en: "Naver Map", ko: "네이버 지도" }, `https://map.naver.com/p/search/${encodeURIComponent(spot.search)}`),
    makeLink({ en: "KakaoMap", ko: "카카오맵" }, `https://map.kakao.com/link/to/${encodeURIComponent(spot.search)},${lat},${lng}`)
  );

  const text = make("div");
  text.append(make("h3", "", place.name), make("p", "", place.address), guide, ways);
  item.append(badge, text);
  return { pin, item };
}

function buildMap(map) {
  const section = make("section", "map-section");
  const picture = make("div", "map-picture");
  const image = make("img");
  image.src = map.image;
  image.alt = "";
  picture.append(image);

  map.labels.forEach((label) => {
    picture.append(putOnMap(make("span", label.side ? `map-label is-${label.side}` : "map-label", label.name), label.at, map.bounds));
  });

  const list = make("ul", "map-list");
  map.spots.forEach((spot) => {
    const { pin, item } = buildSpot(spot);
    picture.append(putOnMap(pin, spot.at, map.bounds));
    list.append(item);
  });

  const text = make("div");
  text.append(make("h2", "", map.title), make("p", "map-text", map.text), list);
  section.append(picture, text);
  return section;
}

document.getElementById("maps").append(...MAPS.map(buildMap));
buildFooter(MAP_SOURCES);
