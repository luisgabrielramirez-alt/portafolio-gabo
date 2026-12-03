const $ = (s, r = document) => r.querySelector(s);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ORDER = Object.keys(CATS);

// Títulos con vocales alternadas en mayúscula, como en la referencia
const alt = t => { let n = 0; return [...t].map(c => /[aeiouáéíóú]/i.test(c) ? (n++ % 2 ? c.toLowerCase() : c.toUpperCase()) : c.toLowerCase()).join(""); };
document.querySelectorAll("[data-alt]").forEach(e => e.textContent = alt(e.textContent));

// Imagen de relleno generada: se usa si el proyecto no tiene img o si el archivo no existe
const ph = p => {
  const i = PROYECTOS.indexOf(p), r = n => 40 + Math.abs(Math.sin(i * 7.3 + n * 2.1)) * 520;
  const fills = ["#fff", "#FFE14D", "#151B3D", "#0066FF"];
  const shapes = fills.map((f, n) => `<circle cx="${r(n)}" cy="${r(n + 9) * .9}" r="${70 + r(n + 3) / 5}" fill="${f}" opacity=".55"/>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="${CATS[p.cat].color}"/>${shapes}<text x="400" y="320" text-anchor="middle" font-family="Poppins,Arial,sans-serif" font-weight="700" font-size="44" fill="#151B3D">${p.titulo}</text></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
};
const imgEl = p => {
  const im = new Image();
  im.alt = p.titulo;
  im.loading = "lazy";
  im.onerror = () => { im.onerror = null; im.src = ph(p); };
  im.src = p.img || ph(p);
  return im;
};

// Estaciones del recorrido
ORDER.forEach(k => {
  const c = CATS[k], n = PROYECTOS.filter(p => p.cat === k).length;
  const li = document.createElement("li");
  li.innerHTML = `<a class="est" href="#${k}" style="--c:${c.color}"><span class="star" aria-hidden="true">✳</span><strong class="bub">${alt(c.nombre)}</strong><span>${n} proyectos</span></a>`;
  $("#ruta").append(li);
});

// Vista de una sección
const vista = $("#vista"), modal = $("#modal");
function route() {
  const k = location.hash.slice(1), c = CATS[k];
  if (!c) { vista.hidden = true; return; }
  const next = ORDER[(ORDER.indexOf(k) + 1) % ORDER.length];
  vista.style.setProperty("--c", c.color);
  vista.innerHTML = `<div class="marco"><h2 class="cap bub">${alt(c.nombre)}</h2><p>${c.resumen}</p><div class="grid"></div><nav class="vnav"><a href="#recorrido">Volver al recorrido</a><a href="#${next}">Siguiente: ${CATS[next].nombre}</a></nav></div>`;
  PROYECTOS.filter(p => p.cat === k).forEach(p => {
    const b = document.createElement("button");
    b.className = "card"; b.type = "button";
    const s = document.createElement("span"); s.textContent = p.titulo;
    b.append(imgEl(p), s);
    b.onclick = () => abrir(p);
    $(".grid", vista).append(b);
  });
  vista.hidden = false;
  vista.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
}
addEventListener("hashchange", route);
route();

// Galería con flechas: usa p.imgs si existe; si no, la imagen única del proyecto
function galeria(p) {
  const L = p.imgs && p.imgs.length > 1 ? p.imgs : null;
  if (!L) return imgEl(p);
  let i = 0;
  const w = document.createElement("div"), im = new Image(), n = document.createElement("span");
  w.className = "gal"; n.className = "n"; im.alt = p.titulo;
  const show = k => { i = (k + L.length) % L.length; im.src = L[i]; n.textContent = (i + 1) + " / " + L.length; };
  const flecha = (t, d, c) => { const b = document.createElement("button"); b.type = "button"; b.className = "flecha " + c; b.textContent = t; b.setAttribute("aria-label", d > 0 ? "Siguiente" : "Anterior"); b.onclick = () => show(i + d); return b; };
  w.append(im, flecha("‹", -1, "izq"), flecha("›", 1, "der"), n);
  show(0);
  return w;
}

// Detalle de proyecto
function abrir(p) {
  const c = CATS[p.cat];
  modal.style.setProperty("--c", c.color);
  modal.innerHTML = `<form method="dialog"><button class="x" aria-label="Cerrar">✕</button></form><div class="mbody"><h3></h3><span class="tag">${c.nombre}</span><p></p></div>`;
  const b = $(".mbody", modal);
  b.prepend(galeria(p));
  $("h3", b).textContent = p.titulo;
  $("p", b).textContent = p.desc;
  modal.showModal();
}
modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });

// Sobre mí y contacto
$("#bio").textContent = PERFIL.bio;
const tint = ["#FFE14D", "#33CCD9", "#C3C3F0", "#ADF5C8"];
PERFIL.especialidades.forEach((e, i) => {
  const li = document.createElement("li");
  li.textContent = e; li.style.background = tint[i % tint.length];
  $("#esp").append(li);
});
[[PERFIL.email, "mailto:" + PERFIL.email], [PERFIL.tel, "tel:+52" + PERFIL.tel.replace(/\D/g, "")], ["Behance", PERFIL.behance]].forEach(([t, h]) => {
  const a = document.createElement("a");
  a.textContent = t; a.href = h;
  if (h.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; }
  $("#links").append(a);
});
