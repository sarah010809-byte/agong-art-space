// 사이트 공통 문구·메뉴·연락처 — 여기만 고치면 전체 페이지에 반영됩니다.
// (클라이언트 자료가 구글드라이브로 오면 이 파일의 문구·이미지 경로를 교체)
window.SITE = {
  name: "AGONG",
  name_ko: "아공",

  // 로고 파일(구글드라이브 자료). 비어 있으면 글자 "AGONG"로 대신 표시됩니다.
  logo_image: "", // 헤더·푸터용 (초록 로고) 예: "images/uploads/logo.png"
  logo_white_image: "", // 메뉴 패널용 (흰색 로고)
  watermark_image: "", // 소개 섹션의 큰 연한 로고 (없으면 logo_image를 연하게 사용)

  // 햄버거 메뉴(오른쪽에서 열리는 패널). sub가 있으면 눌러서 펼쳐집니다.
  nav: [
    { href: "about.html", label: "ABOUT" },
    {
      href: "art.html", label: "ART",
      sub: [
        { href: "art.html?f=EXHIBITION", label: "Exhibition · 설치" },
        { href: "art.html?f=ARTWORK", label: "Artwork · 작품 · 설치" },
      ],
    },
    {
      href: "space.html", label: "SPACE",
      sub: [
        { href: "space.html?f=HEALING%20SPACE", label: "Healing Space · 치유 공간" },
        { href: "space.html?f=LIVING%20SPACE", label: "Living Space · 주거 공간" },
        { href: "space.html?f=ART%20SPACE", label: "Art Space · 예술 공간" },
      ],
    },
    { href: "story.html", label: "STORY" },
  ],

  hero: {
    eyebrow: "AGONG | ART + SPACE",
    title: "Art Supports Life.",
    sub_ko: "예술은 삶을 돕습니다.",
    sub_en: "We create a new space with art.",
    desc_ko: "예술치유와 환경심리의 관점으로,\n머무는 사람이 회복하는 공간을 만듭니다.",
    cta: [
      { label: "작업 보기", href: "space.html", style: "solid" },
      { label: "START A PROJECT", href: "contact.html", style: "line" },
    ],
  },

  intro_title: "Art, Space, and\nthe Experience of Care.",

  // 홈 슬라이더 (5초마다 자동으로 넘어감, 좌우 화살표·드래그·점 이동 가능)
  // image가 비어 있으면 회색 자리표시로 보입니다. 가로 12 : 세로 5 비율, 최대 높이 700px.
  slider: [
    { image: "", image_mobile: "", alt: "슬라이드 1", href: "" },
    { image: "", image_mobile: "", alt: "슬라이드 2", href: "" },
    { image: "", image_mobile: "", alt: "슬라이드 3", href: "" },
  ],
  slider_interval: 5000,

  // 홈 중간 소개 (큰 로고 + 굵은 문구 + 오른쪽 본문)
  home_about: {
    title_ko: "예술과 공간 사이,\n사람을 위한 경험을 만듭니다.",
    body_ko:
      "아공은 예술이 사람과 환경에 미치는 가치를 연구하고, 공간과 전시로 구현한다.\n예술치유와 환경심리의 관점으로, 기획부터 시공까지 머무는 사람이 회복하는 공간을 완성한다.",
  },

  about: {
    headline: "Art and space, connected through people.",
    body_ko:
      "아공은 예술이 사람과 환경에 미치는 가치를 연구하고, 공간과 전시로 구현한다.\n예술치유와 환경심리의 관점으로, 기획부터 시공까지 머무는 사람이 회복하는 공간을 완성한다.",
    image: "",
  },

  // ART 페이지: 필터는 메뉴의 하위 항목과 같아야 합니다 (프로젝트의 category 값)
  art: {
    headline: "Art as a way to understand, connect, and care.",
    filters: ["ALL", "EXHIBITION", "ARTWORK"],
  },

  space: {
    headline: "Projects we create spaces where art and people can meet.",
    filters: ["ALL", "HEALING SPACE", "LIVING SPACE", "ART SPACE"],
  },

  contact: {
    headline: "START A PROJECT",
    desc_ko: "프로젝트에 대해 편하게 문의해 주세요.",
    email: "",
    phone: "",
    address: "",
    instagram: "",
    // 문의 폼은 정적 사이트라 별도 서비스(예: Formspree) 연결이 필요합니다. 연결 전에는 메일 링크로 동작.
    form_action: "",
  },

  footer: {
    tagline_ko: "예술과 공간을 통해\n사람의 회복과 성장을 돕는\n창작 및 공간 기획 스튜디오입니다.",
    copyright: "© AGONG. All rights reserved.",
    terms_href: "#", // 이용약관 페이지가 생기면 경로 입력
    privacy_href: "#", // 개인정보처리방침 페이지가 생기면 경로 입력
  },
};
