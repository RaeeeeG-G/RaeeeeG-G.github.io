const links = [...document.querySelectorAll("nav a")];
const sections = [...document.querySelectorAll("main section")];

function updateNavigation() {
  const headerBottom = document.querySelector(".site-header").getBoundingClientRect().bottom;
  const position = headerBottom + Math.min(150, window.innerHeight * 0.22);
  const current = sections.findLast(section => section.getBoundingClientRect().top <= position);
  const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const id = atEnd ? "contact" : current?.id;
  for (const link of links) {
    if (link.hash === "#" + id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

window.addEventListener("scroll", updateNavigation, { passive: true });
window.addEventListener("resize", updateNavigation);
window.addEventListener("load", updateNavigation);
updateNavigation();

const preview = document.querySelector(".preview");
const previewImage = preview.querySelector("img");
for (const link of document.querySelectorAll("[data-preview]")) {
  link.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !preview.showModal) return;
    event.preventDefault();
    previewImage.alt = link.querySelector("img").alt;
    previewImage.src = link.href;
    preview.showModal();
  });
}
