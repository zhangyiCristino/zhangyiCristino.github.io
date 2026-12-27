function drawGripper(mode, changed, label) {
  const id = changed ? "b" : "a";
  const shade = (name) => `url(#${name}${id})`;
  const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join("");
  const width = mode === "shape" && changed ? 40 : 70;
  const x = 141 - width / 2;
  const pink = mode === "look" && changed;
  const metal = [shade("metal"), "#fafefe", shade("side")];
  const steel = [shade("steel"), "#7594ac", "#102739"];
  const pad = ["#14293b", "#385870", "#243953"];
  const glass = [shade("glass"), pink ? "#ffb5dd" : "#8ae6fa", pink ? "#ae256b" : "#006593"];

  function gradient(name, colors, axis = 'x2="1" y2="1"') {
    return `<linearGradient id="${name}${id}" ${axis}>
      ${colors.map((color, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${color}"/>`).join("")}
    </linearGradient>`;
  }

  // A single oblique projection keeps the two drawings aligned.
  function box(x, y, w, h, d, tone) {
    const u = d * 0.45,
      v = d * 0.3;
    return `<g stroke="#102e4e" stroke-opacity=".26" stroke-width=".85" stroke-linejoin="round">
      <path fill="${tone[1]}" d="M${x} ${y}l${u} -${v}h${w}l-${u} ${v}Z"/>
      <path fill="${tone[2]}" d="M${x + w} ${y}l${u} -${v}v${h}l-${u} ${v}Z"/>
      <rect fill="${tone[0]}" x="${x}" y="${y}" width="${w}" height="${h}"/>
      <path fill="none" stroke="white" stroke-opacity=".86" d="M${x + 0.5} ${y + h - 0.5}v-${h - 1}h${w - 1}"/>
    </g>`;
  }
  const screw = (x, y) =>
    `<g transform="translate(${x},${y})">
      <circle r="4.3" fill="${shade("side")}" stroke="white" stroke-width=".9"/>
      <path d="M-2.6 0l1.3 -2.3h2.6L2.6 0 1.3 2.3h-2.6Z" fill="#193849"/>
    </g>`;
  function finger(right) {
    const edge = right ? x + width : x;
    const start = right ? edge + 7 : edge - 25;
    const contact = right ? edge : edge - 7;
    const jaw = box(start, 98, 18, 67, 40, metal);
    const liner = box(contact, 118, 7, 47, 40, pad);
    return `${box(start - 9, 84, 36, 14, 40, steel)}
      ${right ? liner + jaw : jaw + liner}
      <path stroke="#8498a7" d="${repeat(8, (i) => `M${contact + 1} ${123 + i * 5}h5`)}"/>
      ${screw(start + 9, 108)}${screw(start + 9, 155)}
      <rect x="${start + 6}" y="119" width="6" height="25" rx="3" fill="#98b3c7" stroke="white"/>
      <path d="M${start + 9} 122v18" stroke="#597b92" stroke-width="2"/>`;
  }

  // Stylised contact contours and water lines share a highlight. Neither encodes measured values.
  function contact(edge, direction) {
    return `<g transform="translate(${edge},142) scale(${direction},1)">
      <path d="M0 -19a18 19 0 0 1 0 38Z" fill="${shade("touch")}"/>
      <g class="contact-glow">
        <path d="M0 -19a18 19 0 0 1 0 38Z" fill="${shade("peak")}"/>
        <path stroke="white" fill="none" opacity=".77" d="M0 -8a6 8 0 0 1 0 16M0 -14a11 14 0 0 1 0 28"/>
      </g>
      <rect x="-1.5" y="-7" width="3" height="14" rx="1.5" fill="white"/>
    </g>`;
  }
  function force(cx) {
    const length = changed ? 15 : 36;
    return `<g transform="translate(${cx},161)" stroke-linecap="round">
      <path d="M0 0v-${length}" stroke="white" stroke-width="7"/>
      <path d="M0 0v-${length}" stroke="#c40c72" stroke-width="4"/>
      <path d="M0 -${length + 9}l-7 12h14z" stroke="white" stroke-width="1.5" fill="#c40c72"/>
    </g>`;
  }
  const dimension = `<g stroke="#0c4665" stroke-width="1.6" transform="translate(${x},201)">
    <path d="M0 -12v18M${width} -12v18M0 0h${width}"/>
    <path d="M1 0l7 -3v6ZM${width - 1} 0l-7 -3v6Z" fill="#0c4665"/>
  </g>`;
  const waves = repeat(
    18,
    (i) =>
      `M-12 ${117 + i * 6}C51 ${51 + i * 10} 85 ${200 + i * 2} 147 ${154 + i * 4}
     S238 ${66 + i * 10} 312 ${133 + i * 4}`,
  );
  return `<svg viewBox="0 0 300 227" role="img" aria-label="${label}">
    <defs>
      ${gradient("metal", ["#d1e2ed", "#fff", "#eaf4f9", "#b4c9dc"])}
      ${gradient("side", ["#7899b1", "#b0c9d8", "#64819a"], 'x2="0" y2="1"')}
      ${gradient("steel", ["#203e58", "#4d6d85", "#162f46"], 'x2="0" y2="1"')}
      ${gradient(
        "glass",
        pink ? ["#ff98d7", "#d83995", "#ba256e", "#ff95cc"] : ["#6bdef8", "#0593c6", "#006da2", "#51caeb"],
      )}
      ${gradient("water", ["#0593c6", "#5fcef5", "#0593c6", "#d83995"], 'x2="1" y2="0"')}
      <radialGradient id="shadow${id}"><stop stop-color="#174b6a" stop-opacity=".29"/><stop offset="1" stop-color="#456c94" stop-opacity="0"/></radialGradient>
      ${["touch", "peak"]
        .map(
          (name, i) =>
            `<radialGradient id="${name}${id}" cx="0" cy=".5" r="1" gradientTransform="translate(0 .25) scale(1 .5)">
           <stop stop-color="white"/><stop offset=".35" stop-color="${i ? "#d83995" : "#43e8ff"}"/>
           <stop offset="1" stop-color="${i ? "#d83995" : "#0593c6"}" stop-opacity="0"/>
         </radialGradient>`,
        )
        .join("")}
      <radialGradient id="fade${id}"><stop offset=".58" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient>
      <mask id="field${id}"><ellipse cx="150" cy="151" rx="158" ry="76" fill="${shade("fade")}"/></mask>
    </defs>
    <g mask="${shade("field")}" fill="none" stroke="${shade("water")}">
      <path class="water-lines" d="${waves}"/>
      <path opacity=".18" d="${repeat(28, (i) => `M${i * 12 - 46} 229q65 -83 45 -146`)}"/>
    </g>
    <ellipse fill="${shade("shadow")}" cx="150" cy="189" rx="89" ry="14"/>
    <g class="water-rings" stroke="${shade("water")}" fill="none">
      <ellipse cx="150" cy="189" rx="80" ry="16"/>
      <ellipse cx="150" cy="189" rx="99" ry="21" opacity=".54"/>
      <ellipse cx="150" cy="189" rx="116" ry="25" opacity=".3"/>
    </g>
    ${box(120, 24, 42, 19, 40, steel)}
    ${box(111, 39, 60, 9, 40, metal)}
    ${box(64, 48, 154, 36, 48, metal)}
    ${box(71, 76, 140, 8, 40, steel)}
    ${screw(77, 61)}${screw(205, 61)}
    <rect x="115" y="56" width="52" height="11" rx="3" fill="#203e58" stroke="white"/>
    <path d="M121 61.5h26" stroke="#6ddef2" stroke-width="2.8"/>
    <circle cx="160" cy="61.5" r="2" fill="#ff85c8"/>
    <path d="${repeat(13, (i) => `M${93 + i * 8} 77v${i % 3 ? 2 : 4}`)}" stroke="#a7c5d6"/>
    ${finger(false)}
    <g opacity=".94">
      ${box(x, 120, width, 63, 40, glass)}
      <path d="M${x + 1} 121h${width - 2}l-${width - 2} 38Z" fill="white" opacity=".13"/>
      <path d="M${x + 1} 182l17 -11h${width}M${x + 18} 171v-62" stroke="white" opacity=".26" stroke-dasharray="3 3" fill="none"/>
    </g>
    ${finger(true)}
    ${contact(x, 1)}${contact(x + width, -1)}
    ${mode === "contact" ? force(x + 7) + force(x + width - 7) : ""}
    ${mode === "shape" ? dimension : ""}
  </svg>`;
}

// Only one variable changes between the two drawings. No experimental data.
function renderComparison(strings) {
  const host = document.querySelector("[data-grasp]");
  if (!host) return;
  const modes = ["look", "shape", "contact"];
  if (!host.querySelector("button")) {
    host.innerHTML = `
      <style>
        [data-grasp] .water-lines { opacity: .32 }
        [data-grasp] .water-rings { opacity: .55 }
        [data-grasp] .contact-glow { opacity: .38 }
        [data-grasp]:is(:hover, :focus-within) .contact-glow { opacity: 1 }
        [data-grasp]:is(:hover, :focus-within) .water-lines { opacity: .54 }
        @media (prefers-reduced-motion: no-preference) {
          [data-grasp] :is(.contact-glow, .water-lines, .water-rings) {
            transition: opacity .5s ease, transform .85s ease-out;
          }
          [data-grasp] .water-rings { transform-origin: 150px 189px }
          [data-grasp]:is(:hover, :focus-within) .water-rings { transform: scale(1.16) }
          [data-grasp]:is(:hover, :focus-within) .water-lines { transform: translateY(-8px) }
        }
      </style>
      <div class="experiment-text">
        <h3></h3>
        <p class="instruction"></p>
        <div class="choose" role="group">${modes.map((key) => `<button type="button" data-mode="${key}" aria-pressed="false"></button>`).join("")}</div>
        <p class="prompt" aria-live="polite"></p>
      </div>
      <figure class="grip">
        <div class="pair">
          <div class="ref"></div>
          <div class="test"></div>
        </div>
        <figcaption></figcaption>
      </figure>`;
  }
  const set = (sel, text) => (host.querySelector(sel).textContent = text);
  set("h3", strings.feature_title);
  set(".instruction", strings.feature_text);
  set("figcaption", strings.gripper);
  host.querySelector(".choose").setAttribute("aria-label", strings.controls);
  function update(mode) {
    host.dataset.grasp = mode;
    host.querySelectorAll("button").forEach((btn) => {
      btn.textContent = strings[btn.dataset.mode];
      btn.setAttribute("aria-pressed", btn.dataset.mode === mode);
    });
    set(".prompt", strings[mode + "_q"]);
    for (const modified of [false, true]) {
      const label = modified ? strings[mode + "_label"] : strings.base;
      const svg = drawGripper(mode, modified, label);
      host.querySelector(modified ? ".test" : ".ref").innerHTML = svg + "<span>" + label + "</span>";
    }
  }
  host.querySelectorAll("button").forEach((btn) => (btn.onclick = () => update(btn.dataset.mode)));
  update(host.dataset.grasp || "look");
}
