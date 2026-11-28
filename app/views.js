// NusaStat views: one render function per route. Each returns plain HTML
// built only from the verified figures in data.js — no fetched content, no
// placeholders. The overview lives as static HTML in index.html; these
// functions render the other five routes into #view.

import {
  HEADLINE, POPULATION_SERIES, GDP_SERIES, POVERTY_SERIES, POVERTY_PEOPLE_SEP_2024,
  SECTORS, AGE_STRUCTURE, PROVINCES, TRADE_2024, FACTS, SOURCES,
  formatMillions, provinceShare,
} from "./data.js";
import { lineChart, barChart, donutChart } from "./charts.js";

function sourceTag(source, year) {
  return `<p class="src">Source: ${source}, ${year}</p>`;
}

function kpiCard(big, label, note, source, year) {
  return `<article class="kpi"><p class="kpi-big">${big}</p><p class="kpi-label">${label}</p><p class="kpi-note">${note}</p><p class="src">${source}, ${year}</p></article>`;
}

export function populationView(state) {
  const series = state.popRange === "recent"
    ? POPULATION_SERIES.slice(-5)
    : POPULATION_SERIES;
  const points = series.map((p) => ({ x: String(p.year), y: p.millions }));
  const rows = PROVINCES.slice(0, 5).map((p, i) =>
    `<tr><td>${i + 1}</td><td>${p.name}</td><td class="num">${formatMillions(p.thousands)}</td><td class="num">${provinceShare(p.thousands)}%</td></tr>`).join("");
  const ageBars = AGE_STRUCTURE.map((a) =>
    `<li><span class="bar-label">${a.group}</span><span class="bar-track"><span class="bar-fill" style="width:${a.share}%"></span></span><span class="bar-value">${a.share}%</span></li>`).join("");
  return `
  <section class="page-head"><h1>Population</h1>
  <p class="lede">283.5 million people in 2024 — the world's fourth-largest population,
  spread over more than 17,000 islands, with over half living on Java.</p></section>
  <section class="kpi-grid">
    ${kpiCard("283.5 million", "Population, 2024", "4th largest in the world", SOURCES.worldBank, "2024")}
    ${kpiCard("0.8% a year", "Population growth", "2024, slowing from about 1.1% in 2015", SOURCES.worldBank, "2024")}
    ${kpiCard("149 / km²", "Population density", "DKI Jakarta: 16,165 / km²", SOURCES.bps, "2024")}
    ${kpiCard("58.8%", "Urban population", "2024 — most Indonesians now live in towns and cities", SOURCES.worldBank, "2024")}
  </section>
  <section class="card"><h2>Population, 2015–2024</h2>
  <div class="controls" role="group" aria-label="Chart range">
    <button type="button" data-range="full" class="${state.popRange === "full" ? "active" : ""}">2015–2024</button>
    <button type="button" data-range="recent" class="${state.popRange === "recent" ? "active" : ""}">2020–2024</button>
  </div>
  ${lineChart(points, { label: "Population of Indonesia in millions", showValues: state.popRange === "recent" })}
  ${sourceTag(SOURCES.worldBank, "2024, indicator SP.POP.TOTL")}
  <p class="note">Two counts differ and both are honest: the World Bank series above
  (283.5 million in 2024) is the UN-based estimate behind the GDP-per-capita figure.
  BPS's own mid-year projection is 281.6 million, and the 2020 census counted
  270.2 million people on census night.</p></section>
  <section class="card"><h2>Age structure, 2024</h2>
  <ul class="bars">${ageBars}</ul>
  ${sourceTag(SOURCES.worldBank, "2024")}
  <p class="note">A young country: one in four Indonesians is under 15, and only
  about one in fourteen is 65 or older. The working-age share (15–64) is 68.1%.</p></section>
  <section class="card"><h2>Five most populous provinces, 2024</h2>
  <table class="data-table"><thead><tr><th>#</th><th>Province</th><th class="num">Million people</th><th class="num">Share of Indonesia</th></tr></thead>
  <tbody>${rows}</tbody></table>
  ${sourceTag(SOURCES.bps, "2024, interim population projection")}
  <p class="note">West Java alone holds 17.9% of the country. See <a href="#/regions">Regions</a>
  for the full top-10 table — sortable, with search.</p></section>`;
}

export function economyView(state) {
  const unit = state.gdpUnit; // "usd" | "idr"
  const gdpBig = unit === "usd" ? "$1.40 trillion" : "Rp22,139 trillion";
  const capBig = unit === "usd" ? "$4,925" : "Rp78.6 million";
  const bars = GDP_SERIES.map((g) => ({ x: String(g.year), y: g.billions }));
  const tradeRows = `
    <tr><td>Exports of goods</td><td class="num">${TRADE_2024.exports.display}</td></tr>
    <tr><td>Imports of goods</td><td class="num">${TRADE_2024.imports.display}</td></tr>
    <tr><td>Trade balance</td><td class="num">Surplus ${TRADE_2024.surplus.display}</td></tr>`;
  return `
  <section class="page-head"><h1>Economy</h1>
  <p class="lede">Southeast Asia's largest economy: $1.40 trillion in 2024, ranked 16th in
  the world, growing 5.03% in a year when global growth was about 3%.</p></section>
  <section class="kpi-grid">
    ${kpiCard(gdpBig, "GDP, 2024", unit === "usd" ? "16th largest economy" : "BPS, current prices", unit === "usd" ? SOURCES.worldBank : SOURCES.bps, "2024")}
    ${kpiCard(capBig, "GDP per capita, 2024", "Upper-middle-income economy", SOURCES.worldBank, "2024")}
    ${kpiCard("5.03%", "Real GDP growth, 2024", "Household spending led growth", SOURCES.bps, "2024")}
    ${kpiCard("1.57%", "Inflation, Dec 2024", "Year-on-year, inside the 2.5% ±1% target", SOURCES.bps, "2024")}
  </section>
  <section class="card"><h2>GDP, 2019–2024</h2>
  <div class="controls" role="group" aria-label="Currency">
    <button type="button" data-unit="usd" class="${unit === "usd" ? "active" : ""}">US dollars</button>
    <button type="button" data-unit="idr" class="${unit === "idr" ? "active" : ""}">Rupiah</button>
  </div>
  ${unit === "usd"
    ? barChart(bars, { label: "GDP in billions of current US dollars" })
    : `<p class="big-figure">Rp22,139 trillion <span class="muted">in 2024, at current prices (BPS)</span></p>
       <p class="note">In rupiah the economy grew 5.03% in real terms in 2024; the US-dollar
       figure is lower than the rupiah trend suggests because the rupiah averaged
       15,855 per US dollar in 2024 (World Bank). Per person, GDP is Rp78.6 million.</p>`}
  ${sourceTag(unit === "usd" ? SOURCES.worldBank : SOURCES.bps, "2024")}
  <p class="note">The 2020 dip is the pandemic recession (−2.07% real growth, BPS);
  the economy has grown about 5% a year in every year since.</p></section>
  <section class="card"><h2>What the economy makes</h2>
  ${donutChart(SECTORS)}
  ${sourceTag(SOURCES.worldBank, "2024, share of GDP")}
  <p class="note">Services are the largest sector, industry (including manufacturing,
  mining and construction) is second, and agriculture — still employing about
  three in ten workers — is 13.2% of output.</p></section>
  <section class="card"><h2>Trade, 2024</h2>
  <table class="data-table"><thead><tr><th>Flow</th><th class="num">Value</th></tr></thead>
  <tbody>${tradeRows}</tbody></table>
  ${sourceTag(SOURCES.bps, "2024")}
  <p class="note">${TRADE_2024.note} Top exports are coal, palm oil, iron and steel.
  China, ASEAN and the United States take about half of non-oil-and-gas trade.</p></section>`;
}

export function societyView() {
  const bars = POVERTY_SERIES.map((p) => ({ x: p.label, y: p.value }));
  return `
  <section class="page-head"><h1>Society</h1>
  <p class="lede">Living standards have risen steadily for a decade: poverty has fallen
  every year since the pandemic peak, but about one in twelve Indonesians still
  lives below the national poverty line.</p></section>
  <section class="kpi-grid">
    ${kpiCard("8.57%", "Poverty rate, Sep 2024", `${POVERTY_PEOPLE_SEP_2024} below the line`, SOURCES.bps, "2024")}
    ${kpiCard("4.76%", "Open unemployment, Feb 2025", "Lowest since the 1998 crisis", SOURCES.bps, "2025")}
    ${kpiCard("71.3 years", "Life expectancy at birth", "2024", SOURCES.worldBank, "2024")}
    ${kpiCard("72.8%", "Internet users", "Share of population, 2024", SOURCES.worldBank, "2024")}
  </section>
  <section class="card"><h2>Poverty rate, % of population</h2>
  ${barChart(bars, { label: "Poverty rate in percent" })}
  ${sourceTag(SOURCES.bps, "2024–2025")}
  <p class="note">The national poverty line in March 2025 was Rp609,160 per person per
  month (about Rp20,000 a day). Rural poverty (11.34% in Sep 2024) runs nearly
  twice urban poverty (6.66%). The World Bank's $6.85-a-day line for
  upper-middle-income countries covers far more people (60.3% in 2024) — a
  different yardstick for a different question, not a contradiction.</p></section>
  <section class="card"><h2>Work</h2>
  <p>Open unemployment was 4.76% in February 2025 (BPS) — but the headline hides
  the shape of work: 57.9% of workers are informal, and 8.68% work under 35 hours
  a week while wanting more. One hour of work a week counts as employed under
  the ILO definition BPS uses, so the rate reads low while underemployment stays
  high. Average monthly wage: Rp3.42 million (BPS, Aug 2026 release).</p>
  ${sourceTag(SOURCES.bps, "2025–2026")}</section>
  <section class="card"><h2>Health &amp; learning</h2>
  <p>Life expectancy is 71.3 years (World Bank, 2024). Primary school enrolment is
  effectively universal (100.4% gross, World Bank, 2025), and 72.8% of Indonesians
  used the internet in 2024 — the connectivity on which the country's digital
  economy runs.</p>
  ${sourceTag(SOURCES.worldBank, "2024–2025")}</section>`;
}

function escAttr(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function regionsView(state) {
  const q = state.query.trim().toLowerCase();
  let rows = PROVINCES.map((p, i) => ({ ...p, rank: i + 1 }));
  if (q) rows = rows.filter((p) => p.name.toLowerCase().includes(q));
  const key = state.sortKey;
  rows.sort((a, b) => {
    const dir = state.sortDir === "asc" ? 1 : -1;
    if (key === "name") return dir * a.name.localeCompare(b.name);
    return dir * (a.thousands - b.thousands);
  });
  const body = rows.length === 0
    ? `<tr><td colspan="4" class="empty">No province matches “${escAttr(state.query.trim())}”. Try a shorter search.</td></tr>`
    : rows.map((p) => `<tr><td>${p.rank}</td><td>${p.name}</td><td class="num">${formatMillions(p.thousands)}</td><td class="num">${provinceShare(p.thousands)}%</td></tr>`).join("");
  const arrow = (k) => (state.sortKey === k ? (state.sortDir === "asc" ? " ▲" : " ▼") : "");
  return `
  <section class="page-head"><h1>Regions</h1>
  <p class="lede">Ten most populous provinces of Indonesia's 38 — home to about 72% of the
  country. Click a column heading to sort; type to search.</p></section>
  <section class="card"><h2>Population by province, 2024</h2>
  <div class="controls"><label class="search-label" for="province-search">Search provinces</label>
  <input id="province-search" type="search" placeholder="e.g. Java, Sumatra, Bali…" value="${escAttr(state.query)}" autocomplete="off"></div>
  <div class="table-wrap"><table class="data-table"><thead><tr>
    <th>#</th>
    <th><button type="button" class="th-btn" data-sort="name">Province${arrow("name")}</button></th>
    <th class="num"><button type="button" class="th-btn" data-sort="pop">Million people${arrow("pop")}</button></th>
    <th class="num">Share of Indonesia</th>
  </tr></thead><tbody>${body}</tbody></table></div>
  ${sourceTag(SOURCES.bps, "2024, interim population projection (mid-year)")}
  <p class="note">Java holds over half the population on less than 7% of the land; DKI
  Jakarta, the densest province, packs 10.7 million people into 664 km². The other
  28 provinces — including all six in Papua — share the remaining 28% of Indonesians.</p></section>`;
}

export function aboutView() {
  const factRows = FACTS.map((f) =>
    `<tr><td>${f.label}</td><td>${f.value}</td><td>${f.source}</td></tr>`).join("");
  return `
  <section class="page-head"><h1>About NusaStat</h1>
  <p class="lede">NusaStat is an independent, original guide to Indonesia in numbers. It is
  not affiliated with BPS, the World Bank, or any government body, and it copies
  no other site's brand, text or images.</p></section>
  <section class="card"><h2>How the figures were chosen</h2>
  <p>Every figure on this site was checked on 28 November 2026 against two
  independent sources — the World Bank's World Development Indicators and
  releases from BPS (Statistics Indonesia), with the Ministry of Finance and the
  IMF where noted. Where two honest sources disagree (the World Bank's 283.5
  million people vs BPS's 281.6 million projection), the site says so on the
  page instead of hiding it. A year a source does not publish is left out
  rather than guessed.</p>
  <p>The site works fully offline: it makes no network requests, sets no cookies,
  runs no tracking, and every file it needs ships with it.</p></section>
  <section class="card"><h2>Indonesia at a glance — every figure, one table</h2>
  <div class="table-wrap"><table class="data-table"><thead><tr><th>Figure</th><th>Value</th><th>Source</th></tr></thead>
  <tbody>${factRows}</tbody></table></div></section>
  <section class="card"><h2>Sources</h2>
  <ul class="source-list">
    <li>${SOURCES.worldBank} — population, GDP, GDP per capita, growth, life expectancy, urban share, internet use, age structure, sector shares (2024, via api.worldbank.org).</li>
    <li>${SOURCES.bps} — GDP in rupiah, growth, inflation, poverty, unemployment, trade, provincial populations, density (2024–2025 releases).</li>
    <li>${SOURCES.kemenkeu} — trade surplus statement, government debt (2024–2025).</li>
    <li>${SOURCES.imf} — GDP at purchasing-power parity (2024 estimate).</li>
  </ul>
  <p class="note">Figures are the latest published at the time of writing (28 Nov 2026).
  Statistics are revised by their publishers; check the source for updates.</p></section>`;
}
