const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const langToggle = document.getElementById("langToggle");
const langLabel = document.getElementById("langLabel");
const siteHeader = document.getElementById("siteHeader");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Translations (English / Arabic)
const TRANSLATIONS = {
  en: {
    pageTitle: "NourEddine BenAttous | Official Website",
    langButton: "عربي",
    langAria: "Switch to Arabic",
    navHome: "Home",
    navTransform: "Transformation",
    navGuide: "Training Guide",
    navAbout: "About",
    navLinks: "Links",
    heroBadge: "Official Portfolio • Algeria 🇩🇿",
    heroTitle: "NourEddine <span>BenAttous</span>",
    heroSubtitle: "MSc Student in AI & Data Science",
    heroLead: "Building practical tools across machine learning, data science, and Android — and sharing structured physique training through Ennori Performance.",
    skill1: "AI & Machine Learning",
    skill2: "Data Science",
    skill3: "Android Development",
    heroCtaGuide: "Training Guide",
    heroCtaTransform: "My Transformation",
    portraitNote: "Build. Learn. Improve.",
    transformKicker: "REAL PROGRESS",
    transformTitle: "Physique Transformation",
    transformIntro: "Real, natural progress built through consistency and the exact structured principles inside The Aesthetic Blueprint.",
    tagBefore: "BEFORE",
    tagAfter: "AFTER",
    reelsTitle: "Video Proof on Instagram Reels",
    reelsHint: "Tap to watch on Instagram",
    reel1: "Transformation Reel 01",
    reel2: "Transformation Reel 02",
    reel3: "Transformation Reel 03",
    reelSub: "Instagram Video",
    guideKicker: "ENNORI PERFORMANCE",
    guideEdition: "34-PAGE PDF GUIDE",
    guideOfficial: "OFFICIAL EDITION",
    guideHeadline: "A complete, structured roadmap to building an aesthetic physique.",
    guideSummary: "Built from years of consistent training — covering the exact split, exercise execution principles, and practical substitutions you can follow in any gym.",
    guideFeat1: "Complete hypertrophy split (Chest/Tri, Back/Rear Delt, Shoulders/Bi, Legs)",
    guideFeat2: "Training breakdown, key definitions & progression rules",
    guideFeat3: "Smart exercise substitutions for any gym equipment",
    guideFeat4: "Clean 34-page printable PDF for phone & desktop",
    orderWa: "Order via WhatsApp",
    instaDm: "Instagram DM",
    aboutKicker: "ABOUT ME",
    aboutTitle: "Curious by nature, disciplined by habit.",
    about1Title: "AI & Data Science",
    about1Desc: "Pursuing an MSc in Artificial Intelligence & Data Science, turning theory into useful data-driven systems.",
    about2Title: "Software & Android",
    about2Desc: "Designing simple, fast applications across Android and the web with a focus on clean user experience.",
    about3Title: "Ennori Performance",
    about3Desc: "Sharing structured strength training principles and practical fitness blueprints built from consistency.",
    linksKicker: "OFFICIAL CHANNELS",
    linksTitle: "Connect With Me",
    footerTagline: "Build <span>•</span> Learn <span>•</span> Improve",
    footerCopy: (y) => `© ${y} NourEddine BenAttous. All rights reserved.`
  },
  ar: {
    pageTitle: "نورالدين بن عتوس | الموقع الرسمي",
    langButton: "EN",
    langAria: "Switch to English",
    navHome: "الرئيسية",
    navTransform: "التحوّل",
    navGuide: "دليل التمارين",
    navAbout: "عني",
    navLinks: "الروابط",
    heroBadge: "الموقع الرسمي • الجزائر 🇩🇿",
    heroTitle: "نورالدين <span>بن عتوس</span>",
    heroSubtitle: "طالب ماجستير في الذكاء الاصطناعي وعلوم البيانات",
    heroLead: "أطوّر حلولاً عملية في تعلّم الآلة وعلوم البيانات وتطبيقات أندرويد — وأشارك برامج تدريبية منظّمة لبناء جسم متناسق عبر <span dir=\"ltr\">Ennori Performance</span>.",
    skill1: "الذكاء الاصطناعي وتعلّم الآلة",
    skill2: "علوم البيانات",
    skill3: "تطوير تطبيقات أندرويد",
    heroCtaGuide: "دليل التمارين",
    heroCtaTransform: "قصة التحوّل",
    portraitNote: "ابنِ. تعلّم. تطوّر.",
    transformKicker: "نتائج حقيقية",
    transformTitle: "تحوّل الجسم",
    transformIntro: "تطوّر طبيعي وحقيقي مبني على الاستمرارية والمبادئ المنظّمة نفسها الموجودة داخل دليل <span dir=\"ltr\">The Aesthetic Blueprint</span>.",
    tagBefore: "قبل",
    tagAfter: "بعد",
    reelsTitle: "مقاطع فيديو التحوّل على إنستغرام",
    reelsHint: "اضغط للمشاهدة على إنستغرام",
    reel1: "فيديو التحوّل 01",
    reel2: "فيديو التحوّل 02",
    reel3: "فيديو التحوّل 03",
    reelSub: "فيديو إنستغرام",
    guideKicker: "ENNORI PERFORMANCE",
    guideEdition: "دليل PDF من 34 صفحة",
    guideOfficial: "النسخة الرسمية",
    guideHeadline: "خطة كاملة ومنظّمة لبناء جسم متناسق ورياضي.",
    guideSummary: "مبني على سنوات من التدريب المستمر — يغطي تقسيمة التمارين الدقيقة، مبادئ الأداء الصحيح، والبدائل العملية لأي قاعة رياضة.",
    guideFeat1: "تقسيمة تضخيم عضلي كاملة (صدر/تراي، ظهر/كتف خلفي، أكتاف/باي، أرجل)",
    guideFeat2: "شرح مفصّل للتدريب، المصطلحات الأساسية، وقواعد التدرّج في الأوزان",
    guideFeat3: "بدائل ذكية للتمارين تناسب أي أجهزة متوفرة في قاعتك",
    guideFeat4: "ملف PDF أنيق من 34 صفحة جاهز للقراءة على الهاتف والحاسوب",
    orderWa: "اطلب عبر واتساب",
    instaDm: "راسلني على إنستغرام",
    aboutKicker: "نبذة عني",
    aboutTitle: "فضولي بالفطرة، منضبط بالعادة.",
    about1Title: "الذكاء الاصطناعي وعلوم البيانات",
    about1Desc: "أدرس الماجستير في الذكاء الاصطناعي وعلوم البيانات، وأركّز على تحويل النظريات إلى أنظمة عملية مفيدة.",
    about2Title: "البرمجة وأندرويد",
    about2Desc: "أصمّم تطبيقات بسيطة وسريعة على أندرويد والويب مع اهتمام كبير بتجربة المستخدم النظيفة.",
    about3Title: "<span dir=\"ltr\">Ennori Performance</span>",
    about3Desc: "أشارك أسس التدريب المنظّم وبرامج اللياقة العملية المبنية على الالتزام والاستمرارية.",
    linksKicker: "القنوات الرسمية",
    linksTitle: "تواصل معي",
    footerTagline: "ابنِ <span>•</span> تعلّم <span>•</span> تطوّر",
    footerCopy: (y) => `© ${y} نورالدين بن عتوس. جميع الحقوق محفوظة.`
  }
};

const LANG_KEY = "enori-portfolio-lang";
let currentLang = localStorage.getItem(LANG_KEY) === "ar" ? "ar" : "en";

function applyLanguage(lang) {
  currentLang = lang === "ar" ? "ar" : "en";
  const dict = TRANSLATIONS[currentLang];
  const currentYear = new Date().getFullYear();

  root.lang = currentLang;
  root.dir = currentLang === "ar" ? "rtl" : "ltr";
  document.title = dict.pageTitle;

  if (langLabel) langLabel.textContent = dict.langButton;
  if (langToggle) langToggle.setAttribute("aria-label", dict.langAria);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    const value = dict[key];
    if (typeof value === "function") {
      el.textContent = value(currentYear);
    } else if (typeof value === "string") {
      if (el.dataset.i18nHtml === "true") {
        el.innerHTML = value;
      } else {
        el.textContent = value;
      }
    }
  });
}

if (langToggle) {
  langToggle.addEventListener("click", () => {
    const nextLang = currentLang === "ar" ? "en" : "ar";
    localStorage.setItem(LANG_KEY, nextLang);
    applyLanguage(nextLang);
  });
}
applyLanguage(currentLang);

// Theme management (defaults to dark)
const THEME_KEY = "enori-portfolio-theme";
const savedTheme = localStorage.getItem(THEME_KEY);
if (savedTheme === "light" || savedTheme === "dark") {
  root.dataset.theme = savedTheme;
}

function updateThemeUI() {
  const isLight = root.dataset.theme === "light";
  if (themeToggle) {
    themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
    themeToggle.setAttribute("aria-pressed", String(isLight));
  }
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute("content", isLight ? "#f7f8fa" : "#0b0c0e");
  }
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = nextTheme;
    localStorage.setItem(THEME_KEY, nextTheme);
    updateThemeUI();
  });
}
updateThemeUI();

// Mobile navigation menu
function closeMenu() {
  if (!navLinks || !menuToggle) return;
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (event) => {
    if (navLinks.classList.contains("open") && !navLinks.contains(event.target) && !menuToggle.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("open")) {
      closeMenu();
      menuToggle.focus();
    }
  });
}

// Active section indicator (scroll-spy that handles bottom section reliably)
const sections = [...document.querySelectorAll("main section[id]")];
const navItems = [...document.querySelectorAll(".nav-link")];

function setActiveNav(sectionId) {
  navItems.forEach((item) => {
    item.classList.toggle("active", item.getAttribute("href") === `#${sectionId}`);
  });
}

function updateActiveNavOnScroll() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;

  root.style.setProperty("--scroll-progress", progress.toFixed(4));
  if (siteHeader) {
    siteHeader.classList.toggle("scrolled", scrollTop > 16);
  }

  if (sections.length === 0) return;

  const atBottom = Math.ceil(window.innerHeight + scrollTop) >= document.documentElement.scrollHeight - 40;
  if (atBottom) {
    setActiveNav(sections[sections.length - 1].id);
    return;
  }

  const probeY = scrollTop + Math.min(220, window.innerHeight * 0.35);
  let activeId = sections[0].id;

  for (const section of sections) {
    if (section.offsetTop <= probeY) {
      activeId = section.id;
    }
  }
  setActiveNav(activeId);
}

let scrollRafPending = false;
function scheduleScrollUpdate() {
  if (scrollRafPending) return;
  scrollRafPending = true;
  requestAnimationFrame(() => {
    scrollRafPending = false;
    updateActiveNavOnScroll();
  });
}

window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
window.addEventListener("resize", scheduleScrollUpdate, { passive: true });
updateActiveNavOnScroll();

// Scroll-triggered reveal choreography
const revealItems = [...document.querySelectorAll(".reveal")];
if (revealItems.length > 0) {
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  }
}

// Cursor-reactive border/surface glow on desktop cards
if (!prefersReducedMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.querySelectorAll(".glow-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    });
  });
}

// Transformation photo lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxBadge = document.getElementById("lightboxBadge");
const lightboxCounter = document.getElementById("lightboxCounter");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
const transformTriggers = [...document.querySelectorAll(".transform-trigger")];

if (lightbox && lightboxImg && transformTriggers.length > 0) {
  let activeIndex = 0;
  let lastTrigger = null;

  function renderLightbox(index) {
    activeIndex = (index + transformTriggers.length) % transformTriggers.length;
    const trigger = transformTriggers[activeIndex];
    const img = trigger.querySelector("img");
    const cardTag = trigger.parentElement.querySelector(".transform-tag");
    const isAfter = cardTag && cardTag.classList.contains("tag-after");
    const dict = TRANSLATIONS[currentLang];

    if (img) {
      lightboxImg.src = img.currentSrc || img.src;
      lightboxImg.alt = img.alt;
    }
    if (lightboxBadge) {
      lightboxBadge.textContent = isAfter ? dict.tagAfter : dict.tagBefore;
      lightboxBadge.className = `transform-tag ${isAfter ? "tag-after" : "tag-before"}`;
    }
    if (lightboxCounter) {
      lightboxCounter.textContent = `${activeIndex + 1} / ${transformTriggers.length}`;
    }
  }

  function openLightbox(index, triggerEl) {
    lastTrigger = triggerEl;
    renderLightbox(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxClose?.focus();
  }

  function closeLightbox() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    lastTrigger?.focus();
  }

  transformTriggers.forEach((trigger, idx) => {
    trigger.addEventListener("click", () => openLightbox(idx, trigger));
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxPrev?.addEventListener("click", () => renderLightbox(activeIndex - 1));
  lightboxNext?.addEventListener("click", () => renderLightbox(activeIndex + 1));

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    else if (event.key === "ArrowLeft") renderLightbox(activeIndex - 1);
    else if (event.key === "ArrowRight") renderLightbox(activeIndex + 1);
  });
}

// Subtle 3D portrait tilt on desktop pointers
const portrait = document.querySelector(".portrait-wrap");
const portraitFrame = document.querySelector(".portrait-frame");

if (
  portrait &&
  portraitFrame &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  portrait.addEventListener("pointermove", (event) => {
    const rect = portrait.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    portraitFrame.style.setProperty("--photo-rx", `${(0.5 - y) * 7}deg`);
    portraitFrame.style.setProperty("--photo-ry", `${(x - 0.5) * 7}deg`);
  });

  portrait.addEventListener("pointerleave", () => {
    portraitFrame.style.setProperty("--photo-rx", "0deg");
    portraitFrame.style.setProperty("--photo-ry", "0deg");
  });
}
