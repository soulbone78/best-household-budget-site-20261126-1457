// views.js — satu tugas: halaman Beranda (dashboard) KasRumah.

import { CATEGORIES, GOALS, MONTHLY } from './data.js';
import { escapeHtml, pct, rupiah, rupiahShort, tanggal } from './format.js';
import { donut, monthBars } from './charts.js';
import { budgetFor, categoryColor, spentByCategory, state, totalExpense, totalIncome } from './store.js';

function statCard(label, value, cls, sub) {
  return `<div class="card stat"><div class="label">${label}</div><div class="value ${cls}">${value}</div><div class="sub">${sub}</div></div>`;
}

function budgetMini() {
  const rows = CATEGORIES.slice(0, 3).map((c) => {
    const spent = spentByCategory(c.id);
    const budget = budgetFor(c.id);
    const p = pct(spent, budget);
    const cls = p >= 100 ? 'over' : p >= 90 ? 'warn' : '';
    return `<div class="budget-row"><div class="budget-head"><b>${escapeHtml(c.name)}</b><span>${rupiahShort(spent)} / ${rupiahShort(budget)} · ${p}%</span></div><div class="bar-track"><div class="bar-fill ${cls}" style="width:${Math.min(p, 100)}%"></div></div></div>`;
  }).join('');
  return `<div class="card"><h2>Anggaran bulan ini</h2>${rows}<p style="margin:12px 0 0"><a href="#/anggaran">Lihat semua kategori →</a></p></div>`;
}

function goalsMini() {
  const rows = state.goals.map((g) => {
    const p = pct(g.saved, g.target);
    return `<div class="budget-row"><div class="budget-head"><b>${escapeHtml(g.name)}</b><span>${p}% · ${rupiahShort(g.saved)} dari ${rupiahShort(g.target)}</span></div><div class="bar-track"><div class="bar-fill" style="width:${p}%"></div></div></div>`;
  }).join('');
  return `<div class="card"><h2>Target tabungan</h2>${rows}<p style="margin:12px 0 0"><a href="#/target">Kelola target →</a></p></div>`;
}

export function dashboard() {
  const income = totalIncome();
  const expense = totalExpense();
  const left = income - expense;
  const needCats = ['makan', 'rumah', 'transport', 'pendidikan', 'kesehatan'];
  const need = needCats.reduce((s, c) => s + spentByCategory(c), 0);
  const want = spentByCategory('hiburan');
  const saveShare = left;
  const slices = CATEGORIES.map((c) => ({ name: c.name, value: spentByCategory(c.id), color: c.color }));
  const legend = slices.map((s) => `<li><span><span class="cat-dot" style="background:${s.color}"></span>${escapeHtml(s.name)}</span><span class="amt">${rupiah(s.value)}</span></li>`).join('');
  const recent = [...state.expenses].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 5);
  const rows = recent.map((t) => `<tr><td>${tanggal(t.date)}</td><td>${escapeHtml(t.desc)}</td><td class="hide-m"><span class="cat-dot" style="background:${categoryColor(t.cat)}"></span>${escapeHtml(t.cat === 'makan' ? 'Makan & Belanja' : t.cat === 'rumah' ? 'Rumah & Utilitas' : t.cat === 'transport' ? 'Transport' : t.cat === 'pendidikan' ? 'Pendidikan' : t.cat === 'kesehatan' ? 'Kesehatan' : 'Hiburan')}</td><td class="num">${rupiah(t.amount)}</td></tr>`).join('');

  return `
  <p class="eyebrow">${escapeHtml(state.household.name)} · ${escapeHtml(state.household.city)}</p>
  <h1>Uang keluarga bulan ini, jelas dalam satu layar.</h1>
  <p class="lede">Pemasukan ${rupiah(income)} dan pengeluaran ${rupiah(expense)} pada ${escapeHtml(state.household.month)}. Sisa ${rupiah(left)} — ${rupiah(state.savedThisMonth)} di antaranya sudah masuk tabungan.</p>

  <div class="grid grid-4">
    ${statCard('Pemasukan', rupiah(income), 'in', '4 sumber · gaji, usaha, bunga')}
    ${statCard('Pengeluaran', rupiah(expense), 'out', state.expenses.length + ' transaksi · 6 kategori')}
    ${statCard('Sisa bulan ini', rupiah(left), '', pct(left, income) + '% dari pemasukan')}
    ${statCard('Masuk tabungan', rupiah(state.savedThisMonth), 'save', 'Target bulanan ' + rupiah(state.savedThisMonth) + ' tercapai')}
  </div>

  <div class="grid grid-main" style="margin-top:16px">
    <div class="card">
      <h2>Ke mana uang pergi?</h2>
      <div class="chart-wrap">${donut(slices, expense)}<ul class="legend" style="flex:1;min-width:220px">${legend}</ul></div>
    </div>
    <div class="card">
      <h2>Enam bulan terakhir</h2>
      ${monthBars(MONTHLY)}
      <p class="muted" style="margin:12px 0 0">November paling hemat: selisih pemasukan dan pengeluaran ${rupiah(left)}, terbesar sejak Juni.</p>
    </div>
  </div>

  <div class="grid grid-2" style="margin-top:16px">
    <div class="card">
      <h2>Transaksi terakhir</h2>
      <table><thead><tr><th>Tanggal</th><th>Keterangan</th><th class="hide-m">Kategori</th><th class="num">Jumlah</th></tr></thead><tbody>${rows}</tbody></table>
      <p style="margin:12px 0 0"><a href="#/pengeluaran">Semua pengeluaran →</a></p>
    </div>
    <div class="grid">
      ${budgetMini()}
      ${goalsMini()}
    </div>
  </div>

  <div class="note green" style="margin-top:16px"><strong>Aturan 50/30/20 bulan ini:</strong> kebutuhan ${pct(need, income)}% · keinginan ${pct(want, income)}% · tabungan &amp; sisa ${pct(saveShare, income)}% dari pemasukan. Kebutuhan masih di atas 50% karena sewa kontrakan — lihat <a href="#/panduan">Panduan</a> untuk cara menurunkannya.</div>`;
}
