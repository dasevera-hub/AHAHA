(() => {
  const DEFAULT = {
    opening: { line1: "Happy Birthday,", line2: "Robert!" },
    message: { text: "Happy Birthday, Robert! 🎂" },
    colors: {}
  };
  const $ = id => document.getElementById(id);

  function scale() {
    const s = Math.min(innerWidth / 240, innerHeight / 320, 3);
    document.documentElement.style.setProperty("--s", s);
  }
  function fit(el, min = 18) {
    let size = parseFloat(getComputedStyle(el).fontSize);
    while (el.scrollWidth > el.clientWidth - 16 && size > min) el.style.fontSize = (size -= 2) + "px";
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
    document.fonts.ready.then(() => ["o2", "m2", "o1", "m1"].forEach(id => fit($(id))));
  }

  let cur = 0, timer;
  function show(n) {
    cur = n;
    $("s1").classList.toggle("on", n === 0);
    $("s2").classList.toggle("on", n === 1);
  }
  function start() { clearInterval(timer); timer = setInterval(() => show(cur ^ 1), 6000); }

  addEventListener("resize", scale);
  scale();
  $("card").addEventListener("click", () => { show(cur ^ 1); start(); });
  fetch("birthday.json", { cache: "no-cache" })
    .then(r => r.json()).then(render).catch(() => render(DEFAULT));
  start();
})();
