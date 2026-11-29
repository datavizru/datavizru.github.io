(() => {
  const languageSwitch = document.querySelector(".language-switch");
  const buttons = languageSwitch.querySelectorAll("button[data-lang]");
  const preview = document.querySelector("[data-preview-en]");
  const russianPreview = preview?.getAttribute("src");

  function applyLanguage(lang) {
    i18nSetLang(lang);
    document.documentElement.lang = lang;
    i18nApplyDom(document.body);
    document.title = document.querySelector("h1").textContent + " · dataviz.ru";
    if (preview) preview.setAttribute("src", lang === "en" ? preview.dataset.previewEn : russianPreview);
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
