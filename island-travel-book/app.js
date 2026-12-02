import { destinations } from "./catalog.js";

const main = document.querySelector("#main");
const header = document.querySelector("#site-header");
const byId = new Map(destinations.map((island) => [island.id, island]));
const tabs = {
  play: "玩法",
  food: "美食",
  transport: "交通",
  stay: "住宿",
  budget: "预算",
};
const costLabels = {
  lodging: "住宿",
  food: "餐饮",
  transport: "当地交通",
  activities: "门票体验",
};
const activityOptions = ["浮潜", "跳岛", "沙滩慢游", "冲浪", "吃逛"];
const budgetOptions = [1500, 2500, 4000, 6000];
const numberFormat = new Intl.NumberFormat("zh-CN");
const storageKey = "island-travel-book:favorites";
const filterOptions = {
  month: ["月份", Array.from({ length: 12 }, (_, index) => [String(index + 1), `${index + 1} 月`])],
  style: ["玩法", activityOptions.map((label) => [label, label])],
  budget: ["预算", budgetOptions.map((value) => [String(value), `≤¥${numberFormat.format(value)}`])],
};
const navItems = [
  ["discover", "#/", "发现"],
  ["compare", "#/compare", "对比"],
  ["saved", "#/saved", "收藏"],
];
let saved = readSaved();
const compared = new Set();
let currentRoute;
let returnTo = { hash: "#/", scroll: 0 };

function text(value) {
  const chars = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(value).replace(/[&<>"']/g, (character) => chars[character]);
}

function budgetRange([low, high]) {
  return `¥${numberFormat.format(low)}–${numberFormat.format(high)}`;
}

function totalCost(island) {
  return Object.keys(costLabels).reduce(([low, high], key) => {
    const [itemLow, itemHigh] = island.costs[key];
    return [low + itemLow, high + itemHigh];
  }, [0, 0]);
}

function monthRanges(months) {
  if (months.length === 12) return "全年";
  const ranges = [];
  for (const month of [...months].sort((a, b) => a - b)) {
    const last = ranges.at(-1);
    if (last && month === last[1] + 1) last[1] = month;
    else ranges.push([month, month]);
  }
  return ranges.map(([first, last]) => first === last ? `${first} 月` : `${first}–${last} 月`).join("、");
}

function islandLink(id, tab = "play") {
  return `#/island/${id}${tab === "play" ? "" : `?tab=${tab}`}`;
}

function externalLink(url, label, accessibleLabel = label) {
  return `<a href="${text(url)}" target="_blank" rel="noopener noreferrer"${accessibleLabel === label ? "" : ` aria-label="${text(accessibleLabel)}"`}>${text(label)}</a>`;
}

function readSaved() {
  try {
    const ids = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return new Set(Array.isArray(ids) ? ids.filter((id) => byId.has(id)) : []);
  } catch {
    return new Set();
  }
}

function readRoute() {
  const hash = location.hash === "#main" ? "#/" : location.hash || "#/";
  const [path, query] = hash.slice(1).split("?");
  const params = new URLSearchParams(query);
  if (path === "/") return { page: "discover", hash, params };
  if (path === "/compare") return { page: "compare", hash };
  if (path === "/saved") return { page: "saved", hash };
  if (path === "/photos") return { page: "photos", hash };
  const island = path.startsWith("/island/") ? byId.get(path.slice("/island/".length)) : undefined;
  if (!island) return { page: "missing", hash };
  const tab = params.get("tab");
  return { page: "island", hash, island, tab: Object.hasOwn(tabs, tab) ? tab : "play" };
}

function bookmark(island, className = "") {
  return `<button class="bookmark ${className}" type="button" data-save="${island.id}" aria-label="收藏${text(island.name)}" aria-pressed="${saved.has(island.id)}"><span class="bookmark-icon" aria-hidden="true"></span></button>`;
}

function siteHeader(route) {
  if (route.page === "island") {
    return `<div class="header-inner chapter-top reading-frame">
      <a class="back-link" href="${text(returnTo.hash)}">返回</a>
      <div class="island-heading">
        <h1>${text(route.island.name)}</h1>
        <p>${text(route.island.location)}</p>
      </div>
      ${bookmark(route.island)}
    </div>`;
  }
  return `<div class="header-inner page-frame">
    <a class="brand" href="#/"><span class="brand-mark" aria-hidden="true"></span><span class="brand-name">海岛旅行书</span></a>
    <nav class="site-nav" aria-label="旅行书导航">${navItems.map(([page, href, label]) =>
      `<a href="${href}"${route.page === page ? ' aria-current="page"' : ""}>${label}</a>`
    ).join("")}</nav>
  </div>`;
}

function islandCard(island, index) {
  return `<article class="island-card">
    <a class="card-link" href="${islandLink(island.id)}" aria-labelledby="name-${island.id}" aria-describedby="reason-${island.id}">
      <img src="${photoSource(island.id)}" alt="" width="1000" height="600" decoding="async" loading="${index < 3 ? "eager" : "lazy"}">
      <div class="card-copy">
        <h2 id="name-${island.id}">${text(island.name)}</h2>
        <p id="reason-${island.id}">${text(island.tagline)}</p>
      </div>
    </a>
    ${bookmark(island, "card-save")}
  </article>`;
}

function photoSource(id) {
  return `./assets/${id}.webp`;
}

function discoverPage() {
  const filters = Object.entries(filterOptions).map(([key, [label, options]]) =>
    `<label class="filter">
      <span class="sr-only">${label}</span>
      <select name="${key}"${key === "budget" ? ' aria-describedby="budget-filter-help"' : ""}>
        <option value="">${label}</option>
        ${options.map(([value, caption]) => `<option value="${text(value)}">${text(caption)}</option>`).join("")}
      </select>
    </label>`
  ).join("");
  return `<section class="hero">
    <img src="${photoSource("hero")}" width="1920" height="900" alt="" fetchpriority="high">
    <div class="page-frame"><h1>下一站，去看海</h1></div>
  </section>
  <section class="discovery page-frame" aria-label="发现目的地">
    <form class="filters" id="filters">${filters}</form>
    <p class="sr-only" id="budget-filter-help">按 4 天 3 晚当地花销估算的起价筛选。</p>
    <div class="result-tools" hidden><span class="muted" data-budget-hint aria-hidden="true" hidden>按估算起价筛选</span><button class="text-button" type="button" data-reset>清除筛选</button></div>
    <span class="sr-only" id="filter-status" role="status"></span>
    <div id="destination-grid" class="card-grid"></div>
    <p id="no-matches" class="empty-state" hidden>没有符合这些条件的目的地。</p>
  </section>`;
}

function updateDiscovery() {
  const form = main.querySelector("#filters");
  const selected = {};
  for (const [key, [, options]] of Object.entries(filterOptions)) {
    const value = currentRoute.params.get(key);
    selected[key] = options.some(([valid]) => valid === value) ? value : "";
    const control = form.elements.namedItem(key);
    control.value = selected[key];
    control.toggleAttribute("data-active", Boolean(selected[key]));
  }
  const matches = destinations.filter((island) =>
    (!selected.month || island.months.includes(Number(selected.month))) &&
    (!selected.style || island.styles.includes(selected.style)) &&
    (!selected.budget || totalCost(island)[0] <= Number(selected.budget))
  );
  const hasFilters = Object.values(selected).some(Boolean);
  main.querySelector(".result-tools").hidden = !hasFilters;
  main.querySelector("[data-budget-hint]").hidden = !selected.budget;
  main.querySelector("#no-matches").hidden = matches.length > 0;
  const grid = main.querySelector("#destination-grid");
  grid.hidden = matches.length === 0;
  grid.innerHTML = matches.map(islandCard).join("");
  main.querySelector("#filter-status").textContent = hasFilters ? `${matches.length} 个目的地` : "";
}

function topicRow(label, hint, body) {
  return `<details class="topic-row">
    <summary><span>${text(label)}</span>${hint ? `<span class="topic-hint">${text(hint)}</span>` : ""}</summary>
    <div class="topic-body">${body}</div>
  </details>`;
}

function itemDetails(item, where) {
  const map = item.map
    ? externalLink(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.map)}`, "地图", `在地图查看${item.title}`)
    : "";
  const menuName = where && item.title.split(" · ").slice(1).join(" · ");
  return `<p>${text(item.text)}</p>
    ${menuName ? `<p><strong>菜单名</strong> ${text(menuName)}</p>` : ""}
    ${where ? `<p><strong>哪里吃</strong> ${text(where)}</p>` : ""}${map}`;
}

function itemPhoto(feature, title, hint) {
  return `<figure class="topic-photo">
    <img src="${photoSource(feature.photo)}" width="1000" height="620" alt="${text(title)}实拍" decoding="async">
    <figcaption><h2>${text(title)}</h2><p>${text(hint)}</p></figcaption>
  </figure>`;
}

function visualItems(items, feature, kind) {
  const { index, brief, where } = feature;
  const title = (item) => kind === "food" ? item.title.split(" · ")[0] : item.title;
  const hero = feature.title || title(items[index]);
  const detailLabel = kind === "play" ? "详情与地图" : "怎么点，哪里吃";
  const featuredDetails = kind === "stay" ? "" : topicRow(detailLabel, "", itemDetails(items[index], where?.[index]));
  const rows = items.map((item, position) => position === index && kind !== "stay" ? ""
    : topicRow(title(item), brief[position], itemDetails(item, where?.[position]))).join("");
  return `${itemPhoto(feature, hero, brief[index])}<div class="topic-rows">${featuredDetails}${rows}</div>`;
}

function playPanel(island) {
  const days = island.itinerary.map((day, index) => `<li>${topicRow(`第 ${index + 1} 天`, "", `<p>${text(day)}</p>`)}</li>`).join("");
  return `${visualItems(island.plays, island.visual.play, "play")}
    ${disclosure("4 天路线", `<ol class="itinerary itinerary-days" role="list">${days}</ol>`)}
    ${disclosure("什么时候去", `<p>${text(island.season)}</p>`)}`;
}

function transportPanel(island) {
  const { title, steps, brief } = island.visual.transport;
  const rows = island.arrival.map((item, index) => topicRow(item.title, brief[index], itemDetails(item))).join("");
  return `<div class="transit-card">
    <h2>${text(title)}</h2>
    <ol class="transit-steps" role="list">${steps.map((step) => `<li>${text(step)}</li>`).join("")}</ol>
  </div>
  <div class="topic-rows">${rows}</div>
  ${disclosure("交通资料", `<ul class="source-list">${island.sources.map(({label,url}) => `<li>${externalLink(url,label)}</li>`).join("")}</ul>`)}`;
}

function disclosure(label, content) {
  return `<details class="disclosure"><summary>${text(label)}</summary><div class="disclosure-body">${content}</div></details>`;
}

function budgetPanel(island) {
  const rows = Object.entries(costLabels).map(([key, label]) =>
    `<div><dt>${label}</dt><dd>${budgetRange(island.costs[key])}</dd></div>`
  ).join("");
  return `<div class="budget">
    <h2>当地花销</h2>
    <p class="budget-amount">${budgetRange(totalCost(island))}</p>
    <p class="budget-basis">人均估算 · 4 天 3 晚 · 大交通另计</p>
  </div>
  ${disclosure("费用明细", `<dl class="budget-lines">${rows}</dl>
    <p>人民币估算，两人分摊一间普通双人房。${text(island.budgetNote)}</p>
    <p class="muted">资料核对于 <time datetime="${text(island.verified)}">${text(island.verified)}</time></p>
    <ul class="source-list">${island.sources.map(({ label, url }) => `<li>${externalLink(url, label)}</li>`).join("")}</ul>`)}`;
}

const renderChapterPanel = {
  play: playPanel,
  food: (island) => visualItems(island.foods, island.visual.food, "food"),
  transport: transportPanel,
  stay: (island) => visualItems(island.stays, island.visual.stay, "stay"),
  budget: budgetPanel,
};

function islandPage(island, selectedTab) {
  const tabButtons = Object.entries(tabs).map(([key, label]) =>
    `<button id="tab-${key}" type="button" role="tab" data-tab="${key}" aria-controls="panel-${key}" aria-selected="${key === selectedTab}" tabindex="${key === selectedTab ? "0" : "-1"}">${label}</button>`
  ).join("");
  return `<article>
    <div class="reading-frame">
      <img class="chapter-image" src="${photoSource(island.id)}" width="1000" height="600" alt="" decoding="async">
      <div class="chapter-tabs" role="tablist" aria-label="攻略章节">${tabButtons}</div>
      ${Object.entries(renderChapterPanel).map(([key, render]) => key === selectedTab
        ? `<section id="panel-${key}" class="chapter-panel" role="tabpanel" aria-labelledby="tab-${key}" tabindex="0" data-rendered>${render(island)}</section>`
        : `<section id="panel-${key}" class="chapter-panel" role="tabpanel" aria-labelledby="tab-${key}" tabindex="0" hidden></section>`).join("")}
    </div>
  </article>`;
}

function activateTab(tab) {
  if (currentRoute.page !== "island" || !Object.hasOwn(tabs, tab)) return;
  for (const button of main.querySelectorAll("[data-tab]")) {
    const active = button.dataset.tab === tab;
    button.setAttribute("aria-selected", String(active));
    button.tabIndex = active ? 0 : -1;
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    if (active && !panel.hasAttribute("data-rendered")) {
      panel.innerHTML = renderChapterPanel[tab](currentRoute.island);
      panel.setAttribute("data-rendered", "");
    }
    panel.hidden = !active;
  }
  history.replaceState(null, "", islandLink(currentRoute.island.id, tab));
  currentRoute = readRoute();
}

function savedPage() {
  const islands = destinations.filter((island) => saved.has(island.id));
  return `<section class="listing page-frame">
    <h1 class="page-title">收藏</h1>
    ${islands.length ? `<div class="card-grid">${islands.map(islandCard).join("")}</div>` :
    `<div class="empty-state"><p>还没有收藏的目的地。</p><a href="#/">去发现</a></div>`}
  </section>`;
}

function comparePage() {
  return `<section class="listing page-frame">
    <h1 class="page-title">对比目的地</h1>
    <fieldset class="compare-choices">
      <legend>选 2–3 个目的地</legend>
      <div class="choice-list">${destinations.map((island) => `<label class="choice"><input type="checkbox" name="compare" value="${island.id}"><span>${text(island.name)}</span></label>`).join("")}</div>
    </fieldset>
    <p class="sr-only" id="compare-status" role="status"></p>
    <div class="compare-output" id="compare-output" hidden tabindex="0" role="region" aria-label="对比结果"></div>
  </section>`;
}

function updateCompare() {
  for (const input of main.querySelectorAll('input[name="compare"]')) {
    input.checked = compared.has(input.value);
    input.disabled = !input.checked && compared.size >= 3;
  }
  const islands = destinations.filter((island) => compared.has(island.id));
  main.querySelector("#compare-status").textContent = islands.length === 3 ? "已选满 3 个目的地" : `已选 ${islands.length} 个目的地`;
  const output = main.querySelector("#compare-output");
  output.hidden = islands.length < 2;
  if (output.hidden) {
    output.innerHTML = "";
    return;
  }
  const rows = [
    ["月份", (island) => text(monthRanges(island.months))],
    ["玩法", (island) => text(island.tagline)],
    ["怎么到", (island) => text(island.arrival[0].text)],
    ["住哪里", (island) => text(island.stays.map(({ title }) => title).join("、"))],
    ["4 天人均", (island) => `<a href="${islandLink(island.id, "budget")}">${budgetRange(totalCost(island))}</a>`],
  ];
  output.innerHTML = `<table>
    <caption class="sr-only">目的地对比 · 人均 4 天 3 晚 · 往返另计</caption>
    <thead><tr><th scope="col">对照项</th>${islands.map((island) => `<th scope="col"><a href="${islandLink(island.id)}">${text(island.name)}</a></th>`).join("")}</tr></thead>
    <tbody>${rows.map(([label, value]) =>
      `<tr><th scope="row">${label}</th>${islands.map((island) => `<td>${value(island)}</td>`).join("")}</tr>`
    ).join("")}</tbody>
  </table>`;
}

async function loadPhotoCredits(container) {
  try {
    const response = await fetch("./assets/photo-credits.json");
    if (!response.ok) throw new Error("Photo credits unavailable");
    const credits = await response.json();
    container.innerHTML = credits.map((photo) => {
      const filename = new URL(photo.url).pathname.split(/\/wiki\/File(?::|%3A)/i)[1];
      const title = photo.title || (filename
        ? decodeURIComponent(filename).replaceAll("_", " ").replace(/\.(jpe?g|png|webp)$/i, "")
        : "原图");
      return `<li>${text(photo.location)} · ${externalLink(photo.url, title)} · ${text(photo.author)} · ${externalLink(photo.licenseUrl, photo.license)}${photo.changes ? ` · ${text(photo.changes)}` : ""}</li>`;
    }).join("");
  } catch {
    container.innerHTML = "<li>暂时无法读取图片来源。</li>";
  }
}

function renderPage(moveFocus = false) {
  const route = readRoute();
  if (route.page === "island" && currentRoute && currentRoute.page !== "island") {
    returnTo = { hash: currentRoute.hash, scroll: window.scrollY };
  }
  const returning = currentRoute?.page === "island" && route.hash === returnTo.hash;
  currentRoute = route;
  header.innerHTML = siteHeader(route);
  document.title = route.page === "island" ? `${route.island.name} · 海岛旅行书` : "海岛旅行书";
  switch (route.page) {
    case "discover":
      main.innerHTML = discoverPage();
      updateDiscovery();
      break;
    case "island":
      main.innerHTML = islandPage(route.island, route.tab);
      break;
    case "saved":
      main.innerHTML = savedPage();
      break;
    case "compare":
      main.innerHTML = comparePage();
      updateCompare();
      break;
    case "photos":
      main.innerHTML = '<section class="listing reading-frame"><h1 class="page-title">图片来源</h1><ul class="photo-credits"></ul></section>';
      loadPhotoCredits(main.querySelector(".photo-credits"));
      break;
    default:
      main.innerHTML = '<section class="listing reading-frame"><h1 class="page-title">没有找到这一页</h1><div class="empty-state"><a href="#/">返回首页</a></div></section>';
  }
  if (moveFocus) {
    main.focus({ preventScroll: true });
    window.scrollTo(0, returning ? returnTo.scroll : 0);
  }
}

function setFilters(params) {
  const query = params.toString();
  history.replaceState(null, "", query ? `#/?${query}` : "#/");
  currentRoute = readRoute();
  updateDiscovery();
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-save], [data-tab], [data-reset], .skip");
  if (!button) return;
  if (button.classList.contains("skip")) {
    event.preventDefault();
    main.focus();
  } else if (button.dataset.save) {
    const id = button.dataset.save;
    if (saved.has(id)) saved.delete(id);
    else saved.add(id);
    try {
      localStorage.setItem(storageKey, JSON.stringify([...saved]));
    } catch {
      // Keep the selection usable when storage is unavailable.
    }
    if (currentRoute.page === "saved") {
      const index = Array.from(main.querySelectorAll("[data-save]")).indexOf(button);
      main.innerHTML = savedPage();
      const remaining = main.querySelectorAll("[data-save]");
      (remaining[Math.min(index, remaining.length - 1)] || main.querySelector(".empty-state a"))?.focus();
    } else {
      button.setAttribute("aria-pressed", String(saved.has(id)));
    }
  } else if (button.dataset.tab) {
    activateTab(button.dataset.tab);
  } else {
    setFilters(new URLSearchParams());
    main.querySelector('select[name="month"]').focus();
  }
});

main.addEventListener("change", ({ target }) => {
  if (target.matches("#filters select")) {
    const params = new URLSearchParams();
    for (const [key, value] of new FormData(target.form)) {
      if (value) params.set(key, value);
    }
    setFilters(params);
  } else if (target.matches('input[name="compare"]')) {
    if (!target.checked) compared.delete(target.value);
    else if (compared.size < 3) compared.add(target.value);
    updateCompare();
  }
});

main.addEventListener("submit", (event) => {
  if (event.target.id === "filters") event.preventDefault();
});

main.addEventListener("keydown", (event) => {
  const tab = event.target.dataset.tab;
  if (!tab) return;
  const keys = Object.keys(tabs);
  const index = keys.indexOf(tab);
  const destination = {
    ArrowLeft: (index + keys.length - 1) % keys.length,
    ArrowRight: (index + 1) % keys.length,
    Home: 0,
    End: keys.length - 1,
  };
  if (!Object.hasOwn(destination, event.key)) return;
  event.preventDefault();
  const next = keys[destination[event.key]];
  activateTab(next);
  document.getElementById(`tab-${next}`).focus();
});

window.addEventListener("hashchange", () => renderPage(true));
renderPage();
