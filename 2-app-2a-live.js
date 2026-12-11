/* ---------------- live counter ---------------- */

function LiveCounter({ tone = "hero" }) {
  const now = useNow();
  const e = elapsedSince(now);
  const cells = [
    { key: "d", value: toAr(e.days), label: "يوم" },
    { key: "h", value: toAr(e.hours, 2), label: "ساعة" },
    { key: "m", value: toAr(e.minutes, 2), label: "دقيقة" },
    { key: "s", value: toAr(e.seconds, 2), label: "ثانية" },
  ];
  return a.jsxs("div", {
    className: `ys-live ys-live--${tone}`,
    "data-reveal": true,
    children: [
      a.jsxs("p", {
        className: "ys-live-head",
        children: [
          a.jsx("span", { className: "ys-live-dot", "aria-hidden": "true" }),
          "من أول ما اتقابلنا",
        ],
      }),
      a.jsx("div", {
        className: "ys-live-grid",
        role: "timer",
        "aria-label": `من ${CONFIG.meetDateLabel} الساعة ${CONFIG.meetTimeLabel}: ${toAr(e.days)} يوم و${toAr(e.hours)} ساعة و${toAr(e.minutes)} دقيقة و${toAr(e.seconds)} ثانية`,
        children: cells.map((c) =>
          a.jsxs(
            "div",
            {
              className: `ys-live-cell${c.key === "s" ? " is-beating" : ""}`,
              children: [
                a.jsx(
                  "span",
                  { className: "ys-live-num", key: `${c.key}-${c.value}`, children: c.value },
                  `${c.key}-${c.value}`
                ),
                a.jsx("span", { className: "ys-live-label", children: c.label }),
              ],
            },
            c.key
          )
        ),
      }),
      a.jsxs("p", {
        className: "ys-live-foot",
        children: ["من ", CONFIG.meetDateLabel, " · ", CONFIG.meetTimeLabel, " لحد دلوقتي"],
      }),
    ],
  });
}
