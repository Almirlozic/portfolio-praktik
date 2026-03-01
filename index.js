// Single-open accordion (én åben ad gangen). Sæt allowMultiple=true hvis du vil kunne åbne flere.
const allowMultiple = false;

document.querySelectorAll("[data-accordion]").forEach((acc) => {
  const items = Array.from(acc.querySelectorAll("[data-acc-item]"));

  function closeItem(item) {
    const btn = item.querySelector(".acc-trigger");
    const panel = item.querySelector(".acc-panel");
    item.dataset.open = "false";
    btn.setAttribute("aria-expanded", "false");
    panel.style.height = panel.scrollHeight + "px"; // start fra nuværende højde
    requestAnimationFrame(() => (panel.style.height = "0px"));
  }

  function openItem(item) {
    const btn = item.querySelector(".acc-trigger");
    const panel = item.querySelector(".acc-panel");

    item.dataset.open = "true";
    btn.setAttribute("aria-expanded", "true");

    // mål indholdets højde og animér til den
    panel.style.height = panel.scrollHeight + "px";

    // efter animation: sæt height til auto for at håndtere responsivt indhold
    panel.addEventListener("transitionend", function onEnd(e) {
      if (e.propertyName !== "height") return;
      panel.removeEventListener("transitionend", onEnd);
      if (item.dataset.open === "true") panel.style.height = "auto";
    });
  }

  items.forEach((item) => {
    item.dataset.open = "false";
    const btn = item.querySelector(".acc-trigger");
    const panel = item.querySelector(".acc-panel");

    // sikre lukket initialt
    panel.style.height = "0px";

    btn.addEventListener("click", () => {
      const isOpen = item.dataset.open === "true";

      if (!allowMultiple) {
        items.forEach((i) => {
          if (i !== item && i.dataset.open === "true") closeItem(i);
        });
      }

      if (isOpen) closeItem(item);
      else {
        // hvis panel står på auto fra tidligere, sæt den til px før vi animere igen
        panel.style.height = "0px";
        openItem(item);
      }
    });
  });

  // hvis viewport ændrer sig, og et panel er åbent med px-højde, kan vi re-måle
  window.addEventListener("resize", () => {
    items.forEach((item) => {
      if (item.dataset.open === "true") {
        const panel = item.querySelector(".acc-panel");
        panel.style.height = "auto";
      }
    });
  });
});

/* header script */
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".menu-btn");
  const panel = document.getElementById("menu-panel");
  const label = btn.querySelector("span");

  if (!btn || !panel) {
    console.warn("menu-btn or menu-panel not found");
    return;
  }

  btn.addEventListener("click", () => {
    const isOpen = document.body.classList.toggle("menu-open");

    // accessibility attrs
    btn.setAttribute("aria-expanded", String(isOpen));
    panel.setAttribute("aria-hidden", String(!isOpen));

    // change button text
    if (label) label.textContent = isOpen ? "CLOSE" : "MENU";

    // class for icon animation (optional)
    btn.classList.toggle("open", isOpen);
  });

  // optional: close on escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.body.classList.contains("menu-open")) {
      document.body.classList.remove("menu-open");
      btn.setAttribute("aria-expanded", "false");
      panel.setAttribute("aria-hidden", "true");
      if (label) label.textContent = "MENU";
      btn.classList.remove("open");
    }
  });
});

const items = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      } else {
        entry.target.classList.remove("show");
      }
    });
  },
  {
    threshold: 0.3,
    rootMargin: "0px 0px -10% 0px",
  },
);

items.forEach((el) => observer.observe(el));
