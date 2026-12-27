// Static pages use the same data and language preference without a build step.
const $ = (selector) => document.querySelector(selector);
const page = document.body.dataset.page;
const languageTags = { en: "en", zh: "zh-Hans", "zh-tw": "zh-Hant" };
const symbols = {
  mail: '<rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/>',
  scholar: '<path d="m1.5 9 10.5-5 10.5 5L12 14 1.5 9ZM5 11v6q7 5 14 0v-6M22 10v7"/>',
  github:
    '<path d="M9 21v-3.8c-3.2.8-4.1-.6-4.9-2.2M15 21v-3.6c0-1.1-.4-1.7-.8-2 3.9-.6 6.2-2.1 6.2-6.1a5.2 5.2 0 0 0-1.5-3.6c.2-.8.2-2.2-.2-3.2-1.4 0-2.7.7-3.9 1.6a13 13 0 0 0-5.7 0C8 3.2 6.6 2.5 5.3 2.5c-.5 1.1-.5 2.5-.2 3.2a5 5 0 0 0-1.6 3.6c0 4 2.4 5.5 6.3 6.1-.5.5-.8 1.1-.8 2"/>',
  orcid:
    '<circle cx="12" cy="12" r="10"/><path d="M7.9 10v7M7.9 7h.05M11.2 7.6v9.2h1.9a4.6 4.6 0 0 0 0-9.2z"/>',
  rg: '<path d="M5 20V6h5a4 4 0 0 1 0 8H5m5 0 5 6M21 3a3 3 0 1 0 0 5V6.2h-1.5"/>',
  copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 5V4a1.5 1.5 0 0 0-1.5-1.5H5A2 2 0 0 0 3 4.5V14a2 2 0 0 0 2 2"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  expand: '<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
};
function icon(name) {
  return `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24">${symbols[name]}</svg>`;
}

function initialLanguage() {
  try {
    const choice = localStorage.getItem("lang");
    if (Object.hasOwn(languageTags, choice)) return choice;
  } catch {
    /* Storage can be unavailable in private browsing. */
  }
  if (!navigator.language.startsWith("zh")) return "en";
  return /TW|Hant|HK|MO/i.test(navigator.language) ? "zh-tw" : "zh";
}

let language = initialLanguage();
const filters = { scope: "total", year: "", query: "" };
const text = () => I18N[language];
const firstAuthor = (paper) => paper.authors.startsWith("Yi Zhang,");

function copyButton(value, label, short = false) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "copy";
  function show(done) {
    const words = text()[done ? "copied" : label];
    button.innerHTML = icon(done ? "check" : "copy") + (short ? "" : " " + words);
    button.setAttribute("aria-label", words);
    button.title = words;
  }
  show(false);
  let reset;
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(value);
      show(true);
      clearTimeout(reset);
      reset = setTimeout(() => show(false), 1800);
    } catch {
      // The selected plain text also works on non-secure, offline previews.
      window.prompt(text()[label], value);
    }
  };
  return button;
}

// Set file to the filename inside assets/ only once the original is available.
// Optional alt: { en: "...", zh: "...", "zh-tw": "..." } describes the actual image.
const siteMedia = {
  buoy: {
    file: "paper-featured-1.jpg",
    number: "01",
    figure: 2,
    source: "https://ars.els-cdn.com/content/image/1-s2.0-S0029801825008716-gr2_lrg.jpg",
    alt: {
      en: "Four stages of deploying a submerged buoy and its mooring from a vessel.",
      zh: "船舶布放潜标及系泊系统的四个阶段。",
      "zh-tw": "船舶佈放潛標及繫泊系統的四個階段。",
    },
  },
  tow: {
    file: "paper-featured-2.jpg",
    number: "02",
    figure: 4,
    source: "https://ars.els-cdn.com/content/image/1-s2.0-S0951833925000437-gr4_lrg.jpg",
    alt: {
      en: "Top view of a vessel towing a branched array, showing the cables, spreader and air guns.",
      zh: "船舶与多分支拖曳阵列的俯视图，标出了缆索、扩展器和气枪的位置。",
      "zh-tw": "船舶與多分支拖曳陣列的俯視圖，標出了纜索、擴展器和氣槍的位置。",
    },
  },
  flow: {
    file: "paper-featured-3.png",
    number: "03",
    figure: 5,
    source: "https://www.mdpi.com/2077-1312/11/7/1440#fig_body_display_jmse-11-01440-f005",
    license: "by",
    alt: {
      en: "A neural network predicts velocity and pressure using data and the Navier–Stokes equations.",
      zh: "神经网络结合观测数据和纳维–斯托克斯方程预测流速与压力。",
      "zh-tw": "神經網路結合觀測資料和納維–斯托克斯方程預測流速與壓力。",
    },
  },
  sensors: {
    file: "papers/sensors.png",
    thumbnail: "papers/sensors-thumb.jpg",
    figure: 3,
    source: "https://www.mdpi.com/2673-4591/118/1/65#fig_body_display_engproc-118-00065-f003",
    license: "by",
    alt: {
      en: "The monitoring system links sensors, edge processing and data analysis for offshore structures.",
      zh: "海洋结构监测系统中的传感器、边缘处理和数据分析模块。",
      "zh-tw": "海洋結構監測系統中的感測器、邊緣處理及資料分析模組。",
    },
  },
  cages: {
    file: "papers/cages.png",
    thumbnail: "papers/cages-thumb.jpg",
    figure: 4,
    source: "https://www.mdpi.com/2077-1312/13/11/2042#fig_body_display_jmse-13-02042-f004",
    license: "by",
    alt: {
      en: "Illustration of a flexible net deforming under wave loads.",
      zh: "网衣在波浪载荷下变形的示意图。",
      "zh-tw": "網衣在波浪載荷下變形的示意圖。",
    },
  },
  trawl: {
    file: "papers/trawl.png",
    thumbnail: "papers/trawl-thumb.jpg",
    figure: 7,
    source: "https://www.mdpi.com/2077-1312/13/3/586#fig_body_display_jmse-13-00586-f007",
    license: "by",
    alt: {
      en: "Side views of the tow vessel and rigid truss trawl in the simulation model.",
      zh: "仿真模型中拖船和刚性桁架拖网的侧视图。",
      "zh-tw": "模擬模型中拖船和剛性桁架拖網的側視圖。",
    },
  },
  array: {
    file: "papers/array.png",
    thumbnail: "papers/array-thumb.jpg",
    figure: 20,
    source: "https://www.mdpi.com/2077-1312/12/10/1880#fig_body_display_jmse-12-01880-f020",
    license: "by",
    alt: {
      en: "Four plots compare the horizontal shapes of the towed array under different currents and vessel headings.",
      zh: "不同海流和船舶航向下，拖曳阵列水平构型的四组对比曲线。",
      "zh-tw": "不同海流和船舶航向下，拖曳陣列水平構型的四組對比曲線。",
    },
  },
  siting: {
    file: "papers/siting.png",
    thumbnail: "papers/siting-thumb.jpg",
    figure: 5,
    source: "https://www.mdpi.com/2071-1050/16/20/8889#fig_body_display_sustainability-16-08889-f005",
    license: "by",
    alt: {
      en: "A timeline of techniques used in ocean remote sensing.",
      zh: "海洋遥感技术发展的时间线。",
      "zh-tw": "海洋遙感技術發展的時間線。",
    },
  },
  navigation: {
    file: "papers/navigation.png",
    thumbnail: "papers/navigation-thumb.jpg",
    figure: 7,
    source: "https://www.mdpi.com/2071-1050/15/18/13384#fig_body_display_sustainability-15-13384-f007",
    license: "by",
    alt: {
      en: "Four stages in the development of active collision avoidance at sea.",
      zh: "海上主动避碰技术发展的四个阶段。",
      "zh-tw": "海上主動避碰技術發展的四個階段。",
    },
  },
  wind: {
    file: "papers/wind.png",
    thumbnail: "papers/wind-thumb.jpg",
    figure: 3,
    source: "https://www.mdpi.com/2071-1050/15/10/8429#fig_body_display_sustainability-15-08429-f003",
    license: "by",
    alt: {
      en: "Factors affecting the commercial viability of offshore wind and wave energy.",
      zh: "影响海上风能与波浪能商业化的因素。",
      "zh-tw": "影響海上風能與波浪能商業化的因素。",
    },
  },
  release: {
    file: "papers/release.png",
    thumbnail: "papers/release-thumb.jpg",
    figure: 2,
    source: "https://www.mdpi.com/2077-1312/11/4/764#fig_body_display_jmse-11-00764-f002",
    license: "by",
    alt: {
      en: "Forces on a short segment of a marine cable during deployment.",
      zh: "海洋缆索布放过程中微段受力示意图。",
      "zh-tw": "海洋纜索佈放過程中微段受力示意圖。",
    },
  },
  tidal: {
    file: "papers/tidal.jpg",
    figure: 15,
    source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12063133/#fig15",
    license: "by-nc-nd",
    alt: {
      en: "Water flows through a turbine from a reservoir to the ocean at low tide.",
      zh: "低潮时，蓄水池中的水经过涡轮机流向大海。",
      "zh-tw": "低潮時，蓄水池中的水經過渦輪機流向大海。",
    },
  },
  rov: {
    file: "papers/rov.jpg",
    figure: 15,
    source: "https://www.frontiersin.org/journals/marine-science/articles/10.3389/fmars.2024.1357144/full#f15",
    license: "by",
    alt: {
      en: "Pressure on the surface of a remotely operated vehicle during forward motion, with a scale in pascals.",
      zh: "水下机器人前进时的表面压力分布，色标单位为帕斯卡。",
      "zh-tw": "水下機器人前進時的表面壓力分布，色標單位為帕斯卡。",
    },
  },
  aquaculture: { file: "" },
  riser: { file: "" },
  pipes: { file: "" },
  numerical: { file: "", number: "01" }, // research-numerical.webp or .mp4
  cfd: { file: "", number: "02" }, // research-cfd.webp or .mp4
  robot: { file: "", number: "03" }, // research-robot.webp or .mp4
};
const plateLabels = {
  en: { paper: "Paper", study: "Study", open: "Open the full-size figure in a new tab" },
  zh: { paper: "论文", study: "研究", open: "在新标签页查看原图" },
  "zh-tw": { paper: "論文", study: "研究", open: "在新分頁查看原圖" },
};

function renderMedia(slot) {
  const key = slot.dataset.media;
  const config = siteMedia[key];
  if (!config) return;
  const labels = plateLabels[language];
  const number = slot.dataset.number || config.number;
  const label = (slot.closest(".study") ? labels.study : labels.paper) + "  /  " + number;
  // Decorative curves stay visible until an enabled asset loads successfully.
  const curves = Array.from(
    { length: 10 },
    (_, n) =>
      `<path transform="translate(${n * 4} ${n * 5})" d="M-90 51 C82 17 135 233 258 95 S362 34 407 25"/>`,
  ).join("");
  slot.innerHTML = `
    <div class="media-glass" aria-hidden="true">
      <svg viewBox="0 0 320 180" preserveAspectRatio="none" fill="none">
        <g stroke="#0593c6">${curves}</g>
        <g stroke="#d83995" transform="translate(345 157) rotate(180)">${curves}</g>
      </svg>
      <span>${label}</span>
    </div>`;
  if (!config.file) return;
  const video = /\.mp4$/i.test(config.file);
  const asset = document.createElement(video ? "video" : "img");
  const alt = config.alt?.[language] || config.alt?.en || label;
  if (video) {
    asset.controls = true;
    asset.playsInline = true;
    asset.muted = true;
    asset.loop = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    asset.preload = "metadata";
    asset.setAttribute("aria-label", alt);
  } else {
    asset.alt = alt;
    asset.loading = "lazy";
    asset.decoding = "async";
  }
  asset.addEventListener(video ? "loadedmetadata" : "load", () => {
    asset.classList.add("ready");
    if (video || slot.closest(".study")) return;
    const link = document.createElement("a");
    link.className = "figure-zoom";
    link.href = "assets/" + config.file;
    link.target = "_blank";
    link.rel = "noopener";
    link.title = labels.open;
    link.setAttribute("aria-label", labels.open + " · " + alt);
    link.innerHTML = icon("expand");
    slot.append(link);

    const credit = slot.closest("article").querySelector(".figure-source");
    if (config.figure && config.source) {
      credit.insertAdjacentHTML("beforeend", `<a lang="en" href="${config.source}">Fig. ${config.figure}</a>`);
    }
    if (config.license) {
      credit.insertAdjacentHTML(
        "beforeend",
        `<a lang="en" rel="license" href="https://creativecommons.org/licenses/${config.license}/4.0/">CC ${config.license.toUpperCase()} 4.0</a>`,
      );
    }
  }, { once: true });
  asset.addEventListener("error", () => {
    if (config.thumbnail && asset.src.endsWith(config.thumbnail)) asset.src = "assets/" + config.file;
    else asset.remove();
  });
  asset.src = "assets/" + (config.thumbnail || config.file);
  slot.append(asset);
}

function renderHome(d) {
  const featured = PAPERS.filter((p) => p.featured);
  const container = $("#highlights");
  container.innerHTML = featured
    .map(
      (p) => `
    <article class="featured">
      <figure class="media-slot" data-media="${p.featured}"></figure>
      <div class="featured-details">
        <span class="date figure-source">${p.date.slice(-4)}</span>
        <h3 lang="en"><a href="https://doi.org/${p.doi}" class="external">${p.title}</a></h3>
        <p>${d[p.featured]}</p>
        <div lang="en" class="credit"><b>Yi Zhang</b> et al. <span>·</span> ${p.venue}</div>
      </div>
    </article>`,
    )
    .join("");
  $("#selected .more").append(" (" + PAPERS.length + ")");
  $(".honours .count").textContent = d.awards.length;
}

function collaborationNote(paper, d) {
  return paper.collaboration ? `<p class="collaboration">${d[paper.collaboration]}</p>` : "";
}

function renderRelated(d) {
  document.querySelectorAll(".related").forEach((panel) => {
    const area = panel.closest(".study").id;
    const papers = PAPERS.filter((paper) => paper.area === area);
    panel.hidden = !papers.length;
    panel.querySelector(".count").textContent = papers.length;
    panel.querySelector("ol").innerHTML = papers
      .map((p) => {
        const title = p.doi ? `<a class="external" href="https://doi.org/${p.doi}">${p.title}</a>` : p.title;
        return `<li><span class="date">${p.date.slice(-4)}</span>
          <div><span lang="en">${title}</span>${collaborationNote(p, d)}</div></li>`;
      })
      .join("");
  });
}

function paperEntry(p, d) {
  const article = document.createElement("article");
  article.className = "publication";
  article.id = "paper-" + (p.featured || p.media);
  const title = p.doi ? `<a href="https://doi.org/${p.doi}" class="external">${p.title}</a>` : p.title;
  article.innerHTML = `
    <h3 lang="en">${title}</h3>
    <p lang="en" class="authors">${p.authors.replace(/\bYi Zhang\b/g, "<b>Yi Zhang</b>")}</p>
    ${collaborationNote(p, d)}
    <p lang="en" class="venue">${p.venue} · ${p.date}</p>
    ${p.note ? `<p lang="en" class="paper-note">${p.note}</p>` : ""}`;
  if (p.doi) {
    const actions = document.createElement("div");
    actions.className = "actions";
    actions.innerHTML = `<a href="https://doi.org/${p.doi}" lang="en">DOI ${p.doi}</a>`;
    const authors = p.authors.replaceAll("*", "").replace(" (Supervisor)", "");
    const citation = `${authors} (${p.date.slice(-4)}). ${p.title}. ${p.venue}. https://doi.org/${p.doi}`;
    actions.append(copyButton(citation, "copy_ref"));
    article.append(actions);
  }
  if ($("#show-figures").getAttribute("aria-pressed") === "true") {
    const details = document.createElement("div");
    details.append(...article.childNodes);
    const illustration = document.createElement("figure");
    const number = String(PAPERS.indexOf(p) + 1).padStart(2, "0");
    illustration.innerHTML = `
      <div class="media-slot" data-media="${p.featured || p.media}" data-number="${number}"></div>
      <figcaption class="figure-source"></figcaption>`;
    article.classList.add("illustrated");
    article.append(illustration, details);
    renderMedia(illustration.firstElementChild);
  }
  return article;
}
function renderPapers() {
  const d = text();
  $("#publication-count").textContent = d.published.replace("{count}", PAPERS.length);
  const { scope, query, year } = filters;
  const years = [...new Set(PAPERS.map((p) => p.date.slice(-4)))].sort().reverse();
  const select = $("#year");
  select.innerHTML =
    `<option value="">${d.years}</option>` + years.map((y) => `<option>${y}</option>`).join("");
  select.value = year;
  select.setAttribute("aria-label", d.years);
  $("#scope").setAttribute("aria-label", d.publications);
  $("#query").placeholder = d.searchShort;
  $("#query").title = d.search;
  $("#query").setAttribute("aria-label", d.search);
  document
    .querySelectorAll("#scope button")
    .forEach((b) => b.setAttribute("aria-pressed", b.dataset.filter === scope));
  const terms = query.trim().toLowerCase().split(/\s+/);
  const visible = PAPERS.filter((p) => {
    if (scope === "first" && !firstAuthor(p)) return false;
    if (year && !p.date.endsWith(year)) return false;
    const credits = p.collaboration
      ? Object.values(I18N).map((copy) => copy[p.collaboration].replace(/<[^>]+>/g, ""))
      : [];
    const parts = [p.title, p.authors, p.venue, p.doi, p.date, d[p.featured] || "", ...credits].join(" ").toLowerCase();
    return terms.every((term) => parts.includes(term));
  });
  const feedback = $(".feedback");
  feedback.hidden = !year && !query && scope === "total";
  feedback.querySelector("span").textContent = visible.length
    ? `${visible.length} / ${PAPERS.length}`
    : d.no_papers;
  const list = $("#papers");
  list.replaceChildren();
  for (const group of years) {
    const papers = visible.filter((p) => p.date.endsWith(group));
    if (!papers.length) continue;
    const section = document.createElement("section");
    section.className = "year-group";
    section.id = "year-" + group;
    section.innerHTML = `<h2>${group}<span class="count">${papers.length}</span></h2><div></div>`;
    section.lastElementChild.append(...papers.map((p) => paperEntry(p, d)));
    list.append(section);
  }
}

function setupFilters() {
  $(".filters").hidden = false;
  const figures = $("#show-figures");
  const url = new URL(location.href);
  figures.setAttribute("aria-pressed", url.searchParams.get("figures") === "1");
  figures.onclick = () => {
    const active = figures.getAttribute("aria-pressed") !== "true";
    figures.setAttribute("aria-pressed", active);
    if (active) url.searchParams.set("figures", "1");
    else url.searchParams.delete("figures");
    renderPapers();
    if (location.protocol !== "file:") history.replaceState(null, "", url);
  };
  document.querySelectorAll("#scope button").forEach(
    (btn) =>
      (btn.onclick = () => {
        filters.scope = btn.dataset.filter;
        renderPapers();
      }),
  );
  $("#year").onchange = (e) => {
    filters.year = e.target.value;
    renderPapers();
  };
  $("#query").oninput = (e) => {
    filters.query = e.target.value;
    renderPapers();
  };
  $("#reset").onclick = () => {
    filters.scope = "total";
    filters.query = filters.year = $("#query").value = "";
    renderPapers();
    $("#query").focus();
  };
}

function applyLanguage() {
  const d = text();
  document.documentElement.lang = languageTags[language];
  document.body.dataset.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.innerHTML = d[el.dataset.i18n]));
  document.querySelectorAll("ul.list").forEach((el) => {
    el.innerHTML = d[el.id].map((item) => `<li>${item}</li>`).join("");
  });
  document.title =
    page === "index" ? d.site_title : $("nav [aria-current]").textContent + " · Yi Zhang · " + d.name;
  if (page === "index") $('meta[name="description"]').content = d.home_meta;
  $("nav").setAttribute("aria-label", d.nav_label);
  $(".languages").setAttribute("aria-label", d.languages);
  $(".languages").hidden = false;
  document
    .querySelectorAll(".languages button")
    .forEach((el) => el.setAttribute("aria-pressed", el.dataset.lang === language));
  if ($("[data-grasp]")) renderComparison(d);
  if (page === "index") {
    renderHome(d);
    $("#current").setAttribute("aria-label", d.curved);
    $("#flow-play").setAttribute("aria-label", d.motion);
    $("#flow-play").title = d.motion;
  }
  if (page === "research") renderRelated(d);
  if (page === "publications") renderPapers();
  else document.querySelectorAll(".media-slot").forEach(renderMedia);
  if (page === "connect") {
    document.querySelectorAll(".channels dd").forEach((dd) => {
      dd.querySelector("button")?.remove();
      dd.append(copyButton(dd.firstElementChild.textContent, "copy", true));
    });
  }
}

document
  .querySelectorAll("[data-icon]")
  .forEach((el) => el.insertAdjacentHTML("afterbegin", icon(el.dataset.icon)));
document.querySelectorAll(".languages button").forEach(
  (btn) =>
    (btn.onclick = () => {
      language = btn.dataset.lang;
      try {
        localStorage.setItem("lang", language);
      } catch {}
      applyLanguage();
    }),
);
// The moving reflection stays on the rim, away from the paper and its figure.
const paperList = $("#highlights, #papers");
if (paperList) {
  const trackLight = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  paperList.addEventListener("pointermove", (event) => {
    if (!trackLight.matches || event.pointerType === "touch") return;
    const card = event.target.closest("article");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--glint-x", event.clientX - rect.left + "px");
    card.style.setProperty("--glint-y", event.clientY - rect.top + "px");
  });
}
if (page === "publications") setupFilters();
applyLanguage();
window.addEventListener("pageshow", (event) => {
  if (event.persisted && initialLanguage() !== language) {
    language = initialLanguage();
    applyLanguage();
  }
});
