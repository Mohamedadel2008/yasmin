/* ---------------- intro: the sealed envelope ---------------- */

function Intro({ onEnter }) {
  const [leaving, setLeaving] = O.useState(false);
  const go = () => {
    if (leaving) return;
    unlockAudio();
    snd("chime");
    setLeaving(true);
    window.setTimeout(() => {
      snd("swell");
      onEnter();
    }, 820);
  };
  return a.jsxs("div", {
    className: `ys ys-intro${leaving ? " is-leaving" : ""}`,
    lang: "ar",
    dir: "rtl",
    role: "button",
    tabIndex: 0,
    onClick: go,
    onKeyDown: (ev) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        go();
      }
    },
    children: [
      a.jsx("div", { className: "ys-ambience", "aria-hidden": "true" }),
      a.jsx(Grain, {}),
      a.jsx(Petals, { count: 6 }),
      a.jsx("div", { className: "ys-intro-rays", "aria-hidden": "true" }),
      a.jsxs("div", {
        className: "ys-intro-stage",
        children: [
          a.jsx("p", { className: "ys-intro-kicker", children: "وصلتلك حاجة" }),
          a.jsxs("div", {
            className: "ys-seal-big",
            "aria-hidden": "true",
            children: [
              a.jsx("span", { className: "ys-seal-ring" }),
              a.jsx("span", { className: "ys-seal-ring ys-seal-ring--inner" }),
              a.jsx("span", { className: "ys-seal-num", dir: "ltr", children: "27" }),
              a.jsx("svg", {
                className: "ys-seal-heart",
                viewBox: "0 0 24 24",
                "aria-hidden": "true",
                children: a.jsx("path", {
                  d: "M12 20.5 4.6 13a4.6 4.6 0 0 1 6.5-6.5l.9.9.9-.9A4.6 4.6 0 0 1 19.4 13Z",
                }),
              }),
              a.jsx("span", { className: "ys-seal-month", children: "يناير" }),
            ],
          }),
          a.jsx("p", { className: "ys-intro-name", children: CONFIG.name }),
          a.jsx("p", { className: "ys-intro-line", children: "مقفولة بكود انتي بس اللي تعرفيه." }),
          a.jsx("p", { className: "ys-intro-tap", children: "دوسي في أي حاجة ♡" }),
        ],
      }),
      a.jsx("div", { className: "ys-intro-wipe", "aria-hidden": "true" }),
    ],
  });
}

/* ---------------- the lock ---------------- */

const MONTH_WORDS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
const WEEK_WORDS = ["أحد", "اثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"];

function normalizeCode(raw) {
  return String(raw)
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[\s\u200e\u200f]/g, "")
    .replace(/[-.]/g, "/");
}

function MonthPick({ onPick }) {
  const cells = O.useMemo(() => {
    const first = new Date(2026, 10, 1).getDay();
    const total = new Date(2026, 11, 0).getDate();
    const grid = [];
    for (let i = 0; i < first; i += 1) grid.push(null);
    for (let d = 1; d <= total; d += 1) grid.push(d);
    return grid;
  }, []);
  return a.jsxs("div", {
    className: "ys-cal",
    children: [
      a.jsxs("div", {
        className: "ys-cal-head",
        children: [
          a.jsx("span", { className: "ys-cal-title", children: `نوفمبر ٢٠٢٦` }),
          a.jsx("span", { className: "ys-cal-kicker", children: "أو دوسي على اليوم" }),
        ],
      }),
      a.jsxs("div", {
        className: "ys-cal-grid",
        children: [
          WEEK_WORDS.map((d) => a.jsx("span", { className: "ys-cal-week", children: d }, d)),
          cells.map((d, i) =>
            d === null
              ? a.jsx("span", {}, `e${i}`)
              : a.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ys-cal-day${d === 18 ? " is-answer" : ""}`,
                    onClick: () => onPick(d),
                    "aria-label": `${toAr(d)} نوفمبر ٢٠٢٦`,
                    children: toAr(d),
                  },
                  d
                )
          ),
        ],
      }),
    ],
  });
}

function Gate({ onUnlock, playing, onToggle }) {
  const [code, setCode] = O.useState("");
  const [error, setError] = O.useState("");
  const [note, setNote] = O.useState("");
  const [sealed, setSealed] = O.useState(false);
  const field = O.useRef(null);

  const submit = () => {
    unlockAudio();
    const clean = normalizeCode(code);
    if (clean === CONFIG.code || clean === "18112026") {
      setError("");
      setNote("");
      setSealed(true);
      snd("seal");
      window.setTimeout(() => {
        snd("reveal");
        onUnlock();
      }, 1250);
      return;
    }
    setError("wrong");
    snd("wrong");
  };

  const press = (key) => {
    unlockAudio();
    snd("tick");
    setError("");
    setNote("");
    if (key === "del") {
      setCode((c) => c.slice(0, -1));
      return;
    }
    setCode((c) => (c.length >= 14 ? c : c + key));
  };

  const pickDay = (day) => {
    unlockAudio();
    if (day === 18) {
      setCode(CONFIG.code);
      setError("");
      setNote("أيوه، هو ده اليوم ♡");
      snd("right");
      if (field.current) field.current.focus();
      return;
    }
    setNote("مش اليوم ده… فكري كويس.");
    snd("pop");
  };

  return a.jsxs("div", {
    className: `ys ys-gate${sealed ? " is-sealed" : ""}`,
    lang: "ar",
    dir: "rtl",
    children: [
      a.jsx("div", { className: "ys-ambience", "aria-hidden": "true" }),
      a.jsx(Grain, {}),
      a.jsx(Petals, { count: 7 }),
      a.jsxs("div", {
        className: "ys-gate-inner",
        children: [
          a.jsxs("button", {
            type: "button",
            className: `ys-sound${playing ? " is-on" : ""}`,
            onClick: onToggle,
            "aria-pressed": playing,
            children: [
              a.jsxs("svg", {
                className: "ys-sound-icon",
                viewBox: "0 0 20 20",
                "aria-hidden": "true",
                children: [
                  a.jsx("path", { d: "M4 8h3l4-3v10l-4-3H4z" }),
                  playing
                    ? a.jsxs("g", {
                        stroke: "currentColor",
                        strokeWidth: "1.4",
                        fill: "none",
                        strokeLinecap: "round",
                        children: [
                          a.jsx("path", { d: "M13.6 7.2a3.6 3.6 0 0 1 0 5.6" }),
                          a.jsx("path", { d: "M15.8 5a6.6 6.6 0 0 1 0 10" }),
                        ],
                      })
                    : a.jsxs("g", {
                        stroke: "currentColor",
                        strokeWidth: "1.4",
                        fill: "none",
                        strokeLinecap: "round",
                        children: [
                          a.jsx("path", { d: "M14 7.6 18 12.4" }),
                          a.jsx("path", { d: "M18 7.6 14 12.4" }),
                        ],
                      }),
                ],
              }),
              playing ? "الصوت شغّال" : "شغّلي الموسيقى",
            ],
          }),
          a.jsxs("p", {
            className: "ys-eyebrow",
            children: ["دعوة مخصوصة ليكي ", a.jsx("span", { className: "ys-slash", children: "/" }), " ٢٧ يناير"],
          }),
          a.jsxs("div", {
            className: "ys-marks",
            children: [
              a.jsxs("div", {
                className: "ys-mark",
                children: [
                  a.jsx("span", { className: "ys-mark-num", dir: "ltr", children: "27" }),
                  a.jsx("span", { className: "ys-mark-label", children: "يوم" }),
                ],
              }),
              a.jsx("span", { className: "ys-mark-heart", "aria-hidden": "true", children: "♡" }),
              a.jsxs("div", {
                className: "ys-mark",
                children: [
                  a.jsx("span", { className: "ys-mark-num", dir: "ltr", children: "01" }),
                  a.jsx("span", { className: "ys-mark-label", children: "شهر" }),
                ],
              }),
            ],
          }),
          a.jsx("h1", { className: "ys-gate-title", children: "فيه يوم في السنة كله ليكي… وده اليوم." }),
          a.jsx("p", {
            className: "ys-gate-sub",
            children: "في حاجة مستنياكي عند ٢٧ يناير، مقفولة بكود انتي بس اللي تعرفيه.",
          }),
          a.jsxs("div", {
            className: "ys-lock",
            children: [
              a.jsx("p", { className: "ys-lock-kicker", children: "الكود" }),
              a.jsx("p", { className: "ys-lock-hint", children: "تلميح: أول يوم اتقابلنا" }),
              a.jsx("input", {
                ref: field,
                className: "ys-input",
                dir: "ltr",
                inputMode: "numeric",
                autoComplete: "off",
                spellCheck: false,
                placeholder: "ده يوم ما تقابلنا",
                "aria-label": "الكود",
                value: code,
                onChange: (ev) => {
                  setCode(ev.target.value);
                  setError("");
                  setNote("");
                },
                onKeyDown: (ev) => {
                  if (ev.key === "Enter") {
                    ev.preventDefault();
                    submit();
                  }
                },
              }),
              a.jsx("div", {
                className: "ys-keypad",
                dir: "ltr",
                children: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "/", "0", "del"].map((k) =>
                  a.jsx(
                    "button",
                    {
                      type: "button",
                      className: `ys-key${k === "del" ? " is-del" : ""}`,
                      onClick: () => press(k),
                      "aria-label": k === "del" ? "مسح" : k,
                      children: k === "del" ? "⌫" : k,
                    },
                    k
                  )
                ),
              }),
              a.jsxs("button", {
                type: "button",
                className: "ys-btn ys-btn--primary",
                onClick: submit,
                children: [a.jsx("span", { className: "ys-btn-arrow", "aria-hidden": "true", children: "←" }), "افتحي حكايتنا"],
              }),
              error
                ? a.jsxs("div", {
                    className: "ys-error is-shake",
                    role: "alert",
                    children: CONFIG.wrongCode.map((line) =>
                      a.jsx("p", { children: line }, line)
                    ),
                  })
                : null,
              note ? a.jsx("p", { className: "ys-note", children: note }) : null,
            ],
          }),
          a.jsx(MonthPick, { onPick: pickDay }),
          a.jsx("p", { className: "ys-gate-foot", dir: "ltr", children: "FROM MOHAMED, WITH LOVE" }),
        ],
      }),
      sealed
        ? a.jsxs("div", {
            className: "ys-seal-flash",
            "aria-hidden": "true",
            children: [
              a.jsxs("span", { className: "ys-seal", children: ["١٨", a.jsx("small", { children: "نوفمبر" })] }),
              a.jsx("p", { className: "ys-seal-text", children: "الأمنية اتختمت…" }),
            ],
          })
        : null,
    ],
  });
}

/* ---------------- the dossier ---------------- */

function Dossier({ played, onPlay }) {
  const hero = PHOTOS[0];
  return a.jsxs("div", {
    className: "ys-dossier",
    "data-reveal": true,
    children: [
      a.jsx("span", { className: "ys-stamp", children: "سري للغاية" }),
      a.jsx("p", { className: "ys-dossier-kicker", dir: "ltr", children: "ملف رقم ١٨ / ١١" }),
      a.jsxs("h3", { className: "ys-dossier-title", children: ["المطلوبة: ", CONFIG.name] }),
      a.jsx("dl", {
        className: "ys-dossier-rows",
        children: DOSSIER.map((row) =>
          a.jsxs(
            "div",
            { className: "ys-dossier-row", children: [a.jsx("dt", { children: row.label }), a.jsx("dd", { children: row.value })] },
            row.label
          )
        ),
      }),
      a.jsx("p", { className: "ys-dossier-note", children: "آخر ظهور: في قلبي دايمًا." }),
      a.jsx("button", {
        type: "button",
        className: "ys-btn ys-btn--primary ys-btn--sm",
        onClick: onPlay,
        children: played ? "شوفي التعريف تاني" : "شغّلي كارت التعريف",
      }),
      played && hero
        ? a.jsxs("figure", {
            className: "ys-projector",
            children: [
              a.jsxs("span", { className: "ys-projector-label", children: ["بروجيكتور التعريف بـ", CONFIG.name] }),
              a.jsx("img", { src: hero.src, alt: hero.alt, decoding: "async" }),
              a.jsx("span", { className: "ys-projector-hearts", "aria-hidden": "true", children: "♡ ♡ ♡" }),
            ],
          })
        : null,
    ],
  });
}
