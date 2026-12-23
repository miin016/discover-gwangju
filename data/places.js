/*
  관광지 5곳의 정보

  - summary : 카드에 나오는 짧은 설명
  - guideReady : 상세 안내(data/guides 폴더)를 다 쓰면 true 로 적습니다. 그러면 상세 페이지로 연결됩니다.
  - theme   : 주제. history(역사), art(예술과 문화), nature(자연과 휴식) 가운데 하나
  - photo   : 큰 사진. 모두 한국관광공사 포토코리아의 공공누리 제1유형 사진입니다.
              src 파일 위치, alt 사진 설명, by 촬영자, taken 촬영 연월, photoId 포토코리아 사진 번호
              (사진이 없으면 photo: null 로 적으면 색 배경이 나옵니다)
  - photo2  : EXPLORE 화면에 나오는 두 번째 사진 (없으면 null)
  - address : 주소
  - highlights : 꼭 볼 것 3가지
  - sources : 설명의 근거가 된 공식 자료와 확인한 날짜
*/

const PLACES = [
  {
    id: "may18-square",
    guideReady: true,
    theme: "history",
    color: "#3d4a63",
    name: { en: "May 18 Democracy Square", ko: "5·18민주광장" },
    summary: {
      en: "The square in front of the former South Jeolla Provincial Office. In May 1980, citizens held rallies here around the fountain.",
      ko: "옛 전남도청 앞 광장입니다. 1980년 5월, 시민들이 이곳 분수대에 모여 집회를 열었습니다.",
    },
    photo: {
      src: "images/may18-square.jpg",
      alt: {
        en: "The square at night, with its lit fountain in front of the white former Provincial Office",
        ko: "밤의 5·18민주광장. 불 켜진 분수대 뒤로 하얀 옛 전남도청이 보인다",
      },
      by: "이창훈",
      taken: "2026-07",
      photoId: "QeQSqX",
    },
    photo2: {
      src: "images/may18-square-2.jpg",
      alt: {
        en: "The white civil service hall of the former South Jeolla Provincial Office, beside the square",
        ko: "광장 옆 옛 전남도청의 하얀 민원봉사실 건물",
      },
      by: "이창훈",
      taken: "2026-07",
      photoId: "ijv0Bx",
    },
    address: {
      en: "38 Munhwajeondang-ro, Dong-gu, Jeonnam-Gwangju Special Metropolitan City",
      ko: "전남광주통합특별시 동구 문화전당로 38",
    },
    highlights: [
      {
        name: { en: "The fountain", ko: "분수대" },
        text: {
          en: "Citizens used it as a speaker’s platform for their rallies in May 1980.",
          ko: "1980년 5월, 시민들이 연단으로 삼아 집회를 연 곳입니다.",
        },
      },
      {
        name: { en: "Former South Jeolla Provincial Office", ko: "옛 전남도청" },
        text: {
          en: "Citizens resisted here until the army retook the building on May 27, 1980. It reopened to the public in May 2026.",
          ko: "1980년 5월 27일 계엄군이 진압할 때까지 시민들이 마지막으로 저항한 곳입니다. 2026년 5월 다시 문을 열었습니다.",
        },
      },
      {
        name: { en: "Sangmugwan", ko: "상무관" },
        text: {
          en: "The hall where the bodies of victims were laid during the uprising.",
          ko: "5·18민주화운동 당시 희생자들의 주검을 임시로 모셨던 곳입니다.",
        },
      },
    ],
    sources: [
      {
        title: { en: "May 18 Democratic Uprising Archives", ko: "5·18민주화운동기록관" },
        url: "https://www.518archives.go.kr/dcma/DcmaPageLink.do?link=1040000&baseMenuNo=1000000",
        checked: "2026-12-22",
      },
      {
        title: { en: "Asia Culture Center: Opening Hours (former Provincial Office)", ko: "국립아시아문화전당: 관람 안내(옛 전남도청)" },
        url: "https://www.acc.go.kr/en/contents.do?PID=090202",
        checked: "2026-12-22",
      },
      {
        title: { en: "VisitKorea: May 18 Democracy Square (Korean)", ko: "한국관광공사: 5·18 민주광장" },
        url: "https://korean.visitkorea.or.kr/detail/ms_detail.do?cotid=d3479d25-c09f-4ed6-9085-8f3afb72051a",
        checked: "2026-12-22",
      },
    ],
  },
  {
    id: "acc",
    guideReady: true,
    theme: "art",
    color: "#27497f",
    name: { en: "Asia Culture Center", ko: "국립아시아문화전당" },
    summary: {
      en: "An international arts center that opened in 2015, with exhibitions, performances, and festivals from across Asia all year.",
      ko: "2015년에 문을 연 국제 문화예술 기관입니다. 아시아의 전시와 공연, 축제가 일 년 내내 열립니다.",
    },
    photo: {
      src: "images/acc.jpg",
      alt: {
        en: "A long glass-roofed hall inside the Asia Culture Center, lined with bamboo",
        ko: "유리 천장 아래 대나무가 줄지어 선 국립아시아문화전당의 긴 복도",
      },
      by: "이창훈",
      taken: "2026-07",
      photoId: "sqsORE",
    },
    photo2: {
      src: "images/acc-2.jpg",
      alt: {
        en: "Two people walking between glowing glass light wells at night",
        ko: "밤에 빛나는 유리 채광정 사이를 걷는 두 사람",
      },
      by: "이창훈",
      taken: "2026-07",
      photoId: "MbhQVl",
    },
    address: {
      en: "38 Munhwajeondang-ro, Dong-gu, Jeonnam-Gwangju Special Metropolitan City",
      ko: "전남광주통합특별시 동구 문화전당로 38",
    },
    highlights: [
      {
        name: { en: "Asia Culture Museum", ko: "아시아문화박물관" },
        text: {
          en: "Permanent exhibitions on Asian culture, with free admission.",
          ko: "아시아 문화를 다루는 상설 전시를 무료로 볼 수 있습니다.",
        },
      },
      {
        name: { en: "A building below ground", ko: "땅 아래의 건물" },
        text: {
          en: "The center goes four levels underground. The design team included Kyu Sung Woo Architects.",
          ko: "지하 4층까지 내려가는 건물로, 우규승건축사사무소가 설계에 참여했습니다.",
        },
      },
      {
        name: { en: "Lights after dark", ko: "밤의 조명" },
        text: {
          en: "The glass light wells in the garden glow at night. Outdoor areas stay open until 10 p.m.",
          ko: "밤이면 정원의 유리 채광정이 빛납니다. 야외 공간은 밤 10시까지 열려 있습니다.",
        },
      },
    ],
    sources: [
      {
        title: { en: "Asia Culture Center: About the Center", ko: "국립아시아문화전당 소개" },
        url: "https://www.acc.go.kr/en/contents.do?PID=0701",
        checked: "2026-12-22",
      },
      {
        title: { en: "Asia Culture Center: About the Facilities", ko: "국립아시아문화전당: 시설 소개" },
        url: "https://www.acc.go.kr/en/contents.do?PID=0704",
        checked: "2026-12-22",
      },
      {
        title: { en: "Asia Culture Center: Opening Hours", ko: "국립아시아문화전당: 관람 안내" },
        url: "https://www.acc.go.kr/en/contents.do?PID=090202",
        checked: "2026-12-22",
      },
    ],
  },
  {
    id: "yangnim",
    guideReady: true,
    theme: "history",
    color: "#8a5f47",
    name: { en: "Yangnim Historic Culture Village", ko: "양림역사문화마을" },
    summary: {
      en: "A neighborhood where the homes of early Christian missionaries stand among traditional Korean houses, called hanok.",
      ko: "초기 기독교 선교사들의 집과 전통 한옥이 함께 남아 있는 동네입니다.",
    },
    photo: {
      src: "images/yangnim.jpg",
      alt: {
        en: "The gray brick house of an early missionary, surrounded by autumn trees",
        ko: "단풍나무에 둘러싸인 회색 벽돌의 우일선 선교사 사택",
      },
      by: "송재근",
      taken: "2021-11",
      photoId: "BlaW4l",
    },
    photo2: {
      src: "images/yangnim-2.jpg",
      alt: {
        en: "An alley in Penguin Village with bright yellow, red, and green walls hung with old objects",
        ko: "노랑, 빨강, 초록 벽에 옛 물건을 걸어 둔 펭귄마을 골목",
      },
      by: "김찬영",
      taken: "2025-07",
      photoId: "odkmv3",
    },
    address: {
      en: "Yangnim-dong, Nam-gu, Jeonnam-Gwangju Special Metropolitan City",
      ko: "전남광주통합특별시 남구 양림동",
    },
    highlights: [
      {
        name: { en: "Missionary Wilson’s House", ko: "우일선 선교사 사택" },
        text: {
          en: "A two-story gray brick house, thought to be the oldest Western-style house in Gwangju.",
          ko: "회색 벽돌로 지은 2층집으로, 광주에서 가장 오래된 서양식 주택으로 알려져 있습니다.",
        },
      },
      {
        name: { en: "Owen Memorial Hall", ko: "오웬기념각" },
        text: {
          en: "Built in memory of the missionary Clement Owen, and still used for cultural events.",
          ko: "선교사 클레멘트 오웬을 기리는 건물로, 지금도 문화 행사가 열립니다.",
        },
      },
      {
        name: { en: "Penguin Village Craft Street", ko: "펭귄마을 공예거리" },
        text: {
          en: "A narrow alley decorated with everyday objects from the 1970s and 80s, with small craft workshops.",
          ko: "1970~80년대 생활용품으로 꾸민 좁은 골목으로, 작은 공방들이 모여 있습니다.",
        },
      },
    ],
    sources: [
      {
        title: { en: "VisitKorea: Yangnim History & Culture Village", ko: "한국관광공사: 양림역사문화마을" },
        url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=62903&menuSn=351",
        checked: "2026-12-22",
      },
      {
        title: { en: "Gwangju Tourism: Missionary Wilson’s House", ko: "광주관광: 우일선 선교사 사택" },
        url: "https://tour.gwangju.go.kr/eng/tour/info/history/001.cs?act=view&infoId=97&category=001&pageIndex=1",
        checked: "2026-12-22",
      },
      {
        title: { en: "VisitKorea: Owen Memorial Hall", ko: "한국관광공사: 오웬기념각" },
        url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=215847",
        checked: "2026-12-22",
      },
      {
        title: { en: "VisitKorea: Penguin Village Craft Street", ko: "한국관광공사: 펭귄마을공예거리" },
        url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=14850",
        checked: "2026-12-22",
      },
    ],
  },
  {
    id: "mudeungsan",
    guideReady: true,
    theme: "nature",
    color: "#4d6a58",
    name: { en: "Mudeungsan National Park", ko: "무등산국립공원" },
    summary: {
      en: "A forested mountain overlooking the city, known for tall columns of volcanic rock.",
      ko: "도시를 내려다보는 숲이 우거진 산으로, 화산암이 기둥처럼 솟은 주상절리로 유명합니다.",
    },
    photo: {
      src: "images/mudeungsan.jpg",
      alt: {
        en: "A wooden path through golden grass toward a rocky peak of Mudeungsan",
        ko: "금빛 억새 사이로 무등산 바위 봉우리를 향해 난 나무 길",
      },
      by: "박성근",
      taken: "2011-11",
      photoId: "8peCaa",
    },
    photo2: {
      src: "images/mudeungsan-2.jpg",
      alt: {
        en: "The main hall of Jeungsimsa Temple, with painted beams under a tiled roof",
        ko: "기와지붕 아래 단청이 고운 증심사 대웅전",
      },
      by: "이창훈",
      taken: "2026-09",
      photoId: "37PgJD",
    },
    address: {
      en: "5 Dongsan-gil 7beon-gil, Dong-gu, Jeonnam-Gwangju Special Metropolitan City",
      ko: "전남광주통합특별시 동구 동산길7번길 5",
    },
    highlights: [
      {
        name: { en: "Seoseokdae and Ipseokdae", ko: "서석대와 입석대" },
        text: {
          en: "Tall stone columns formed by cooling lava and shaped by long weathering. They are a protected Natural Monument.",
          ko: "용암이 식으면서 생기고 오랜 풍화를 거친 돌기둥입니다. 천연기념물로 보호받고 있습니다.",
        },
      },
      {
        name: { en: "Jeungsimsa Temple", ko: "증심사" },
        text: {
          en: "A Buddhist temple at the foot of the mountain, with colorful painted halls.",
          ko: "산기슭에 있는 절로, 단청이 아름답습니다.",
        },
      },
      {
        name: { en: "Baengma Ridge", ko: "백마능선" },
        text: {
          en: "Known for its silver grass in autumn.",
          ko: "가을 억새로 유명합니다.",
        },
      },
    ],
    sources: [
      {
        title: { en: "UNESCO: Mudeungsan Global Geopark", ko: "유네스코: 무등산권 세계지질공원" },
        url: "https://www.unesco.org/en/iggp/mudeungsan-unesco-global-geopark",
        checked: "2026-12-22",
      },
      {
        title: { en: "Korea Heritage Service: Mudeungsan rock columns (Korean)", ko: "국가유산청: 무등산 주상절리대" },
        url: "https://heritage.go.kr/heri/cul/culSelectDetail.do?ccbaKdcd=16&ccbaAsno=04650000&ccbaCtcd=24&pageNo=1_1_1_1",
        checked: "2026-12-22",
      },
      {
        title: { en: "VisitKorea: Mudeungsan National Park", ko: "한국관광공사: 무등산국립공원" },
        url: "https://english.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=111555",
        checked: "2026-12-22",
      },
    ],
  },
  {
    id: "jeonil245",
    guideReady: true,
    theme: "history",
    color: "#5a5563",
    name: { en: "Jeonil Building 245", ko: "전일빌딩245" },
    summary: {
      en: "Bullet marks from helicopter fire in May 1980 are preserved inside this building. The rooftop looks out over the city and Mudeungsan.",
      ko: "1980년 5월 헬기 사격의 탄흔을 보존하고 있는 건물입니다. 옥상에서는 도심과 무등산이 보입니다.",
    },
    photo: {
      src: "images/jeonil245.jpg",
      alt: {
        en: "The white Jeonil Building 245, seen from May 18 Democracy Square",
        ko: "5·18민주광장에서 바라본 하얀 전일빌딩245",
      },
      by: "이창훈",
      taken: "2026-07",
      photoId: "hVLyKd",
    },
    photo2: null,
    address: {
      en: "245 Geumnam-ro, Dong-gu, Jeonnam-Gwangju Special Metropolitan City",
      ko: "전남광주통합특별시 동구 금남로 245",
    },
    highlights: [
      {
        name: { en: "Preserved bullet marks", ko: "보존된 탄흔" },
        text: {
          en: "On the 10th floor, the marks are kept as they were found. A glass walkway lets you see them up close.",
          ko: "10층에 탄흔을 원형 그대로 보존했습니다. 유리 바닥 길을 따라 가까이에서 볼 수 있습니다.",
        },
      },
      {
        name: { en: "19800518 exhibition", ko: "19800518 전시관" },
        text: {
          en: "The May 18 exhibition on the 9th and 10th floors.",
          ko: "9층과 10층에 있는 5·18 전시 공간입니다.",
        },
      },
      {
        name: { en: "Rooftop garden", ko: "옥상 정원" },
        text: {
          en: "A view of Mudeungsan, the Asia Culture Center, and May 18 Democracy Square.",
          ko: "무등산과 국립아시아문화전당, 5·18민주광장이 내려다보입니다.",
        },
      },
    ],
    sources: [
      {
        title: { en: "Jeonil Building 245 (Korean)", ko: "전일빌딩245 소개" },
        url: "https://www.gwangju.go.kr/jeonil/contentsView.do?pageId=jeonil2",
        checked: "2026-12-22",
      },
      {
        title: { en: "Jeonil Building 245: Floor guide (Korean)", ko: "전일빌딩245: 층별 주요시설" },
        url: "https://www.gwangju.go.kr/jeonil/contentsView.do?pageId=jeonil7",
        checked: "2026-12-22",
      },
    ],
  },
];

// HOME 첫 화면의 대표 사진
const HERO_PHOTO = {
  name: { en: "Jeungsimsa Temple", ko: "증심사" },
  by: "이창훈",
  taken: "2026-09",
  photoId: "reXS2Q",
};

// HOME 의 72초 소개 동영상에 쓴 사진의 촬영자와 촬영 시기
const FILM_PHOTOS = [
  { by: "이창훈", taken: "2026-09" },
  { by: "송재근", taken: "2021-11" },
  { by: "김찬영", taken: "2025-07" },
  { by: "김찬영", taken: "2026-06" },
  { by: "배근한", taken: "2024-09" },
  { by: "박성근", taken: "2011-11" },
];

// HOME 의 "광주 소개"에 쓴 자료
const HOME_SOURCES = [
  {
    title: { en: "UNESCO Memory of the World: May 18 archives", ko: "유네스코 세계기록유산: 5·18민주화운동 기록물" },
    url: "https://www.unesco.org/en/memory-world/human-rights-documentary-heritage-1980-archives-may-18th-democratic-uprising-against-military-regime",
    checked: "2026-12-22",
  },
  {
    title: { en: "Gwangju Biennale: the first edition, 1995", ko: "광주비엔날레: 1995년 제1회" },
    url: "https://www.gwangjubiennale.org/en/biennale/past/50.do",
    checked: "2026-12-22",
  },
  {
    title: { en: "UNESCO Creative Cities: Gwangju", ko: "유네스코 창의도시: 광주" },
    url: "https://www.unesco.org/en/creative-cities/gwangju",
    checked: "2026-12-22",
  },
  {
    title: { en: "Mudeungsan Geopark: history", ko: "무등산권 지질공원: 연혁" },
    url: "https://geopark.gwangju.go.kr/contents.do?S=S02&M=010204000000",
    checked: "2026-12-22",
  },
];

// 상세 안내 글이 담기는 곳 (data/guides 폴더의 파일들이 채웁니다)
const GUIDES = {};
