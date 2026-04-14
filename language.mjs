const STORAGE_KEY = "dueflow-docs-language";
const SUPPORTED_PAGES = new Set([
  "index.html",
  "privacy-policy.html",
  "user-agreement.html",
  "support.html"
]);

export function normalizeLanguageTag(tag) {
  if (typeof tag !== "string") {
    return "en";
  }

  return tag.toLowerCase().startsWith("zh") ? "zh-CN" : "en";
}

function parsePathname(pathname) {
  const segments = pathname.split("/");

  if (segments.at(-1) === "") {
    segments.pop();
  }

  const lastSegment = segments.at(-1) ?? "";
  const pageName = SUPPORTED_PAGES.has(lastSegment) ? lastSegment : "index.html";
  const languageSegmentIndex = SUPPORTED_PAGES.has(lastSegment) ? -2 : -1;
  const currentLanguage = segments.at(languageSegmentIndex) === "zh-CN" ? "zh-CN" : "en";
  const baseSegments = [...segments];

  if (SUPPORTED_PAGES.has(lastSegment)) {
    baseSegments.pop();
  }

  if (currentLanguage === "zh-CN") {
    baseSegments.pop();
  }

  return {
    baseSegments,
    currentLanguage,
    pageName
  };
}

export function localizePathname(pathname, targetLanguage) {
  const { baseSegments, pageName } = parsePathname(pathname);
  const resolvedSegments = [...baseSegments];

  if (targetLanguage === "zh-CN") {
    resolvedSegments.push("zh-CN");
  }

  resolvedSegments.push(pageName);

  const localizedPath = resolvedSegments.join("/");
  return localizedPath.startsWith("/") ? localizedPath : `/${localizedPath}`;
}

export function chooseRedirectTarget({ pathname, browserLanguage, storedLanguage }) {
  const { currentLanguage } = parsePathname(pathname);
  const preferredLanguage = storedLanguage ?? normalizeLanguageTag(browserLanguage);

  if (storedLanguage) {
    return currentLanguage === preferredLanguage ? null : localizePathname(pathname, preferredLanguage);
  }

  if (currentLanguage === "en" && preferredLanguage === "zh-CN") {
    return localizePathname(pathname, "zh-CN");
  }

  return null;
}

function readStoredLanguage() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function rememberLanguageChoice(language) {
  try {
    window.localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Ignore storage failures and keep navigation working.
  }
}

function applyLanguageRedirect() {
  const target = chooseRedirectTarget({
    pathname: window.location.pathname,
    browserLanguage: window.navigator.language,
    storedLanguage: readStoredLanguage()
  });

  if (!target || target === window.location.pathname) {
    return;
  }

  window.location.replace(`${target}${window.location.search}${window.location.hash}`);
}

function wireLanguageSwitcher() {
  const links = document.querySelectorAll("[data-language-choice]");

  for (const link of links) {
    link.addEventListener("click", () => {
      const language = link.getAttribute("data-language-choice");
      if (language) {
        rememberLanguageChoice(language);
      }
    });
  }
}

function initLanguageRouting() {
  applyLanguageRedirect();
  wireLanguageSwitcher();
}

if (typeof window !== "undefined" && typeof document !== "undefined") {
  initLanguageRouting();
}
