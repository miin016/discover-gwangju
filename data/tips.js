/*
  여행 정보: 오는 길, 시내 교통, 한국어 표현, 음식, 알아 두면 좋은 것

  고치는 방법
  - 따옴표 안의 글만 바꾸세요. en 은 영어, ko 는 한국어입니다.
  - 요금과 시간은 바뀔 수 있습니다. 고칠 때는 맨 아래 TIPS_SOURCES 의 자료를 다시 확인하고
    checked 날짜도 바꿔 주세요.
  - 음식 사진 가운데 주먹밥, 육전, 한정식은 촬영지가 '대한민국'으로만 적힌 음식 예시 사진입니다.
*/

// 광주에 오는 길
const ARRIVE = {
  photo: {
    src: "images/tips-station.jpg",
    alt: {
      en: "The round glass front of Gwangju Songjeong Station, with travelers crossing the plaza",
      ko: "둥근 유리 외벽의 광주송정역과 광장을 걷는 여행객들",
    },
    by: "이창훈",
    taken: "2026-09",
    photoId: "lEAq9y",
  },
  caption: { en: "Gwangju Songjeong Station, where KTX trains stop", ko: "KTX가 서는 광주송정역" },
  items: [
    {
      name: { en: "By KTX, the fast train", ko: "KTX" },
      text: {
        en: "Trains run from Yongsan and Suseo stations in Seoul to Gwangju Songjeong Station (광주송정역). From Yongsan, the fastest takes a little over 1 hour 30 minutes, and most take around 2 hours. SRT trains were renamed KTX on September 1, 2026, so ignore older advice about SRT tickets.",
        ko: "서울 용산역과 수서역에서 광주송정역까지 갑니다. 용산에서 가장 빠른 열차는 1시간 30분대이고, 보통 2시간 안팎 걸립니다. 2026년 9월 1일부터 SRT도 KTX로 이름이 바뀌었으니 예전 SRT 예매 안내는 따르지 마세요.",
      },
      link: {
        text: { en: "Book on the KORAIL website", ko: "코레일에서 예매하기" },
        url: { en: "https://www.korail.com/global/eng/main", ko: "https://www.korail.com/" },
      },
    },
    {
      name: { en: "From the station to downtown", ko: "광주송정역에서 시내까지" },
      text: {
        en: "Take Metro Line 1 to Culture Complex Station (문화전당역), about 25 minutes. May 18 Democracy Square and the Asia Culture Center are right outside.",
        ko: "지하철 1호선을 타고 문화전당역에서 내립니다. 25분쯤 걸리고, 밖으로 나오면 바로 5·18민주광장과 국립아시아문화전당입니다.",
      },
    },
    {
      name: { en: "By express bus", ko: "고속버스" },
      text: {
        en: "Buses from Seoul’s Central City Terminal reach the Gwangju terminal, U-Square, in about 3 hours 20 minutes, depending on traffic. Bus 09 goes from the terminal to downtown and on to Mudeungsan.",
        ko: "서울 센트럴시티터미널에서 광주 유스퀘어까지 3시간 20분쯤 걸리고, 길이 막히면 더 걸립니다. 터미널에서 09번 버스를 타면 시내를 지나 무등산까지 갑니다.",
      },
    },
    {
      name: { en: "By plane", ko: "비행기" },
      text: {
        en: "Gwangju Airport has its own metro station on Line 1. Flights are limited, so check the schedule first.",
        ko: "광주공항은 지하철 1호선 공항역과 이어집니다. 항공편이 많지 않으니 시간표를 먼저 확인하세요.",
      },
    },
  ],
};

// 시내 교통
const AROUND = [
  {
    name: { en: "One metro line", ko: "지하철은 한 개 노선" },
    text: {
      en: "Line 1 links the KTX station, the airport, and downtown. One ride costs 1,250 won with a transport card or 1,400 won with a single ticket, however far you go.",
      ko: "1호선이 광주송정역과 공항, 시내를 잇습니다. 거리와 상관없이 교통카드 1,250원, 일회용 승차권 1,400원입니다.",
    },
  },
  {
    name: { en: "City buses", ko: "시내버스" },
    text: {
      en: "A regular bus costs 1,250 won with a card. All routes got new numbers on October 31, 2026, so check a map app instead of an old guidebook.",
      ko: "일반 버스는 교통카드로 1,250원입니다. 2026년 10월 31일에 노선 번호가 모두 바뀌었으니 예전 안내 대신 지도 앱을 보세요.",
    },
  },
  {
    name: { en: "Get a transport card", ko: "교통카드를 준비하세요" },
    text: {
      en: "T-money, Cashbee, and Rail Plus cards from other Korean cities work here, too. Top up before you ride.",
      ko: "다른 도시에서 산 티머니, 캐시비, 레일플러스 카드도 쓸 수 있습니다. 타기 전에 잔액을 확인하세요.",
    },
  },
  {
    name: { en: "Free transfers", ko: "무료 환승" },
    text: {
      en: "Change between the metro and a bus within 30 minutes at no extra cost. Tap your card when you get off, or the transfer won’t count. Cash and single tickets don’t get free transfers.",
      ko: "지하철과 버스를 30분 안에 갈아타면 무료입니다. 내릴 때 꼭 카드를 찍어야 합니다. 현금이나 일회용 승차권은 환승할 수 없습니다.",
    },
  },
];

// 한국어 표현: [한국어, 소리 나는 대로, 영어 뜻]
const PHRASES = [
  {
    title: { en: "First words", ko: "인사" },
    lines: [
      ["안녕하세요", "Annyeonghaseyo", "Hello"],
      ["감사합니다", "Gamsahamnida", "Thank you"],
      ["죄송합니다", "Joesonghamnida", "I’m sorry"],
      ["네 / 아니요", "Ne / Aniyo", "Yes / No"],
    ],
  },
  {
    title: { en: "Getting around", ko: "길 찾기" },
    lines: [
      ["여기로 가 주세요", "Yeogiro ga juseyo", "Please take me here"],
      ["화장실이 어디예요?", "Hwajangsiri eodiyeyo?", "Where is the restroom?"],
      ["사진 찍어도 돼요?", "Sajin jjigeodo dwaeyo?", "May I take a photo?"],
      ["도와주세요!", "Dowajuseyo!", "Please help me!"],
    ],
  },
  {
    title: { en: "Eating out", ko: "식당에서" },
    lines: [
      ["이거 주세요", "Igeo juseyo", "I’ll have this, please"],
      ["안 맵게 해 주세요", "An maepge hae juseyo", "Not spicy, please"],
      ["얼마예요?", "Eolmayeyo?", "How much is it?"],
      ["겁나게 맛있어요!", "Geomnage masisseoyo!", "It’s super delicious! (Jeolla dialect)"],
    ],
  },
];

// 음식: photo 가 있으면 사진과 함께, 없으면 글만 나옵니다.
const FOODS = [
  {
    name: { en: "Rice balls", ko: "주먹밥" },
    korean: "주먹밥, jumeokbap",
    text: {
      en: "In May 1980, market merchants made rice balls and shared them with fellow citizens. The city still thinks of them as a taste of sharing.",
      ko: "1980년 5월, 시장 상인들이 주먹밥을 만들어 시민들과 나눠 먹었습니다. 지금도 광주에서 나눔을 뜻하는 음식입니다.",
    },
    photo: {
      src: "images/tips-jumeokbap.jpg",
      alt: { en: "Five round rice balls coated in crushed seaweed on a yellow plate", ko: "노란 접시에 담은 김 가루 주먹밥 다섯 개" },
      by: "알렉스 분도",
      taken: "2020-12",
      photoId: "6FMuYa",
    },
  },
  {
    name: { en: "Songjeong tteokgalbi", ko: "송정 떡갈비" },
    korean: "떡갈비, tteokgalbi",
    text: {
      en: "Minced beef and pork, seasoned, shaped into a square, and grilled. The tteokgalbi street is on Gwangsan-ro, in the same district as the KTX station.",
      ko: "소고기와 돼지고기를 다져 양념하고 네모나게 빚어 구운 음식입니다. 떡갈비거리는 광주송정역이 있는 광산구의 광산로에 있습니다.",
    },
    photo: {
      src: "images/tips-tteokgalbi.jpg",
      alt: { en: "Four grilled tteokgalbi patties surrounded by small dishes of vegetables and kimchi", ko: "떡갈비 네 장과 둘레에 차린 나물과 김치 반찬" },
      by: "이창훈",
      taken: "2026-09",
      photoId: "tquAmw",
    },
  },
  {
    name: { en: "Beef pancakes", ko: "육전" },
    korean: "육전, yukjeon",
    text: {
      en: "Thin slices of beef dipped in egg and pan-fried. In Gwangju, they are often cooked right at your table.",
      ko: "얇게 썬 소고기에 달걀물을 입혀 부친 음식입니다. 광주에서는 손님 앞에서 바로 부쳐 주곤 합니다.",
    },
    photo: {
      src: "images/tips-yukjeon.jpg",
      alt: { en: "Golden beef pancakes overlapping on a black plate", ko: "검은 접시에 겹쳐 담은 노릇한 육전" },
      by: "알렉스 분도",
      taken: "2020-07",
      photoId: "xZMQAa",
    },
  },
  {
    name: { en: "Hanjeongsik", ko: "한정식" },
    korean: "한정식, hanjeongsik",
    text: {
      en: "A full Korean table with many small dishes to share. Come hungry, and bring a friend if you can.",
      ko: "여러 가지 음식을 한 상에 차려 함께 먹는 밥상입니다. 배를 비우고, 되도록 여럿이 가세요.",
    },
    photo: {
      src: "images/tips-hanjeongsik.jpg",
      alt: { en: "A Korean table set with fish, noodles, stew, and vegetables in brass dishes", ko: "놋그릇에 생선과 잡채, 찜, 나물을 담은 한정식 상차림" },
      by: "토라이 리퍼블릭",
      taken: "2024-10",
      photoId: "mGRJat",
    },
  },
  {
    name: { en: "Fritters in lettuce", ko: "상추튀김" },
    korean: "상추튀김, sangchu-twigim",
    text: {
      en: "Squid fritters wrapped in a fresh lettuce leaf with spicy soy sauce. The lettuce itself isn’t fried!",
      ko: "오징어튀김을 매콤한 간장에 찍어 상추에 싸 먹는 간식입니다. 상추를 튀긴 음식이 아니에요!",
    },
  },
  {
    name: { en: "Duck soup", ko: "오리탕" },
    korean: "오리탕, ori-tang",
    text: {
      en: "A rich soup with ground perilla seeds and plenty of fresh water parsley. Look for the duck soup street on Gyeongyang-ro.",
      ko: "들깻가루와 신선한 미나리를 듬뿍 넣은 보양식입니다. 경양로에 오리탕거리가 있습니다.",
    },
  },
  {
    name: { en: "Mudeungsan barley rice", ko: "무등산 보리밥" },
    korean: "보리밥, boribap",
    text: {
      en: "Barley rice mixed with seasonal greens, red pepper paste, and sesame oil. Hikers love it. The barley rice street is on Jiho-ro.",
      ko: "제철 나물과 고추장, 참기름을 넣고 비벼 먹습니다. 등산객이 즐겨 찾고, 지호로에 보리밥거리가 있습니다.",
    },
  },
];

// 꼭 필요한 전화번호
const PHONES = [
  {
    number: "1330",
    name: { en: "Travel help", ko: "관광 안내" },
    text: {
      en: "Travel information and interpreting in English and other languages, 7 a.m. to midnight. From a foreign phone, call +82-2-1330.",
      ko: "영어 등 여러 언어로 여행 정보와 통역을 돕습니다. 07:00~24:00. 외국 전화로는 +82-2-1330",
    },
  },
  { number: "112", name: { en: "Police", ko: "경찰" }, text: { en: "For crimes and emergencies", ko: "범죄 신고와 긴급 상황" } },
  { number: "119", name: { en: "Fire and ambulance", ko: "소방·구급" }, text: { en: "For fires, injuries, and sudden illness", ko: "화재, 부상, 갑자기 아플 때" } },
];

// 알아 두면 좋은 것
const GOOD_TO_KNOW = [
  {
    name: { en: "Mondays are quiet", ko: "월요일은 쉬는 곳이 많아요" },
    text: {
      en: "The Asia Culture Center, the former Provincial Office, the May 18 Archives, and Penguin Village all close on Mondays. Jeonil Building 245 and Mudeungsan are open.",
      ko: "국립아시아문화전당, 옛 전남도청, 5·18민주화운동기록관, 펭귄마을이 쉽니다. 전일빌딩245와 무등산은 갈 수 있습니다.",
    },
  },
  {
    name: { en: "At May 18 sites", ko: "5·18 사적지에서" },
    text: {
      en: "For many people here, May 1980 is a family memory. Keep your voice low, and ask before you photograph anyone.",
      ko: "이곳의 많은 분에게 1980년 5월은 가족의 기억입니다. 조용히 둘러보고, 사람을 찍을 때는 먼저 물어봐 주세요.",
    },
  },
  {
    name: { en: "Weather", ko: "날씨" },
    text: {
      en: "In 2023, the average temperature was 1.7°C in January and 27.3°C in August. Bring a warm coat in winter and an umbrella in summer. Spring and autumn are best for walking.",
      ko: "2023년 평균 기온은 1월 1.7℃, 8월 27.3℃였습니다. 겨울에는 따뜻한 외투를, 여름에는 우산을 챙기세요. 걷기에는 봄과 가을이 좋습니다.",
    },
  },
  {
    name: { en: "Big holidays", ko: "명절" },
    text: {
      en: "Around Seollal (Lunar New Year) and Chuseok, trains sell out early and many places close. Book ahead or choose other dates.",
      ko: "설날과 추석 무렵에는 기차표가 일찍 매진되고 문을 닫는 곳이 많습니다. 미리 예매하거나 다른 날을 고르세요.",
    },
  },
  {
    name: { en: "Tourist information", ko: "관광 안내소" },
    text: {
      en: "Namdo Tourism Center is on the 2nd floor of Jeonil Building 245, open 10 a.m. to 7 p.m. Phone: 062-223-3631",
      ko: "전일빌딩245 2층 남도관광센터, 10:00~19:00, 062-223-3631",
    },
  },
  {
    name: { en: "A market with a story", ko: "이야기가 있는 시장" },
    text: {
      en: "Yangdong Market (양동시장) is a large traditional market on Metro Line 1. Its merchants fed citizens in May 1980, and it is now May 18 Historic Site No. 19.",
      ko: "양동시장은 지하철 1호선으로 갈 수 있는 큰 전통시장입니다. 1980년 5월 상인들이 시민에게 먹을 것을 나눴고, 지금은 5·18사적지 제19호입니다.",
    },
  },
];

const TIPS_SOURCES = [
  ["Korea.kr: KTX and SRT become one service (Korean)", "대한민국 정책브리핑: KTX·SRT 통합 운행", "https://www.korea.kr/news/policyNewsView.do?newsId=148970889"],
  ["KORAIL for foreign visitors", "코레일 외국인 예매 누리집", "https://www.korail.com/global/eng/main"],
  ["KOBUS: express bus timetable and travel time (Korean)", "고속버스통합예매: 시간표와 소요 시간", "https://www.kobus.co.kr/oprninf/alcninqr/oprnAlcnPage.do"],
  ["Gwangju metro: fares", "광주교통공사: 운임", "https://www.grtc.co.kr/subwayeng/contents/fareSystem"],
  ["Gwangju metro: first and last trains (Korean)", "광주교통공사: 열차시각표", "https://www.grtc.co.kr/subway/contents/directionOfSotae"],
  ["Gwangju bus: fares and transfers (Korean)", "전남광주통합특별시 버스정보: 요금과 환승", "https://bus.jeonnam-gwangju.go.kr/guide/trafficfare/trafficFare"],
  ["Gwangju: traffic information", "광주: 교통 정보", "https://www.gwangju.go.kr/eng/contentsView.do?pageId=eng31"],
  ["Gwangju: weather", "광주: 날씨", "https://www.gwangju.go.kr/eng/contentsView.do?pageId=eng24"],
  ["Omae Gwangju: Taste of Gwangju", "오매광주: 광주의 맛", "https://tour.gwangju.go.kr/omae/en/sub.html?PID=0203"],
  ["Gwangju: seven representative foods (Korean)", "광주: 꼭 맛봐야 할 7가지 음식", "https://www.gwangju.go.kr/child/contentsView.do?pageId=child26"],
  ["May 18 Archives: historic sites (Korean)", "5·18민주화운동기록관: 5·18사적지", "https://www.518archives.go.kr/dcma/DcmaPageLink.do?link=1040000&baseMenuNo=1000000"],
  ["VisitKorea: emergency numbers", "한국관광공사: 긴급 전화", "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140042"],
  ["KDCA: 1330 hours and languages (Korean)", "질병관리청: 1330 운영 시간과 언어", "https://www.kdca.go.kr/kdca/2777/subview.do"],
].map(([en, ko, url]) => ({ title: { en, ko }, url, checked: "2026-12-22" }));
