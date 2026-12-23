/*
  무등산국립공원 상세 안내

  - 항목의 뜻은 data/guides/acc.js 맨 위 설명과 같습니다.
  - 버스 번호는 2026년 10월 31일 광주 시내버스 개편 뒤의 새 번호입니다.
  - 탐방로 통제(faq)는 2027년 4월 1일까지로 안내되어 있습니다. 그 뒤에는 이 항목을 고쳐 주세요.
*/

GUIDES.mudeungsan = {
  photoCaption: {
    en: "Silver grass on Mudeungsan in autumn",
    ko: "가을 억새가 핀 무등산",
  },

  // 30초 소개 영상. 자막은 바로 아래 short 의 글과 같습니다. (글을 고치면 영상 자막과 달라집니다)
  film: {
    src: "video/intro-mudeungsan.mp4",
    poster: "images/intro-mudeungsan.jpg",
    photos: [
      { by: "배근한", taken: "2024-09" },
      { by: "박성근", taken: "2011-11" },
      { by: "이창훈", taken: "2026-09" },
    ],
  },

  short: [
    {
      en: "This is Mudeungsan, the mountain that looks over Gwangju. Its slopes are gentle, so people of all ages come here to hike.",
      ko: "광주를 내려다보는 산, 무등산이에요. 산비탈이 완만해서 남녀노소 누구나 걸으러 와요.",
    },
    {
      en: "Near the top, tall stone columns stand side by side like a folding screen. They formed when hot volcanic rock slowly cooled, about 85 million years ago.",
      ko: "꼭대기 가까이에는 높은 돌기둥이 병풍처럼 늘어서 있어요. 8,500만 년 전쯤 뜨거운 화산암이 천천히 식으면서 생긴 거예요.",
    },
    {
      en: "You don’t have to climb that far. The forest road to Jeungsimsa Temple is a lovely walk, too.",
      ko: "거기까지 오르지 않아도 괜찮아요. 증심사까지 가는 숲길도 참 좋아요.",
    },
  ],

  visit: [
    {
      name: { en: "Trail entry", ko: "입산 시간" },
      text: {
        en: "4 a.m. to 4 p.m. from December to February, 4 a.m. to 5 p.m. from March to November. After that, you cannot start up a trail.",
        ko: "12~2월 04:00~16:00, 3~11월 04:00~17:00. 이 시간이 지나면 탐방로에 들어갈 수 없습니다.",
      },
    },
    {
      name: { en: "Admission", ko: "입장료" },
      text: { en: "Free", ko: "무료" },
    },
    {
      name: { en: "Bus", ko: "버스" },
      text: {
        en: "Bus 09 to the Mudeungsan National Park (Jeungsimsa) stop. It runs every 10 to 20 minutes.",
        ko: "09번을 타고 무등산국립공원(증심사)에서 내립니다. 10~20분마다 다닙니다.",
      },
    },
    {
      name: { en: "Park office", ko: "공원사무소" },
      text: { en: "062-227-1187", ko: "062-227-1187" },
    },
  ],
  website: {
    text: { en: "Check trail closures (Korean)", ko: "탐방로 통제 정보 확인하기" },
    url: {
      en: "https://www.knps.or.kr/front/portal/safe/acsCtrDtl.do?menuNo=8000340&parkId=122000",
      ko: "https://www.knps.or.kr/front/portal/safe/acsCtrDtl.do?menuNo=8000340&parkId=122000",
    },
  },

  history: {
    text: {
      en: "For the people of Gwangju, Mudeungsan is more than a place to hike. It has a temple that goes back more than a thousand years, and rock formations recognized by UNESCO.",
      ko: "광주 사람들에게 무등산은 단순한 등산 장소가 아닙니다. 천 년이 넘는 역사를 지닌 절이 있고, 유네스코가 인정한 바위 지형이 있습니다.",
    },
    events: [
      {
        year: "85 million years ago",
        yearKo: "8,500만 년 전",
        text: {
          en: "A volcano erupts. As the thick, hot rock cools and shrinks, it cracks into tall columns.",
          ko: "화산이 터집니다. 두껍게 쌓인 뜨거운 암석이 식고 줄어들면서 기둥 모양으로 갈라집니다.",
        },
      },
      {
        year: "860",
        text: {
          en: "According to records, the monk Doyun founds Jeungsimsa Temple.",
          ko: "기록에 따르면 철감선사 도윤이 증심사를 세웁니다.",
        },
      },
      {
        year: "1950s",
        yearKo: "1950년대",
        text: {
          en: "Most of Jeungsimsa burns down during the Korean War, but Obaekjeon Hall survives. Rebuilding begins in 1970.",
          ko: "한국전쟁으로 증심사 건물 대부분이 불타지만 오백전은 남습니다. 1970년부터 다시 짓기 시작합니다.",
        },
      },
      {
        year: "2005",
        text: {
          en: "The stone columns of Seoseokdae and Ipseokdae become a Natural Monument.",
          ko: "서석대와 입석대의 주상절리가 천연기념물이 됩니다.",
        },
      },
      {
        year: "2013",
        text: { en: "Mudeungsan becomes a national park.", ko: "무등산이 국립공원이 됩니다." },
      },
      {
        year: "2018",
        text: {
          en: "The Mudeungsan area becomes a UNESCO Global Geopark.",
          ko: "무등산권이 유네스코 세계지질공원이 됩니다.",
        },
      },
    ],
  },

  story: [
    {
      en: "Good morning! Do you have your water and a warm layer? Today we’re going up Mudeungsan, the mountain you can see from almost anywhere in Gwangju.",
      ko: "안녕하세요! 물이랑 따뜻한 겉옷은 챙기셨나요? 오늘은 광주 어디서나 보이는 산, 무등산에 올라가요.",
    },
    {
      en: "We’ll start with this forest road. Listen for a moment. You can hear the stream, and maybe a temple bell. Jeungsimsa Temple is just ahead. Records say it was founded in the year 860. Most of it burned down during the Korean War, so many of the halls you see were rebuilt after 1970.",
      ko: "이 숲길에서 시작할게요. 잠깐 귀를 기울여 보세요. 물 흐르는 소리가 들리고, 어쩌면 절의 종소리도 들릴 거예요. 바로 앞에 증심사가 있어요. 기록에는 860년에 세워졌다고 해요. 한국전쟁 때 대부분 불타서, 지금 보이는 건물은 1970년 이후에 다시 지은 것이 많아요.",
    },
    {
      en: "Now, here’s the part I love to explain. Near the top, you’ll see giant stone columns. Some people think they were carved by hand. They weren’t! About 85 million years ago, a volcano erupted here. The hot rock cooled slowly, and as it cooled, it shrank and cracked into columns, a bit like mud drying in the sun.",
      ko: "이제 제가 꼭 들려 드리고 싶은 이야기예요. 꼭대기 가까이에 거대한 돌기둥이 있어요. 사람이 깎은 거라고 생각하는 분도 있지만, 아니에요! 8,500만 년 전쯤 이곳에서 화산이 터졌어요. 뜨거운 암석이 천천히 식으면서 줄어들었고, 햇볕에 마르는 진흙처럼 갈라져 기둥이 됐어요.",
    },
    {
      en: "At Seoseokdae, more than 200 columns stand in a row like a folding screen. They’re about 30 meters high. On a clear day, you can turn around and see the whole city below you.",
      ko: "서석대에는 200개가 넘는 기둥이 병풍처럼 늘어서 있어요. 높이가 30미터쯤 돼요. 맑은 날 뒤를 돌아보면 도시 전체가 한눈에 들어와요.",
    },
    {
      en: "Every season is different here. Azaleas bloom in spring, silver grass covers the ridges in autumn, and in winter the branches turn white with ice.",
      ko: "이곳은 계절마다 달라요. 봄에는 철쭉이 피고, 가을에는 능선이 억새로 덮이고, 겨울에는 나뭇가지에 하얗게 얼음꽃이 펴요.",
    },
    {
      en: "Don’t worry about reaching the top. Go as far as you like, take a deep breath, and enjoy the view. Then we’ll come down and have a bowl of barley rice. That’s what people here do after a hike!",
      ko: "꼭 정상까지 가지 않아도 돼요. 가고 싶은 만큼 걷고, 숨을 깊이 들이쉬면서 경치를 즐겨 보세요. 그리고 내려와서 보리밥 한 그릇 먹어요. 여기 사람들은 산에 다녀오면 그렇게 하거든요!",
    },
  ],

  sights: [
    {
      name: { en: "Jeungsimsa Temple", ko: "증심사" },
      text: {
        en: "A Buddhist temple about 1.6 km up a forest road from the bus stop. Its oldest hall, Obaekjeon, survived the Korean War and holds 500 statues of Buddha and his disciples.",
        ko: "버스 정류장에서 숲길로 1.6km쯤 올라가면 나오는 절입니다. 한국전쟁 때 불타지 않은 가장 오래된 건물 오백전에 부처와 제자들의 상 500구가 있습니다.",
      },
      photo: {
        src: "images/mudeungsan-jeungsimsa.jpg",
        alt: {
          en: "A small stone pagoda beside the painted wooden halls of Jeungsimsa Temple",
          ko: "단청을 칠한 증심사 전각 옆에 선 삼층석탑",
        },
        by: "이창훈",
        taken: "2026-09",
        photoId: "0mrpQ4",
      },
    },
    {
      name: { en: "Seoseokdae and Ipseokdae", ko: "서석대와 입석대" },
      text: {
        en: "Two cliffs of stone columns near the top, at about 1,050 and 950 meters. Seoseokdae has more than 200 columns.",
        ko: "꼭대기 가까이, 해발 1,050m와 950m쯤에 있는 돌기둥 절벽입니다. 서석대에는 기둥이 200개가 넘습니다.",
      },
      photo: {
        src: "images/mudeungsan-columns.jpg",
        alt: {
          en: "A long cliff of dark stone columns rising from the forest near the top of Mudeungsan",
          ko: "무등산 꼭대기 가까이 숲 위로 솟은 긴 돌기둥 절벽",
        },
        by: "배근한",
        taken: "2024-09",
        photoId: "OaAAq2",
      },
    },
    {
      name: { en: "Jangbuljae Pass", ko: "장불재" },
      text: {
        en: "An open, grassy pass where hikers rest before the climb to the columns. Silver grass grows all around it in autumn.",
        ko: "주상절리로 오르기 전에 쉬어 가는 넓은 고개입니다. 가을이면 둘레에 억새가 핍니다.",
      },
      photo: {
        src: "images/mudeungsan-jangbuljae.jpg",
        alt: {
          en: "A stone marker reading Jangbuljae on a grassy pass, with a ridge behind it",
          ko: "억새밭에 세운 장불재 표지석과 뒤로 보이는 능선",
        },
        by: "배근한",
        taken: "2024-09",
        photoId: "q8Ke5o",
      },
    },
    {
      name: { en: "Gyubongam Hermitage", ko: "규봉암" },
      text: {
        en: "A small temple in front of about 100 stone columns, on the far side of the mountain. It takes a long hike to get here.",
        ko: "돌기둥 100여 개를 병풍처럼 두른 작은 절입니다. 산 반대편에 있어서 오래 걸어야 합니다.",
      },
      photo: {
        src: "images/mudeungsan-gyubongam.jpg",
        alt: {
          en: "The painted hall of Gyubongam Hermitage in front of tall stone columns",
          ko: "높이 솟은 돌기둥 앞에 자리한 규봉암 전각",
        },
        by: "배근한",
        taken: "2024-09",
        photoId: "BwMI8L",
      },
    },
  ],

  faq: [
    {
      q: { en: "How do I get there from downtown?", ko: "시내에서 어떻게 가나요?" },
      a: {
        en: "Take Bus 09 near Culture Complex Station (문화전당역) and ride to the last stop, Mudeungsan National Park (Jeungsimsa). For the Wonhyosa Temple side, take Bus 1187, which runs every 33 to 39 minutes. Bus numbers changed on October 31, 2026, so older guides may be wrong.",
        ko: "문화전당역 근처에서 09번을 타고 종점인 무등산국립공원(증심사)에서 내립니다. 원효사 쪽은 1187번이고 33~39분마다 다닙니다. 2026년 10월 31일에 버스 번호가 바뀌어서 예전 안내와 다를 수 있습니다.",
      },
      link: {
        text: { en: "Gwangju bus routes (Korean)", ko: "광주 버스 노선 검색" },
        url: { en: "https://bus.jeonnam-gwangju.go.kr/busmap/lineSearch", ko: "https://bus.jeonnam-gwangju.go.kr/busmap/lineSearch" },
      },
    },
    {
      q: { en: "Is there a short hike for beginners?", ko: "초보자가 걸을 만한 짧은 길이 있나요?" },
      a: {
        en: "Walk to Jeungsimsa Temple and back, about 3 km in total. If you want more, the Dangsan Tree Course goes on to Jungmeorijae Pass. The park lists it as 4 km and 1 hour 35 minutes, at medium difficulty.",
        ko: "증심사까지 다녀오면 왕복 3km쯤입니다. 더 걷고 싶다면 중머리재까지 가는 당산나무 코스가 있습니다. 국립공원 안내로는 4km, 1시간 35분, 난이도 중입니다.",
      },
    },
    {
      q: { en: "How long does it take to see the stone columns?", ko: "주상절리를 보려면 얼마나 걸리나요?" },
      a: {
        en: "The park’s course from the Jeungsimsa entrance to Seoseokdae is 6.8 km and takes about 3 hours 30 minutes at medium difficulty. Add time for the way down, and start in the morning.",
        ko: "증심사 입구에서 서석대까지 가는 코스는 6.8km, 3시간 30분쯤이고 난이도는 중입니다. 내려오는 시간도 더해야 하니 아침에 출발하세요.",
      },
      link: {
        text: { en: "Official trail list (Korean)", ko: "국립공원 탐방 코스 보기" },
        url: {
          en: "https://www.knps.or.kr/front/portal/visit/visitCourseSubMain.do?parkId=122000&parkNavGb=guide&menuNo=7020090",
          ko: "https://www.knps.or.kr/front/portal/visit/visitCourseSubMain.do?parkId=122000&parkNavGb=guide&menuNo=7020090",
        },
      },
    },
    {
      q: { en: "Are any trails closed now?", ko: "지금 막힌 탐방로가 있나요?" },
      a: {
        en: "Yes. Three trails to Wonhyo Square, on the Wonhyosa side, are closed for repairs until April 1, 2027. They start at Eoksae Pyeongjeon, Pungamjeong Pavilion, and the old ironworks site.",
        ko: "네. 정비 공사로 2027년 4월 1일까지 원효사 쪽 세 구간이 막혀 있습니다. 억새평전, 풍암정, 제철유적지에서 원효광장으로 가는 길입니다.",
      },
      link: {
        text: { en: "Closure notice (Korean)", ko: "통제 구간 안내 보기" },
        url: {
          en: "https://www.knps.or.kr/front/portal/safe/acsCtrDtl.do?menuNo=8000340&parkId=122000",
          ko: "https://www.knps.or.kr/front/portal/safe/acsCtrDtl.do?menuNo=8000340&parkId=122000",
        },
      },
    },
    {
      q: { en: "What should I bring in winter?", ko: "겨울에는 무엇을 챙겨야 하나요?" },
      a: {
        en: "Warm layers, gloves, water, and ice cleats for your shoes. It snows on the mountain, and trails may close in bad weather, so check before you go.",
        ko: "따뜻한 옷과 장갑, 물, 신발에 끼우는 아이젠을 챙기세요. 산에는 눈이 오고, 날씨가 나쁘면 탐방로가 막힐 수 있으니 미리 확인하세요.",
      },
    },
    {
      q: { en: "What do people eat after a hike?", ko: "산에 다녀와서 무엇을 먹나요?" },
      a: {
        en: "Barley rice (보리밥) with seasonal greens, mixed with red pepper paste and sesame oil. There is a whole street of barley rice restaurants on Jiho-ro, near the mountain.",
        ko: "제철 나물을 넣고 고추장과 참기름에 비벼 먹는 보리밥입니다. 산 가까운 지호로에 보리밥거리가 있습니다.",
      },
    },
  ],

  sources: [
    ["Mudeungsan Geopark: Seoseokdae", "무등산권 지질공원: 서석대", "https://geopark.gwangju.go.kr/gallery.do?S=S02&M=020100000000&b_code=0000000009&v_type=SK3&b_list=16&mod=view&list_no=31&nPage=1"],
    ["Mudeungsan Geopark: Ipseokdae", "무등산권 지질공원: 입석대", "https://geopark.gwangju.go.kr/gallery.do?S=S02&M=020100000000&b_code=0000000009&v_type=SK3&b_list=16&mod=view&list_no=30&nPage=1"],
    ["UNESCO: Mudeungsan Global Geopark", "유네스코: 무등산권 세계지질공원", "https://www.unesco.org/en/iggp/mudeungsan-unesco-global-geopark"],
    ["Korea Heritage Service: Mudeungsan rock columns (Korean)", "국가유산포털: 무등산 주상절리대", "https://heritage.go.kr/heri/cul/culSelectDetail.do?ccbaKdcd=16&ccbaAsno=04650000&ccbaCtcd=24&pageNo=1_1_1_1"],
    ["Korea Heritage Service: Gyubong columns (Korean)", "국가유산포털: 무등산 규봉 주상절리와 지공너덜", "https://www.heritage.go.kr/heri/cul/culSelectDetail.do?ccbaKdcd=15&ccbaAsno=01140000&ccbaCtcd=36&pageNo=1_1_1_0"],
    ["Korea Heritage Service: Jeungsimsa Temple (Korean)", "국가유산포털: 증심사", "https://www.heritage.go.kr/heri/cul/culSelectDetail.do?ccbaKdcd=31&ccbaAsno=00010000&ccbaCtcd=24&pageNo=1_1_1_0"],
    ["Jeungsimsa Temple: Obaekjeon Hall (Korean)", "증심사: 오백전 이야기", "https://jeungsimsa.org/26-10-%EC%98%A4%EB%B0%B1%EC%A0%84-%EC%96%BC%EB%A7%88%EB%82%98-%EC%95%8C%EA%B3%A0-%EC%9E%88%EB%8B%88/"],
    ["VisitKorea: Mudeungsan National Park", "한국관광공사: 무등산국립공원", "https://english.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=111555"],
    ["Korea National Park Service: trails (Korean)", "국립공원공단: 무등산 탐방 코스", "https://www.knps.or.kr/front/portal/visit/visitCourseSubMain.do?parkId=122000&parkNavGb=guide&menuNo=7020090"],
    ["Korea National Park Service: trail entry hours (Korean)", "국립공원공단: 입산시간지정제", "https://www.knps.or.kr/portal/main/contents.do?menuNo=8000198&parkId=122000"],
    ["Korea National Park Service: trail closures (Korean)", "국립공원공단: 무등산 통제 정보", "https://www.knps.or.kr/front/portal/safe/acsCtrDtl.do?menuNo=8000340&parkId=122000"],
    ["Gwangju bus information (Korean)", "전남광주통합특별시 버스운행정보", "https://bus.jeonnam-gwangju.go.kr/busmap/lineSearch"],
    ["Omae Gwangju: Taste of Gwangju", "오매광주: 광주의 맛", "https://tour.gwangju.go.kr/omae/en/sub.html?PID=0203"],
  ].map(([en, ko, url]) => ({ title: { en, ko }, url, checked: "2026-12-22" })),
};
