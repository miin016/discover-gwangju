/*
  여행 코스 3개

  고치는 방법
  - 코스 하나는 { } 한 묶음이고, 그 안의 stops 가 들르는 곳입니다. 적은 순서대로 화면에 나옵니다.
  - stay : 머무는 시간 (김비서가 관람 시간을 보고 잡은 제안입니다)
  - text : 그곳에서 할 일
  - place : 상세 안내로 연결할 관광지 id (data/places.js 의 id). 없으면 링크가 나오지 않습니다.
  - photo : 상세 안내에 쓴 사진을 다시 씁니다.
            sightPhoto("yangnim", 4) 는 양림동 안내의 네 번째 볼거리 사진이라는 뜻입니다.
  - next : 다음 장소로 가는 방법. 걷는 거리는 OpenStreetMap 길 자료로 계산했습니다.
*/

const sightPhoto = (placeId, number) => GUIDES[placeId].sights[number - 1].photo;
const placePhoto = (placeId, key = "photo") => PLACES.find((place) => place.id === placeId)[key];

const COURSES = [
  /* ---------- 1. 광주의 역사 ---------- */
  {
    id: "history",
    theme: "history",
    title: { en: "History of Gwangju", ko: "광주의 역사" },
    summary: {
      en: "Follow the May 1980 uprising from the square to the building where its records are kept. Everything is within a few minutes’ walk.",
      ko: "1980년 5월의 이야기를 광장에서 시작해 기록물이 있는 곳까지 따라갑니다. 모두 걸어서 몇 분 거리입니다.",
    },
    facts: [
      { name: { en: "Time", ko: "시간" }, text: { en: "About 4 hours", ko: "4시간쯤" } },
      { name: { en: "Walking", ko: "걷는 거리" }, text: { en: "Less than 1 km, all flat", ko: "1km 미만, 모두 평지" } },
      {
        name: { en: "Best days", ko: "가기 좋은 날" },
        text: {
          en: "Tuesday to Sunday. The former Provincial Office and the Archives close on Mondays.",
          ko: "화~일요일. 옛 전남도청과 기록관은 월요일에 쉽니다.",
        },
      },
      {
        name: { en: "Start", ko: "출발" },
        text: { en: "Culture Complex Station (문화전당역), Exit 4, at 10 a.m.", ko: "오전 10시, 문화전당역 4번 출입구" },
      },
    ],
    stops: [
      {
        name: { en: "May 18 Democracy Square", ko: "5·18민주광장" },
        place: "may18-square",
        stay: { en: "30 minutes", ko: "30분" },
        text: {
          en: "Stand by the fountain where citizens held their rallies, and look at the buildings around it. You will visit two of them next.",
          ko: "시민들이 집회를 열던 분수대 옆에 서서 둘레의 건물을 살펴보세요. 이 가운데 두 곳을 이어서 들릅니다.",
        },
        photo: sightPhoto("may18-square", 1),
        next: { en: "Walk across the square, 2 minutes", ko: "광장을 건너 걸어서 2분" },
      },
      {
        name: { en: "Former South Jeolla Provincial Office", ko: "옛 전남도청" },
        place: "may18-square",
        stay: { en: "1 hour", ko: "1시간" },
        text: {
          en: "See the restored rooms where citizens made their last stand on May 27, 1980. The guided tour takes 90 minutes, so add time if you join it.",
          ko: "1980년 5월 27일 시민들이 마지막까지 지킨 공간을 복원했습니다. 해설을 들으면 1시간 30분이 걸리니 시간을 더 잡으세요.",
        },
        photo: sightPhoto("may18-square", 2),
        next: { en: "Walk about 5 minutes", ko: "걸어서 5분쯤" },
      },
      {
        name: { en: "Jeonil Building 245", ko: "전일빌딩245" },
        place: "jeonil245",
        stay: { en: "1 hour 15 minutes", ko: "1시간 15분" },
        text: {
          en: "Start with the bullet marks on the 10th floor, walk down to the 9th, and then go up to the roof to see the square from above.",
          ko: "10층에서 탄흔을 보고 9층 전시로 내려온 다음, 옥상에 올라가 광장을 내려다보세요.",
        },
        photo: placePhoto("jeonil245"),
        next: { en: "Walk along Geumnam-ro, 330 m, 5 minutes", ko: "금남로를 따라 330m, 걸어서 5분" },
      },
      {
        name: { en: "May 18 Archives", ko: "5·18민주화운동기록관" },
        place: "may18-square",
        stay: { en: "1 hour", ko: "1시간" },
        text: {
          en: "Finish with the diaries, photographs, and documents that UNESCO added to its Memory of the World Register in 2011.",
          ko: "2011년 유네스코 세계기록유산이 된 일기와 사진, 문서를 보며 마무리합니다.",
        },
        photo: sightPhoto("may18-square", 4),
      },
    ],
    tip: {
      en: "This is a heavy story, and many people here lost family and friends. Take breaks when you need them. Geumnamno 4-ga Station (금남로4가역) is 3 minutes from the last stop.",
      ko: "무거운 이야기입니다. 이곳에는 가족과 친구를 잃은 분들이 많습니다. 힘들면 쉬어 가세요. 마지막 장소에서 금남로4가역까지는 걸어서 3분입니다.",
    },
  },

  /* ---------- 2. 예술과 문화 ---------- */
  {
    id: "art",
    theme: "art",
    title: { en: "Art & Culture", ko: "예술과 문화" },
    summary: {
      en: "Spend the morning with contemporary Asian art and the afternoon in Yangnim’s old alleys. Come back after dark, when the art center’s garden lights up.",
      ko: "오전에는 아시아의 현대 예술을, 오후에는 양림동의 오래된 골목을 만납니다. 해가 지면 빛나는 전당 정원으로 돌아옵니다.",
    },
    facts: [
      { name: { en: "Time", ko: "시간" }, text: { en: "About 6 hours, plus lunch", ko: "6시간쯤 (점심시간 별도)" } },
      { name: { en: "Walking", ko: "걷는 거리" }, text: { en: "About 3 km, with one small hill", ko: "3km쯤, 낮은 언덕 하나" } },
      {
        name: { en: "Best days", ko: "가기 좋은 날" },
        text: {
          en: "Tuesday to Friday. The Asia Culture Center and Penguin Village close on Mondays.",
          ko: "화~금요일. 국립아시아문화전당과 펭귄마을은 월요일에 쉽니다.",
        },
      },
      {
        name: { en: "Start", ko: "출발" },
        text: { en: "Culture Complex Station (문화전당역), Exit 5, at 10 a.m.", ko: "오전 10시, 문화전당역 5번 출입구" },
      },
    ],
    stops: [
      {
        name: { en: "Asia Culture Center", ko: "국립아시아문화전당" },
        place: "acc",
        stay: { en: "2 hours", ko: "2시간" },
        text: {
          en: "Visit the Asia Culture Museum first, which is free, and then choose one of the current exhibitions.",
          ko: "무료인 아시아문화박물관을 먼저 보고, 지금 열리는 전시 가운데 하나를 골라 보세요.",
        },
        photo: sightPhoto("acc", 1),
        next: {
          en: "Walk across the stream to Yangnim, 1.2 km, about 17 minutes. Stop for lunch on the way.",
          ko: "광주천을 건너 양림동까지 1.2km, 걸어서 17분쯤. 가는 길에 점심을 드세요.",
        },
      },
      {
        name: { en: "Penguin Village", ko: "펭귄마을" },
        place: "yangnim",
        stay: { en: "1 hour", ko: "1시간" },
        text: {
          en: "Wander through alleys hung with old clocks and toys, and look into the craft workshops.",
          ko: "오래된 시계와 장난감이 걸린 골목을 거닐고 공방도 들여다보세요.",
        },
        photo: placePhoto("yangnim", "photo2"),
        next: { en: "Walk 250 m, 4 minutes", ko: "250m, 걸어서 4분" },
      },
      {
        name: { en: "Lee Jang-woo’s House", ko: "이장우 가옥" },
        place: "yangnim",
        stay: { en: "30 minutes", ko: "30분" },
        text: {
          en: "Step through the gate of an upper-class hanok from 1899 and rest in its garden.",
          ko: "1899년에 지은 상류층 한옥의 대문을 지나 정원에서 쉬어 가세요.",
        },
        photo: sightPhoto("yangnim", 3),
        next: { en: "Walk up the hill, 400 m, 6 minutes", ko: "언덕길로 400m, 걸어서 6분" },
      },
      {
        name: { en: "Missionary Wilson’s House", ko: "우일선 선교사 사택" },
        place: "yangnim",
        stay: { en: "30 minutes", ko: "30분" },
        text: {
          en: "See the gray brick house among the trees, and look for the 400-year-old holly tree nearby.",
          ko: "숲속의 회색 벽돌집을 보고, 가까이에 있는 400년 된 호랑가시나무도 찾아보세요.",
        },
        photo: sightPhoto("yangnim", 1),
        next: { en: "Walk down 300 m, 4 minutes", ko: "내리막으로 300m, 걸어서 4분" },
      },
      {
        name: { en: "Owen Memorial Hall", ko: "오웬기념각" },
        place: "yangnim",
        stay: { en: "20 minutes", ko: "20분" },
        text: {
          en: "Find the two separate doors, once used by men and women, at the hall where Gwangju’s first concert was held.",
          ko: "광주 최초의 음악회가 열린 건물입니다. 남자와 여자가 따로 쓰던 두 출입구를 찾아보세요.",
        },
        photo: sightPhoto("yangnim", 2),
        next: {
          en: "Walk 12 minutes to Namgwangju Station (남광주역), then ride one stop to Culture Complex Station",
          ko: "남광주역까지 걸어서 12분, 지하철로 한 정거장 가서 문화전당역에서 내립니다",
        },
      },
      {
        name: { en: "Asia Culture Center after dark", ko: "밤의 국립아시아문화전당" },
        place: "acc",
        stay: { en: "30 minutes", ko: "30분" },
        text: {
          en: "Walk among the glowing glass light wells. Outdoor areas are open until 10 p.m.",
          ko: "환하게 빛나는 유리 채광정 사이를 걸어 보세요. 야외 공간은 밤 10시까지 열려 있습니다.",
        },
        photo: sightPhoto("acc", 3),
      },
    ],
    tip: {
      en: "On Wednesdays and Saturdays, some of the art center’s exhibitions stay open until 8 p.m., so you can also start in Yangnim and do this course the other way around.",
      ko: "수요일과 토요일에는 전당의 일부 전시가 저녁 8시까지 열립니다. 양림동에서 시작해 거꾸로 돌아도 좋습니다.",
    },
  },

  /* ---------- 3. 자연과 휴식 ---------- */
  {
    id: "nature",
    theme: "nature",
    title: { en: "Nature & Relaxation", ko: "자연과 휴식" },
    summary: {
      en: "Take a city bus to a national park, walk through the forest to an old temple, and end the day in a rooftop garden. You choose how high to climb.",
      ko: "시내버스를 타고 국립공원에 가서 숲길을 따라 오래된 절까지 걷고, 옥상 정원에서 하루를 마칩니다. 얼마나 오를지는 직접 고르세요.",
    },
    facts: [
      {
        name: { en: "Time", ko: "시간" },
        text: { en: "About 4 hours 30 minutes, including lunch", ko: "점심시간을 더해 4시간 30분쯤" },
      },
      {
        name: { en: "Walking", ko: "걷는 거리" },
        text: { en: "About 3 km, uphill on the way to the temple", ko: "3km쯤, 절까지는 오르막" },
      },
      {
        name: { en: "Best days", ko: "가기 좋은 날" },
        text: {
          en: "Any dry day. If you come on a Monday, the Asia Culture Center is closed.",
          ko: "비가 오지 않는 날이면 언제든 좋습니다. 월요일에는 국립아시아문화전당이 쉽니다.",
        },
      },
      {
        name: { en: "Start", ko: "출발" },
        text: {
          en: "The Bus 09 stop near Culture Complex Station (문화전당역), in the morning",
          ko: "오전, 문화전당역 근처 09번 버스 정류장",
        },
      },
    ],
    stops: [
      {
        name: { en: "Ride Bus 09 to Mudeungsan", ko: "09번 버스로 무등산 가기" },
        stay: { en: "Allow 30 minutes", ko: "30분쯤" },
        text: {
          en: "Get off at the last stop, Mudeungsan National Park (Jeungsimsa). Buses come every 10 to 20 minutes.",
          ko: "종점인 무등산국립공원(증심사)에서 내립니다. 버스는 10~20분마다 다닙니다.",
        },
        next: { en: "Walk up the forest road, 1.6 km, about 30 minutes", ko: "숲길 오르막 1.6km, 걸어서 30분쯤" },
      },
      {
        name: { en: "Jeungsimsa Temple", ko: "증심사" },
        place: "mudeungsan",
        stay: { en: "40 minutes", ko: "40분" },
        text: {
          en: "Look up at the painted eaves, and visit Obaekjeon Hall and the stone pagoda beside it. Please speak softly, because people come here to pray.",
          ko: "처마의 단청을 올려다보고, 오백전과 그 옆의 석탑을 둘러보세요. 기도하는 분들이 있으니 조용히 말해 주세요.",
        },
        photo: sightPhoto("mudeungsan", 1),
        next: { en: "Walk back down the same road, about 25 minutes", ko: "왔던 길로 내려가기, 25분쯤" },
      },
      {
        name: { en: "Lunch: barley rice", ko: "점심: 보리밥" },
        stay: { en: "1 hour", ko: "1시간" },
        text: {
          en: "Mix barley rice with greens, red pepper paste, and sesame oil. Look for the word 보리밥 on restaurant signs.",
          ko: "보리밥에 나물과 고추장, 참기름을 넣고 비벼 드세요. 식당 간판에서 ‘보리밥’을 찾아보세요.",
        },
        next: { en: "Ride Bus 09 back to Culture Complex Station", ko: "09번 버스로 문화전당역 돌아가기" },
      },
      {
        name: { en: "Rooftop garden, Asia Culture Center", ko: "국립아시아문화전당 옥상정원" },
        place: "acc",
        stay: { en: "45 minutes", ko: "45분" },
        text: {
          en: "Rest your legs among the trees on top of the art center, right in the middle of the city.",
          ko: "도심 한가운데, 전당 지붕 위 나무 사이에서 다리를 쉬어 가세요.",
        },
        photo: sightPhoto("acc", 2),
      },
    ],
    tip: {
      en: "Want a real hike? From the temple you can go on to Jungmeorijae Pass, which adds about 2 hours. Check the trail entry hours and closures in the Mudeungsan guide first.",
      ko: "제대로 산을 타고 싶다면 증심사에서 중머리재까지 더 올라가 보세요. 2시간쯤 더 걸립니다. 먼저 무등산 상세 안내에서 입산 시간과 통제 구간을 확인하세요.",
    },
  },
];

// 코스를 짤 때 확인한 자료
const COURSE_SOURCES = [
  ["Former South Jeolla Provincial Office (Korean)", "옛 전남도청", "https://www.518history.go.kr/"],
  ["May 18 Archives (Korean)", "5·18민주화운동기록관", "https://www.518archives.go.kr/"],
  ["Jeonil Building 245: opening hours (Korean)", "전일빌딩245: 운영시간", "https://www.gwangju.go.kr/jeonil/contentsView.do?pageId=jeonil22"],
  ["Asia Culture Center", "국립아시아문화전당", "https://www.acc.go.kr/en/exhibition.do?PID=0202"],
  ["Yangnim village (Korean)", "양림역사문화마을", "https://visityangnim.kr/"],
  ["Gwangju bus information (Korean)", "전남광주통합특별시 버스운행정보", "https://bus.jeonnam-gwangju.go.kr/busmap/lineSearch"],
  ["Korea National Park Service: Mudeungsan trails (Korean)", "국립공원공단: 무등산 탐방 코스", "https://www.knps.or.kr/front/portal/visit/visitCourseSubMain.do?parkId=122000&parkNavGb=guide&menuNo=7020090"],
  ["Walking distances: OpenStreetMap contributors", "걷는 거리: OpenStreetMap 기여자", "https://www.openstreetmap.org/copyright"],
].map(([en, ko, url]) => ({ title: { en, ko }, url, checked: "2026-12-22" }));
