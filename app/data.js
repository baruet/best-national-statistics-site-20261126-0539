// NusaStat data: every figure below was checked 28 Nov 2026 against two
// independent sources (World Bank WDI via api.worldbank.org + BPS releases,
// cross-checked in search). Years and sources travel with each figure and are
// shown on the site. Nothing here is interpolated: a year the sources do not
// publish is left out rather than guessed.
//
// Headline population uses the World Bank 2024 figure (283,487,931) because it
// is the denominator behind the World Bank GDP-per-capita figure ($4,925):
// 1,396.3bn / 283.488m = $4,925. BPS's own mid-year projection is 281.6m; the
// difference (different estimation methods) is noted on the Population page.

export const SOURCES = {
  worldBank: "World Bank, World Development Indicators",
  bps: "BPS — Statistics Indonesia",
  kemenkeu: "Ministry of Finance (Kemenkeu), fiscal release",
  imf: "IMF, World Economic Outlook",
};

export const HEADLINE = {
  population: { value: 283487931, display: "283.5 million", year: 2024, source: SOURCES.worldBank },
  gdpUsd: { value: 1396300000000, display: "$1.40 trillion", year: 2024, source: SOURCES.worldBank },
  gdpIdr: { value: 22139000000000000, display: "Rp22,139 trillion", year: 2024, source: SOURCES.bps },
  gdpPerCapita: { value: 4925, display: "$4,925", year: 2024, source: SOURCES.worldBank },
  growth: { value: 5.03, display: "5.03%", year: 2024, source: SOURCES.bps },
  poverty: { value: 8.57, display: "8.57%", year: "Sep 2024", source: SOURCES.bps },
  unemployment: { value: 4.76, display: "4.76%", year: "Feb 2025", source: SOURCES.bps },
};

// Population, millions, World Bank WDI SP.POP.TOTL (API, 28 Nov 2026), 1 decimal.
export const POPULATION_SERIES = [
  { year: 2015, millions: 261.8 }, { year: 2016, millions: 264.6 },
  { year: 2017, millions: 267.3 }, { year: 2018, millions: 270.0 },
  { year: 2019, millions: 272.5 }, { year: 2020, millions: 274.8 },
  { year: 2021, millions: 276.8 }, { year: 2022, millions: 278.8 },
  { year: 2023, millions: 281.2 }, { year: 2024, millions: 283.5 },
];

// GDP, current US$ billions, World Bank WDI NY.GDP.MKTP.CD (API, 28 Nov 2026).
export const GDP_SERIES = [
  { year: 2019, billions: 1119.1 }, { year: 2020, billions: 1059.1 },
  { year: 2021, billions: 1186.5 }, { year: 2022, billions: 1319.1 },
  { year: 2023, billions: 1371.2 }, { year: 2024, billions: 1396.3 },
];

// Poverty rate, percent of population, BPS releases.
export const POVERTY_SERIES = [
  { label: "Mar 2024", value: 9.03 },
  { label: "Sep 2024", value: 8.57 },
  { label: "Mar 2025", value: 8.47 },
];
export const POVERTY_PEOPLE_SEP_2024 = "24.06 million people";

// GDP by sector, share of GDP, World Bank WDI 2024 (sums to 100.0).
export const SECTORS = [
  { name: "Services", share: 45.7 },
  { name: "Industry", share: 41.1 },
  { name: "Agriculture, forestry & fishing", share: 13.2 },
];

// Age structure, share of population, World Bank WDI 2024.
export const AGE_STRUCTURE = [
  { group: "Aged 0–14", share: 24.6 },
  { group: "Aged 15–64", share: 68.1 },
  { group: "Aged 65+", share: 7.3 },
];

// Ten most populous provinces, mid-year 2024, BPS interim population
// projection 2020–2023 (thousands of people). Shares are computed from the
// BPS national projection total (281,603.8 thousand) at render time.
export const BPS_NATIONAL_TOTAL_THOUSANDS = 281603.8;
export const PROVINCES = [
  { name: "West Java", thousands: 50345.2 },
  { name: "East Java", thousands: 41814.5 },
  { name: "Central Java", thousands: 37892.3 },
  { name: "North Sumatra", thousands: 15588.5 },
  { name: "Banten", thousands: 12431.4 },
  { name: "DKI Jakarta", thousands: 10684.9 },
  { name: "South Sulawesi", thousands: 9463.4 },
  { name: "Lampung", thousands: 9419.6 },
  { name: "South Sumatra", thousands: 8837.3 },
  { name: "Riau", thousands: 6728.1 },
];

export const TRADE_2024 = {
  exports: { value: 264.7, display: "$264.70 billion", source: SOURCES.bps },
  imports: { value: 233.66, display: "$233.66 billion", source: SOURCES.bps },
  surplus: { value: 31.04, display: "$31.04 billion", source: SOURCES.bps },
  note: "Fifth straight yearly trade surplus (Kemenkeu, Jan 2025).",
};

export const FACTS = [
  { label: "Capital", value: "Jakarta", source: "—" },
  { label: "Land area", value: "1,904,569 km² — 14th largest country", source: "Wikipedia / BPS" },
  { label: "Islands", value: "More than 17,000", source: "—" },
  { label: "Provinces", value: "38", source: "—" },
  { label: "Independence", value: "17 August 1945", source: "—" },
  { label: "Currency", value: "Rupiah (IDR)", source: "—" },
  { label: "Time zones", value: "3 — WIB, WITA, WIT", source: "—" },
  { label: "Population density", value: "149 people per km² (2024)", source: SOURCES.bps },
  { label: "Life expectancy", value: "71.3 years (2024)", source: SOURCES.worldBank },
  { label: "Urban population", value: "58.8% (2024)", source: SOURCES.worldBank },
  { label: "Internet users", value: "72.8% of population (2024)", source: SOURCES.worldBank },
  { label: "Population growth", value: "0.8% a year (2024)", source: SOURCES.worldBank },
  { label: "Fertility rate", value: "2.1 children per woman (2023)", source: SOURCES.worldBank },
  { label: "Inflation", value: "1.57% year-on-year (Dec 2024)", source: SOURCES.bps },
  { label: "Government debt", value: "38.9% of GDP (Sep 2024)", source: SOURCES.kemenkeu },
  { label: "GDP (PPP)", value: "About $4.7 trillion (2024)", source: SOURCES.imf },
];

export function formatMillions(thousands) {
  return (thousands / 1000).toFixed(1);
}

export function provinceShare(thousands) {
  return ((thousands / BPS_NATIONAL_TOTAL_THOUSANDS) * 100).toFixed(1);
}
