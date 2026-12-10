const searchInput = document.querySelector("#skill-search");
const skillLinks = [...document.querySelectorAll(".skill-link")];
const groups = [...document.querySelectorAll("[data-skill-group]")];
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");

function filterSkills() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  for (const skill of skillLinks) {
    const matches = !query || `${skill.textContent} ${skill.dataset.search}`.toLowerCase().includes(query);
    skill.hidden = !matches;
    if (matches) visibleCount += 1;
  }

  for (const group of groups) {
    group.hidden = !group.querySelector(".skill-link:not([hidden])");
  }

  resultsCount.textContent = `${String(visibleCount).padStart(2, "0")} ${visibleCount === 1 ? "skill" : "skills"}`;
  emptyState.hidden = visibleCount > 0;
}

searchInput.addEventListener("input", filterSkills);

document.addEventListener("keydown", (event) => {
  const target = event.target;
  const isTyping = target instanceof HTMLElement
    && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

  if (event.key === "/" && !isTyping && !event.metaKey && !event.ctrlKey && !event.altKey) {
    event.preventDefault();
    searchInput.focus();
  }

  if (event.key === "Escape" && target === searchInput) {
    searchInput.value = "";
    filterSkills();
  }
});
