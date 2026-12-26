const panels = [...document.querySelectorAll(".panel")];
const links = [...document.querySelectorAll(".site-header nav a")];

function show() {
  const target = document.getElementById(location.hash.slice(1));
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
