# 반응형 포트폴리오 웹사이트 (Vanilla HTML/CSS/JS)

외부 프레임워크 없이 순수 HTML, CSS, JavaScript로 구현한 반응형 포트폴리오 웹사이트입니다.
사용자 이벤트 → 상태 변경 → 화면 업데이트 흐름과 GitHub API 비동기 연동을 중심으로 구성했으며, GitHub Pages로 배포했습니다.

## 배포 및 저장소 URL
- **배포 사이트 (GitHub Pages):** https://croario.github.io/A-portfolio/
- **GitHub 저장소:** https://github.com/CroaRio/A-portfolio

## 사용 기술
- **HTML5:** 시맨틱 마크업(`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), 폼 `<label>` 연결
- **CSS3:** CSS 변수(`:root`, `[data-theme="dark"]`), Flexbox(네비게이션), Grid(`auto-fit`, `minmax` 프로젝트 카드), 모바일 퍼스트 반응형(`768px`, `1024px`)
- **JavaScript (ES6+):** `const`/`let`, `addEventListener`, 화살표 함수, 구조분해 할당, 템플릿 리터럴, `map`/`forEach`, `fetch` + `async/await` + `try/catch`, `IntersectionObserver`, `localStorage`

## 주요 기능 및 동작 기준값
- **반응형 레이아웃:** 모바일 퍼스트 기준, `768px`(태블릿) / `1024px`(데스크톱) 브레이크포인트 적용
- **햄버거 메뉴 토글:** 모바일에서 `classList.toggle('active')`로 메뉴 열기/닫기
- **네비게이션 스타일 변경:** 스크롤 `60px` 이상일 때 `.scrolled` 클래스 적용
- **스크롤 탑 버튼:** 스크롤 `300px` 이상일 때 버튼 표시, 클릭 시 최상단 이동
- **스크롤 애니메이션:** `IntersectionObserver` 사용 (`threshold: 0.2`)
- **다크 모드 상태 유지:** 토글 시 `[data-theme="dark"]` 적용 및 `localStorage` 저장으로 새로고침 후에도 유지
- **폼 유효성 검사:** 이름, 이메일, 메시지 필수값 및 이메일 형식 검증, 입력 필드 근처 에러 메시지 표시, `event.preventDefault()` 후 성공 메시지 출력
- **GitHub API 연동:** `https://api.github.com/users/{본인아이디}/repos` 호출 및 로딩/성공/에러/빈 상태 UI 처리

## 스크린샷
- **데스크톱 화면:** `images/데스크톱-화면-캡처.png` 
![데스크톱 화면](images/데스크톱-화면-캡처.png)
- **모바일 화면:** `images/모바일-화면-캡처.jpg` 
![모바일 화면](images/모바일-화면-캡처.jpg)
- **다크 모드 화면:** `images/다크모드-화면-캡처.png` 
![다크모드 화면](images/다크모드-화면-캡처.png)
 
 
## 보너스 문제
 
 #### 프로젝트 필터링
 ![프로젝트 필터링](images/프로젝트-필터링.png)


 #### 타이핑 효과
 ![타이핑 효과](images/타이핑-효과.png)



 #### 폼 실제 전송
 ![폼 실제 전송](images/폼-실제-전송.png)



 #### 시스템다크 모드 감지
 ```
 const STORAGE_KEY = "portfolio_theme";
 const savedTheme = localStorage.getItem(STORAGE_KEY);
 const systemPrefersDark =
  window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
 let currentTheme = savedTheme || (systemPrefersDark ? "dark" : "light");
 ```
 **동작 방식:** 이미 다크/라이트 모드를 한 번 눌러 localStorage에 저장된 값이 있다면 그 값을 우선 쓰고, 처음 방문해서 저장된 값이 없을 때만 시스템의 다크 모드 여부를 반영합니다.