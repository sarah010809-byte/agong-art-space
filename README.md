# 아공 (AGONG) 포트폴리오 사이트

정적 HTML + 데이터 파일 구조. 빌드 없이 GitHub Pages에 그대로 올라갑니다.
(아임웹 시안 https://agong-art-space.imweb.me/ 의 레이아웃·메뉴 구조를 옮긴 것)

## 어디를 고치나
| 바꾸려는 것 | 파일 |
|---|---|
| 메뉴, 첫 화면 문구, 소개, 연락처, 푸터 | `data/site.js` |
| 프로젝트(작업)·전시·작품 목록, STORY 글 | `data/projects.js` |
| 색, 폰트, 간격 | `style.css` |
| 페이지 동작 | `script.js` |

## 클라이언트 자료 넣는 순서 (구글드라이브 → 사이트)
1. 드라이브에서 사진을 받아 `images/uploads/` 에 넣기 (파일명은 영문 소문자·숫자·하이픈, 한 장 2MB 이하 권장)
2. `data/projects.js` 에 항목 추가하고 `image: "images/uploads/파일명.jpg"` 로 연결
3. 브라우저에서 확인 후 commit → push
4. PDF 등 문서는 `files/` 에 넣기

## 작업 규칙
- 시작 전 `git pull`, 끝나면 commit + push
- 큰 영상은 100MB 미만으로 압축

## 아직 비어 있는 것
- 로고(헤더·푸터용 초록, 메뉴용 흰색), 슬라이더 이미지 3장, 실제 문구·사진, 연락처(`data/site.js`)
- 문의 폼: 정적 사이트라 `form_action`에 폼 서비스를 연결하기 전까지는 메일 앱을 여는 방식
- 도메인 연결, GitHub 저장소 생성
