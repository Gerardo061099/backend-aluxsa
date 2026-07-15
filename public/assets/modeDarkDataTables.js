export function modeDarkDataTables() {
  let prefers = window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
  let html = document.querySelector("html");
  html.classList.add(prefers);
  html.setAttribute("data-bs-theme", prefers);
}
