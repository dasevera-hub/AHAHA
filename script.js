(() => {
  const DEFAULT = {
    opening: { line1: "Happy Birthday,", line2: "Robert!" },
    message: { text: "Happy Birthday, Robert! 🎂" },
    photos: [
      { file: "photos/photo1.jpg", caption: "Make a wish!" },
      { file: "photos/photo2.jpg", caption: "Sending you love" },
      { file: "photos/photo3.jpg", caption: "Strike a pose!" }
    ],
    colors: {}
  };
  const $ = id => document.getElementById(id);
  const card = $("card"), dots = $("dots");
  let screens = [], cur = 0, timer;

  function scale() {
    const s = Math.min(innerWidth / 240, innerHeight / 320, 3);
    document.documentElement.style.setProperty("--s", s);
  }
  // Real text width in card units (the card is scaled by --s)
  function textW(el) {
    const r = document.createRange(); r.selectNodeContents(el);
    return r.getBoundingClientRect().width / (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--s")) || 1);
  }
  function fit(el, min = 14) {
    el.style.fontSize = "";
    let size = parseFloat(getComputedStyle(el).fontSize);
    while (textW(el) > 224 && size > min) el.style.fontSize = (size -= 2) + "px";
  }

  // Photo screens: framed picture + caption (same layout as the TFT sketch)
  function buildPhotos(list) {
    document.querySelectorAll(".screen.sp").forEach(n => n.remove());
    list.forEach((p, i) => {
      const sec = document.createElement("section");
      sec.className = "screen sp";
      const win = document.createElement("div");
      win.className = "pwin";
      const img = document.createElement("img");
      img.src = p.file; img.alt = p.caption || ("Photo " + (i + 1));
      win.appendChild(img);
      const cap = document.createElement("p");
      cap.className = "cap";
      cap.textContent = p.caption || "";
      sec.append(win, cap);
      card.insertBefore(sec, dots);
    });
    screens = [...card.querySelectorAll(".screen")];
    dots.innerHTML = screens.map(() => "<i></i>").join("");
    show(0);
  }

  function render(d) {
    for (const [k, v] of Object.entries(d.colors || {}))
      document.documentElement.style.setProperty("--" + k, v);
    $("o1").textContent = d.opening.line1;
    $("o2").textContent = d.opening.line2;
    // Same split rule as the ESP32 sketch: break after the first comma
    const t = d.message.text, i = t.indexOf(", ");
    $("m1").textContent = i > 0 ? t.slice(0, i + 1) : t;
    $("m2").textContent = i > 0 ? t.slice(i + 2) : "";
    buildPhotos(d.photos || []);
    document.fonts.ready.then(() => {
      ["o2", "m2", "o1", "m1"].forEach(id => fit($(id)));
      document.querySelectorAll(".cap").forEach(el => fit(el));
    });
  }

  function show(n) {
    if (!screens.length) return;
    cur = (n + screens.length) % screens.length;
    screens.forEach((s, i) => s.classList.toggle("on", i === cur));
    [...dots.children].forEach((d, i) => d.classList.toggle("on", i === cur));
  }
  function start() { clearInterval(timer); timer = setInterval(() => show(cur + 1), 6000); }
  function go(n) { show(n); start(); }

  addEventListener("resize", scale);
  scale();
  // Tap right half = next, left half = previous
  card.addEventListener("click", e => {
    const r = card.getBoundingClientRect();
    go(e.clientX - r.left < r.width / 2 ? cur - 1 : cur + 1);
  });
  addEventListener("keydown", e => {
    if (e.key === "ArrowRight") go(cur + 1);
    if (e.key === "ArrowLeft") go(cur - 1);
  });
  // Swipe
  let x0 = null;
  card.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  card.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) { e.preventDefault(); go(cur + (dx < 0 ? 1 : -1)); }
  });

  screens = [...card.querySelectorAll(".screen")];
  show(0);
  fetch("birthday.json", { cache: "no-cache" })
    .then(r => r.json()).then(render).catch(() => render(DEFAULT));
  start();
})();
