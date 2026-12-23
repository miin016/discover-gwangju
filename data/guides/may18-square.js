/*
  5·18민주광장 상세 안내

  - 항목의 뜻은 data/guides/acc.js 맨 위 설명과 같습니다.
  - 5·18 내용은 5·18민주화운동기록관과 옛전남도청복원추진단의 공식 설명을 따랐습니다.
    고칠 때는 아래 sources 의 자료와 꼭 비교해 주세요.
  - 상세 해설은 광미님의 원고 "May 1980, Gwangju"를 바탕으로 했습니다.
*/

GUIDES["may18-square"] = {
  photoCaption: {
    en: "The fountain and the white former Provincial Office at night",
    ko: "밤의 분수대와 하얀 옛 전남도청",
  },

  // 30초 소개 영상. 자막은 바로 아래 short 의 글과 같습니다. (글을 고치면 영상 자막과 달라집니다)
  film: {
    src: "video/intro-may18-square.mp4",
    poster: "images/intro-may18-square.jpg",
    photos: [
      { by: "이창훈", taken: "2026-07" },
    ],
  },

  short: [
    {
      en: "This is May 18 Democracy Square, in the heart of Gwangju. In May 1980, citizens gathered around this fountain and called for democracy.",
      ko: "여기는 광주 한가운데에 있는 5·18민주광장이에요. 1980년 5월, 시민들이 이 분수대에 모여 민주주의를 외쳤어요.",
    },
    {
      en: "The white building behind it is the former South Jeolla Provincial Office. A group of citizens stayed there until the very end, early in the morning of May 27.",
      ko: "뒤에 보이는 하얀 건물이 옛 전남도청이에요. 5월 27일 새벽, 시민들이 저곳에 마지막까지 남아 있었어요.",
    },
    {
      en: "Today, this is an open square where people meet, rest, and remember. Please take your time here.",
      ko: "지금은 누구나 만나고, 쉬고, 기억하는 열린 광장이에요. 천천히 둘러보세요.",
    },
  ],

  visit: [
    {
      name: { en: "Square", ko: "광장" },
      text: { en: "An open public square with no entrance fee", ko: "누구나 드나드는 열린 광장입니다. 입장료가 없습니다." },
    },
    {
      name: { en: "Former Provincial Office", ko: "옛 전남도청" },
      text: { en: "Tuesday to Sunday, 10 a.m. to 6 p.m. Free admission.", ko: "화~일요일 10:00~18:00, 무료" },
    },
    {
      name: { en: "Closed", ko: "휴관일" },
      text: {
        en: "The former Provincial Office is closed on January 1 and on Mondays. If Monday is a public holiday, it closes the next day instead.",
        ko: "옛 전남도청은 1월 1일과 매주 월요일에 쉽니다. 월요일이 공휴일이면 그다음 날 쉽니다.",
      },
    },
    {
      name: { en: "Metro", ko: "지하철" },
      text: { en: "Culture Complex Station (문화전당역), Exits 3 to 5", ko: "문화전당역 3~5번 출입구" },
    },
  ],
  website: {
    text: { en: "Former Provincial Office website (Korean)", ko: "옛 전남도청 관람 안내 보기" },
    url: { en: "https://518history.go.kr/webContents/page005.do", ko: "https://518history.go.kr/webContents/page005.do" },
  },

  history: {
    text: {
      en: "The May 18 Democratic Uprising lasted ten days, from May 18 to May 27, 1980. Citizens of Gwangju stood up against a military takeover, and this square was at the center of it.",
      ko: "5·18민주화운동은 1980년 5월 18일부터 27일까지 열흘 동안 이어졌습니다. 광주 시민들은 군부의 권력 장악에 맞서 일어섰고, 그 중심에 이 광장이 있었습니다.",
    },
    events: [
      {
        year: "1979",
        text: {
          en: "President Park Chung-hee is assassinated in October. In December, a group led by General Chun Doo-hwan takes control of the military.",
          ko: "10월, 박정희 대통령이 암살당합니다. 12월, 전두환이 이끄는 신군부가 군을 장악합니다.",
        },
      },
      {
        year: "May 14–16",
        yearKo: "5월 14~16일",
        text: {
          en: "In 1980, students and citizens hold large rallies for democracy on this square.",
          ko: "1980년, 학생과 시민들이 이 광장에서 민주화를 요구하는 큰 집회를 엽니다.",
        },
      },
      {
        year: "May 18",
        yearKo: "5월 18일",
        text: {
          en: "Martial law now covers the whole country. Students protest in front of Chonnam National University, and paratroopers respond with violence.",
          ko: "비상계엄이 전국으로 확대됩니다. 전남대학교 앞에서 학생들이 항의하자 공수부대가 폭력으로 진압합니다.",
        },
      },
      {
        year: "May 21",
        yearKo: "5월 21일",
        text: {
          en: "At around 1 p.m., troops fire on the crowd in front of the Provincial Office. Citizens take up arms, and the troops withdraw from the city center.",
          ko: "오후 1시쯤, 계엄군이 도청 앞에 모인 시민들에게 총을 쏩니다. 시민들이 무장하고, 계엄군은 시내에서 물러납니다.",
        },
      },
      {
        year: "May 22–26",
        yearKo: "5월 22~26일",
        text: {
          en: "Citizens keep order themselves, share food, and donate blood. They hold rallies at the fountain.",
          ko: "시민들이 스스로 질서를 지키며 음식을 나누고 헌혈을 합니다. 분수대에서 궐기대회를 엽니다.",
        },
      },
      {
        year: "May 27",
        yearKo: "5월 27일",
        text: {
          en: "Before dawn, the army retakes the city. Citizens who stayed in the Provincial Office are killed or arrested.",
          ko: "새벽에 계엄군이 다시 들어옵니다. 도청에 남은 시민들이 목숨을 잃거나 붙잡힙니다.",
        },
      },
      {
        year: "1997",
        text: { en: "May 18 becomes a national day of commemoration.", ko: "5월 18일이 국가기념일이 됩니다." },
      },
      {
        year: "2011",
        text: {
          en: "Records of the uprising join the UNESCO Memory of the World Register.",
          ko: "5·18민주화운동 기록물이 유네스코 세계기록유산에 오릅니다.",
        },
      },
      {
        year: "2026",
        text: {
          en: "On May 18, the restored Provincial Office opens to the public.",
          ko: "5월 18일, 복원을 마친 옛 전남도청이 시민에게 문을 엽니다.",
        },
      },
    ],
  },

  story: [
    {
      en: "Take a look around. It’s peaceful here now, isn’t it? But back in May 1980, something life-changing happened right on this spot.",
      ko: "한번 둘러보세요. 지금은 참 평화롭죠? 하지만 1980년 5월, 바로 이 자리에서 많은 사람의 삶을 바꿔 놓은 일이 일어났어요.",
    },
    {
      en: "In 1979, Korea’s longtime president, Park Chung-hee, was assassinated. People across the country hoped for democracy. But instead, an army general named Chun Doo-hwan seized power. On May 17, 1980, martial law was extended to the whole country. Universities were shut down, and political activity was banned.",
      ko: "1979년, 오랫동안 대통령이던 박정희가 암살당했어요. 온 나라 사람들이 민주주의를 바랐지요. 하지만 전두환이라는 군 장성이 권력을 잡았어요. 1980년 5월 17일, 비상계엄이 전국으로 확대됐어요. 대학은 문을 닫았고 정치 활동이 금지됐어요.",
    },
    {
      en: "The very next day, students here in Gwangju came out to protest, and soldiers beat them badly. When ordinary people saw that, they couldn’t just sit at home. Taxi drivers, workers, mothers, and students all came together. Think about it. What would you have done?",
      ko: "바로 다음 날, 이곳 광주의 학생들이 거리로 나와 항의했고, 군인들은 학생들을 심하게 때렸어요. 그 모습을 본 보통 사람들은 집에 가만히 있을 수 없었어요. 택시 기사, 노동자, 어머니들, 학생들이 모두 함께 나섰어요. 생각해 보세요. 여러분이라면 어떻게 하셨을까요?",
    },
    {
      en: "On May 21, soldiers opened fire on the crowd in front of that white building, the Provincial Office. Some citizens took up arms, and the military pulled out of the city for a few days. Gwangju was cut off from the outside world. Still, people shared rice balls and lined up to donate blood. They gathered at this fountain and spoke freely, one after another.",
      ko: "5월 21일, 군인들이 저 하얀 건물, 도청 앞에 모인 시민들에게 총을 쐈어요. 일부 시민은 무기를 들었고, 군은 며칠 동안 도시 밖으로 물러났어요. 광주는 바깥세상과 끊겼어요. 그래도 사람들은 주먹밥을 나누고, 줄을 서서 헌혈했어요. 이 분수대에 모여 한 사람씩 자유롭게 이야기했어요.",
    },
    {
      en: "Early on the morning of May 27, the army came back in. A group of citizens stayed inside the Provincial Office until the very end, and some of them never made it home.",
      ko: "5월 27일 이른 새벽, 군이 다시 들어왔어요. 시민들 몇몇은 끝까지 도청 안에 남아 있었고, 그중 몇 분은 끝내 집으로 돌아가지 못했어요.",
    },
    {
      en: "An official investigation later confirmed that 166 civilians died during those ten days. Some people are still missing, and others passed away later from their injuries. But Gwangju never forgot, and it helped push all of Korea toward democracy. So as you stand here today, please remember this: democracy didn’t come for free.",
      ko: "나중에 공식 조사에서 그 열흘 동안 민간인 166명이 숨진 것이 확인됐어요. 아직 행방을 모르는 분들도 있고, 그때 다친 몸으로 뒤에 세상을 떠난 분들도 있어요. 하지만 광주는 결코 잊지 않았고, 대한민국 전체를 민주주의로 이끄는 데 힘을 보탰어요. 그러니 오늘 이 자리에 서서 이것만은 기억해 주세요. 민주주의는 거저 오지 않았다는 것을요.",
    },
  ],

  sights: [
    {
      name: { en: "The fountain", ko: "분수대" },
      text: {
        en: "In May 1980, citizens used the fountain as a speaker’s platform. They held five rallies to defend democracy here during the uprising.",
        ko: "1980년 5월, 시민들은 분수대를 연단으로 삼았습니다. 항쟁 기간에 이곳에서 민주수호 시민궐기대회가 다섯 번 열렸습니다.",
      },
      photo: {
        src: "images/may18-aerial.jpg",
        alt: {
          en: "The square from above, with the round fountain in front of the long white Provincial Office",
          ko: "위에서 내려다본 5·18민주광장. 둥근 분수대 뒤로 길고 하얀 옛 전남도청이 보인다",
        },
        by: "이창훈",
        taken: "2026-07",
        photoId: "ECTy95",
      },
    },
    {
      name: { en: "Former South Jeolla Provincial Office", ko: "옛 전남도청" },
      text: {
        en: "The headquarters of the citizens during the uprising. Exhibitions now fill the restored buildings, including the former police headquarters in this photo.",
        ko: "항쟁 기간 시민들의 본부였던 곳입니다. 복원한 건물마다 전시가 열리고 있습니다. 사진은 그 가운데 하나인 옛 전남도경찰국입니다.",
      },
      photo: {
        src: "images/may18-police.jpg",
        alt: {
          en: "The restored white building of the former South Jeolla Provincial Police",
          ko: "복원된 하얀 옛 전남도경찰국 건물",
        },
        by: "이창훈",
        taken: "2026-07",
        photoId: "VU0IuZ",
      },
    },
    {
      name: { en: "Democracy Bell", ko: "민주의 종" },
      text: {
        en: "A large bell in a traditional pavilion on the square. For the May 18 anniversary in 2025, it was rung 33 times, starting at 5:18 p.m.",
        ko: "광장 한쪽의 전통 누각 안에 있는 큰 종입니다. 2025년 5·18 기념일에는 오후 5시 18분에 33번 울렸습니다.",
      },
      photo: {
        src: "images/may18-bell.jpg",
        alt: {
          en: "The tiled pavilion of the Democracy Bell, seen through a gap between white buildings",
          ko: "하얀 건물 사이로 보이는 민주의 종 누각",
        },
        by: "이창훈",
        taken: "2026-07",
        photoId: "J6SgAn",
      },
    },
    {
      name: { en: "May 18 Archives", ko: "5·18민주화운동기록관" },
      text: {
        en: "A free museum at 221 Geumnam-ro that keeps the records listed by UNESCO. It stands on the street where citizens marched in May 1980. Open 9 a.m. to 6 p.m. Closed on Mondays, January 1, Lunar New Year’s Day (Seollal), and Chuseok Day. If a Monday is a public holiday, it may close on the next day instead, so call 062-613-8204 to check.",
        ko: "유네스코 세계기록유산에 오른 기록물을 보관하는 무료 전시관입니다. 주소는 금남로 221이고, 1980년 5월 시민들이 행진한 거리에 있습니다. 09:00~18:00에 열고, 매주 월요일과 1월 1일, 설날·추석 당일에 쉽니다. 월요일이 공휴일이면 다음 날 쉴 수 있으니 062-613-8204로 확인하세요.",
      },
      photo: {
        src: "images/may18-archives.jpg",
        alt: {
          en: "The seven-story May 18 Archives building behind a green ginkgo tree on Geumnam-ro",
          ko: "금남로 은행나무 뒤로 보이는 5·18민주화운동기록관 건물",
        },
        by: "김지호",
        taken: "2018-04",
        photoId: "D6Qewa",
      },
    },
  ],

  faq: [
    {
      q: { en: "Are there tours in English?", ko: "영어 해설이 있나요?" },
      a: {
        en: "Yes. The former Provincial Office offers tours in English. Book at least three days ahead on its website, or call 062-601-4185.",
        ko: "네. 옛 전남도청에서 영어 해설을 신청할 수 있습니다. 누리집에서 3일 전까지 예약하거나 062-601-4185로 문의하면 됩니다.",
      },
      link: {
        text: { en: "Book a tour (Korean website)", ko: "전시해설 예약하기" },
        url: { en: "https://518history.go.kr/reserve/apply/rsrvApply02.do", ko: "https://518history.go.kr/reserve/apply/rsrvApply02.do" },
      },
    },
    {
      q: { en: "What does “5·18” mean?", ko: "“5·18”은 무슨 뜻인가요?" },
      a: {
        en: "It is the date, May 18. Koreans often name important events after the day they happened. It is read “o-il-pal” (오일팔).",
        ko: "5월 18일이라는 날짜입니다. 한국에서는 중요한 사건을 일어난 날짜로 부르는 일이 많습니다. ‘오일팔’이라고 읽습니다.",
      },
    },
    {
      q: { en: "What is Sangmugwan?", ko: "상무관은 어떤 곳인가요?" },
      a: {
        en: "A hall beside the square, now part of the exhibition. From May 22, 1980, citizens laid the identified victims here, and people lined up to pay their respects. Please keep your voice low inside.",
        ko: "광장 옆에 있는 건물로, 지금은 전시 공간입니다. 1980년 5월 22일부터 신원이 확인된 희생자들을 이곳에 모셨고, 시민들이 줄을 서서 추모했습니다. 안에서는 조용히 관람해 주세요.",
      },
    },
    {
      q: { en: "Are there rules inside the former Provincial Office?", ko: "옛 전남도청 안에서 지킬 점이 있나요?" },
      a: {
        en: "Food, drinks, pets, selfie sticks, and tripods are not allowed. Children under 7 must be with an adult.",
        ko: "음식물과 음료, 반려동물, 셀카봉, 삼각대는 가지고 들어갈 수 없습니다. 7세 미만 어린이는 보호자와 함께 있어야 합니다.",
      },
    },
    {
      q: { en: "How do I get there from the KTX station?", ko: "KTX역에서 어떻게 가나요?" },
      a: {
        en: "Take the metro from Gwangju Songjeong Station to Culture Complex Station (문화전당역), then use Exit 3, 4, or 5.",
        ko: "광주송정역에서 지하철을 타고 문화전당역에서 내려 3~5번 출입구로 나오면 됩니다.",
      },
    },
    {
      q: { en: "What else is close by?", ko: "가까이에 또 무엇이 있나요?" },
      a: {
        en: "The Asia Culture Center is right behind the former Provincial Office, and Jeonil Building 245 stands across the street.",
        ko: "옛 전남도청 바로 뒤에 국립아시아문화전당이 있고, 길 건너편에 전일빌딩245가 있습니다.",
      },
    },
  ],

  sources: [
    ["May 18 Democratic Uprising Archives: historic sites (Korean)", "5·18민주화운동기록관: 5·18사적지", "https://www.518archives.go.kr/dcma/DcmaPageLink.do?link=1040000&baseMenuNo=1000000"],
    ["May 18 Democratic Uprising Archives: chronology (Korean)", "5·18민주화운동기록관: 5·18민주화운동 경과", "https://www.518archives.go.kr/dcma/DcmaPageLink.do?link=1010000&baseMenuNo=1000000"],
    ["166 civilian deaths: 2024 final report of the May 18 truth commission, reported by Yonhap News (Korean)", "민간인 사망 166명: 5·18민주화운동 진상규명조사위원회 2024년 종합보고서(연합뉴스 보도)", "https://www.yna.co.kr/view/AKR20240624121151004"],
    ["Causes of the 166 deaths: the commission’s 2024 detailed reports, reported by Yonhap News (Korean)", "166명의 사망 원인: 같은 위원회 2024년 개별 보고서(연합뉴스 보도)", "https://www.yna.co.kr/view/AKR20240301036700054"],
    ["Former Provincial Office: visitor information (Korean)", "옛전남도청복원추진단: 관람 안내", "https://518history.go.kr/webContents/page005.do"],
    ["Former Provincial Office: permanent exhibitions (Korean)", "옛전남도청복원추진단: 상설전시", "https://518history.go.kr/webContents/page006.do?tab=1"],
    ["Former Provincial Office: Sangmugwan (Korean)", "옛전남도청복원추진단: 상무관", "https://518history.go.kr/webContents/page006.do?tab=6"],
    ["UNESCO Memory of the World: May 18 archives", "유네스코 세계기록유산: 5·18민주화운동 기록물", "https://www.unesco.org/en/memory-world/human-rights-documentary-heritage-1980-archives-may-18th-democratic-uprising-against-military-regime"],
    ["May 18 Democratic Uprising Archives: visitor information (Korean)", "5·18민주화운동기록관: 이용안내", "https://www.518archives.go.kr/dcma/DcmaPageLink.do?baseMenuNo=5060000&link=5060100"],
    ["VisitKorea: May 18 Archives (Korean)", "한국관광공사: 5·18민주화운동기록관", "https://korean.visitkorea.or.kr/detail/ms_detail.do?cotid=95c89ec7-bed2-4d33-932e-079f5b89b504"],
    ["Gwangju City press release: Democracy Bell, 2025 (Korean file)", "광주광역시 보도자료: 민주의 종 타종, 2025(파일)", "https://www.gwangju.go.kr/fileDownload.do?fileSe=BB&fileKey=BD_0000000027%7C19889&fileSn=1&boardId=BD_0000000027&seq=19889"],
    ["Ministry of Culture: former Provincial Office reopening (Korean)", "문화체육관광부: 옛 전남도청 정식 개관", "https://www.mcst.go.kr/site/s_notice/press/pressView.jsp?pSeq=22436"],
  ].map(([en, ko, url]) => ({ title: { en, ko }, url, checked: "2026-12-22" })),
};
