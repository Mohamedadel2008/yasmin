/* =========================================================
   SONy — birthday page · app source (readable, no build step)
   Everything about her name, the date and the code lives in
   CONFIG. Change it once, the whole page follows.
   ========================================================= */

const CONFIG = {
  name: "سوني",
  myName: "محمد",
  birthdayLabel: "٢٧ يناير ٢٠٢٧",
  birthdayShort: "27.01",
  birthdayYear: "٢٠٢٧",
  meetISO: "2026-11-18T18:00:00+02:00",
  meetDateLabel: "١٨ نوفمبر ٢٠٢٦",
  meetTimeLabel: "٦ بليل",
  meetShort: "١٨ / ١١",
  code: "18/11/2026",
  songTitle: "إضحكي · أحمد جمال",
  songSrc: "32-29-asset-song.m4a",
  whatsapp: "https://wa.me/201214790125",
  signature: "M.A.M",
  slogan: "#إنما-الانسان-اثر",
  wrongCode: [
    "غلط يا هبلة، مش عارفة يوم ما تقابلنا؟ ده أنا هنكد عليكي",
    "طب مفيش عيد ميلاد؟",
  ],
};

const MEET_MS = new Date(CONFIG.meetISO).getTime();

const PHOTOS = [
  { key: "01", src: "21-23-asset-01-hero.webp", caption: "إحنا الاتنين", alt: "صورة ليا ولسوني" },
  { key: "02", src: "22-24-asset-02-badges.webp", caption: "إيدك في إيدي", alt: "صورة ليا ولسوني" },
  { key: "03", src: "23-25-asset-03-badges.webp", caption: "وأدينا بادجاتنا", alt: "صورة ليا ولسوني" },
];

const DOSSIER = [
  { label: "الاسم", value: CONFIG.name },
  { label: "يوم الميلاد", value: "٢٧ يناير" },
  { label: "أول يوم اتقابلنا", value: CONFIG.meetDateLabel },
  { label: "الحالة", value: "في القلب دايمًا" },
];

const QUIZ = [
  {
    id: "q1",
    prompt: "لو حبنا كان مادة في الكلية، كنتي هتجيبي كام؟",
    options: [
      { id: "a", label: "١٠٠ من ١٠٠" },
      { id: "b", label: "١٠٠ من ٥٠" },
      { id: "c", label: "أنا غشيت منك" },
    ],
    correct: "a",
    right: "١٠٠ من ١٠٠… وأنا أول واحد بياخد درس معاكي ♡",
    wrong: "يا واطية، طب مفيش عيد ميلاد 😞",
    rightMeme: { src: "24-36-meme-yes.webp", cap: "الوش ده وش حد جاب الدرجة النهائية 😌" },
    wrongMeme: { src: "25-37-meme-no.webp", cap: "استني… راجعي تاني 😅" },
  },
  {
    id: "q2",
    prompt: "مين اللي بيقول مش هكلمه الأول وبعدها بيكلم الأول؟",
    options: [
      { id: "a", label: "أنا" },
      { id: "b", label: "انتي" },
      { id: "c", label: "الاتنين" },
    ],
    correct: "c",
    right: "الاتنين… وده أحلى حاجة فينا ♡",
    wrong: "يا واطية، طب مفيش عيد ميلاد 😞",
    rightMeme: { src: "26-38-meme-clap.webp", cap: "برافو عليكي، إجابة صح 👏" },
    wrongMeme: { src: "27-39-meme-what.webp", cap: "إيه ده بقى؟ 😭" },
  },
  {
    id: "q3",
    prompt: "أهم اختراع في الدنيا؟",
    options: [
      { id: "a", label: "الموبايل" },
      { id: "b", label: "الرسايل" },
      { id: "c", label: "إنك تردي عليّ" },
    ],
    correct: "c",
    right: "أيوه… إنك تردي عليّ أهم اختراع في حياتي ♡",
    wrong: "يا واطية، طب مفيش عيد ميلاد 😞",
    rightMeme: { src: "24-36-meme-yes.webp", cap: "قلبي لسه بيرتبك 😌" },
    wrongMeme: { src: "27-39-meme-what.webp", cap: "غلط… بس مش هنزعل 😭" },
  },
];

const LETTER = [
  `${CONFIG.name}، كل سنة وانتي طيبة. النهارده بقيتي ١٨ سنة.`,
  "أول يوم اتقابلنا كان ١٨ نوفمبر، ومن ساعتها وأنا اليوم بيبقى أحسن لما أتكلم معاك.",
  "عملتلك الصفحة دي عشان تفتحيها بكود انتي بس اللي تعرفيه، وتلاقي فيها صورنا وكلامي.",
  "مش بعرف أكتب كتير، بس عايزك تعرفي إنك غالية عليّا، وإن شاء الله السنة الجاية تبقى أحلى من اللي فاتت.",
];

const WISHES = [
  "نفضل نضحك على نفس الحاجات.",
  "نعمل ذكريات تستاهل تتحكي.",
  `وكل ٢٧ يناير… تفضلي أسعد واحدة.`,
];

const TIMELINE = [
  { date: "١٨ نوفمبر ٢٠٢٦", title: "أول يوم اتقابلنا", note: "اليوم اللي بدأت فيه الحكاية." },
  { date: "٢٧ يناير ٢٠٢٧", title: "عيد ميلادك", note: "بقيتي ١٨، والنهارده يومك." },
];

/* ---------------- numbers & time ---------------- */

const AR_DIGITS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];

function toAr(value, pad) {
  let s = String(value);
  if (pad) while (s.length < pad) s = "0" + s;
  return s.replace(/[0-9]/g, (d) => AR_DIGITS[Number(d)]);
}

function elapsedSince(now) {
  let diff = Math.max(0, now - MEET_MS);
  const days = Math.floor(diff / 86400000);
  diff -= days * 86400000;
  const hours = Math.floor(diff / 3600000);
  diff -= hours * 3600000;
  const minutes = Math.floor(diff / 60000);
  diff -= minutes * 60000;
  const seconds = Math.floor(diff / 1000);
  return { days, hours, minutes, seconds };
}

function useNow() {
  const [now, setNow] = O.useState(() => Date.now());
  O.useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

/* ---------------- sound (all synthesized, no files) ---------------- */

let audioCtx = null;
let noiseBuf = null;

function audio() {
  if (typeof window === "undefined") return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function unlockAudio() {
  const ctx = audio();
  if (ctx && ctx.state === "suspended") ctx.resume();
}

function tone(ctx, freq, at, dur, type, gain, toFreq) {
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, at);
  if (toFreq) osc.frequency.exponentialRampToValueAtTime(toFreq, at + dur);
  amp.gain.setValueAtTime(0.0001, at);
  amp.gain.exponentialRampToValueAtTime(gain, at + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  osc.connect(amp).connect(ctx.destination);
  osc.start(at);
  osc.stop(at + dur + 0.05);
}

function noiseSource(ctx) {
  if (!noiseBuf) {
    const len = Math.floor(ctx.sampleRate * 0.8);
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i += 1) data[i] = Math.random() * 2 - 1;
  }
  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;
  return src;
}

function hiss(ctx, at, dur, gain, freq, q) {
  const src = noiseSource(ctx);
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(freq, at);
  filter.Q.value = q || 1.2;
  const amp = ctx.createGain();
  amp.gain.setValueAtTime(0.0001, at);
  amp.gain.exponentialRampToValueAtTime(gain, at + 0.004);
  amp.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  src.connect(filter).connect(amp).connect(ctx.destination);
  src.start(at);
  src.stop(at + dur + 0.02);
}

function sweep(ctx, at, dur, gain, from, to) {
  const src = noiseSource(ctx);
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.Q.value = 0.8;
  filter.frequency.setValueAtTime(from, at);
  filter.frequency.exponentialRampToValueAtTime(to, at + dur);
  const amp = ctx.createGain();
  amp.gain.setValueAtTime(0.0001, at);
  amp.gain.exponentialRampToValueAtTime(gain, at + dur * 0.35);
  amp.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  src.connect(filter).connect(amp).connect(ctx.destination);
  src.start(at);
  src.stop(at + dur + 0.02);
}

const chord = (ctx, notes, at, dur, type, gain, step) => {
  notes.forEach((f, i) => tone(ctx, f, at + i * step, dur, type, gain));
};

function snd(name) {
  const ctx = audio();
  if (!ctx) return;
  const t = ctx.currentTime;
  if (name === "key") {
    hiss(ctx, t, 0.05, 0.5, 2200, 1.4);
    tone(ctx, 720, t, 0.05, "triangle", 0.16, 560);
  } else if (name === "keyDel") {
    hiss(ctx, t, 0.06, 0.42, 1200, 1.1);
    tone(ctx, 320, t, 0.08, "triangle", 0.14, 220);
  } else if (name === "tick") {
    hiss(ctx, t, 0.045, 0.34, 1800, 1.2);
    tone(ctx, 660, t, 0.06, "triangle", 0.13);
  } else if (name === "pop") {
    tone(ctx, 880, t, 0.1, "sine", 0.2, 640);
    hiss(ctx, t, 0.05, 0.2, 2600, 1.4);
  } else if (name === "right") {
    chord(ctx, [784, 1046, 1318], t, 0.34, "sine", 0.2, 0.09);
    sweep(ctx, t, 0.4, 0.1, 1200, 5200);
  } else if (name === "wrong") {
    tone(ctx, 196, t, 0.24, "sawtooth", 0.16, 150);
    tone(ctx, 147, t + 0.11, 0.3, "sawtooth", 0.14, 110);
    hiss(ctx, t, 0.09, 0.18, 500, 0.8);
  } else if (name === "seal") {
    tone(ctx, 96, t, 0.42, "sine", 0.42, 62);
    hiss(ctx, t, 0.14, 0.34, 420, 0.7);
    tone(ctx, 523, t + 0.06, 0.5, "triangle", 0.12);
  } else if (name === "reveal") {
    chord(ctx, [523, 659, 784, 1046, 1318], t, 0.62, "sine", 0.18, 0.08);
    sweep(ctx, t + 0.1, 0.9, 0.14, 900, 7200);
    tone(ctx, 130, t, 0.7, "sine", 0.2, 98);
  } else if (name === "chime") {
    tone(ctx, 1046, t, 0.9, "sine", 0.2);
    tone(ctx, 1568, t + 0.06, 1.1, "sine", 0.12);
    sweep(ctx, t, 0.7, 0.08, 1500, 6000);
  } else if (name === "swell") {
    sweep(ctx, t, 1.1, 0.16, 300, 4200);
    tone(ctx, 220, t, 1.1, "sine", 0.1, 440);
  } else if (name === "flip") {
    hiss(ctx, t, 0.08, 0.3, 1500, 0.9);
    tone(ctx, 440, t, 0.14, "triangle", 0.14);
  } else if (name === "cheer") {
    chord(ctx, [523, 659, 784, 1046], t, 0.3, "triangle", 0.16, 0.07);
    chord(ctx, [784, 1046, 1318], t + 0.3, 0.5, "sine", 0.14, 0.06);
    sweep(ctx, t + 0.2, 0.7, 0.1, 900, 6800);
  } else if (name === "gasp") {
    sweep(ctx, t, 0.35, 0.16, 400, 2400);
    tone(ctx, 330, t + 0.05, 0.25, "sine", 0.12, 494);
  } else if (name === "save") {
    tone(ctx, 660, t, 0.12, "sine", 0.18);
    tone(ctx, 990, t + 0.1, 0.2, "sine", 0.14);
    hiss(ctx, t, 0.06, 0.2, 2800, 1.5);
  }
}

/* ---------------- decorative primitives ---------------- */

function Grain() {
  return a.jsxs("svg", {
    className: "ys-grain",
    "aria-hidden": "true",
    children: [
      a.jsx("filter", {
        id: "ys-noise",
        children: a.jsx("feTurbulence", {
          type: "fractalNoise",
          baseFrequency: "0.72",
          numOctaves: "2",
          stitchTiles: "stitch",
        }),
      }),
      a.jsx("rect", { width: "100%", height: "100%", filter: "url(#ys-noise)", opacity: "0.55" }),
    ],
  });
}

function Petals({ count = 6, tone = "rose" }) {
  const items = Array.from({ length: count }, (_, i) => i);
  return a.jsx("div", {
    className: `ys-petals ys-petals--${tone}`,
    "aria-hidden": "true",
    children: items.map((i) =>
      a.jsx(
        "i",
        {
          style: {
            insetInlineStart: `${((i * 37 + 11) % 96)}%`,
            animationDelay: `${((i * 1.7) % 11)}s`,
            animationDuration: `${11 + ((i % 5) * 2.5)}s`,
            transform: `scale(${0.6 + (i % 4) * 0.16})`,
          },
        },
        i
      )
    ),
  });
}

function Chapter({ index, label }) {
  return a.jsxs("p", {
    className: "ys-chapter",
    "data-reveal": true,
    children: [
      a.jsx("span", { className: "ys-chapter-rule", "aria-hidden": "true" }),
      a.jsxs("span", {
        className: "ys-chapter-text",
        children: [
          a.jsx("span", { className: "ys-chapter-index", children: index }),
          a.jsx("span", { className: "ys-slash", children: "/" }),
          a.jsx("span", { className: "ys-chapter-label", children: label }),
        ],
      }),
    ],
  });
}

function useReveal() {
  O.useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = new WeakSet();
    let order = 0;
    const show = (el) => {
      const delay = Math.min(order * 55, 1400);
      order += 1;
      el.style.transitionDelay = `${delay}ms`;
      el.classList.add("is-in");
    };
    const scan = () => {
      const pending = Array.from(document.querySelectorAll("[data-reveal]:not(.is-in)"));
      if (reduced || typeof IntersectionObserver === "undefined") {
        pending.forEach(show);
        return;
      }
      pending.forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            io.unobserve(entry.target);
            show(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
    );
    scan();
    const mo = typeof MutationObserver !== "undefined" ? new MutationObserver(() => scan()) : null;
    if (mo) mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      if (mo) mo.disconnect();
    };
  }, []);
}

function useParallax(strength = 0.1) {
  const ref = O.useRef(null);
  O.useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const run = () => {
      raf = 0;
      const box = el.getBoundingClientRect();
      const center = box.top + box.height / 2 - window.innerHeight / 2;
      const ratio = Math.max(-1, Math.min(1, center / Math.max(1, window.innerHeight)));
      el.style.setProperty("--py", `${(-ratio * strength * 100).toFixed(2)}px`);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    run();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [strength]);
  return ref;
}

function useTypewriter(text, active, nodeRef) {
  const [done, setDone] = O.useState(false);
  const skipRef = O.useRef(() => {});

  O.useEffect(() => {
    if (!active) return;
    const node = nodeRef.current;
    if (!node) return;
    const len = text.length;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let i = 0;
    let last = 0;
    setDone(false);
    const finish = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      i = len;
      node.textContent = text;
      setDone(true);
    };
    skipRef.current = finish;
    if (reduced) {
      finish();
      return () => {
        skipRef.current = () => {};
      };
    }
    node.textContent = "";
    const perMs = len / 1200;
    const run = (t) => {
      if (!last) last = t;
      const dt = Math.min(80, t - last);
      last = t;
      i = Math.min(len, i + Math.max(2, Math.round(dt * perMs)));
      node.textContent = text.slice(0, i);
      if (i < len) raf = requestAnimationFrame(run);
      else finish();
    };
    raf = requestAnimationFrame(run);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      skipRef.current = () => {};
    };
  }, [text, active, nodeRef]);

  return { done, skip: () => skipRef.current() };
}

function HeartCanvas({ beat = true }) {
  const ref = O.useRef(null);
  O.useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    let w = 0;
    let h = 0;
    let raf = 0;
    const dots = Array.from({ length: 80 }, (_, i) => {
      const p = (i / 80) * Math.PI * 2;
      const x = 16 * Math.pow(Math.sin(p), 3);
      const y = -(13 * Math.cos(p) - 5 * Math.cos(2 * p) - 2 * Math.cos(3 * p) - Math.cos(4 * p));
      return {
        x,
        y,
        seed: Math.random() * Math.PI * 2,
        radius: 0.7 + Math.random() * 1.9,
        drift: 0.4 + Math.random() * 1.2,
        hue: Math.random() > 0.72 ? "255, 226, 168" : Math.random() > 0.4 ? "240, 168, 190" : "255, 246, 239",
      };
    });
    const size = () => {
      const box = canvas.getBoundingClientRect();
      w = box.width;
      h = box.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const sprites = {};
    for (const d of dots) {
      if (sprites[d.hue]) continue;
      const sp = document.createElement("canvas");
      sp.width = 48;
      sp.height = 48;
      const sc = sp.getContext("2d");
      const rg = sc.createRadialGradient(24, 24, 0, 24, 24, 24);
      rg.addColorStop(0, `rgba(${d.hue}, 0.95)`);
      rg.addColorStop(0.45, `rgba(${d.hue}, 0.32)`);
      rg.addColorStop(1, `rgba(${d.hue}, 0)`);
      sc.fillStyle = rg;
      sc.fillRect(0, 0, 48, 48);
      sprites[d.hue] = sp;
    }
    let visible = true;
    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      const scale = Math.min(w, h) / 42;
      const pulse = beat && !reduced ? 1 + Math.sin(t / 620) * 0.035 : 1;
      const cx = w / 2;
      const cy = h / 2;
      for (const d of dots) {
        const drift = reduced ? 0 : Math.sin(t / 900 + d.seed) * d.drift;
        const px = cx + (d.x * scale + drift) * pulse;
        const py = cy + (d.y * scale + drift) * pulse;
        const alpha = 0.35 + 0.55 * Math.abs(Math.sin(t / 1100 + d.seed));
        const r = d.radius * 3.2;
        ctx.globalAlpha = alpha;
        ctx.drawImage(sprites[d.hue], px - r, py - r, r * 2, r * 2);
      }
      ctx.globalAlpha = 1;
      if (!reduced && visible) raf = requestAnimationFrame(draw);
    };
    size();
    draw(0);
    const onResize = () => {
      size();
      draw(performance.now());
    };
    window.addEventListener("resize", onResize);
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(onResize) : null;
    if (ro) ro.observe(canvas);
    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver((entries) => {
            const next = entries[0].isIntersecting;
            if (next === visible) return;
            visible = next;
            if (visible) {
              if (!raf && !reduced) raf = requestAnimationFrame(draw);
            } else if (raf) {
              cancelAnimationFrame(raf);
              raf = 0;
            }
          })
        : null;
    if (io) io.observe(canvas);
    return () => {
      window.removeEventListener("resize", onResize);
      if (ro) ro.disconnect();
      if (io) io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [beat]);
  return a.jsx("canvas", { ref, className: "ys-heart-canvas", "aria-hidden": "true" });
}

const TREE_BRANCHES = [
  "M100 252 C100 220 100 200 100 176",
  "M100 176 C88 166 78 158 70 140",
  "M100 168 C114 156 124 148 132 130",
  "M100 176 C100 160 100 150 100 132",
  "M100 200 C90 192 82 186 78 172",
  "M100 192 C110 184 118 178 122 166",
  "M100 140 C100 124 100 114 100 104",
];

function leafPath(x, y, s) {
  const w = 0.5 * s;
  const h = 0.62 * s;
  return `M${x} ${y + h * 0.62} C${x - w} ${y + h * 0.05} ${x - w * 0.92} ${y - h * 0.72} ${x} ${y - h * 0.22} C${x + w * 0.92} ${y - h * 0.72} ${x + w} ${y + h * 0.05} ${x} ${y + h * 0.62} Z`;
}

const TREE_LEAVES = [
  { x: 70, y: 136, s: 15 },
  { x: 132, y: 126, s: 16 },
  { x: 100, y: 100, s: 19 },
  { x: 78, y: 168, s: 11 },
  { x: 122, y: 162, s: 11 },
  { x: 86, y: 118, s: 12 },
  { x: 114, y: 110, s: 13 },
  { x: 100, y: 130, s: 10 },
  { x: 58, y: 154, s: 8 },
  { x: 144, y: 144, s: 8 },
  { x: 100, y: 74, s: 12 },
  { x: 88, y: 88, s: 8 },
];

function Tree({ grown }) {
  return a.jsxs("svg", {
    className: `ys-tree${grown ? " is-grown" : ""}`,
    viewBox: "0 0 200 270",
    "aria-hidden": "true",
    children: [
      a.jsx("defs", {
        children: a.jsxs("linearGradient", {
          id: "ys-trunk",
          x1: "0",
          y1: "1",
          x2: "0",
          y2: "0",
          children: [
            a.jsx("stop", { offset: "0%", stopColor: "#7d5348" }),
            a.jsx("stop", { offset: "100%", stopColor: "#e8c27a" }),
          ],
        }),
      }),
      a.jsx("ellipse", { className: "ys-tree-ground", cx: "100", cy: "258", rx: "34", ry: "4.5" }),
      TREE_BRANCHES.map((d, i) =>
        a.jsx("path", { className: "ys-tree-branch", d, style: { animationDelay: `${i * 0.14}s` } }, d)
      ),
      TREE_LEAVES.map((l, i) =>
        a.jsx(
          "path",
          {
            className: "ys-tree-leaf",
            d: leafPath(l.x, l.y, l.s),
            style: { animationDelay: `${0.35 + i * 0.1}s`, transformOrigin: `${l.x}px ${l.y}px` },
          },
          `${l.x}-${l.y}`
        )
      ),
    ],
  });
}
