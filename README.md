# NusaStat — Indonesia in Numbers

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/baruet/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/baruet/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

An independent national statistics site for Indonesia: population, economy,
society and regions, with every figure sourced and dated. Built for the
[make.fun "Make the best national statistics site" bounty](https://make.fun/c/best-national-statistics-site-20261126-0539).

## What it is

- **Overview** — key figures, population trend (2015–2024) and GDP bars (2019–2024)
- **Population** — trend chart with range switch, age structure, top-5 provinces
- **Economy** — GDP with USD/Rupiah toggle, sector mix, trade 2024, inflation
- **Society** — poverty trend, unemployment, life expectancy, internet use
- **Regions** — top-10 provinces table, sortable by name or population, with live search
- **About & sources** — method, full figure table, and every source

## How it runs

Static files under `app/`, no build step, no network requests, no cookies, no
tracking. Open `app/index.html` in a browser, or serve it locally:

```sh
node serve.ts
# app/ is on http://localhost:8080
```

Hand in with:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library (`vendor/makefun-frontend.ts`,
unchanged from the kit).

## Figures

Every figure was checked 28 November 2026 against two independent sources:
the World Bank's World Development Indicators and releases from BPS
(Statistics Indonesia), with the Ministry of Finance and the IMF where noted.
Headline figures (2024 unless stated): population 283.5 million; GDP
$1.40 trillion; GDP per capita $4,925; real growth 5.03%; poverty 8.57%
(Sep 2024); unemployment 4.76% (Feb 2025). See `app/data.js` and the
About page for the full list with sources and years.

## License

MIT — see [LICENSE](LICENSE).
