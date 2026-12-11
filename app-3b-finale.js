/* ---------------- section footer: slogan slot + signature ---------------- */

function SectionFoot({ note }) {
  return a.jsxs("div", {
    className: "ys-sec-foot",
    children: [
      a.jsx("span", { className: "ys-sec-slogan", children: CONFIG.slogan || note || "" }),
      a.jsx("span", { className: "ys-sec-rule", "aria-hidden": "true" }),
      a.jsx("span", { className: "ys-sec-mark", dir: "ltr", children: CONFIG.signature }),
    ],
  });
}

/* ---------------- gallery ---------------- */

function Gallery() {
  const [zoom, setZoom] = O.useState(null);
  return a.jsxs("div", {
    children: [
      a.jsx("div", {
        className: "ys-gallery",
        children: PHOTOS.map((photo, i) =>
          a.jsxs(
            "button",
            {
              type: "button",
              className: `ys-shot ys-shot--${i + 1}${zoom === photo.key ? " is-zoom" : ""}`,
              "data-reveal": true,
              onClick: () => {
                snd("pop");
                setZoom(zoom === photo.key ? null : photo.key);
              },
              "aria-label": zoom === photo.key ? "اقفلي الصورة" : "كبّري الصورة",
              children: [
                a.jsx("span", {
                  className: "ys-shot-frame",
                  children: a.jsx("img", { src: photo.src, alt: photo.alt, loading: "lazy" }),
                }),
                a.jsx("span", { className: "ys-shot-cap", children: photo.caption }),
              ],
            },
            photo.key
          )
        ),
      }),
      a.jsx("p", {
        className: "ys-gallery-hint",
        "data-reveal": true,
        children: zoom ? "دوسي على الصورة تاني عشان تقفلي." : "دوسي على أي صورة تكبّر.",
      }),
    ],
  });
}

/* ---------------- timeline & wishes ---------------- */

function Timeline() {
  return a.jsx("ol", {
    className: "ys-timeline",
    "data-reveal": true,
    children: TIMELINE.map((item) =>
      a.jsxs("li", {
        children: [
          a.jsx("span", { className: "ys-timeline-dot", "aria-hidden": "true" }),
          a.jsx("span", { className: "ys-timeline-date", children: item.date }),
          a.jsx("span", { className: "ys-timeline-title", children: item.title }),
          a.jsx("span", { className: "ys-timeline-note", children: item.note }),
        ],
      }, item.date)
    ),
  });
}

function Wishes() {
  return a.jsx("div", {
    className: "ys-wishes",
    children: WISHES.map((wish, i) =>
      a.jsxs(
        "div",
        {
          className: "ys-wish",
          "data-reveal": true,
          children: [
            a.jsx("span", { className: "ys-wish-num", dir: "ltr", children: `0${i + 1}` }),
            a.jsx("p", { children: wish }),
          ],
        },
        wish
      )
    ),
  });
}

/* ---------------- the shareable card (canvas, no libraries) ---------------- */

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function drawArch(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + r);
  ctx.arc(x + w / 2, y + r, w / 2, Math.PI, 0);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
}

async function buildCard() {
  const W = 1080;
  const H = 1440;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  ctx.direction = "rtl";

  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch (err) {
      /* fonts are a nicety, not a requirement */
    }
  }

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#2b1a25");
  bg.addColorStop(0.5, "#43243a");
  bg.addColorStop(1, "#1b1116");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const glow = (x, y, r, color) => {
    const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, color);
    rg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, W, H);
  };
  glow(W * 0.2, H * 0.12, 760, "rgba(233,164,183,0.22)");
  glow(W * 0.85, H * 0.9, 760, "rgba(232,194,122,0.16)");

  ctx.strokeStyle = "rgba(232,194,122,0.45)";
  ctx.lineWidth = 2;
  ctx.strokeRect(56, 56, W - 112, H - 112);

  const photoW = 560;
  const photoH = 620;
  const photoX = (W - photoW) / 2;
  const photoY = 170;
  ctx.save();
  drawArch(ctx, photoX, photoY, photoW, photoH, photoW / 2);
  ctx.clip();
  try {
    const img = await loadImage(PHOTOS[0].src);
    const scale = Math.max(photoW / img.width, photoH / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    ctx.drawImage(img, photoX - (dw - photoW) / 2, photoY - (dh - photoH) / 2, dw, dh);
  } catch (err) {
    ctx.fillStyle = "#3a2430";
    ctx.fillRect(photoX, photoY, photoW, photoH);
  }
  ctx.restore();
  ctx.strokeStyle = "rgba(232,194,122,0.55)";
  ctx.lineWidth = 3;
  drawArch(ctx, photoX, photoY, photoW, photoH, photoW / 2);
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(240,168,190,0.9)";
  ctx.font = "600 34px 'YS Cairo', sans-serif";
  ctx.fillText("٢٧ يناير · كل سنة وانتي طيبة", W / 2, 140);

  ctx.fillStyle = "#fff6ef";
  ctx.font = "700 116px 'YS Cairo', sans-serif";
  ctx.fillText(CONFIG.name, W / 2, 920);

  ctx.fillStyle = "rgba(232,194,122,0.95)";
  ctx.font = "600 46px 'YS Cairo', sans-serif";
  ctx.fillText(`عيد ميلاد ${CONFIG.birthdayLabel}`, W / 2, 1000);

  const e = elapsedSince(Date.now());
  ctx.fillStyle = "rgba(255,246,239,0.82)";
  ctx.font = "500 34px 'YS Cairo', sans-serif";
  ctx.fillText(`بقالنا ${toAr(e.days)} يوم مع بعض`, W / 2, 1090);

  ctx.strokeStyle = "rgba(255,255,255,0.22)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 150, 1140);
  ctx.lineTo(W / 2 + 150, 1140);
  ctx.stroke();

  ctx.fillStyle = "rgba(255,246,239,0.9)";
  ctx.font = "600 40px 'YS Cairo', sans-serif";
  ctx.fillText(`من ${CONFIG.myName} ♡`, W / 2, 1220);

  ctx.fillStyle = "rgba(232,194,122,0.75)";
  ctx.font = "600 26px 'YS Cairo', sans-serif";
  ctx.fillText(CONFIG.signature, W / 2, 1290);

  return canvas;
}

function Finale() {
  const hero = PHOTOS[0];
  const [card, setCard] = O.useState(null);
  const [busy, setBusy] = O.useState(false);

  const save = async () => {
    if (busy) return;
    setBusy(true);
    unlockAudio();
    snd("save");
    try {
      const canvas = await buildCard();
      const url = canvas.toDataURL("image/png");
      setCard(url);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${CONFIG.name}-${CONFIG.birthdayShort}.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      setCard(null);
    }
    setBusy(false);
  };

  return a.jsxs("section", {
    className: "ys-finale",
    children: [
      hero
        ? a.jsx("div", {
            className: "ys-finale-photo",
            "aria-hidden": "true",
            children: a.jsx("img", { src: hero.src, alt: "" }),
          })
        : null,
      a.jsxs("div", {
        className: "ys-finale-heart",
        children: [
          a.jsxs("svg", {
            className: "ys-finale-heart-base",
            viewBox: "0 0 200 180",
            "aria-hidden": "true",
            children: [
              a.jsx("defs", {
                children: a.jsxs("radialGradient", {
                  id: "ys-heartglow",
                  cx: "50%",
                  cy: "50%",
                  r: "50%",
                  children: [
                    a.jsx("stop", { offset: "0%", stopColor: "rgba(240,168,190,0.5)" }),
                    a.jsx("stop", { offset: "70%", stopColor: "rgba(172,82,109,0.16)" }),
                    a.jsx("stop", { offset: "100%", stopColor: "rgba(172,82,109,0)" }),
                  ],
                }),
              }),
              a.jsx("circle", { cx: "100", cy: "90", r: "88", fill: "url(#ys-heartglow)" }),
            ],
          }),
          a.jsx(HeartCanvas, {}),
        ],
      }),
      a.jsx("p", { className: "ys-finale-kicker", children: "الأمنية وصلت" }),
      a.jsxs("h2", { className: "ys-finale-title", children: ["كل سنة وانتي طيبة يا ", CONFIG.name] }),
      a.jsx("p", { className: "ys-finale-sub", children: "ربنا يخليكي ليا، والسنة الجاية أحلى من اللي فاتت." }),
      a.jsxs("div", {
        className: "ys-badge",
        children: [
          a.jsx("p", { className: "ys-badge-date", dir: "ltr", children: CONFIG.birthdayShort }),
          a.jsx("p", { className: "ys-badge-name", children: CONFIG.name }),
          a.jsxs("p", { className: "ys-badge-from", children: ["من ", CONFIG.myName] }),
        ],
      }),
      a.jsx("button", {
        type: "button",
        className: "ys-btn ys-btn--primary ys-btn--sm",
        onClick: save,
        disabled: busy,
        children: busy ? "بجهّز البطاقة…" : "نزّلي البطاقة صورة",
      }),
      a.jsx("p", { className: "ys-badge-hint", children: "البطاقة تتحفظ على تليفونك، وتفضلي محتفظة بيها." }),
      a.jsx("a", {
        className: "ys-btn ys-btn--ghost ys-btn--sm",
        href: CONFIG.whatsapp,
        target: "_blank",
        rel: "noreferrer",
        children: "للرد اضغطي هنا",
      }),
      a.jsx(SectionFoot, { note: "A STORY MADE FOR YOU" }),
      card
        ? a.jsxs("div", {
            className: "ys-card-sheet",
            role: "dialog",
            "aria-label": "البطاقة",
            children: [
              a.jsx("img", { src: card, alt: "بطاقة عيد الميلاد" }),
              a.jsx("p", { children: "اضغطي مطوّل على الصورة واختاري «حفظ الصورة» لو مش اتحفظت لوحدها." }),
              a.jsx("button", {
                type: "button",
                className: "ys-btn ys-btn--ghost ys-btn--sm",
                onClick: () => setCard(null),
                children: "قفلي",
              }),
            ],
          })
        : null,
    ],
  });
}

/* ---------------- the whole story ---------------- */

function Story({ playing, progress, onToggle }) {
  const [dossier, setDossier] = O.useState(false);
  const [letter, setLetter] = O.useState(false);
  const hero = PHOTOS[0];
  const band = PHOTOS[1] || PHOTOS[0];
  const heroDrift = useParallax(0.1);
  const bandDrift = useParallax(0.1);
  useReveal();

  return a.jsxs("div", {
    className: "ys ys-story",
    lang: "ar",
    dir: "rtl",
    children: [
      a.jsx("div", { className: "ys-ambience", "aria-hidden": "true" }),
      a.jsx(Grain, {}),
      a.jsxs("section", {
        className: "ys-hero",
        children: [
          a.jsx(Petals, { count: 10, tone: "gold" }),
          a.jsxs("p", {
            className: "ys-open-kicker",
            "data-reveal": true,
            children: ["الباب اتفتح يا ", CONFIG.name, " ♡"],
          }),
          hero
            ? a.jsxs("figure", {
                className: "ys-hero-photo",
                ref: heroDrift,
                "data-reveal": true,
                children: [
                  a.jsx("span", {
                    className: "ys-hero-photo-frame",
                    children: a.jsx("img", { src: hero.src, alt: hero.alt }),
                  }),
                  a.jsxs("span", {
                    className: "ys-hero-photo-badge",
                    children: [
                      a.jsx("span", { className: "ys-hero-photo-date", dir: "ltr", children: CONFIG.birthdayShort }),
                      a.jsx("span", { className: "ys-hero-photo-year", children: CONFIG.birthdayYear }),
                    ],
                  }),
                ],
              })
            : null,
          a.jsxs("div", {
            className: "ys-marks ys-marks--hero",
            "data-reveal": true,
            children: [
              a.jsxs("div", {
                className: "ys-mark",
                children: [
                  a.jsx("span", { className: "ys-mark-num", dir: "ltr", children: "27" }),
                  a.jsx("span", { className: "ys-mark-label", children: "يناير ٢٠٢٧" }),
                ],
              }),
              a.jsx("span", { className: "ys-mark-heart", "aria-hidden": "true", children: "♡" }),
              a.jsxs("div", {
                className: "ys-mark",
                children: [
                  a.jsx("span", { className: "ys-mark-num", dir: "ltr", children: "18" }),
                  a.jsx("span", { className: "ys-mark-label", children: "سنة" }),
                ],
              }),
            ],
          }),
          a.jsxs("h1", {
            className: "ys-hero-title",
            "data-reveal": true,
            children: ["كل سنة وانتي طيبة يا ", CONFIG.name, "."],
          }),
          a.jsxs("p", {
            className: "ys-hero-sub",
            "data-reveal": true,
            children: ["النهارده ", CONFIG.birthdayLabel, "، وده يومك انتي."],
          }),
          a.jsx(LiveCounter, { tone: "hero" }),
          a.jsxs("div", {
            className: "ys-hero-actions",
            "data-reveal": true,
            children: a.jsx("button", {
              type: "button",
              className: `ys-btn ${playing ? "ys-btn--ghost" : "ys-btn--primary"}`,
              onClick: onToggle,
              children: playing ? "وقّفي الأغنية" : "شغّلي الأغنية",
            }),
          }),
          a.jsx("p", { className: "ys-cue", "data-reveal": true, children: "انزلي تحت ↓" }),
          a.jsx(SectionFoot, { note: "18.11 — 27.01" }),
        ],
      }),
      a.jsxs("section", {
        className: "ys-section",
        children: [
          a.jsx(Chapter, { index: "الفصل الأول", label: "ملف الحكاية" }),
          a.jsx("h2", { className: "ys-h2", "data-reveal": true, children: "قبل الرسالة… الملف." }),
          a.jsx("p", {
            className: "ys-lead",
            "data-reveal": true,
            children: "كل حاجة عنك مكتوبة هنا، ومفيش حاجة منها سر.",
          }),
          a.jsx(Dossier, {
            played: dossier,
            onPlay: () => {
              unlockAudio();
              snd("flip");
              setDossier(true);
            },
          }),
          a.jsx(SectionFoot, {}),
        ],
      }),
      a.jsxs("section", {
        className: "ys-section",
        children: [
          a.jsx(Chapter, { index: "الفصل التاني", label: "اختبار الحكاية" }),
          a.jsx("h2", { className: "ys-h2", "data-reveal": true, children: "فاكرة حكايتنا؟" }),
          a.jsx("p", {
            className: "ys-lead",
            "data-reveal": true,
            children: "تلات أسئلة صغيرة… ولو غلطتي، مفيش مشكلة.",
          }),
          a.jsx(Quiz, { onDone: () => setLetter(true) }),
          a.jsx(SectionFoot, {}),
        ],
      }),
      band
        ? a.jsxs("div", {
            className: "ys-band",
            ref: bandDrift,
            "data-reveal": true,
            children: [
              a.jsx("img", { src: band.src, alt: band.alt }),
              a.jsx("span", { className: "ys-band-veil", "aria-hidden": "true" }),
              a.jsx("span", { className: "ys-band-cap", children: band.caption }),
            ],
          })
        : null,
      a.jsxs("section", {
        className: "ys-section ys-section--dark",
        children: [
          a.jsx(Chapter, { index: "الفصل التالت", label: "الكلام من القلب" }),
          letter
            ? a.jsx(Letter, { playing, progress, onToggle })
            : a.jsx(Countdown, { onDone: () => setLetter(true) }),
          a.jsx(SectionFoot, {}),
        ],
      }),
      a.jsxs("section", {
        className: "ys-section ys-section--photos",
        children: [
          a.jsx(Chapter, { index: "الفصل الرابع", label: "صورنا" }),
          a.jsx("h2", { className: "ys-h2", "data-reveal": true, children: "حاجات صغيرة بتفضل معانا." }),
          a.jsx(Gallery, {}),
          a.jsx(SectionFoot, {}),
        ],
      }),
      a.jsxs("section", {
        className: "ys-section",
        children: [
          a.jsx(Chapter, { index: "الفصل الخامس", label: "قصتنا" }),
          a.jsx("h2", { className: "ys-h2", "data-reveal": true, children: "من أول يوم… لحد النهارده." }),
          a.jsx(Timeline, {}),
          a.jsx(SectionFoot, {}),
        ],
      }),
      a.jsxs("section", {
        className: "ys-section",
        children: [
          a.jsx(Chapter, { index: "الفصل السادس", label: "تلات أمنيات" }),
          a.jsx("h2", { className: "ys-h2", "data-reveal": true, children: "أمنياتي ليكي." }),
          a.jsx(Wishes, {}),
          a.jsx(SectionFoot, {}),
        ],
      }),
      a.jsx(Finale, {}),
    ],
  });
}

/* ---------------- root ---------------- */

function App() {
  const [stage, setStage] = O.useState("intro");
  const [playing, setPlaying] = O.useState(false);
  const [progress, setProgress] = O.useState(0);
  const audioEl = O.useRef(null);

  const play = () => {
    const el = audioEl.current;
    if (!el) return;
    const p = el.play();
    if (p && typeof p.catch === "function") p.catch(() => setPlaying(false));
  };

  const toggle = () => {
    const el = audioEl.current;
    if (!el) return;
    unlockAudio();
    if (el.paused) play();
    else el.pause();
  };

  return a.jsxs(a.Fragment, {
    children: [
      a.jsx("audio", {
        ref: audioEl,
        src: CONFIG.songSrc,
        loop: true,
        preload: "auto",
        onPlay: () => setPlaying(true),
        onPause: () => setPlaying(false),
        onTimeUpdate: (ev) => {
          const el = ev.currentTarget;
          if (el.duration) setProgress(el.currentTime / el.duration);
        },
      }),
      stage === "intro" ? a.jsx(Intro, { onEnter: () => setStage("gate") }) : null,
      stage === "gate"
        ? a.jsx("div", {
            className: "ys-stage",
            children: a.jsx(Gate, {
              playing,
              onToggle: toggle,
              onUnlock: () => {
                setStage("story");
                play();
              },
            }),
          })
        : null,
      stage === "story"
        ? a.jsx("div", {
            className: "ys-stage",
            children: a.jsx(Story, { playing, progress, onToggle: toggle }),
          })
        : null,
    ],
  });
}

Sc(document.getElementById("root")).render(a.jsx(App, {}));
