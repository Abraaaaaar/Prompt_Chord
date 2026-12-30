// Release configuration. Keep these null until each distribution route is approved.
const release = {
  download: null,
  store: null
};

for (const [id, url] of Object.entries(release)) {
  const slot = document.getElementById(id);
  if (!slot || !url || !url.startsWith("https://")) continue;
  const link = document.createElement("a");
  link.id = slot.id;
  link.href = url;
  link.append(...slot.childNodes);
  if (id === "store") link.querySelector("span").textContent = "Open ↗";
  if (id === "download") {
    slot.closest(".actions").nextElementSibling.textContent = "Bring your own Gemini API key";
  }
  slot.replaceWith(link);
}

const menu = document.getElementById("menu");
const links = document.getElementById("links");
function toggleMenu(expanded) {
  links.classList.toggle("expanded", expanded);
  menu.setAttribute("aria-expanded", String(expanded));
  menu.textContent = expanded ? "Close" : "Menu";
}

menu.hidden = false;
document.documentElement.classList.add("enhanced");
menu.onclick = () => toggleMenu(menu.getAttribute("aria-expanded") !== "true");
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && links.classList.contains("expanded")) {
    toggleMenu(false);
    menu.focus();
  }
});
document.querySelector("nav").addEventListener("focusout", event => {
  if (!event.currentTarget.contains(event.relatedTarget)) toggleMenu(false);
});

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const art = document.querySelector(".art");
if (art) {
  function resetTilt() {
    art.style.removeProperty("--pitch");
    art.style.removeProperty("--yaw");
  }
  art.addEventListener("pointermove", event => {
    if (reduceMotion.matches || event.pointerType !== "mouse") return;
    const box = art.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    art.style.setProperty("--pitch", -y * 9 + "deg");
    art.style.setProperty("--yaw", x * 12 + "deg");
  });
  art.addEventListener("pointerleave", resetTilt);
  art.addEventListener("pointercancel", resetTilt);
  reduceMotion.addEventListener("change", resetTilt);
}

const demo = document.getElementById("demo");
if (demo) {
  const output = document.getElementById("output");
  const original = document.getElementById("original").textContent;
  const undo = document.getElementById("undo");
  const buttons = demo.querySelectorAll("[data-mode]");
  const samples = {
    general: {key: "P", text: output.textContent},
    detailed: {key: "C", text: "Plan a 30-minute team kickoff. Give each agenda item a time limit, a discussion question, and a decision owner. End with a follow-up checklist."}
  };
  let mode = "general";
  let undone = false;

  function render() {
    demo.dataset.mode = mode;
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
    }
    document.getElementById("output-title").textContent = undone ? "Original restored" : "Refined prompt";
    output.textContent = undone ? original : samples[mode].text;
    demo.querySelector(".chord kbd:last-child").textContent = undone ? "Z" : samples[mode].key;
    undo.querySelector("span").textContent = undone ? "Show rewrite" : "Undo example";
    if (reduceMotion.matches || !output.animate) return;
    output.animate([
      { opacity: 0.45, transform: "translateY(5px)" },
      { opacity: 1, transform: "translateY(0)" }
    ], { duration: 240, easing: "ease-out" });
    demo.querySelectorAll(".chord kbd").forEach((key, i) => {
      key.animate([
        { transform: "translateY(0)" },
        { transform: "translateY(2px)", backgroundColor: "var(--highlight)" },
        { transform: "translateY(0)" }
      ], { delay: i * 45, duration: 200 });
    });
  }

  demo.querySelector(".switch").hidden = false;
  undo.hidden = false;
  for (const button of buttons) {
    button.onclick = () => {
      if (!undone && mode === button.dataset.mode) return;
      mode = button.dataset.mode;
      undone = false;
      render();
    };
  }
  undo.onclick = () => {
    undone = !undone;
    render();
  };
}
