// charts.js — satu tugas: menggambar grafik SVG dari angka (donat kategori
// dan batang pemasukan vs pengeluaran). Tanpa library, tanpa gambar luar.

import { rupiahShort } from './format.js';

// Donat: irisan kategori dengan lubang di tengah berisi total.
export function donut(slices, total, size = 190) {
  const r = 80;
  const c = 2 * Math.PI * r;
  let offset = 0;
  const parts = slices.map((s) => {
    const frac = total ? s.value / total : 0;
    const len = Math.max(frac * c - 2, 0);
    const el = `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${s.color}" stroke-width="30" stroke-dasharray="${len.toFixed(1)} ${c.toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" />`;
    offset += frac * c;
    return el;
  }).join('');
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="Grafik donat pengeluaran per kategori">
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="#eee7d6" stroke-width="30" />
    <g transform="rotate(-90 ${size / 2} ${size / 2})">${parts}</g>
    <text x="50%" y="47%" text-anchor="middle" font-size="13" fill="#6f675a">Total keluar</text>
    <text x="50%" y="58%" text-anchor="middle" font-size="17" font-weight="800" fill="#211d16">${rupiahShort(total)}</text>
  </svg>`;
}

// Batang ganda: pemasukan (hijau) berdampingan dengan pengeluaran (oranye).
export function monthBars(months) {
  const max = Math.max(...months.map((m) => Math.max(m.income, m.expense)));
  const bars = months.map((m) => {
    const hi = Math.round((m.income / max) * 150);
    const ho = Math.round((m.expense / max) * 150);
    return `<div class="bar-group"><div class="col in" style="height:${hi}px" title="Pemasukan ${m.month}: ${rupiahShort(m.income)}"></div><div class="col out" style="height:${ho}px" title="Pengeluaran ${m.month}: ${rupiahShort(m.expense)}"></div></div>`;
  }).join('');
  const labels = months.map((m) => `<span>${m.month}</span>`).join('');
  return `<div class="bars">${bars}</div><div class="bar-labels">${labels}</div>
    <p class="muted" style="margin:10px 0 0"><span style="color:#166534">■</span> Pemasukan &nbsp; <span style="color:#d97706">■</span> Pengeluaran &nbsp;·&nbsp; Juni–November 2026</p>`;
}
