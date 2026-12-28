// The help files ship with the editor and also work over file://.
globalThis.VizdataHelp = (() => {
  const home = document.getElementById("editorHelp");
  const chart = document.getElementById("chartHelp");
  const sections = [];
  for (const section of document.querySelectorAll(".side .section[data-help]")) {
    const heading = section.querySelector(":scope > .title");
    const link = document.createElement("a");
    link.className = "context-help";
    link.dataset.topic = section.dataset.help;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = link.dataset.topic === "select" ? "Как выбрать диаграмму" : "Как это работает";
    // Panel setup moves this link into the collapsible body with the controls.
    heading.after(link);
    sections.push({ section, link });
  }
  const links = document.querySelectorAll("a[data-topic]");
  let language, current;
  function sync(type, lang, label) {
    if (language === lang && current === type) return;
    const base = "./help/index.html#" + lang + "/";
    if (language !== lang) {
      home.href = base + "home";
      for (const link of links) link.href = base + link.dataset.topic;
      for (const { section, link } of sections) {
        const title = section.querySelector(".panel-section-head-text, :scope > .title");
        link.setAttribute("aria-label", link.textContent + " (" + title.textContent.trim() + ")");
      }
    }
    chart.hidden = !label;
    if (label) {
      chart.textContent = L("Атлас") + " / " + label;
      chart.href = base + type;
    }
    current = type;
    language = lang;
  }
  return { sync };
})();
