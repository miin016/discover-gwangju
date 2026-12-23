/*
  국립아시아문화전당(ACC) 상세 안내

  - short   : 30초 영어 소개 (영어와 한국어 번역이 한 쌍)
  - visit   : 관람 정보. 바뀔 수 있으니 가끔 공식 홈페이지와 비교해 주세요.
  - history : 역사와 배경
  - story   : 상세 영어 해설 (한 문단씩 영어와 한국어 번역이 한 쌍)
  - sights  : 볼거리
  - faq     : 자주 묻는 질문
  - sources : 근거가 된 공식 자료와 확인한 날짜
*/

GUIDES.acc = {
  photoCaption: {
    en: "The bamboo garden between the building and its outer wall",
    ko: "건물과 바깥 옹벽 사이에 만든 대나무 정원",
  },

  // 30초 소개 영상. 자막은 바로 아래 short 의 글과 같습니다. (글을 고치면 영상 자막과 달라집니다)
  film: {
    src: "video/intro-acc.mp4",
    poster: "images/intro-acc.jpg",
    photos: [
      { by: "이창훈", taken: "2026-07" },
      { by: "김찬영", taken: "2025-07" },
    ],
  },

  short: [
    {
      en: "Welcome to the Asia Culture Center, or ACC for short. It opened in 2015 as a place to create and share the arts and cultures of Asia.",
      ko: "국립아시아문화전당, 줄여서 ACC에 오신 걸 환영해요. 2015년에 문을 연 이곳은 아시아의 예술과 문화를 만들고 나누는 곳이에요.",
    },
    {
      en: "Much of the center lies below ground, under a wide rooftop garden. By day, glass light wells bring sunlight to the rooms below. After dark, they glow.",
      ko: "건물의 많은 부분이 땅 아래에 있고, 그 위로 넓은 옥상정원이 펼쳐져요. 낮에는 유리 채광정이 아래 공간까지 햇빛을 들여보내고, 밤에는 은은하게 빛나요.",
    },
    {
      en: "Come for an exhibition or a performance, or just take a walk.",
      ko: "전시나 공연을 보러 오셔도 좋고, 그냥 산책만 하셔도 좋아요.",
    },
  ],

  visit: [
    {
      name: { en: "Hours", ko: "운영 시간" },
      text: {
        en: "Indoor spaces: 10 a.m. to 6 p.m. On Wednesdays and Saturdays, ACC Archive & Research and ACC Creation stay open until 8 p.m. Outdoor areas: 6 a.m. to 10 p.m.",
        ko: "실내 10:00~18:00 (문화정보원과 문화창조원은 수·토요일 20:00까지), 야외 06:00~22:00",
      },
    },
    {
      name: { en: "Closed", ko: "휴관일" },
      text: { en: "Mondays and January 1", ko: "매주 월요일, 1월 1일" },
    },
    {
      name: { en: "Admission", ko: "입장료" },
      text: {
        en: "ACC Archive & Research, including the Asia Culture Museum, is free. Prices for exhibitions and performances vary.",
        ko: "아시아문화박물관이 있는 문화정보원은 무료입니다. 다른 전시와 공연은 프로그램마다 다릅니다.",
      },
    },
    {
      name: { en: "Metro", ko: "지하철" },
      text: { en: "Culture Complex Station (문화전당역), Exit 5 or 6", ko: "문화전당역 5번, 6번 출입구" },
    },
  ],
  website: {
    text: { en: "Check today’s hours on the ACC website", ko: "ACC 홈페이지에서 운영 시간 확인하기" },
    url: { en: "https://www.acc.go.kr/en/contents.do?PID=090202", ko: "https://www.acc.go.kr/main/contents.do?PID=060101" },
  },

  history: {
    text: {
      en: "The ACC stands in the city where the May 18 Democratic Uprising took place. It was founded to carry the uprising’s values of human rights and peace forward through art and cultural exchange.",
      ko: "ACC는 5·18민주화운동이 일어난 도시에 세워졌습니다. 5·18이 남긴 인권과 평화의 가치를 예술과 문화 교류로 이어 가자는 뜻에서 출발했습니다.",
    },
    events: [
      {
        year: "1980",
        text: {
          en: "During the May 18 Democratic Uprising, citizens make their last stand at the South Jeolla Provincial Office. The building is now part of the ACC.",
          ko: "5·18민주화운동 때 시민들이 전남도청에서 마지막까지 저항합니다. 이 건물은 지금 ACC의 일부입니다.",
        },
      },
      {
        year: "2007",
        text: {
          en: "The government completes its plan to make Gwangju a hub city of Asian culture.",
          ko: "광주를 아시아 문화의 중심도시로 만드는 정부 계획이 확정됩니다.",
        },
      },
      {
        year: "2008–2014",
        text: { en: "The center is built.", ko: "전당을 짓습니다." },
      },
      {
        year: "2015",
        text: { en: "The ACC opens on November 25.", ko: "11월 25일, ACC가 문을 엽니다." },
      },
      {
        year: "2026",
        text: {
          en: "In May, the restored former Provincial Office opens to the public.",
          ko: "5월, 복원을 마친 옛 전남도청이 시민에게 문을 엽니다.",
        },
      },
    ],
  },

  story: [
    {
      en: "Welcome to Gwangju! Today, I’d love to show you a really special place. It’s called the Asia Culture Center, or ACC for short.",
      ko: "광주에 오신 걸 환영해요! 오늘은 정말 특별한 곳을 보여 드리고 싶어요. 국립아시아문화전당, 줄여서 ACC라고 불러요.",
    },
    {
      en: "The ACC opened back in 2015, and it’s a hub for art and culture from all across Asia. You can check out exhibitions, catch live performances, and find programs just for kids. Artists come here to create brand-new works, too.",
      ko: "ACC는 2015년에 문을 열었고, 아시아 곳곳의 예술과 문화가 모이는 중심지예요. 전시를 둘러보고 공연도 볼 수 있고, 어린이를 위한 프로그램도 있어요. 예술가들이 이곳에서 새 작품을 만들기도 해요.",
    },
    {
      en: "Take a look around. You may be wondering where the building is. Much of it is right under your feet! The center goes down four levels, and there is a garden on its roof, so people can stroll over the top of it.",
      ko: "한번 둘러보세요. 건물이 어디 있는지 궁금하실 거예요. 많은 부분이 바로 발밑에 있답니다! 지하 4층까지 내려가고 지붕 위에는 정원이 있어서, 사람들이 그 위를 거닐 수 있어요.",
    },
    {
      en: "Kyu Sung Woo Architects designed the center with two Korean firms, and the idea behind it is called “the Forest of Light.” Do you see the glass boxes in the garden? They are light wells. During the day, they carry sunlight to the rooms below. At night, light glows up from inside.",
      ko: "우규승건축사사무소가 한국의 두 건축사사무소와 함께 설계했고, 설계 개념은 ‘빛의 숲’이에요. 정원에 있는 유리 상자가 보이시나요? 햇빛을 들이는 채광정이에요. 낮에는 아래 공간으로 햇빛을 보내고, 밤에는 안쪽에서 빛이 올라와요.",
    },
    {
      en: "Now, there’s one place here you really shouldn’t miss: the former South Jeolla Provincial Office. In May 1980, the people of Gwangju stood up for democracy, and the military responded with brutal violence. Citizens made their last stand here early in the morning of May 27, and many lost their lives. The building has been restored, so visitors can now learn their story.",
      ko: "그리고 여기서 꼭 보셔야 할 곳이 있어요. 바로 옛 전남도청이에요. 1980년 5월, 광주 시민들은 민주주의를 위해 일어섰고, 군은 잔인한 폭력으로 맞섰어요. 5월 27일 새벽, 시민들은 이곳에서 마지막까지 버텼고 많은 분이 목숨을 잃었어요. 지금은 건물이 복원되어, 찾아오는 사람들이 그 이야기를 배울 수 있어요.",
    },
    {
      en: "To me, the ACC is where history and art truly meet. I hope you get to feel both today. Ready to walk around?",
      ko: "저에게 ACC는 역사와 예술이 진짜로 만나는 곳이에요. 오늘 두 가지를 다 느껴 보시면 좋겠어요. 같이 걸어 볼까요?",
    },
  ],

  sights: [
    {
      name: { en: "Asia Culture Museum", ko: "아시아문화박물관" },
      text: {
        en: "Permanent and special exhibitions on the cultures of Asia, plus a library of books about the region. It is inside ACC Archive & Research.",
        ko: "아시아 문화를 다루는 상설 전시와 특별 전시가 열리고, 아시아 관련 책을 모은 도서관도 있습니다. 문화정보원 안에 있습니다.",
      },
      photo: {
        src: "images/acc-museum.jpg",
        alt: {
          en: "Large letters spelling Asia Culture Museum in front of a curved wall of windows",
          ko: "둥근 유리 벽 앞에 놓인 ASIA CULTURE MUSEUM 글자 조형물",
        },
        by: "김찬영",
        taken: "2025-07",
        photoId: "ssTxgO",
      },
    },
    {
      name: { en: "Rooftop garden", ko: "옥상정원" },
      text: {
        en: "A public garden on top of the center, designed with ideas from traditional Korean gardens and planted with native trees.",
        ko: "전당 지붕 위에 만든 공공 정원입니다. 한국 전통 정원에서 아이디어를 얻었고, 우리나라에서 자생하는 나무를 심었습니다.",
      },
      photo: {
        src: "images/acc-garden.jpg",
        alt: {
          en: "A stone path beside trees and hedges, with a large white sculpture of a hand",
          ko: "나무와 울타리 옆으로 난 돌길과 커다란 흰색 손 조각",
        },
        by: "이창훈",
        taken: "2026-07",
        photoId: "q8B38y",
      },
    },
    {
      name: { en: "Glass light wells", ko: "유리 채광정" },
      text: {
        en: "These glass boxes send daylight to the rooms below. Come back after sunset, when they light up the garden. Outdoor areas are open until 10 p.m.",
        ko: "낮에는 아래 공간으로 햇빛을 보내는 유리 상자입니다. 해가 지면 정원을 밝혀 줍니다. 야외 공간은 밤 10시까지 열려 있습니다.",
      },
      photo: {
        src: "images/acc-lights.jpg",
        alt: {
          en: "Two people walking between glowing glass light wells at night",
          ko: "밤에 빛나는 유리 채광정 사이를 걷는 두 사람",
        },
        by: "이창훈",
        taken: "2026-07",
        photoId: "MbhQVl",
      },
    },
    {
      name: { en: "Former South Jeolla Provincial Office", ko: "옛 전남도청" },
      text: {
        en: "Restored and opened to the public in May 2026. This is where citizens made their last stand on May 27, 1980.",
        ko: "복원을 마치고 2026년 5월 시민에게 문을 열었습니다. 1980년 5월 27일, 시민들이 마지막까지 저항한 곳입니다.",
      },
      photo: {
        src: "images/acc-office.jpg",
        alt: {
          en: "The white civil service hall, one of the former Provincial Office buildings",
          ko: "옛 전남도청 건물 가운데 하나인 하얀 민원봉사실",
        },
        by: "이창훈",
        taken: "2026-07",
        photoId: "ijv0Bx",
      },
    },
  ],

  faq: [
    {
      q: { en: "Are there tours in English?", ko: "영어 투어가 있나요?" },
      a: {
        en: "Yes, and they are free. Tours run Tuesday to Sunday at 10:30 a.m., 1 p.m., 2:30 p.m., and 4 p.m., and take about 50 minutes. For English, email the request form at least three days ahead. From December to February, tours stay indoors.",
        ko: "네, 무료입니다. 화~일요일 10:30, 13:00, 14:30, 16:00에 시작하고 약 50분 걸립니다. 영어 투어는 희망일 3일 전까지 신청서를 이메일로 보내야 합니다. 12월부터 2월까지는 실내만 돌아봅니다.",
      },
      link: {
        text: { en: "Tour details and request form", ko: "투어 안내와 신청서" },
        url: { en: "https://www.acc.go.kr/en/contents.do?PID=090201", ko: "https://www.acc.go.kr/main/contents.do?PID=060107" },
      },
    },
    {
      q: { en: "What exhibitions are on now?", ko: "지금 어떤 전시를 하나요?" },
      a: {
        en: "Exhibitions change through the year, so check the list before you come.",
        ko: "전시는 일 년 내내 바뀝니다. 방문하기 전에 목록을 확인해 주세요.",
      },
      link: {
        text: { en: "Current exhibitions", ko: "현재 전시 보기" },
        url: { en: "https://www.acc.go.kr/en/exhibition.do?PID=0202", ko: "https://www.acc.go.kr/main/exhibition.do?PID=0202" },
      },
    },
    {
      q: { en: "How do I get there from the KTX station?", ko: "KTX역에서 어떻게 가나요?" },
      a: {
        en: "Take the metro from Gwangju Songjeong Station to Culture Complex Station (문화전당역).",
        ko: "광주송정역에서 지하철을 타고 문화전당역에서 내리면 됩니다.",
      },
      link: {
        text: { en: "Bus and metro directions", ko: "버스와 지하철 안내" },
        url: { en: "https://www.acc.go.kr/en/contents.do?PID=090203", ko: "https://www.acc.go.kr/main/contents.do?PID=060102" },
      },
    },
    {
      q: { en: "Is it good for children?", ko: "아이와 함께 가도 좋을까요?" },
      a: {
        en: "Yes. ACC Children has hands-on activities, performances, and a free play library. Children aged 6 or younger must be with an adult.",
        ko: "네. 어린이문화원에 체험 활동과 공연, 무료 어린이도서관이 있습니다. 7세 미만 어린이는 보호자와 함께 있어야 합니다.",
      },
    },
    {
      q: { en: "Can I visit in the evening?", ko: "저녁에도 갈 수 있나요?" },
      a: {
        en: "Yes. Outdoor areas are open until 10 p.m. On Wednesdays and Saturdays, the museum and ACC Creation are open until 8 p.m.",
        ko: "네. 야외 공간은 밤 10시까지 열려 있습니다. 수요일과 토요일에는 박물관과 문화창조원도 저녁 8시까지 문을 엽니다.",
      },
    },
    {
      q: { en: "Can I bring my dog or bike?", ko: "반려동물이나 자전거와 함께 갈 수 있나요?" },
      a: {
        en: "No. Pets, bikes, inline skates, skateboards, and kick scooters are not allowed.",
        ko: "아니요. 반려동물, 자전거, 인라인스케이트, 스케이트보드, 킥보드는 들어갈 수 없습니다.",
      },
    },
  ],

  sources: [
    ["Asia Culture Center: About the Center", "국립아시아문화전당 소개", "https://www.acc.go.kr/en/contents.do?PID=0701"],
    ["Asia Culture Center: History", "국립아시아문화전당: 연혁", "https://www.acc.go.kr/en/contents.do?PID=0703"],
    ["Asia Culture Center: About the Facilities", "국립아시아문화전당: 시설 소개", "https://www.acc.go.kr/en/contents.do?PID=0704"],
    ["Asia Culture Center: Asia Culture Museum", "국립아시아문화전당: 아시아문화박물관", "https://www.acc.go.kr/en/contents.do?PID=0803"],
    ["Asia Culture Center: Opening Hours", "국립아시아문화전당: 관람 안내", "https://www.acc.go.kr/en/contents.do?PID=090202"],
    ["Asia Culture Center: ACC Tours", "국립아시아문화전당: ACC투어", "https://www.acc.go.kr/en/contents.do?PID=090201"],
    ["Asia Culture Center: Directions", "국립아시아문화전당: 오시는 길", "https://www.acc.go.kr/en/contents.do?PID=090203"],
    ["Asia Culture Center: Play Library", "국립아시아문화전당: 어린이도서관", "https://www.acc.go.kr/en/contents.do?PID=0505"],
    ["May 18 Democratic Uprising Archives (Korean)", "5·18민주화운동기록관", "https://www.518archives.go.kr/dcma/DcmaPageLink.do?link=1040000&baseMenuNo=1000000"],
    ["Ministry of Culture: former Provincial Office reopening (Korean)", "문화체육관광부: 옛 전남도청 정식 개관", "https://www.mcst.go.kr/site/s_notice/press/pressView.jsp?pSeq=22436"],
  ].map(([en, ko, url]) => ({ title: { en, ko }, url, checked: "2026-12-22" })),
};
