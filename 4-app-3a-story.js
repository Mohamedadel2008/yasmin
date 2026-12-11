/* ---------------- the quiz ---------------- */

function Quiz({ onDone }) {
  const [index, setIndex] = O.useState(0);
  const [picked, setPicked] = O.useState(null);
  const [score, setScore] = O.useState(0);
  const question = QUIZ[index];
  const finished = index >= QUIZ.length;

  const choose = (id) => {
    if (picked) return;
    unlockAudio();
    setPicked(id);
    const right = id === question.correct;
    if (right) setScore((s) => s + 1);
    snd(right ? "cheer" : "gasp");
  };

  const next = () => {
    snd("tick");
    const n = index + 1;
    setPicked(null);
    setIndex(n);
    if (n >= QUIZ.length) {
      snd("reveal");
      onDone();
    }
  };

  if (finished) {
    const perfect = score === QUIZ.length;
    return a.jsxs("div", {
      className: "ys-quiz is-done",
      "data-reveal": true,
      children: [
        a.jsx("p", { className: "ys-quiz-done-kicker", children: "خلص الاختبار" }),
        a.jsx("p", {
          className: "ys-quiz-done-title",
          children: perfect
            ? "تلاتة من تلاتة… ذاكرتك زي قلبي ♡"
            : `${toAr(score)} من ${toAr(QUIZ.length)}… وكلها بتتعدل ♡`,
        }),
        a.jsx("p", { className: "ys-quiz-done-note", children: "الرسالة مستنياكي تحت." }),
      ],
    });
  }

  const right = picked === question.correct;
  const meme = picked ? (right ? question.rightMeme : question.wrongMeme) : null;

  return a.jsxs("div", {
    className: "ys-quiz",
    children: [
      a.jsxs("div", {
        className: "ys-quiz-top",
        children: [
          a.jsx("div", {
            className: "ys-quiz-progress",
            "aria-hidden": "true",
            children: QUIZ.map((q, i) =>
              a.jsx("span", { className: `ys-quiz-bar${i <= index ? " is-on" : ""}` }, q.id)
            ),
          }),
          a.jsxs("span", {
            className: "ys-quiz-count",
            children: ["السؤال ", toAr(index + 1), " من ", toAr(QUIZ.length)],
          }),
        ],
      }),
      a.jsxs("div", {
        className: "ys-guide",
        children: [
          a.jsx("span", { className: "ys-guide-face", "aria-hidden": "true", children: "♡" }),
          a.jsx("p", { children: "أنا شاهد على الحكاية… ورّيني هتختاري إيه." }),
        ],
      }),
      a.jsx("h3", { className: "ys-quiz-q", children: question.prompt }),
      a.jsx("div", {
        className: "ys-quiz-options",
        children: question.options.map((opt, i) => {
          const state = !picked
            ? ""
            : opt.id === question.correct
            ? "is-right"
            : opt.id === picked
            ? "is-wrong"
            : "is-dim";
          return a.jsxs(
            "button",
            {
              type: "button",
              className: `ys-choice ${state}`,
              onClick: () => choose(opt.id),
              disabled: !!picked,
              children: [
                a.jsx("span", {
                  className: "ys-choice-mark",
                  "aria-hidden": "true",
                  children: picked && opt.id === question.correct ? "✓" : "",
                }),
                a.jsx("span", { className: "ys-choice-label", children: opt.label }),
                a.jsx("span", { className: "ys-choice-index", dir: "ltr", children: `0${i + 1}` }),
              ],
            },
            opt.id
          );
        }),
      }),
      picked
        ? a.jsxs("div", {
            className: `ys-quiz-feedback${right ? " is-right" : " is-wrong"}`,
            children: [
              meme
                ? a.jsxs("figure", {
                    className: "ys-meme",
                    children: [
                      a.jsx("img", { src: meme.src, alt: meme.cap, loading: "lazy", decoding: "async", width: "540", height: "540" }),
                      a.jsx("figcaption", { children: meme.cap }),
                    ],
                  })
                : null,
              a.jsx("p", { children: right ? question.right : question.wrong }),
              a.jsx("button", {
                type: "button",
                className: "ys-btn ys-btn--ghost",
                onClick: right ? next : () => setPicked(null),
                children: right ? "السؤال اللي بعده" : "جرّبي تاني",
              }),
            ],
          })
        : null,
    ],
  });
}

/* ---------------- the countdown ---------------- */

function Countdown({ onDone }) {
  const [value, setValue] = O.useState(null);
  const timer = O.useRef(null);
  const done = O.useRef(onDone);
  done.current = onDone;

  O.useEffect(
    () => () => {
      if (timer.current) window.clearInterval(timer.current);
    },
    []
  );

  const words = ["عشرة", "تسعة", "ثمانية", "سبعة", "ستة", "خمسة", "أربعة", "ثلاثة", "اتنين", "واحد"];

  const start = () => {
    if (timer.current) return;
    unlockAudio();
    let n = 10;
    setValue(n);
    snd("seal");
    timer.current = window.setInterval(() => {
      n -= 1;
      if (n <= 0) {
        if (timer.current) window.clearInterval(timer.current);
        timer.current = null;
        setValue(0);
        snd("reveal");
        window.setTimeout(() => done.current(), 900);
        return;
      }
      setValue(n);
      snd("tick");
    }, 640);
  };

  return a.jsx("div", {
    className: "ys-countdown",
    children:
      value === null
        ? a.jsxs(a.Fragment, {
            children: [
              a.jsx("p", { className: "ys-countdown-kicker", children: "كفاية تحقيق… جه وقت الحقيقة" }),
              a.jsx("p", { className: "ys-countdown-lead", children: "جاهزة للحظة الحاسمة؟" }),
              a.jsx("button", {
                type: "button",
                className: "ys-btn ys-btn--primary",
                onClick: start,
                children: "ابدئي العد التنازلي",
              }),
            ],
          })
        : a.jsxs("div", {
            className: "ys-countdown-stage",
            children: [
              a.jsx("span", {
                className: "ys-countdown-num",
                dir: "ltr",
                children: value === 0 ? "♡" : toAr(value),
              }),
              a.jsx("span", {
                className: "ys-countdown-word",
                children: value === 0 ? "المفاجأة" : words[10 - value],
              }),
            ],
          }),
  });
}

/* ---------------- the letter ---------------- */

function Letter({ playing, onToggle, audioEl }) {
  const [open, setOpen] = O.useState(false);
  const text = LETTER.join("\n\n");
  const bodyRef = O.useRef(null);
  const { done, skip } = useTypewriter(text, open, bodyRef);
  const drift = useParallax(0.06);

  return a.jsxs("div", {
    className: "ys-letter-wrap",
    children: [
      a.jsxs("div", {
        className: "ys-letter-aside",
        children: [
          a.jsx(Tree, { grown: open }),
          a.jsx("p", { className: "ys-letter-aside-copy", children: open ? "قلبك بقى شجرة قلوب" : "في كلام مستنيكي" }),
        ],
      }),
      a.jsxs("article", {
        className: "ys-paper",
        ref: drift,
        children: [
          a.jsxs("p", { className: "ys-paper-kicker", children: ["إلى ", CONFIG.name] }),
          open
            ? a.jsx("div", {
                className: "ys-paper-body",
                onClick: skip,
                children: [
                  a.jsx("span", { ref: bodyRef, key: "t" }),
                  done ? null : a.jsx("span", { className: "ys-caret", "aria-hidden": "true", key: "c" }),
                ],
              })
            : a.jsxs("div", {
                className: "ys-paper-sealed",
                children: [
                  a.jsx("p", { children: "الرسالة مكتوبة بإيدي، ومقفولة بشمع." }),
                  a.jsx("button", {
                    type: "button",
                    className: "ys-btn ys-btn--primary",
                    onClick: () => {
                      unlockAudio();
                      snd("swell");
                      setOpen(true);
                    },
                    children: "افتحي الرسالة",
                  }),
                ],
              }),
          done ? a.jsxs("p", { className: "ys-sign", children: ["من ", CONFIG.myName, " ♡"] }) : null,
          done ? a.jsx("p", { className: "ys-sign-mark", dir: "ltr", children: CONFIG.signature }) : null,
        ],
      }),
      open ? a.jsx(SongPlayer, { playing, onToggle, audioEl }) : null,
    ],
  });
}

/* ---------------- the song ---------------- */

const WAVE = [10, 18, 26, 14, 34, 22, 40, 16, 28, 12, 36, 20, 30, 44, 18, 26, 12, 38, 22, 32, 16, 42, 24, 14, 30, 20, 36, 12, 26, 18, 40, 22, 16, 34, 14, 28, 20, 38, 12, 24];

function SongPlayer({ playing, onToggle, audioEl }) {
  const [progress, setProgress] = O.useState(0);
  O.useEffect(() => {
    const el = audioEl && audioEl.current;
    if (!el) return;
    const tick = () => {
      if (el.duration) setProgress(el.currentTime / el.duration);
    };
    tick();
    if (!playing) return undefined;
    const id = window.setInterval(tick, 600);
    return () => window.clearInterval(id);
  }, [playing, audioEl]);

  return a.jsxs("div", {
    className: "ys-song",
    "data-reveal": true,
    children: [
      a.jsxs("div", {
        className: "ys-song-head",
        children: [
          a.jsx("span", { className: "ys-song-kicker", children: "أغنيتنا" }),
          a.jsx("span", { className: "ys-song-title", children: CONFIG.songTitle }),
        ],
      }),
      a.jsxs("div", {
        className: "ys-song-row",
        children: [
          a.jsx("button", {
            type: "button",
            className: "ys-song-btn",
            onClick: onToggle,
            "aria-pressed": playing,
            "aria-label": playing ? "وقّفي الأغنية" : "شغّلي الأغنية",
            children: playing
              ? a.jsxs("svg", {
                  viewBox: "0 0 16 16",
                  "aria-hidden": "true",
                  children: [
                    a.jsx("rect", { x: "4", y: "3", width: "3", height: "10", rx: "1" }),
                    a.jsx("rect", { x: "9", y: "3", width: "3", height: "10", rx: "1" }),
                  ],
                })
              : a.jsx("svg", {
                  viewBox: "0 0 16 16",
                  "aria-hidden": "true",
                  children: a.jsx("path", { d: "M4.5 2.8 13 8l-8.5 5.2z" }),
                }),
          }),
          a.jsx("div", {
            className: "ys-wave",
            "aria-hidden": "true",
            children: WAVE.map((h, i) =>
              a.jsx(
                "span",
                {
                  className: `ys-bar${(i + 1) / WAVE.length <= progress ? " is-played" : ""}${playing ? " is-live" : ""}`,
                  style: { height: `${h}px`, animationDelay: `${(i % 7) * 0.12}s` },
                },
                i
              )
            ),
          }),
        ],
      }),
      a.jsx("p", {
        className: "ys-song-hint",
        children: playing ? "الأغنية شغّالة… سيبها تولّع." : "دوسي على الزرار وشغّليها.",
      }),
    ],
  });
}
