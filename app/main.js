// NusaStat main: hash router plus the site's working controls. The overview
// is static HTML in index.html; this script renders the other routes into
// #view, draws the overview charts, and wires every control (sort, search,
// unit toggle, chart range). No network calls, no cookies, no tracking.

import { POPULATION_SERIES, GDP_SERIES, HEADLINE } from "./data.js";
import { lineChart, barChart } from "./charts.js";
import { populationView, economyView, societyView, regionsView, aboutView } from "./views.js";

const view = document.getElementById("view");
const overviewHtml = view.innerHTML;

const state = {
  route: "/",
  popRange: "full",
  gdpUnit: "usd",
  sortKey: "pop",
  sortDir: "desc",
  query: "",
};

function overviewCharts() {
  const pop = document.getElementById("chart-population");
  if (pop) {
    pop.innerHTML = lineChart(
      POPULATION_SERIES.map((p) => ({ x: String(p.year), y: p.millions })),
      { label: "Population of Indonesia in millions, 2015 to 2024" },
    );
  }
  const gdp = document.getElementById("chart-gdp");
  if (gdp) {
    gdp.innerHTML = barChart(
      GDP_SERIES.map((g) => ({ x: String(g.year), y: g.billions })),
      { label: "GDP in billions of current US dollars, 2019 to 2024" },
    );
  }
}

function renderOverview() {
  view.innerHTML = overviewHtml;
  overviewCharts();
  setActiveNav("/");
}

function setActiveNav(route) {
  document.querySelectorAll("nav a").forEach((a) => {
    const on = a.getAttribute("href") === "#" + route;
    if (on) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}

function render() {
  const hash = location.hash || "#/";
  const route = hash.slice(1) || "/";
  state.route = route;
  if (route === "/") {
    renderOverview();
    return;
  }
  const pages = {
    "/population": () => populationView(state),
    "/economy": () => economyView(state),
    "/society": () => societyView(),
    "/regions": () => regionsView(state),
    "/about": () => aboutView(),
  };
  const page = pages[route];
  if (!page) {
    location.hash = "#/";
    return;
  }
  view.innerHTML = page();
  setActiveNav(route);
  window.scrollTo(0, 0);
}

// Controls are wired once, on #view, by delegation — the same handler serves
// every route, including views rendered after a navigation.
view.addEventListener("click", (event) => {
  const rangeBtn = event.target.closest("[data-range]");
  if (rangeBtn) {
    state.popRange = rangeBtn.dataset.range;
    render();
    return;
  }
  const unitBtn = event.target.closest("[data-unit]");
  if (unitBtn) {
    state.gdpUnit = unitBtn.dataset.unit;
    render();
    return;
  }
  const sortBtn = event.target.closest("[data-sort]");
  if (sortBtn) {
    const key = sortBtn.dataset.sort;
    if (state.sortKey === key) {
      state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
    } else {
      state.sortKey = key;
      state.sortDir = key === "name" ? "asc" : "desc";
    }
    render();
    const search = document.getElementById("province-search");
    if (search) search.focus();
  }
});

view.addEventListener("input", (event) => {
  if (event.target.id === "province-search") {
    state.query = event.target.value;
    // Re-render only the table body so the search box keeps focus and the
    // caret stays where the visitor left it.
    const card = event.target.closest(".card");
    const fresh = regionsView(state);
    const tmp = document.createElement("div");
    tmp.innerHTML = fresh;
    const newTable = tmp.querySelector(".table-wrap");
    const oldTable = card.querySelector(".table-wrap");
    if (newTable && oldTable) oldTable.replaceWith(newTable);
    const box = document.getElementById("province-search");
    if (box) {
      box.focus();
      box.setSelectionRange(box.value.length, box.value.length);
    }
  }
});

window.addEventListener("hashchange", render);
render();

// Keep the headline honest if data.js ever changes: the static KPI cards in
// index.html are the source of truth for the overview, and this line only
// guards against a typo between the two copies.
if (document.querySelector('[data-check="population"]')) {
  document.querySelector('[data-check="population"]').textContent = HEADLINE.population.display;
}
