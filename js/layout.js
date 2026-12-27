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
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(a => {
    if (a.getAttribute("href") === page) a.classList.add("active");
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