if (document.readyState !== "loading") init();
else window.addEventListener("DOMContentLoaded", init);

function init() {
  adjustTheme();
  collapsableMenus();
}

function collapsableMenus() {
  const menus = document.querySelectorAll('[data-toggle="collapse"]');
  for (const menu of menus) {
    menu.addEventListener("click", () => {
      menu.classList.toggle("collapsed");
      var content = menu.nextElementSibling;
      if (content.style.maxHeight) content.style.maxHeight = null;
      else content.style.maxHeight = content.scrollHeight + "px";
    });
  }
}

function adjustTheme() {
  const darkMode =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");
  const isDarkMode = darkMode && darkMode.matches;

  const val = localStorage.getItem(`setting_theme`);
  let v;
  if (!val) v = isDarkMode ? "dark" : "light";
  else v = val == "systemPreference" ? (isDarkMode ? "dark" : "light") : val;
  document.getElementsByTagName("html")[0].setAttribute("theme", v);
}
