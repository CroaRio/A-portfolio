// 1. DOM 요소 선택
const header = document.querySelector("#header");
const hamburgerBtn = document.querySelector("#hamburgerBtn");
const navMenu = document.querySelector("#navMenu");
const navLinks = document.querySelectorAll(".nav-menu a");
const themeToggle = document.querySelector("#themeToggle");
const scrollTopBtn = document.querySelector("#scrollTopBtn");
const revealSections = document.querySelectorAll(".reveal");

const contactForm = document.querySelector("#contactForm");
const nameInput = document.querySelector("#nameInput");
const emailInput = document.querySelector("#emailInput");
const messageInput = document.querySelector("#messageInput");
const nameError = document.querySelector("#nameError");
const emailError = document.querySelector("#emailError");
const messageError = document.querySelector("#messageError");
const formSuccess = document.querySelector("#formSuccess");

// 2. 상태 변수 및 다크 모드 (localStorage 연동)
const STORAGE_KEY = "portfolio_theme";
const savedTheme = localStorage.getItem(STORAGE_KEY);
const systemPrefersDark =
  window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
let currentTheme = savedTheme || (systemPrefersDark ? "dark" : "light");

const applyTheme = (theme) => {
  if (theme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    themeToggle.textContent = "라이트 모드";
  } else {
    document.documentElement.removeAttribute("data-theme");
    themeToggle.textContent = "다크 모드";
  }
  currentTheme = theme;
  localStorage.setItem(STORAGE_KEY, theme);
};

applyTheme(currentTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme = currentTheme === "light" ? "dark" : "light";
  applyTheme(nextTheme);
});

// 3. 햄버거 메뉴 토글 & 네비게이션 부드러운 스크롤
hamburgerBtn.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("active");
  hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (targetId && targetId.startsWith("#")) {
      event.preventDefault();
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
      navMenu.classList.remove("active");
      hamburgerBtn.setAttribute("aria-expanded", "false");
    }
  });
});

// 4. 스크롤 이벤트 (네비게이션 스타일 변경: 60px / 스크롤 탑 버튼: 300px)
const HEADER_SCROLL_THRESHOLD = 60;
const SCROLL_TOP_THRESHOLD = 300;

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;

  if (scrollY >= HEADER_SCROLL_THRESHOLD) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }

  if (scrollY >= SCROLL_TOP_THRESHOLD) {
    scrollTopBtn.classList.add("visible");
  } else {
    scrollTopBtn.classList.remove("visible");
  }
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// 5. 스크롤 애니메이션 (IntersectionObserver, threshold: 0.2)
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

revealSections.forEach((section) => {
  observer.observe(section);
});

// 6. 폼 유효성 검사 (submit & input 이벤트)
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const validateName = () => {
  const value = nameInput.value.trim();
  if (!value) {
    nameError.textContent = "이름을 입력해주세요.";
    return false;
  }
  nameError.textContent = "";
  return true;
};

const validateEmail = () => {
  const value = emailInput.value.trim();
  if (!value) {
    emailError.textContent = "이메일을 입력해주세요.";
    return false;
  }
  if (!isValidEmail(value)) {
    emailError.textContent = "올바른 이메일 형식을 입력해주세요. (예: name@example.com)";
    return false;
  }
  emailError.textContent = "";
  return true;
};

const validateMessage = () => {
  const value = messageInput.value.trim();
  if (!value) {
    messageError.textContent = "메시지를 입력해주세요.";
    return false;
  }
  messageError.textContent = "";
  return true;
};

nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
messageInput.addEventListener("input", validateMessage);

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xeakgwpv";

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  formSuccess.textContent = "";

  const isNameOk = validateName();
  const isEmailOk = validateEmail();
  const isMessageOk = validateMessage();

  if (!(isNameOk && isEmailOk && isMessageOk)) {
    return;
  }

  const submitBtn = contactForm.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.textContent = "전송 중...";

  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        message: messageInput.value.trim()
      })
    });

    if (!response.ok) {
      throw new Error(`전송 실패 (${response.status})`);
    }

    formSuccess.textContent = "문의가 정상적으로 전송되었습니다! 감사합니다.";
    contactForm.reset();
  } catch (error) {
    formSuccess.textContent = "전송 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.";
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "보내기";
  }
});

// 7. GitHub API 연동 (로딩 / 성공 / 에러 / 빈 상태 UI)
const GITHUB_USERNAME = "CroaRio";
const projectsStatus = document.querySelector("#projectsStatus");
const projectsGrid = document.querySelector("#projectsGrid");
const projectFilters = document.querySelector("#projectFilters");

let allRepos = [];
let selectedLanguage = "All";

const renderProjectsStatus = (message, showRetry = false) => {
  projectsStatus.innerHTML = "";

  const textEl = document.createElement("p");
  textEl.textContent = message;
  projectsStatus.appendChild(textEl);

  if (showRetry) {
    const retryBtn = document.createElement("button");
    retryBtn.type = "button";
    retryBtn.className = "btn btn-secondary";
    retryBtn.textContent = "다시 시도";
    retryBtn.style.marginTop = "0.5rem";
    retryBtn.addEventListener("click", fetchGitHubRepos);
    projectsStatus.appendChild(retryBtn);
  }
};

const renderFilterButtons = (repos) => {
  const languages = ["All"];
  repos.forEach((repo) => {
    if (repo.language && !languages.includes(repo.language)) {
      languages.push(repo.language);
    }
  });

  projectFilters.innerHTML = languages
    .map((lang) => {
      const activeClass = lang === selectedLanguage ? "active" : "";
      return `<button type="button" class="filter-btn ${activeClass}" data-lang="${lang}">${lang}</button>`;
    })
    .join("");

  const buttons = projectFilters.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedLanguage = btn.dataset.lang;
      renderFilterButtons(allRepos);
      renderFilteredProjects();
    });
  });
};

const renderFilteredProjects = () => {
  const filtered =
    selectedLanguage === "All"
      ? allRepos
      : allRepos.filter((repo) => repo.language === selectedLanguage);

  projectsGrid.innerHTML = "";

  if (filtered.length === 0) {
    renderProjectsStatus("표시할 프로젝트가 없습니다");
    return;
  }

  projectsStatus.innerHTML = "";

  const cardsHtml = filtered
    .map((repo) => {
      const {
        name,
        description,
        html_url: htmlUrl,
        stargazers_count: stars,
        language,
      } = repo;

      return `
        <article class="project-card">
          <div>
            <h3>${name}</h3>
            <p>${description || "설명이 없는 저장소입니다."}</p>
          </div>
          <div>
            <p>언어: ${language || "미지정"} | ⭐ ${stars}</p>
            <a href="${htmlUrl}" target="_blank" rel="noopener noreferrer">저장소 보기 →</a>
          </div>
        </article>
      `;
    })
    .join("");

  projectsGrid.innerHTML = cardsHtml;
};

const fetchGitHubRepos = async () => {
  projectsGrid.innerHTML = "";
  projectFilters.innerHTML = "";
  renderProjectsStatus("로딩 중...");

  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=9`
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    if (!Array.isArray(data) || data.length === 0) {
      renderProjectsStatus("표시할 프로젝트가 없습니다");
      return;
    }

    allRepos = data;
    selectedLanguage = "All";
    renderFilterButtons(allRepos);
    renderFilteredProjects();
  } catch (error) {
    renderProjectsStatus("프로젝트를 불러올 수 없습니다", true);
  }
};

fetchGitHubRepos();

// 8. 보너스: Hero 타이핑 효과
const typingTarget = document.querySelector("#typingText");
const typingPhrases = [
  "이 효과는 보너스 문제 2번 '타이핑 효과' 입니다.",
  "오 신기해 간지난다!"
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typeEffect = () => {
  if (!typingTarget) return;

  const currentPhrase = typingPhrases[phraseIndex];

  if (!isDeleting) {
    charIndex += 1;
  } else {
    charIndex -= 1;
  }

  const visibleText = currentPhrase.slice(0, charIndex);
  typingTarget.innerHTML = `${visibleText}<span class="typing-cursor" aria-hidden="true">|</span>`;

  let delay = isDeleting ? 45 : 85;

  if (!isDeleting && charIndex === currentPhrase.length) {
    delay = 1400;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % typingPhrases.length;
    delay = 350;
  }

  setTimeout(typeEffect, delay);
};

typeEffect();