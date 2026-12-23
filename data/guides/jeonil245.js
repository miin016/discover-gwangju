/*
  전일빌딩245 상세 안내

  - 항목의 뜻은 data/guides/acc.js 맨 위 설명과 같습니다.
  - 건물 안을 찍은 공공누리 제1유형 사진이 없어서, 볼거리에는 사진 대신
    mark(층 번호)를 큰 글자로 보여 줍니다. 사진이 생기면 mark 를 photo 로 바꾸면 됩니다.
  - 탄흔과 헬기 사격 내용은 전일빌딩245 공식 누리집과 5·18민주화운동기록관 설명을 따랐습니다.
*/

GUIDES.jeonil245 = {
  photoCaption: {
    en: "Jeonil Building 245 seen from the square, with the Democracy Bell pavilion on the left",
    ko: "광장에서 본 전일빌딩245. 왼쪽은 민주의 종 누각",
  },

  // 30초 소개 영상. 자막은 바로 아래 short 의 글과 같습니다. (글을 고치면 영상 자막과 달라집니다)
  film: {
    src: "video/intro-jeonil245.mp4",
    poster: "images/intro-jeonil245.jpg",
    photos: [
      { by: "이창훈", taken: "2026-07" },
    ],
  },

  short: [
    {
      en: "This is Jeonil Building 245. The number has two meanings. It is the street address, and it is also the number of bullet marks that investigators found here.",
      ko: "여기는 전일빌딩245예요. 숫자 245에는 두 가지 뜻이 있어요. 이 건물의 도로명 주소이고, 조사에서 찾은 총탄 흔적의 수이기도 해요.",
    },
    {
      en: "The marks are evidence that soldiers fired from a helicopter in May 1980. Part of the building was going to be torn down, but the discovery saved it.",
      ko: "이 흔적은 1980년 5월 군인들이 헬기에서 총을 쏘았다는 증거예요. 건물 일부가 헐릴 예정이었지만, 흔적이 발견되면서 남게 됐어요.",
    },
    {
      en: "See the marks on the tenth floor, then step out onto the roof for a view of the city.",
      ko: "10층에서 흔적을 보고, 옥상에 올라가 도시를 내려다보세요.",
    },
  ],

  visit: [
    {
      name: { en: "Exhibitions", ko: "전시 공간" },
      text: {
        en: "10 a.m. to 7 p.m. (last entry 6:30 p.m.)",
        ko: "10:00~19:00 (18:30까지 입장)",
      },
    },
    {
      name: { en: "Building", ko: "건물" },
      text: { en: "9 a.m. to 10 p.m. (until 9 p.m. in winter)", ko: "09:00~22:00 (겨울철은 21:00까지)" },
    },
    {
      name: { en: "Closed", ko: "휴관일" },
      text: { en: "January 1, Seollal (Lunar New Year), and Chuseok", ko: "1월 1일, 설날, 추석" },
    },
    {
      name: { en: "Metro", ko: "지하철" },
      text: {
        en: "Culture Complex Station (문화전당역), Exit 4, about 3 minutes on foot",
        ko: "문화전당역 4번 출입구에서 걸어서 3분쯤",
      },
    },
  ],
  website: {
    text: { en: "Jeonil Building 245 website (Korean)", ko: "전일빌딩245 누리집 보기" },
    url: {
      en: "https://www.gwangju.go.kr/jeonil/contentsView.do?pageId=jeonil22",
      ko: "https://www.gwangju.go.kr/jeonil/contentsView.do?pageId=jeonil22",
    },
  },

  history: {
    text: {
      en: "The building once housed a newspaper and a broadcasting company. In 1980, it was the tallest building around the Provincial Office, with a clear view of the square below.",
      ko: "신문사와 방송국이 있던 건물입니다. 1980년에는 도청 둘레에서 가장 높은 건물이어서 광장이 한눈에 내려다보였습니다.",
    },
    events: [
      {
        year: "1968",
        text: {
          en: "The first part of the building is completed. The Jeonnam Ilbo newspaper and the broadcaster VOC later share it.",
          ko: "건물의 첫 부분이 완공됩니다. 뒤에 전남일보와 전일방송(VOC)이 함께 쓰게 됩니다.",
        },
      },
      {
        year: "1980",
        text: {
          en: "In the early morning of May 27, the army fires at the building from a helicopter.",
          ko: "5월 27일 새벽, 계엄군이 헬기에서 이 건물에 총을 쏩니다.",
        },
      },
      {
        year: "2011",
        text: { en: "The city of Gwangju buys the building.", ko: "광주시가 건물을 사들입니다." },
      },
      {
        year: "2016–2017",
        text: {
          en: "The National Forensic Service examines the building four times and finds 245 bullet marks.",
          ko: "국립과학수사연구원이 네 차례 조사해 총탄 흔적 245개를 찾습니다.",
        },
      },
      {
        year: "2017",
        text: { en: "It becomes May 18 Historic Site No. 28.", ko: "5·18사적지 제28호로 지정됩니다." },
      },
      {
        year: "2020",
        text: {
          en: "On May 11, it reopens as Jeonil Building 245, a place for history and culture.",
          ko: "5월 11일, 역사와 문화가 함께하는 전일빌딩245로 다시 문을 엽니다.",
        },
      },
    ],
  },

  story: [
    {
      en: "Look up at this white building for a moment. From the street, it may look like an ordinary office block. But its walls hold a story.",
      ko: "잠깐 이 하얀 건물을 올려다보세요. 길에서 보면 평범한 사무실 건물 같죠. 하지만 이 벽에는 이야기가 담겨 있어요.",
    },
    {
      en: "For many years, reporters worked here, at a newspaper and a broadcasting company. In May 1980, this was the tallest building near the Provincial Office, where citizens were standing up for democracy.",
      ko: "오랫동안 신문사와 방송국 기자들이 이곳에서 일했어요. 1980년 5월에는 도청 가까이에서 가장 높은 건물이었어요. 그 도청에서 시민들이 민주주의를 위해 일어섰지요.",
    },
    {
      en: "After that May, many people said they had seen soldiers shooting from a helicopter. But it was hard to prove. Then, in 2016, the city was getting ready to remodel this old building, and experts were asked to look for bullet marks.",
      ko: "그 5월이 지난 뒤, 헬기에서 군인들이 총을 쏘는 모습을 봤다는 사람이 많았어요. 하지만 증명하기가 어려웠어요. 그러다 2016년, 시에서 이 낡은 건물을 고치려고 준비하면서 전문가들에게 총탄 흔적을 찾아 달라고 했어요.",
    },
    {
      en: "They found 245 of them. And here is the amazing part: the street address of this building was already 245 Geumnam-ro. So the number became its name.",
      ko: "전문가들은 245개를 찾아냈어요. 놀라운 건, 이 건물의 주소가 원래부터 금남로 245였다는 거예요. 그래서 이 숫자가 건물 이름이 됐어요.",
    },
    {
      en: "Let’s take the elevator to the tenth floor. The marks have been kept just as they were found, and a glass walkway lets you look at them closely. Please take a quiet moment there.",
      ko: "엘리베이터를 타고 10층으로 가 볼까요? 총탄 흔적을 발견한 그대로 보존해 두었고, 유리 바닥 길에서 가까이 볼 수 있어요. 그곳에서는 잠시 조용히 머물러 주세요.",
    },
    {
      en: "After that, we’ll go up to the roof. You’ll see the square, the Asia Culture Center, and Mudeungsan, the mountain that has watched over this city all along. To me, this building shows that the truth can wait a long time, but it does not disappear.",
      ko: "그다음에는 옥상으로 올라갈게요. 광장과 국립아시아문화전당, 그리고 이 도시를 늘 지켜본 무등산이 보여요. 저에게 이 건물은 진실은 오래 기다릴 수는 있어도 사라지지는 않는다는 걸 보여 주는 곳이에요.",
    },
  ],

  sights: [
    {
      mark: "10F",
      name: { en: "Preserved bullet marks", ko: "보존된 탄흔" },
      text: {
        en: "The marks left by the gunfire are kept as they were found. You can look at them up close from a glass walkway.",
        ko: "총탄 흔적을 발견한 그대로 보존했습니다. 유리 바닥 길에서 가까이 볼 수 있습니다.",
      },
    },
    {
      mark: "9–10F",
      name: { en: "19800518 exhibition", ko: "19800518 전시관" },
      text: {
        en: "Films, models, and documents explain the helicopter fire and the ten days of the uprising.",
        ko: "헬기 사격과 열흘간의 항쟁을 영상과 모형, 기록으로 설명합니다.",
      },
    },
    {
      mark: "2F",
      name: { en: "Namdo Tourism Center", ko: "남도관광센터" },
      text: {
        en: "Travel information for Gwangju and South Jeolla Province, with media art and virtual reality. A good first stop for planning your trip.",
        ko: "광주와 전남 여행 정보를 얻는 곳입니다. 미디어아트와 가상현실 체험도 있어서 여행을 시작할 때 들르기 좋습니다.",
      },
    },
    {
      mark: { en: "Roof", ko: "옥상" },
      name: { en: "Jeonil Maru rooftop", ko: "전일마루" },
      text: {
        en: "A rooftop garden that looks over May 18 Democracy Square, the Asia Culture Center, and Mudeungsan.",
        ko: "5·18민주광장과 국립아시아문화전당, 무등산이 보이는 옥상 정원입니다.",
      },
    },
  ],

  faq: [
    {
      q: { en: "Is it free?", ko: "입장료가 있나요?" },
      a: {
        en: "Yes, you can visit the exhibitions and the roof for free.",
        ko: "아니요. 전시와 옥상 모두 무료로 볼 수 있습니다.",
      },
    },
    {
      q: { en: "Are there tours in English?", ko: "영어 해설이 있나요?" },
      a: {
        en: "Yes. Free tours of the May 18 exhibition take 30 to 40 minutes, and English is available. Apply at least three days ahead by calling 062-225-0245 or by email. A tour needs at least five people, so ask first if you are traveling alone.",
        ko: "네. 5·18기념공간 해설은 무료이고 30~40분 걸리며, 영어로도 들을 수 있습니다. 3일 전까지 062-225-0245나 이메일로 신청합니다. 한 번에 다섯 명 이상이어야 하니 혼자라면 먼저 문의해 주세요.",
      },
      link: {
        text: { en: "Tour details (Korean)", ko: "문화해설 안내" },
        url: {
          en: "https://www.gwangju.go.kr/jeonil/contentsView.do?pageId=jeonil8",
          ko: "https://www.gwangju.go.kr/jeonil/contentsView.do?pageId=jeonil8",
        },
      },
    },
    {
      q: { en: "How long does a visit take?", ko: "둘러보는 데 얼마나 걸리나요?" },
      a: {
        en: "The guided tour of the whole building takes 60 to 90 minutes. If you only want the 9th and 10th floors and the roof, plan about an hour.",
        ko: "건물 전체 해설은 1시간에서 1시간 30분 걸립니다. 9~10층과 옥상만 본다면 1시간쯤 잡으면 됩니다.",
      },
    },
    {
      q: { en: "Is there a good order to see the floors?", ko: "어떤 순서로 보면 좋을까요?" },
      a: {
        en: "Start on the 10th floor, walk down to the 9th, and then take the elevator to the roof.",
        ko: "10층에서 시작해 9층으로 걸어 내려온 다음, 엘리베이터로 옥상에 올라가는 순서를 권합니다.",
      },
    },
    {
      q: { en: "Can I park there?", ko: "주차할 수 있나요?" },
      a: {
        en: "There are very few parking spaces. The metro is much easier.",
        ko: "주차 공간이 아주 적습니다. 지하철이 훨씬 편합니다.",
      },
    },
    {
      q: { en: "Where can I rest?", ko: "쉴 곳이 있나요?" },
      a: {
        en: "There is a café on the 8th floor and a garden on the roof.",
        ko: "8층에 카페가 있고, 옥상에는 정원이 있습니다.",
      },
    },
  ],

  sources: [
    ["Jeonil Building 245: about the building (Korean)", "전일빌딩245 소개", "https://www.gwangju.go.kr/jeonil/contentsView.do?pageId=jeonil2"],
    ["Jeonil Building 245: history (Korean)", "전일빌딩245: 연혁", "https://www.gwangju.go.kr/jeonil/contentsView.do?pageId=jeonil3"],
    ["Jeonil Building 245: directions (Korean)", "전일빌딩245: 오시는 길", "https://www.gwangju.go.kr/jeonil/contentsView.do?pageId=jeonil5"],
    ["Jeonil Building 245: floor guide (Korean)", "전일빌딩245: 층별 주요시설", "https://www.gwangju.go.kr/jeonil/contentsView.do?pageId=jeonil7"],
    ["Jeonil Building 245: tours (Korean)", "전일빌딩245: 문화해설", "https://www.gwangju.go.kr/jeonil/contentsView.do?pageId=jeonil8"],
    ["Jeonil Building 245: opening hours (Korean)", "전일빌딩245: 운영시간", "https://www.gwangju.go.kr/jeonil/contentsView.do?pageId=jeonil22"],
    ["May 18 Democratic Uprising Archives: historic sites (Korean)", "5·18민주화운동기록관: 5·18사적지", "https://www.518archives.go.kr/dcma/DcmaPageLink.do?link=1040000&baseMenuNo=1000000"],
  ].map(([en, ko, url]) => ({ title: { en, ko }, url, checked: "2026-12-22" })),
};
