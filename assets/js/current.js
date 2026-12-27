// Illustrative potential flow, with length and time in drawing units.
(() => {
  const canvas = document.getElementById("current");
  if (!window.Path2D) return;
  const ctx = canvas?.getContext?.("2d");
  if (!ctx) return;

  const toggle = document.getElementById("trace");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const play = document.getElementById("flow-play");
  let playing = !motion.matches;
  play.setAttribute("aria-pressed", playing);
  const W = 640,
    H = 360,
    R = 65;
  const blue = "#0593C6",
    pink = "#D83995";
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  let cx = 286,
    cy = 189,
    lines,
    preview,
    drag;
  let visible = false,
    frame = 0,
    phase = 0,
    last = 0;

  // Uniform flow plus a doublet. The radial velocity vanishes at r = R.
  function velocity(x, y) {
    const u = x - cx,
      v = y - cy;
    const f = (R * R) / (u * u + v * v) ** 2;
    return [1 - f * (u * u - v * v), -2 * f * u * v];
  }

  // RK4 with equal time intervals. Particle spacing reflects local speed.
  function trace(x, y, steps) {
    const path = new Path2D();
    const points = [];
    path.moveTo(x, y);
    for (let i = 0; i <= steps && x < W + 24; i++) {
      points.push([x, y]);
      if (i === steps) break;
      const [a, b] = velocity(x, y);
      const [c, d] = velocity(x + a, y + b);
      const [e, f] = velocity(x + c, y + d);
      const [g, h] = velocity(x + 2 * e, y + 2 * f);
      x += (a + 2 * c + 2 * e + g) / 3;
      y += (b + 2 * d + 2 * f + h) / 3;
      path.lineTo(x, y);
    }
    return { path, points };
  }

  function rebuild() {
    lines = [];
    for (let n = -29; n < 30; n++) {
      const y = cy + (n + 0.5) * 10;
      if (y < -25 || y > H + 25) continue;
      lines.push({ ...trace(-24, y, 475), offset: (n + 30) * 37.37, depth: Math.abs(n + 0.5) });
    }
    // Keep the seed fixed as the obstacle moves, then project it over a fixed horizon.
    preview = trace(70, 158, 211);
  }

  function disc(x, y, r, fill, stroke, width = 1) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 2 * Math.PI);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }

  function cylinder() {
    const glass = ctx.createRadialGradient(cx - 20, cy - 24, 4, cx, cy, R);
    glass.addColorStop(0, "#fff");
    glass.addColorStop(0.7, "#eafaff");
    glass.addColorStop(1, "#b8e6f5");
    disc(cx, cy, R, glass, blue, 2);
    disc(cx, cy, R - 4, null, "#fff", 2);
    disc(cx, cy, R - 10, null, "#0593c644");
    ctx.strokeStyle = "#067ba5";
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2,
        u = Math.cos(a),
        v = Math.sin(a);
      ctx.moveTo(cx + 13 * u - 5 * v, cy + 13 * v + 5 * u);
      ctx.lineTo(cx + 18 * u, cy + 18 * v);
      ctx.lineTo(cx + 13 * u + 5 * v, cy + 13 * v - 5 * u);
    }
    ctx.stroke();
    disc(cx, cy, 5, blue);
  }

  function draw() {
    if (!lines) rebuild();
    ctx.clearRect(0, 0, W, H);
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.strokeStyle = blue;
    const streaks = new Path2D();
    for (const { path, points, depth, offset } of lines) {
      ctx.lineWidth = 1.35;
      ctx.globalAlpha = 0.2 + 0.48 * Math.exp(-depth / 10);
      ctx.stroke(path);
      for (let i = (phase + offset) % 84; i < points.length - 1; i += 84) {
        const j = Math.floor(i),
          t = i - j;
        const [x, y] = points[j],
          [u, v] = points[j + 1];
        streaks.moveTo(x + (u - x) * t, y + (v - y) * t);
        for (let k = 1; k <= 8 && j + k + 1 < points.length; k++) {
          const p = points[j + k],
            q = points[j + k + 1];
          streaks.lineTo(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t);
        }
      }
    }
    ctx.globalAlpha = 0.94;
    ctx.lineWidth = 2.6;
    ctx.stroke(streaks);
    ctx.globalAlpha = 1;
    cylinder();
    if (toggle?.getAttribute("aria-pressed") === "true") {
      const { path, points } = preview;
      ctx.strokeStyle = "#ffffffde";
      ctx.lineWidth = 8;
      ctx.stroke(path);
      ctx.strokeStyle = pink;
      ctx.lineWidth = 4;
      ctx.stroke(path);
      disc(...points[0], 8, pink, "white", 3);
      for (let i = 30; i < points.length - 10; i += 30) disc(...points[i], 3.6, "white", pink, 2);
      disc(...points[points.length - 1], 8, "white", pink, 4);
    }
  }

  function tick(now) {
    frame = 0;
    if (!last || now - last >= 32 || !lines) {
      phase += Math.min(now - last, 65) * 0.025;
      last = now;
      draw();
    }
    if (visible && !document.hidden && playing) frame = requestAnimationFrame(tick);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    frame = 0;
    if (visible && !document.hidden) {
      last = 0;
      frame = requestAnimationFrame(tick);
    }
  }
  function resize() {
    const scale = clamp((canvas.clientWidth * devicePixelRatio) / W, 1, 2);
    canvas.width = Math.round(W * scale);
    canvas.height = Math.round(H * scale);
    ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
    refresh();
  }
  function move(x, y) {
    cx = clamp(x, 162, W - 132);
    cy = clamp(y, R + 28, H - R - 28);
    lines = null;
    if (!frame) refresh();
  }
  function position(event) {
    const rect = canvas.getBoundingClientRect();
    return [((event.clientX - rect.left) * W) / rect.width, ((event.clientY - rect.top) * H) / rect.height];
  }
  canvas.style.cursor = "grab";
  // Preserve page scrolling outside the cylinder on touch screens.
  let touch;
  canvas.addEventListener(
    "touchstart",
    (event) => {
      if (event.touches.length !== 1) return;
      const [x, y] = position(event.touches[0]);
      if (Math.hypot(cx - x, cy - y) > R + 5) return;
      event.preventDefault();
      touch = { dx: cx - x, dy: cy - y };
    },
    { passive: false },
  );
  canvas.addEventListener(
    "touchmove",
    (event) => {
      if (!touch || event.touches.length !== 1) return;
      const [x, y] = position(event.touches[0]);
      move(x + touch.dx, y + touch.dy);
    },
    { passive: true },
  );
  for (const type of ["touchend", "touchcancel"]) {
    canvas.addEventListener(type, () => {
      touch = null;
    });
  }
  canvas.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "touch" || event.button || drag) return;
    const [x, y] = position(event);
    drag = { id: event.pointerId, dx: cx - x, dy: cy - y };
    canvas.setPointerCapture(event.pointerId);
    canvas.style.cursor = "grabbing";
  });
  canvas.addEventListener("pointermove", (event) => {
    if (drag?.id !== event.pointerId) return;
    const [x, y] = position(event);
    move(x + drag.dx, y + drag.dy);
  });
  canvas.addEventListener("lostpointercapture", () => {
    drag = null;
    canvas.style.cursor = "grab";
  });
  canvas.addEventListener("keydown", (event) => {
    const direction = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[
      event.key
    ];
    if (!direction) return;
    event.preventDefault();
    move(cx + direction[0] * 10, cy + direction[1] * 10);
  });
  toggle?.addEventListener("click", () => {
    toggle.setAttribute("aria-pressed", toggle.getAttribute("aria-pressed") !== "true");
    refresh();
  });
  document.addEventListener("visibilitychange", refresh);
  function setPlaying(value) {
    playing = value;
    play.setAttribute("aria-pressed", playing);
    refresh();
  }
  play.addEventListener("click", () => setPlaying(!playing));
  motion.addEventListener("change", () => setPlaying(!motion.matches));
  if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas);
  if (window.IntersectionObserver) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    }).observe(canvas);
  } else visible = true;
  resize();
})();
