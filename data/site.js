// 사이트 공통 문구·메뉴·연락처 — 여기만 고치면 전체 페이지에 반영됩니다.
// (클라이언트 자료가 구글드라이브로 오면 이 파일의 문구를 교체)
window.SITE = {
  name: "AGONG",
  name_ko: "아공",
  logo_image: "", // 로고 파일이 오면 예: "images/uploads/logo.svg"

  nav: [
    { href: "about.html", label: "ABOUT" },
    { href: "art.html", label: "ART" },
    { href: "space.html", label: "SPACE" },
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

  about: {
    headline: "Art and space, connected through people.",
    body_ko:
      "아공은 예술이 사람과 환경에 미치는 가치를 연구하고, 공간과 전시로 구현한다.\n예술치유와 환경심리의 관점으로, 기획부터 시공까지 머무는 사람이 회복하는 공간을 완성한다.",
    image: "",
  },

  art: {
    headline: "Art as a way to understand, connect, and care.",
  },

  space: {
    headline: "Projects we create spaces where art and people can meet.",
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
    copyright: "© AGONG. All rights reserved.",
  },
};
