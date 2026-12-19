(() => {
  const contents = document.querySelector(".contents");
  const toggle = document.querySelector("#toggle");
  const printButton = document.querySelector("#print");
  const links = Array.from(document.querySelectorAll("#sections a"));
  const sections = links.map(link => document.querySelector(link.hash));

  const closeMenu = () => toggle.setAttribute("aria-expanded", "false");
  toggle.addEventListener("click", () => {
    toggle.setAttribute("aria-expanded", toggle.getAttribute("aria-expanded") !== "true");
  });
  contents.addEventListener("keydown", event => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      closeMenu();
      toggle.focus();
    }
  });
  document.addEventListener("click", event => {
    if (!toggle.contains(event.target)) closeMenu();
  });
  document.addEventListener("focusin", event => {
    if (!contents.contains(event.target)) closeMenu();
  });
  printButton.addEventListener("click", () => window.print());
  printButton.hidden = false;
  document.body.classList.add("enhanced");

  // Keep the reading position visible without changing the URL during scrolling.
  let current;
  function markSection() {
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    let index = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= 105) index = i;
    });
    if (atEnd) {
      // Two short sections can share the last screen. Honor a direct link to either.
      const target = sections.findIndex(section => "#" + section.id === location.hash);
      index = target >= index ? target : sections.length - 1;
    }
    if (current === links[index]) return;
    current?.removeAttribute("aria-current");
    current = links[index];
    current.setAttribute("aria-current", "location");
  }
  window.addEventListener("scroll", markSection, { passive: true });
  window.addEventListener("resize", markSection);
  window.addEventListener("hashchange", markSection);
  window.addEventListener("load", markSection);
  markSection();
})();
