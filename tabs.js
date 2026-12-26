const panels = [...document.querySelectorAll(".panel")];
const links = [...document.querySelectorAll(".site-header nav a")];

function show(id = location.hash.slice(1)) {
  const target = document.getElementById(id);
  const active = target?.closest(".panel") ?? panels[0];
  for (const panel of panels) panel.hidden = panel !== active;
  for (const link of links) {
    if (link.hash === "#" + active.id) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  if (target && target !== active) target.scrollIntoView();
  else window.scrollTo(0, 0);
}

addEventListener("hashchange", () => { if (location.hash !== "#main") show(); });
show();

// Mark the chosen section in the side menu.
function mark() {
  for (const a of document.querySelectorAll('aside a[href^="#"]')) {
    if (a.hash === location.hash) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  }
}
addEventListener("hashchange", mark);
mark();
document.querySelector(".to-menu").addEventListener("click", () => document.querySelector("aside").scrollIntoView());

// Search: jump to the first section whose name or text matches.
const form = document.querySelector("#find");
form.addEventListener("submit", event => {
  event.preventDefault();
  const words = form.q.value.trim().toLowerCase();
  const found = document.querySelector("#found");
  found.textContent = "";
  if (!words) return;
  const links = [...document.querySelectorAll("aside li a")];
  const match = links.find(a => a.textContent.toLowerCase().includes(words));
  if (match) { match.click(); return; }
  const blocks = [...document.querySelectorAll(".feature, .smaller article, .row")];
  const block = blocks.find(b => b.textContent.toLowerCase().includes(words));
  const target = block && (block.querySelector("h2[id]") || block);
  if (target?.id) location.hash = target.id;
  else found.textContent = "Nothing found. Try “Julia” or “CV”.";
});
