/*
  지도 자료

  - 지도 그림(images/map-downtown.svg, map-city.svg)은 OpenStreetMap 자료로 그렸습니다.
  - bounds 는 그림의 서쪽, 동쪽, 남쪽, 북쪽 끝 좌표입니다. 그림을 바꾸지 않으면 고치지 마세요.
  - at : [위도, 경도].  place : data/places.js 의 id.  search : 네이버 지도에서 찾을 이름
*/

const MAPS = [
  {
    id: "downtown",
    image: "images/map-downtown.svg",
    bounds: { west: 126.908, east: 126.9255, south: 35.137, north: 35.1509 },
    title: { en: "Downtown", ko: "시내" },
    text: {
      en: "Four of the five places are here. Yangnim is about 15 minutes on foot from the square.",
      ko: "다섯 곳 가운데 네 곳이 모여 있습니다. 광장에서 양림동까지 걸어서 15분쯤 걸립니다.",
    },
    spots: [
      { place: "may18-square", at: [35.14745, 126.91931], search: "5·18민주광장" },
      { place: "acc", at: [35.1474, 126.92075], search: "국립아시아문화전당" },
      { place: "yangnim", at: [35.14025, 126.91686], search: "양림동 펭귄마을" },
      { place: "jeonil245", at: [35.14836, 126.91874], search: "전일빌딩245" },
    ],
    labels: [
      { name: { en: "Culture Complex Station", ko: "문화전당역" }, at: [35.14625, 126.9199] },
      { name: { en: "Namgwangju Station", ko: "남광주역" }, at: [35.13947, 126.92288], side: "left" },
      { name: { en: "May 18 Archives", ko: "5·18민주화운동기록관" }, at: [35.14945, 126.91636] },
      { name: { en: "Missionary Wilson’s House", ko: "우일선 선교사 사택" }, at: [35.1387, 126.91242] },
    ],
  },
  {
    id: "city",
    image: "images/map-city.svg",
    bounds: { west: 126.782, east: 127.03, south: 35.095, north: 35.185 },
    title: { en: "The whole city", ko: "도시 전체" },
    text: {
      en: "Mudeungsan rises on the east side. Gwangju Songjeong Station, where KTX trains stop, is on the west side, and the green line is the metro.",
      ko: "동쪽에 무등산이, 서쪽에 KTX가 서는 광주송정역이 있습니다. 초록색 선은 지하철입니다.",
    },
    spots: [{ place: "mudeungsan", at: [35.13417, 126.95523], search: "무등산국립공원 증심사" }],
    labels: [
      { name: { en: "KTX station", ko: "광주송정역" }, at: [35.13763, 126.79168], side: "right" },
      { name: { en: "Bus terminal", ko: "버스터미널" }, at: [35.1604, 126.8794] },
      { name: { en: "Downtown", ko: "시내" }, at: [35.14745, 126.9193] },
    ],
  },
];

const MAP_SOURCES = [
  { title: { en: "Map data: OpenStreetMap contributors (ODbL)", ko: "지도 자료: OpenStreetMap 기여자 (ODbL)" }, url: "https://www.openstreetmap.org/copyright", checked: "2026-12-22" },
];
