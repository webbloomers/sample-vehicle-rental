const F = {id:"id", name:"name", type:"type", day:"price_per_day", hour:"price_per_hour",
  deposit:"deposit", km:"km_limit", img:"image_1", desc:"short_desc", avail:"available"};
const DATA_URL = "data/vehicles.json", IMG_DIR = "images/";

const on = v => !["false","no","0","","undefined","null"].includes(String(v).trim().toLowerCase());
const money = v => /^\d+(\.\d+)?$/.test(String(v)) ? "₹" + Number(v).toLocaleString("en-IN") : v;
const grid = document.getElementById("vehicle-grid");
let all = [], filter = "All";

function card(v, i) {
  return `<article class="card" data-i="${i}">
    <img src="${IMG_DIR + v[F.img]}" alt="${v[F.name]}" loading="lazy">
    <div class="card-body">
      <span class="tag">${v[F.type]}</span>
      <h3>${v[F.name]}</h3>
      <p class="price"><strong>${money(v[F.day])}</strong>/day · ${money(v[F.hour])}/hr</p>
      <p class="meta">Deposit ${money(v[F.deposit])} · ${v[F.km]}</p>
      <button class="btn">View details</button>
    </div></article>`;
}

function render() {
  const list = all.filter(v => filter === "All" || v[F.type] === filter);
  const limit = +grid.dataset.limit || list.length;
  grid.innerHTML = list.slice(0, limit).map(v => card(v, all.indexOf(v))).join("")
    || "<p>No vehicles found.</p>";
}

function openPanel(v) {
  const s = window.SITE, msg = `Hi, I'd like to rent the ${v[F.name]}.`;
  const p = document.getElementById("panel");
  p.querySelector(".panel-inner").innerHTML = `
    <button class="close" aria-label="Close">✕</button>
    <img src="${IMG_DIR + v[F.img]}" alt="${v[F.name]}">
    <span class="tag">${v[F.type]}</span>
    <h2>${v[F.name]}</h2>
    <p>${v[F.desc] || ""}</p>
    <ul class="specs">
      <li><span>Per day</span><strong>${money(v[F.day])}</strong></li>
      <li><span>Per hour</span><strong>${money(v[F.hour])}</strong></li>
      <li><span>Deposit</span><strong>${money(v[F.deposit])}</strong></li>
      <li><span>Km limit</span><strong>${v[F.km]}</strong></li>
    </ul>
    <div class="hero-actions">
      <a class="btn" target="_blank" rel="noopener" href="https://wa.me/${s.whatsapp}?text=${encodeURIComponent(msg)}">Chat on WhatsApp</a>
      <a class="btn btn-dark" href="tel:${s.phone}">Call us</a>
    </div>`;
  p.showModal();
}

async function init() {
  if (!grid) return;
  try {
    const d = await (await fetch(DATA_URL)).json();
    all = (Array.isArray(d) ? d : d.vehicles).filter(v => on(v[F.avail]));
  } catch (e) { grid.innerHTML = "<p>Could not load vehicles.</p>"; return; }

  const fb = document.getElementById("filters");
  if (fb) {
    const types = ["All", ...new Set(all.map(v => v[F.type]))];
    fb.innerHTML = types.map(t => `<button class="chip${t === "All" ? " active" : ""}">${t}</button>`).join("");
    fb.addEventListener("click", e => {
      if (!e.target.classList.contains("chip")) return;
      filter = e.target.textContent;
      fb.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c === e.target));
      render();
    });
  }
  grid.addEventListener("click", e => {
    const c = e.target.closest(".card");
    if (c) openPanel(all[c.dataset.i]);
  });
  const p = document.getElementById("panel");
  if (p) p.addEventListener("click", e => {
    if (e.target === p || e.target.classList.contains("close")) p.close();
  });
  render();
}
init();