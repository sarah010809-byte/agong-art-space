// 프로젝트(작업) 목록 — SPACE / ART / STORY 페이지와 홈 갤러리에 쓰입니다.
// category: ART 페이지 → "EXHIBITION" | "ARTWORK",  SPACE 페이지 → "HEALING SPACE" | "LIVING SPACE" | "ART SPACE"
// image가 비어 있으면 회색 자리표시 블록이 보입니다. (사진은 구글드라이브에서 받아 images/uploads/ 에 넣고 경로만 적기)
// 아래는 샘플입니다. 실제 자료가 오면 교체하세요.
window.PROJECTS = [
  {
    id: "sample-space-01",
    category: "HEALING SPACE",
    year: "2026",
    title_ko: "샘플 공간 프로젝트 1",
    title_en: "Sample Space Project 1",
    desc_ko: "프로젝트 설명이 들어갑니다.",
    image: "",
    images: [],
    featured: true,
  },
  {
    id: "sample-exhibition-01",
    category: "EXHIBITION",
    year: "2026",
    title_ko: "샘플 전시 1",
    title_en: "Sample Exhibition 1",
    desc_ko: "전시 설명이 들어갑니다.",
    image: "",
    images: [],
    featured: true,
  },
  {
    id: "sample-therapy-01",
    category: "LIVING SPACE",
    year: "2025",
    title_ko: "샘플 예술치유 프로그램 1",
    title_en: "Sample Art Therapy 1",
    desc_ko: "프로그램 설명이 들어갑니다.",
    image: "",
    images: [],
    featured: true,
  },
  {
    id: "sample-art-01",
    category: "ARTWORK",
    year: "2025",
    title_ko: "샘플 작품 1",
    title_en: "Sample Artwork 1",
    desc_ko: "작품 설명이 들어갑니다.",
    image: "",
    images: [],
    featured: false,
  },
  {
    id: "sample-space-02",
    category: "ART SPACE",
    year: "2025",
    title_ko: "샘플 공간 프로젝트 2",
    title_en: "Sample Space Project 2",
    desc_ko: "프로젝트 설명이 들어갑니다.",
    image: "",
    images: [],
    featured: false,
  },
  {
    id: "sample-exhibition-02",
    category: "EXHIBITION",
    year: "2024",
    title_ko: "샘플 전시 2",
    title_en: "Sample Exhibition 2",
    desc_ko: "전시 설명이 들어갑니다.",
    image: "",
    images: [],
    featured: false,
  },
];

// STORY 페이지(소식·기록) 글 목록
window.STORIES = [
  {
    id: "sample-story-01",
    date: "2026-11-02",
    title_ko: "샘플 글 제목",
    summary_ko: "글 요약이 들어갑니다.",
    image: "",
  },
];
