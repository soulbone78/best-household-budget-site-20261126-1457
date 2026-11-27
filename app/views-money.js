// views-money.js — satu tugas: halaman Pemasukan dan Pengeluaran.
// Keduanya berisi daftar transaksi, formulir tambah, dan (untuk pengeluaran)
// saring per kategori, cari, dan urutkan. Semua kontrol benar-benar bekerja.

import { CATEGORIES } from './data.js';
import { escapeHtml, rupiah, tanggal } from './format.js';
import { categoryColor, categoryName, removeTransaction, state, totalExpense, totalIncome } from './store.js';

export function incomePage() {
  const total = totalIncome();
  const rows = [...state.income].sort((a, b) => (a.date < b.date ? 1 : -1)).map((t) => `<tr>
    <td>${tanggal(t.date)}</td><td>${escapeHtml(t.desc)}</td><td class="hide-m">${escapeHtml(t.source)}</td>
    <td class="num">${rupiah(t.amount)}</td>
    <td class="num"><button class="ghost small" data-del-income="${t.id}">Hapus</button></td>
  </tr>`).join('');
  return `
  <p class="eyebrow">Uang masuk</p>
  <h1>Pemasukan November 2026</h1>
  <p class="lede">Total <strong>${rupiah(total)}</strong> dari ${state.income.length} sumber. Gaji ayah ${rupiah(8500000)} setara 1,6x UMP DKI Jakarta 2025 (Rp 5.396.761) — dua penghasilan membuat keluarga ini tahan banting saat satu sumber tersendat.</p>
  <div class="grid grid-2">
    <div class="card">
      <h2>Semua pemasukan</h2>
      <table><thead><tr><th>Tanggal</th><th>Keterangan</th><th class="hide-m">Sumber</th><th class="num">Jumlah</th><th></th></tr></thead><tbody>${rows}</tbody></table>
    </div>
    <div>
      <div class="card">
        <h2>Tambah pemasukan</h2>
        <form id="income-form">
          <div class="field"><label for="in-desc">Keterangan</label><input id="in-desc" name="desc" required maxlength="80" placeholder="cth. Gaji, THR, jualan"></div>
          <div class="field"><label for="in-source">Sumber</label><select id="in-source" name="source"><option>Gaji</option><option>Usaha</option><option>Lainnya</option></select></div>
          <div class="field"><label for="in-amount">Jumlah (Rp)</label><input id="in-amount" name="amount" type="number" min="1000" step="1000" required placeholder="1000000"></div>
          <div class="field"><label for="in-date">Tanggal</label><input id="in-date" name="date" type="date" value="2026-11-27" required></div>
          <button type="submit">Simpan pemasukan</button>
        </form>
        <p class="muted" style="margin:10px 0 0">Tersimpan di perangkat ini; hapus lewat tombol Hapus di tabel.</p>
      </div>
      <div class="note green" style="margin-top:16px"><strong>Tips:</strong> sisihkan tabungan di tanggal gajian, sebelum uang sempat terpakai. Keluarga ini memindahkan Rp 2.400.000 setiap tanggal 1.</div>
    </div>
  </div>`;
}

export function expensePage(query) {
  const q = (query.get('cari') || '').toLowerCase();
  const cat = query.get('kat') || 'semua';
  const sort = query.get('urut') || 'baru';
  let list = [...state.expenses];
  if (cat !== 'semua') list = list.filter((t) => t.cat === cat);
  if (q) list = list.filter((t) => t.desc.toLowerCase().includes(q));
  list.sort((a, b) => {
    if (sort === 'besar') return b.amount - a.amount;
    if (sort === 'kecil') return a.amount - b.amount;
    if (sort === 'lama') return a.date < b.date ? -1 : 1;
    return a.date < b.date ? 1 : -1;
  });
  const shown = list.reduce((s, t) => s + t.amount, 0);
  const options = CATEGORIES.map((c) => `<option value="${c.id}" ${cat === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('');
  const rows = list.map((t) => `<tr>
    <td>${tanggal(t.date)}</td><td>${escapeHtml(t.desc)}</td>
    <td class="hide-m"><span class="cat-dot" style="background:${categoryColor(t.cat)}"></span>${escapeHtml(categoryName(t.cat))}</td>
    <td class="num">${rupiah(t.amount)}</td>
    <td class="num"><button class="ghost small" data-del-expense="${t.id}">Hapus</button></td>
  </tr>`).join('') || `<tr><td colspan="5" class="empty">Tidak ada transaksi yang cocok. Ubah saringan atau tambah transaksi baru.</td></tr>`;

  return `
  <p class="eyebrow">Uang keluar</p>
  <h1>Pengeluaran November 2026</h1>
  <p class="lede">Total <strong>${rupiah(totalExpense())}</strong>. Menampilkan <strong>${rupiah(shown)}</strong> dari ${list.length} transaksi yang cocok dengan saringan.</p>
  <div class="toolbar">
    <div class="field"><label for="f-kat">Kategori</label><select id="f-kat"><option value="semua">Semua kategori</option>${options}</select></div>
    <div class="field"><label for="f-urut">Urutkan</label><select id="f-urut">
      <option value="baru" ${sort === 'baru' ? 'selected' : ''}>Terbaru dulu</option>
      <option value="lama" ${sort === 'lama' ? 'selected' : ''}>Terlama dulu</option>
      <option value="besar" ${sort === 'besar' ? 'selected' : ''}>Jumlah terbesar</option>
      <option value="kecil" ${sort === 'kecil' ? 'selected' : ''}>Jumlah terkecil</option>
    </select></div>
    <div class="field"><label for="f-cari">Cari keterangan</label><input id="f-cari" type="search" value="${escapeHtml(query.get('cari') || '')}" placeholder="cth. pasar, listrik"></div>
    <button id="f-apply" type="button">Terapkan</button>
  </div>
  <div class="grid grid-2">
    <div class="card">
      <h2>Daftar pengeluaran</h2>
      <table><thead><tr><th>Tanggal</th><th>Keterangan</th><th class="hide-m">Kategori</th><th class="num">Jumlah</th><th></th></tr></thead><tbody>${rows}</tbody></table>
    </div>
    <div>
      <div class="card">
        <h2>Tambah pengeluaran</h2>
        <form id="expense-form">
          <div class="field"><label for="ex-desc">Keterangan</label><input id="ex-desc" name="desc" required maxlength="80" placeholder="cth. Belanja mingguan"></div>
          <div class="field"><label for="ex-cat">Kategori</label><select id="ex-cat" name="cat">${CATEGORIES.map((c) => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join('')}</select></div>
          <div class="field"><label for="ex-amount">Jumlah (Rp)</label><input id="ex-amount" name="amount" type="number" min="1000" step="1000" required placeholder="250000"></div>
          <div class="field"><label for="ex-date">Tanggal</label><input id="ex-date" name="date" type="date" value="2026-11-27" required></div>
          <button type="submit">Simpan pengeluaran</button>
        </form>
      </div>
      <div class="note" style="margin-top:16px"><strong>Pengeluaran terbesar bulan ini:</strong> sewa kontrakan Rp 2.500.000 (1 Nov), belanja bulanan Rp 1.240.000 (7 Nov), dan SPP sekolah Rp 950.000 (5 Nov) — ketiganya jatuh di minggu pertama.</div>
    </div>
  </div>`;
}
