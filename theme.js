const themes = document.getElementsByClassName("theme");

Array.from(themes).forEach((theme) => {
  theme.addEventListener("click", (e) => {
    document.body.setAttribute("data-theme", e.target.dataset.theme);
    localStorage.setItem("theme", e.target.dataset.theme);
  });
});

function getThemeOnLoad() {
  const theme = localStorage.getItem("theme");

  if (theme) {
    document.body.setAttribute("data-theme", theme);
  }
}

getThemeOnLoad();
