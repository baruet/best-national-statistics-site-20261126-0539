// NusaStat charts: small hand-rolled SVG builders. No library is vendored —
// the site's first load stays a handful of tiny files, and every chart is
// drawn from the numbers in data.js, never from an image.

const TEAL = "#0f4c4c";
const CORAL = "#e4572e";
const SAND_DARK = "#c9a86a";
const GRID = "#ddd3bd";
const MUTED = "#5a6b66";

function niceTicks(min, max, count) {
  const span = max - min;
  const step = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const realStep = nice * mag;
  const ticks = [];
  for (let v = Math.ceil(min / realStep) * realStep; v <= max + 1e-9; v += realStep) {
    ticks.push(Math.round(v * 100) / 100);
  }
  return ticks;
}

function esc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

// Line chart with labelled axes. points: [{x: label, y: number}].
export function lineChart(points, opts) {
  const width = opts.width || 640;
  const height = opts.height || 260;
  const padL = 46, padR = 14, padT = 18, padB = 30;
  const values = points.map((p) => p.y);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const lo = Math.floor((min - (max - min) * 0.12) * 10) / 10;
  const hi = Math.ceil((max + (max - min) * 0.08) * 10) / 10;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const xAt = (i) => padL + (i * innerW) / (points.length - 1);
  const yAt = (v) => padT + ((hi - v) / (hi - lo)) * innerH;
  const ticks = niceTicks(lo, hi, 4);
  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(opts.label || "Line chart")}">`;
  for (const t of ticks) {
    const y = yAt(t);
    svg += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="${GRID}" stroke-width="1"/>`;
    svg += `<text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="${MUTED}">${t}</text>`;
  }
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${xAt(i).toFixed(1)},${yAt(p.y).toFixed(1)}`).join(" ");
  svg += `<path d="${path}" fill="none" stroke="${TEAL}" stroke-width="2.5" stroke-linejoin="round"/>`;
  points.forEach((p, i) => {
    svg += `<circle cx="${xAt(i).toFixed(1)}" cy="${yAt(p.y).toFixed(1)}" r="3.5" fill="${CORAL}"/>`;
    if (opts.showValues) {
      svg += `<text x="${xAt(i).toFixed(1)}" y="${(yAt(p.y) - 9).toFixed(1)}" text-anchor="middle" font-size="11" fill="${TEAL}">${p.y}</text>`;
    }
    svg += `<text x="${xAt(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(p.x)}</text>`;
  });
  svg += "</svg>";
  return svg;
}

// Vertical bar chart. bars: [{x: label, y: number}].
export function barChart(bars, opts) {
  const width = opts.width || 640;
  const height = opts.height || 260;
  const padL = 46, padR = 14, padT = 18, padB = 30;
  const max = Math.max(...bars.map((b) => b.y));
  // Scale to just above the tallest bar: a 0–100 axis would make small
  // values (like a 9% poverty rate) unreadable.
  const hi = Math.ceil(max * 1.15 * 10) / 10;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const slot = innerW / bars.length;
  const barW = Math.min(64, slot * 0.58);
  const yAt = (v) => padT + ((hi - v) / hi) * innerH;
  const ticks = niceTicks(0, hi, 4);
  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(opts.label || "Bar chart")}">`;
  for (const t of ticks) {
    const y = yAt(t);
    svg += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="${GRID}" stroke-width="1"/>`;
    svg += `<text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="${MUTED}">${t}</text>`;
  }
  bars.forEach((b, i) => {
    const x = padL + i * slot + (slot - barW) / 2;
    const y = yAt(b.y);
    const fill = i === bars.length - 1 ? CORAL : TEAL;
    svg += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${(padT + innerH - y).toFixed(1)}" rx="3" fill="${fill}"/>`;
    svg += `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${TEAL}">${b.y.toLocaleString("en-US")}</text>`;
    svg += `<text x="${(x + barW / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(b.x)}</text>`;
  });
  svg += "</svg>";
  return svg;
}

// Donut chart with a legend. segments: [{name, share}] — shares sum to 100.
export function donutChart(segments) {
  const colors = [TEAL, CORAL, SAND_DARK];
  const r = 70;
  const c = 2 * Math.PI * r;
  let offset = 0;
  let rings = "";
  segments.forEach((s, i) => {
    const len = (s.share / 100) * c;
    rings += `<circle cx="90" cy="90" r="${r}" fill="none" stroke="${colors[i % colors.length]}" stroke-width="30" stroke-dasharray="${len.toFixed(1)} ${(c - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 90 90)"/>`;
    offset += len;
  });
  let legend = "";
  segments.forEach((s, i) => {
    legend += `<li><span class="swatch" style="background:${colors[i % colors.length]}"></span>${esc(s.name)} — <strong>${s.share}%</strong></li>`;
  });
  return `<div class="donut-wrap"><svg viewBox="0 0 180 180" role="img" aria-label="Donut chart of GDP by sector" class="donut">${rings}<text x="90" y="86" text-anchor="middle" font-size="15" font-weight="700" fill="${TEAL}">GDP</text><text x="90" y="104" text-anchor="middle" font-size="11" fill="${MUTED}">by sector</text></svg><ul class="legend">${legend}</ul></div>`;
}
