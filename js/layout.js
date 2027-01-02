async function loadPart(id, file) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = await (await fetch(file)).text();
}

async function initLayout() {
  await Promise.all([
    loadPart("site-header", "components/navbar.html"),
    loadPart("site-footer", "components/footer.html"),
  ]);

  const s = window.SITE;
  const waUrl = `https://wa.me/${s.whatsapp}?text=${encodeURIComponent(s.whatsappMessage)}`;
  document.querySelectorAll("[data-whatsapp]").forEach(a => a.href = waUrl);
  document.querySelectorAll("[data-call]").forEach(a => a.href = `tel:${s.phone}`);

  // highlight the current page
   const clean = p => (p.split("/").pop() || "index").replace(".html", "") || "index";
  const current = clean(location.pathname);
  document.querySelectorAll(".nav-links a:not(.btn)").forEach(a => {
    if (clean(a.getAttribute("href")) === current) {
      a.classList.add("active");
      a.setAttribute("aria-current", "page");
    }
  });

  // mobile menu
  const toggle = document.querySelector(".nav-toggle");
  const links = document.getElementById("nav-links");
  if (toggle) toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
}

initLayout();