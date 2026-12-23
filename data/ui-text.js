/*
  화면에 나오는 문구 모음 (영어 / 한국어)

  고치는 방법
  - 따옴표 안의 글만 바꾸세요. 따옴표와 쉼표는 그대로 두세요.
  - en 은 영어, ko 는 한국어입니다. 한쪽을 고치면 다른 쪽도 함께 확인하세요.
*/

const UI_TEXT = {
  siteName: { en: "Discover Gwangju", ko: "Discover Gwangju" },

  // 공통
  skipToContent: { en: "Skip to content", ko: "본문으로 바로 가기" },
  menuOpen: { en: "Menu", ko: "메뉴" },
  menuClose: { en: "Close", ko: "닫기" },
  menuLabel: { en: "Main menu", ko: "주 메뉴" },
  languageLabel: { en: "Language", ko: "언어" },
  soon: { en: "Soon", ko: "준비 중" },
  soonNotice: {
    en: "is coming soon.",
    ko: "페이지는 준비 중입니다.",
  },

  // HOME: 첫 화면
  homeTitle: {
    en: "Discover Gwangju: Discover the Heart of Korea",
    ko: "Discover Gwangju: 한국의 마음, 광주를 만나다",
  },
  heroTitle: { en: "Discover the Heart of Korea", ko: "한국의 마음, 광주를 만나다" },
  heroText: {
    en: "Gwangju is a city in southwestern Korea, known for its democratic history, its contemporary art, and the mountain beside it.",
    ko: "광주는 한국 서남부에 있는 도시입니다. 민주주의의 역사와 현대 미술, 그리고 도시 곁의 산으로 잘 알려져 있습니다.",
  },
  heroButton: { en: "See the five places", ko: "추천 관광지 5곳 보기" },
  heroCaption: {
    en: "Jeungsimsa Temple, Mudeungsan. The painted patterns are called dancheong.",
    ko: "무등산 증심사 사천왕문의 단청",
  },
  heroAlt: {
    en: "Inside a temple gate painted in red, green, and blue, with rows of lotus lanterns overhead and stone steps beyond",
    ko: "붉은색, 초록색, 파란색 단청으로 꾸민 사찰 문 안. 천장에 연등이 줄지어 달려 있고 문 너머로 돌계단이 보인다",
  },

  // HOME: 광주 소개
  aboutTitle: { en: "A city named for light", ko: "빛의 이름을 가진 도시" },
  aboutText: {
    en: "The first character of Gwangju’s name, 光, means “light.” Here are three things to know before you visit.",
    ko: "광주(光州)의 첫 글자 광(光)은 ‘빛’을 뜻합니다. 여행 전에 알아 두면 좋은 세 가지를 소개합니다.",
  },
  factHistoryTitle: { en: "History", ko: "역사" },
  factHistoryText: {
    en: "In May 1980, the people of Gwangju rose up against military rule. In 2011, UNESCO added the records of the May 18 Democratic Uprising to its Memory of the World Register.",
    ko: "1980년 5월, 광주 시민들은 군사 정권에 맞서 일어섰습니다. 5·18민주화운동 기록물은 2011년 유네스코 세계기록유산에 올랐습니다.",
  },
  factArtTitle: { en: "Art", ko: "예술" },
  factArtText: {
    en: "The first Gwangju Biennale opened here in 1995. Gwangju has also been a UNESCO Creative City of Media Arts since 2014.",
    ko: "1995년 첫 광주비엔날레가 이곳에서 열렸습니다. 광주는 2014년부터 유네스코 미디어아트 창의도시이기도 합니다.",
  },
  factNatureTitle: { en: "Nature", ko: "자연" },
  factNatureText: {
    en: "Mudeungsan, the mountain beside the city, was formed by volcanic activity 87 to 85 million years ago. It became a UNESCO Global Geopark in 2018.",
    ko: "도시 곁의 무등산은 8,700만~8,500만 년 전 화산 활동으로 만들어졌습니다. 2018년 유네스코 세계지질공원이 되었습니다.",
  },

  // HOME: 추천 관광지
  placesTitle: { en: "Five places to start", ko: "먼저 가 볼 다섯 곳" },
  placesText: {
    en: "New to Gwangju? Begin with these.",
    ko: "광주가 처음이라면 이곳부터 시작해 보세요.",
  },
  photoSoon: { en: "Photo coming soon", ko: "사진 준비 중" },
  detailSoon: { en: "Full guide coming soon", ko: "상세 안내 준비 중" },
  detailLink: { en: "Read the guide", ko: "상세 안내 보기" },

  exploreLink: { en: "See what’s there", ko: "볼거리 보기" },

  // HOME: 소개 동영상
  filmTitle: { en: "Gwangju in 72 seconds", ko: "72초로 만나는 광주" },
  filmText: {
    en: "A short look at the places in this guide, with captions and quiet music.",
    ko: "이 사이트에서 소개하는 곳을 자막과 잔잔한 음악으로 만나 보세요.",
  },
  filmLabel: { en: "Video: Gwangju in 72 seconds", ko: "동영상: 72초로 만나는 광주" },

  // HOME: 여행 계획
  planTitle: { en: "Plan your day", ko: "하루 계획 세우기" },
  planText: {
    en: "Follow one of our three courses, or put together your own.",
    ko: "세 가지 코스 가운데 하나를 따라가거나 직접 짜 보세요.",
  },
  planHistory: {
    en: "Four places from May 1980, all close together. About 4 hours.",
    ko: "1980년 5월의 장소 네 곳. 모두 가까이 있습니다. 4시간쯤.",
  },
  planArt: {
    en: "Contemporary art, old alleys, and a garden that glows at night. About 6 hours.",
    ko: "현대 예술과 오래된 골목, 밤에 빛나는 정원. 6시간쯤.",
  },
  planNature: {
    en: "A forest walk to a mountain temple, then a rooftop garden. About 4 hours 30 minutes.",
    ko: "산속 절까지 걷는 숲길과 도심의 옥상정원. 4시간 30분쯤.",
  },
  planCourseLink: { en: "See the course", ko: "코스 보기" },
  planMapLink: { en: "Open the map", ko: "지도 보기" },
  planTipsLink: { en: "Read the travel tips", ko: "여행 정보 보기" },

  // EXPLORE
  exploreTitle: { en: "Explore Gwangju", ko: "광주 둘러보기" },
  explorePageTitle: { en: "Explore: Discover Gwangju", ko: "관광지: Discover Gwangju" },
  exploreText: {
    en: "Five places that tell the story of the city, from the square where citizens stood up for democracy to the mountain that overlooks it.",
    ko: "시민들이 민주주의를 지킨 광장부터 도시를 내려다보는 산까지, 광주를 보여 주는 다섯 곳입니다.",
  },
  exploreJump: { en: "Jump to a place", ko: "관광지 바로 가기" },
  highlightsTitle: { en: "What to see", ko: "꼭 볼 것" },
  addressTitle: { en: "Address", ko: "주소" },

  // 관광지 상세 페이지
  placePageTitle: { en: "Place guide: Discover Gwangju", ko: "관광지 상세 안내: Discover Gwangju" },
  backToExplore: { en: "All five places", ko: "관광지 5곳 모두 보기" },
  placeMissing: { en: "We can’t find that place", ko: "관광지를 찾을 수 없습니다" },
  pageJump: { en: "On this page", ko: "이 페이지의 내용" },
  shortTitle: { en: "30-second introduction", ko: "30초 영어 소개" },
  visitTitle: { en: "Plan your visit", ko: "관람 정보" },
  historyTitle: { en: "History", ko: "역사와 배경" },
  storyTitle: { en: "The full story", ko: "상세 영어 해설" },
  faqTitle: { en: "Questions and answers", ko: "자주 묻는 질문" },
  otherPlaces: { en: "More places in Gwangju", ko: "다른 관광지" },
  translationShow: { en: "Show Korean translation", ko: "한국어 번역 보기" },
  translationHide: { en: "Hide Korean translation", ko: "한국어 번역 숨기기" },

  // TRAVEL COURSE
  coursesPageTitle: { en: "Travel Course: Discover Gwangju", ko: "여행 코스: Discover Gwangju" },
  coursesTitle: { en: "Three ways to spend a day", ko: "하루를 보내는 세 가지 방법" },
  coursesText: {
    en: "Pick the one that suits you. The times are our suggestions, so slow down wherever you like.",
    ko: "마음에 드는 코스를 골라 보세요. 시간은 저희가 제안하는 것이니 마음에 드는 곳에서는 천천히 머무세요.",
  },
  coursesJump: { en: "Jump to a course", ko: "코스 바로 가기" },

  // MAP
  mapPageTitle: { en: "Map: Discover Gwangju", ko: "지도: Discover Gwangju" },
  mapTitle: { en: "Find your way", ko: "지도로 찾아가기" },
  mapText: {
    en: "Tap a number to see the place. For directions, open it in the map app you use.",
    ko: "번호를 누르면 관광지로 이동합니다. 길 찾기는 자주 쓰는 지도 앱에서 열어 보세요.",
  },
  mapDirections: { en: "Directions:", ko: "길 찾기:" },

  // TRAVEL TIPS
  tipsPageTitle: { en: "Travel Tips: Discover Gwangju", ko: "여행 정보: Discover Gwangju" },
  tipsTitle: { en: "Before you go", ko: "떠나기 전에" },
  tipsText: {
    en: "How to get here, how to get around, what to say, and what to eat.",
    ko: "오는 길과 시내 교통, 간단한 한국어, 꼭 먹어 볼 음식을 모았습니다.",
  },
  arriveTitle: { en: "Getting to Gwangju", ko: "광주에 오는 길" },
  aroundTitle: { en: "Getting around", ko: "시내 교통" },
  phrasesTitle: { en: "A little Korean", ko: "간단한 한국어" },
  phrasesText: {
    en: "Even one word makes people smile. Read the second line aloud.",
    ko: "한마디만 해도 반가워합니다. 둘째 줄은 소리 나는 대로 적은 것이니 따라 읽어 보세요.",
  },
  listen: { en: "Listen", ko: "듣기" },
  taxiTitle: { en: "Show this to a taxi driver", ko: "택시 기사에게 보여 주세요" },
  taxiText: { en: "Point to the place you want to go.", ko: "가고 싶은 곳을 손으로 가리키면 됩니다." },
  foodTitle: { en: "What to eat", ko: "꼭 먹어 볼 음식" },
  foodText: {
    en: "Gwangju is famous across Korea for its food. These seven dishes were chosen to represent the city.",
    ko: "광주는 맛의 고장으로 이름났습니다. 광주를 대표하는 일곱 가지 음식입니다.",
  },
  foodPhotoNote: {
    en: "The photos of rice balls, beef pancakes, and hanjeongsik show typical dishes, not particular restaurants in Gwangju.",
    ko: "주먹밥, 육전, 한정식 사진은 음식 예시이며 광주의 특정 식당 사진이 아닙니다.",
  },
  helpTitle: { en: "Good to know", ko: "알아 두면 좋은 것" },

  // 맨 아래
  sourcesTitle: { en: "Sources", ko: "출처" },
  sourcesChecked: { en: "Checked on", ko: "확인한 날짜" },
  photosTitle: { en: "Photos", ko: "사진" },
  photosFrom: { en: "Korea Tourism Organization, PhotoKorea", ko: "한국관광공사 포토코리아" },
  photosLicense: { en: "Korea Open Government License, Type 1", ko: "공공누리 제1유형 (출처표시)" },
  photosEdited: { en: "Photos are cropped to fit.", ko: "사진은 화면에 맞게 잘랐습니다." },
  photosNotSponsored: {
    en: "This site is not run or sponsored by the Korea Tourism Organization.",
    ko: "한국관광공사가 운영하거나 후원하는 사이트가 아닙니다.",
  },
  photosEditedHome: {
    en: "Photos are cropped to fit. The temple photo is also brightened.",
    ko: "사진은 화면에 맞게 잘랐고, 증심사 사진은 밝기를 조정했습니다.",
  },
};

/*
  메뉴 목록
  - 페이지를 완성하면 ready 를 false 에서 true 로 바꿉니다.
    그러면 "준비 중" 표시가 사라지고 눌러서 들어갈 수 있게 됩니다.
*/
const MENU = [
  { id: "home", href: "index.html", ready: true, label: { en: "Home", ko: "홈" } },
  { id: "explore", href: "explore.html", ready: true, label: { en: "Explore", ko: "관광지" } },
  { id: "courses", href: "courses.html", ready: true, label: { en: "Travel Course", ko: "여행 코스" } },
  { id: "map", href: "map.html", ready: true, label: { en: "Map", ko: "지도" } },
  { id: "tips", href: "tips.html", ready: true, label: { en: "Travel Tips", ko: "여행 정보" } },
];

// 관광지 주제: 이름, 연꽃 무늬, 색
const THEMES = {
  history: { label: { en: "History", ko: "역사" }, icon: "images/lotus-red.svg", color: "#b9301c" },
  art: { label: { en: "Art & Culture", ko: "예술과 문화" }, icon: "images/lotus-gold.svg", color: "#8f5a08" },
  nature: { label: { en: "Nature & Relaxation", ko: "자연과 휴식" }, icon: "images/lotus-green.svg", color: "#14513f" },
};
