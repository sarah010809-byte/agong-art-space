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
        { href: "project.html?g=EXHIBITION", label: "Exhibition · 설치" },
        { href: "project.html?g=ARTWORK", label: "Artwork · 작품 · 설치" },
      ],
    },
    {
      href: "space.html", label: "SPACE",
      sub: [
        { href: "project.html?g=HEALING%20SPACE", label: "Healing Space · 치유 공간" },
        { href: "project.html?g=LIVING%20SPACE", label: "Living Space · 주거 공간" },
        { href: "project.html?g=ART%20SPACE", label: "Art Space · 예술 공간" },
      ],
    },
    { href: "story.html", label: "STORY" },
  ],

  // 홈 하단 갤러리(SELECTED PROJECTS) 순서: 아임웹과 같은 사진 순서. id는 눌렀을 때 이동할 프로젝트
  home_gallery: [{"image": "images/uploads/ewha-bookstore/05.jpg", "id": "ewha-bookstore"}, {"image": "images/uploads/joseon-art-wall/02.jpg", "id": "joseon-art-wall"}, {"image": "images/uploads/signage-cerebro/09.jpg", "id": "signage-cerebro"}, {"image": "images/uploads/hommage-clinic/25.jpg", "id": "hommage-clinic"}, {"image": "images/uploads/leaders-derma/09.jpg", "id": "leaders-derma"}, {"image": "images/uploads/mapo-riverpark/10.jpg", "id": "mapo-riverpark"}, {"image": "images/uploads/singil-estium/13.jpg", "id": "singil-estium"}, {"image": "images/uploads/mapo-welstream/08.jpg", "id": "mapo-welstream"}, {"image": "images/uploads/lausanne-booth/06.jpg", "id": "lausanne-booth"}, {"image": "images/uploads/mother-baby/10.jpg", "id": "mother-baby"}, {"image": "images/uploads/dongdaemun-archive/08.jpg", "id": "dongdaemun-archive"}],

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

  // ART 페이지 (아임웹 ART 페이지와 같은 구성: 제목 + 문구, 사진 2장과 설명)
  art: {
    title: "Art",
    tagline: "Art as a way to\nunderstand, connect, and care.",
    left: { image: "", caption: "예술은 감정을 표현하는 방식이자\n서로를 이해하고 연결하는 하나의 언어가 됩니다." },
    right: { image: "", caption: "아공은 예술을 매개로 사람의 마음을 들여다보고, 새로운 관계와 경험이 시작되는 순간을 만듭니다." },
  },

  // SPACE 페이지 (Projects 목록): 위쪽 탭은 프로젝트의 filter 값과 같아야 합니다
  space: {
    title: "Projects",
    tagline: "we create spaces where art\nand people can meet.",
    filters: ["ALL", "ART", "SPACE", "EXHIBITION", "ART THERAPY"],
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
