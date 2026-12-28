// Role changes leave the project, history and chart-specific visibility intact.
function bindEditorRoles(mobileLayout, refreshJump, onRoleChange) {
  const storageKey = "vizdata.editorRole";
  const panels = document.querySelectorAll(".side");
  const switcher = document.getElementById("roleSwitcher");
  const avatars = [...switcher.querySelectorAll("button[data-role]")];
  const captions = switcher.querySelectorAll("[data-role-name]");
  const dialog = document.getElementById("roleDialog");
  const cards = dialog.querySelectorAll("button[data-role]");
  const [welcome, compare] = document.getElementById("roleWelcomeTitle").children;
  const close = document.getElementById("roleClose");
  const languages = document.getElementById("langSwitch");
  const header = languages.parentElement;
  dialog.querySelector(".role-brand").textContent = header.querySelector("h1").textContent;

  let selected;
  try { selected = localStorage.getItem(storageKey); } catch {}
  if (!avatars.some(button => button.dataset.role === selected)) selected = null;

  function updatePanel() {
    hideRoleTip();
    const role = selected || "author";
    for (const panel of panels) panel.dataset.editorRole = role;
    for (const button of avatars) {
      button.setAttribute("aria-pressed", String(button.dataset.role === role));
    }
    for (const name of captions) name.hidden = name.dataset.roleName !== role;
    refreshJump();
    onRoleChange(role);
  }

  function showChoices() {
    welcome.hidden = !!selected;
    compare.hidden = !selected;
    for (const card of cards) {
      if (card.dataset.role === selected) card.setAttribute("aria-current", "true");
      else card.removeAttribute("aria-current");
    }
    // Keep the existing language switch usable while the page is inert.
    close.before(languages);
    dialog.showModal();
  }

  function choose(role) {
    selected = role;
    try { localStorage.setItem(storageKey, role); } catch {}
    updatePanel();
    if (dialog.open) {
      dialog.close();
      avatars.find(button => button.dataset.role === role).focus({ preventScroll: true });
    }
  }

  function dismiss() {
    if (!selected) choose("author");
    else dialog.close();
  }

  // Keep the label above its portrait, outside the scrolling panel's clip.
  function hideRoleTip() {
    switcher.querySelector(".is-visible")?.classList.remove("is-visible");
  }
  for (const button of avatars) {
    const tip = button.querySelector("span");
    function showRoleTip() {
      hideRoleTip();
      if (button.getAttribute("aria-pressed") === "true") return;
      const rect = button.getBoundingClientRect();
      tip.classList.add("is-visible");
      tip.style.left = (rect.left + rect.width / 2) + "px";
      tip.style.top = Math.max(tip.offsetHeight + 2, rect.top - 8) + "px";
    }
    button.addEventListener("mouseenter", showRoleTip);
    button.addEventListener("focus", showRoleTip);
    button.addEventListener("mouseleave", () => tip.classList.remove("is-visible"));
    button.addEventListener("blur", () => tip.classList.remove("is-visible"));
  }
  switcher.closest(".side").addEventListener("scroll", hideRoleTip);
  window.addEventListener("resize", hideRoleTip);

  for (const button of [...avatars, ...cards]) {
    button.addEventListener("click", () => choose(button.dataset.role));
  }
  switcher.addEventListener("keydown", event => {
    const index = avatars.indexOf(event.target);
    if (index < 0 || event.altKey || event.metaKey || event.ctrlKey ||
        !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    const step = event.key === "ArrowRight" ? 1 : -1;
    const next = avatars[(index + step + avatars.length) % avatars.length];
    next.focus();
    choose(next.dataset.role);
  });
  document.getElementById("roleHelp").addEventListener("click", showChoices);
  close.addEventListener("click", dismiss);
  dialog.addEventListener("cancel", event => {
    event.preventDefault();
    dismiss();
  });
  dialog.addEventListener("close", () => {
    if (!dialog.open) header.append(languages);
  });

  function syncLayout() {
    if (mobileLayout.matches) {
      if (dialog.open) dialog.close();
      return;
    }
    updatePanel();
    if (!selected) showChoices();
  }
  mobileLayout.addEventListener("change", syncLayout);
  syncLayout();
}
