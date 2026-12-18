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

---

## 학습 목표 정리 (스스로 설명하기)

### 1. HTML 시맨틱 태그를 사용하는 이유와 구조 설계 기준
- **왜 사용할까?** `<div>`만 잔뜩 쓰면 화면 모양은 비슷해도 문서의 의미와 역할이 드러나지 않습니다. `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` 같은 시맨틱 태그를 쓰면 검색엔진(SEO)과 화면 낭독기(접근성)가 페이지 구조를 정확히 이해할 수 있고, 코드를 읽는 사람도 각 영역의 역할을 한눈에 파악할 수 있습니다.
- **내 구조 설계 기준:** 페이지의 큰 뼈대를 `<header>`(상단 메뉴/테마 토글), `<main>`(핵심 콘텐츠), `<footer>`(저작권/소셜 링크)로 나누고, `<main>` 안에 **Hero → About → Skills → Projects → Contact** 6개 섹션(미션 기준 섹션 구성)을 위에서 아래로 읽히는 스토리 순서대로 배치했습니다. GitHub 저장소 카드 하나하나에는 `<article class="project-card">`를 사용해 독립적인 항목임을 나타냈고, 입력창마다 `<label for="...">`와 `id`를 맞춰 접근성을 높였습니다.

### 2. CSS Flexbox와 Grid의 차이와 선택 기준
- **모바일 퍼스트의 성능 이점:** 기본 규칙을 모바일에 맞추면 저사양·모바일 환경에서 불필요한 데스크톱 스타일 재정의와 과도한 레이아웃 계산을 줄일 수 있고, `min-width` 미디어 쿼리로 필요한 확장 규칙만 단계적으로 적용해 유지보수성과 초기 렌더링 효율을 함께 높일 수 있습니다.
- **핵심 차이:** **Flexbox**는 한 줄(행 또는 열) 방향으로 아이템을 배치하고 간격·정렬을 맞추는 **1차원 레이아웃**에 강하고, **Grid**는 가로와 세로를 동시에 나누어 표/카드 격자를 짜는 **2차원 레이아웃**에 최적화되어 있습니다.
- **언제 무엇을 선택할까?**
  - **Flexbox 선택:** 상단 네비게이션 바(`display: flex`로 로고는 왼쪽, 메뉴와 다크 모드 버튼은 오른쪽 배치)처럼 한 줄 안에서 요소를 정렬하고 간격을 띄울 때 사용했습니다.
  - **Grid 선택:** GitHub 프로젝트 카드 목록(`display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));`)처럼 화면 크기에 맞춰 여러 열과 행으로 카드를 균등하게 반응형 배치할 때 사용했습니다.

### 3. `querySelector`로 DOM을 선택하고 `addEventListener`로 이벤트를 연결하는 흐름
- **비유로 이해하기:** `querySelector`는 HTML 문서에서 조작할 **스위치나 전광판(DOM 요소)을 찾는 리모컨 조준**이고, `addEventListener`는 그 요소에 **"클릭하거나 입력할 때 이 동작을 실행해!"라고 규칙을 달아주는 배선 연결**입니다.
- **실제 동작 흐름:** 예를 들어 `#themeToggle` 버튼을 `querySelector("#themeToggle")`로 찾은 뒤 `themeToggle.addEventListener("click", ...)`을 연결해 두면, 사용자가 버튼을 누를 때마다 등록된 콜백 함수가 실행되어 테마를 전환합니다. HTML에 `onclick`을 직접 쓰지 않고 JS에서 `addEventListener`로 모아서 관리하면 구조와 동작을 깔끔하게 분리할 수 있습니다.

- **이벤트 위임(Event Delegation):** 요소마다 `addEventListener`를 따로 달지 않고, 부모 요소(예: #projectFilters, #projectsGrid)에 리스너 하나만 연결해 `event.target`으로 실제 클릭된 자식 요소를 판별하는 기법입니다.

- **장점:** 부모 요소에 이벤트 리스너를 한 번만 등록해 자식 요소의 이벤트를 처리하면, 동적으로 렌더링되는 프로젝트 카드나 언어 필터 버튼에도 별도 재연결 없이 대응할 수 있고, 등록할 리스너 수가 줄어서 메모리 사용량과 관리 비용을 줄일 수 있습니다.

### 4. 화살표 함수, 구조분해 할당, 배열 메서드(`map` / `filter`)의 필요성과 사용법
- **화살표 함수 (`(x) => ...`):** 함수를 간결하게 표현하고 콜백 함수(이벤트 리스너나 배열 메서드 안에 들어가는 함수)를 읽기 쉽게 작성할 때 유용합니다.
- **구조분해 할당 (`const { name, stargazers_count: stars, language } = repo`):** API에서 받아온 큰 객체나 배열에서 필요한 값만 변수로 쏙 꺼내 쓸 때 코드를 짧고 명확하게 만들어 줍니다.
- **배열 메서드 (`map` / `filter` / `forEach`):**
  - `map`: GitHub 저장소 데이터 배열을 순회하며 각 항목을 `<article class="project-card">...</article>` HTML 문자열로 **변환**해 새 배열을 만들 때 사용했습니다.
  - `filter`: 보너스 기능인 언어별 필터링에서 선택한 언어와 일치하는 저장소만 **골라낼 때** `allRepos.filter((repo) => repo.language === selectedLanguage)` 형태로 활용할 수 있습니다.
  - `forEach`: 네비게이션 링크나 카드 요소들을 돌면서 이벤트 리스너를 붙이거나 클래스를 추가하는 등 **반복 작업**을 수행할 때 사용했습니다.

### 5. `fetch`와 `async/await`로 비동기 데이터를 가져오고 로딩/성공/실패/빈 상태를 UI로 표현한 방법
- **왜 `async/await`와 `try/catch`를 쓸까?** 네트워크로 GitHub API(`https://api.github.com/users/{아이디}/repos`)를 호출하면 결과가 오기까지 시간이 걸립니다. `async/await`를 쓰면 비동기 요청을 위에서 아래로 읽히는 순서처럼 깔끔하게 다룰 수 있고, `try/catch`로 감싸면 네트워크 오류나 `403` 레이트 리밋 같은 문제가 생겨도 페이지가 멈추지 않고 안전하게 예외를 처리할 수 있습니다.
- **상태별 UI 표현:**
  - **로딩 상태:** 요청을 시작하기 직전 상태 영역에 `"로딩 중..."` 안내를 띄워 데이터가 오고 있음을 알립니다.
  - **성공 상태:** 응답이 정상(`response.ok`)이고 데이터가 있으면 저장소 카드 목록을 `#projectsGrid`에 렌더링합니다.
  - **빈 상태:** 요청은 성공했지만 저장소 배열이 비어 있으면 `"표시할 프로젝트가 없습니다"` 메시지를 보여줍니다.
  - **에러 상태:** 실패하거나 `403` 등으로 `response.ok`가 거짓이 되면 `"프로젝트를 불러올 수 없습니다"` 메시지와 함께 `fetchGitHubRepos`를 다시 호출하는 **다시 시도** 버튼을 표시합니다.

### 6. 이벤트 → 상태 변경 → DOM 업데이트 연결 (React 상태-렌더링 흐름의 기초)
- **핵심 원리:** 화면을 직접 조각조각 마음대로 바꾸기보다, **① 사용자 이벤트 발생 → ② 상태(State) 값 변경 → ③ 변경된 상태에 맞춰 화면(DOM) 다시 그리기**라는 단방향 흐름을 따르는 것입니다. React의 `useState`와 렌더링이 바로 이 개념을 더 편리하게 추상화한 것입니다.
- **포트폴리오 속 예시:**
  1. **다크 모드:** `다크 모드` 버튼 **클릭(이벤트)** → `currentTheme`을 `"light"`/`"dark"`로 바꾸고 `localStorage`에 **저장(상태 변경)** → `data-theme` 속성과 버튼 글자/색상 **반영(DOM 업데이트)**.
  2. **GitHub 프로젝트 목록:** 페이지 로드 또는 `다시 시도` **클릭(이벤트)** → `allRepos`·`selectedLanguage`·로딩/에러 여부 **갱신(상태 변경)** → 상태에 맞는 메시지나 프로젝트 카드 **렌더링(DOM 업데이트)**.
  3. **문의 폼:** 입력(`input`)이나 제출(`submit`) **이벤트** → 입력값/이메일 형식 **검사(상태/검증 결과 판단)** → 필드별 에러 메시지 또는 성공 메시지 **표시(DOM 업데이트)**.

  현재 코드처럼 `currentTheme, allRepos, selectedLanguage`를 개별 변수로 두면 상태가 늘수록 추적하기 어려워집니다.
  
  - **상태를 하나의 객체로 묶는 이유:** `currentTheme`, `allRepos`, `selectedLanguage`처럼 흩어진 변수를 `const state = { theme, repos, selectedLanguage, isLoading, error }` 형태로 모으면 현재 화면 상태를 한 번에 파악·디버깅하기 쉽고, 상태 변경 규칙을 통제하기 좋습니다. 현재 앱의 스냅샷(테마, 저장소 목록, 선택된 언어, 로딩/에러 여부)을 한눈에 파악할 수 있습니다. 그리고 나중에 React의 상태 관리 구조로 옮겨 갈 때 경계를 나누기 수월합니다.
