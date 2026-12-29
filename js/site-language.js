(() => {
  const languageSwitch = document.querySelector(".language-switch");
  const buttons = languageSwitch.querySelectorAll("button[data-lang]");
  const previews = document.querySelectorAll(".preview");
  const skillGuides = document.querySelectorAll("[data-skill-guide]");

  // Keep the loaded preview visible while the selected language is loading.
  function showPreview(preview) {
    const images = Array.from(preview.querySelectorAll("img[lang]"));
    const preferred = images.find(image => image.lang === document.documentElement.lang);
    const visible = preferred?.naturalWidth ? preferred : images.find(image => image.naturalWidth) || preferred;
    for (const image of images) image.hidden = image !== visible;
  }

  for (const preview of previews) {
    preview.addEventListener("load", () => showPreview(preview), true);
  }

  function applyLanguage(lang) {
    i18nSetLang(lang);
    document.documentElement.lang = lang;
    i18nApplyDom(document.body);
    document.title = document.querySelector("h1").textContent + " · dataviz.ru";
    for (const preview of previews) showPreview(preview);
    for (const link of skillGuides) {
      link.hash = lang === "en" ? "english" : "русский";
    }
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
    }
  }

  for (const button of buttons) {
    button.addEventListener("click", () => {
      i18nStoreLang(button.dataset.lang);
      applyLanguage(button.dataset.lang);
    });
  }

  const initialLanguage = i18nStoredLang() === "en" ? "en" : "ru";
  applyLanguage(initialLanguage);
  i18nStoreLang(initialLanguage);
  languageSwitch.hidden = false;

  window.addEventListener("pageshow", event => {
    const stored = i18nStoredLang();
    if (event.persisted && stored && stored !== i18nLang()) applyLanguage(stored);
  });
})();
