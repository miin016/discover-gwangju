/* TRAVEL COURSE 화면: data/courses.js 를 읽어 여행 코스 3개를 보여 줍니다. */

function buildCourseLink(course) {
  const link = make("a", "", course.title);
  link.href = `#${course.id}`;
  const item = make("li");
  item.append(link);
  return item;
}

// 들르는 곳 하나
function buildStop(stop) {
  const item = make("li", stop.photo ? "stop" : "stop has-no-photo");
  if (stop.photo) item.append(buildPhoto(stop.photo));

  const text = make("div", "stop-text");
  text.append(make("h3", "", stop.name), make("p", "stop-stay", stop.stay), make("p", "", stop.text));
  if (stop.place) {
    const place = PLACES.find((one) => one.id === stop.place);
    const link = make("a", "", {
      en: `Guide to ${place.name.en}`,
      ko: `${place.name.ko} 상세 안내`,
    });
    link.href = placeLink(place);
    text.append(link);
  }
  item.append(text);

  if (stop.next) item.append(make("p", "stop-next", stop.next));
  return item;
}

function buildCourse(course) {
  const section = make("section", "course");
  section.id = course.id;
  section.style.setProperty("--course-color", THEMES[course.theme].color);

  const icon = make("img", "course-icon");
  icon.src = THEMES[course.theme].icon;
  icon.alt = "";

  const facts = make("dl", "course-facts");
  course.facts.forEach((fact) => {
    const row = make("div");
    row.append(make("dt", "", fact.name), make("dd", "", fact.text));
    facts.append(row);
  });

  const intro = make("div", "course-intro");
  intro.append(icon, make("h2", "", course.title), make("p", "course-summary", course.summary), facts);

  const stops = make("ol", "stop-list");
  stops.append(...course.stops.map(buildStop));

  const route = make("div");
  route.append(stops, make("p", "course-tip", course.tip));

  section.append(intro, route);
  return section;
}

document.getElementById("jump-list").append(...COURSES.map(buildCourseLink));
document.getElementById("courses").append(...COURSES.map(buildCourse));

// 코스에 나온 사진
const coursePhotos = COURSES.map((course) => ({ name: course.title, photos: course.stops.map((stop) => stop.photo).filter(Boolean) }));
buildFooter(COURSE_SOURCES, coursePhotos);

// 다른 페이지에서 courses.html#art 처럼 들어오면 그 코스로 이동합니다.
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
