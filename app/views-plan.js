// views-plan.js — satu tugas: halaman Anggaran, Target, Laporan, Panduan,
// dan Pengaturan. Semuanya membaca data yang sama dengan Beranda.

import { BENCHMARKS, CATEGORIES, MONTHLY } from './data.js';
import { escapeHtml, pct, rupiah, rupiahShort } from './format.js';
import { monthBars } from './charts.js';
import { budgetFor, spentByCategory, state, totalExpense, totalIncome } from './store.js';

export function budgetPage() {
  const totalBudget = CATEGORIES.reduce((s, c) => s + budgetFor(c.id), 0);
  const totalSpent = totalExpense();
  const rows = CATEGORIES.map((c) => {
    const spent = spentByCategory(c.id);
    const budget = budgetFor(c.id);
    const p = pct(spent, budget);
    const cls = p >= 100 ? 'over' : p >= 90 ? 'warn' : '';
    const status = p >= 100 ? '<span class="pill bad">Lewat anggaran</span>' : p >= 90 ? '<span class="pill warn">Hampir habis</span>' : '<span class="pill">Aman</span>';
    return `<div class="budget-row">
      <div class="budget-head"><b>${escapeHtml(c.name)}</b><span>${rupiah(spent)} dari ${rupiah(budget)} · ${p}%</span></div>
      <div class="bar-track"><div class="bar-fill ${cls}" style="width:${Math.min(p, 100)}%"></div></div>
      <p class="muted" style="margin:6px 0 0">Sisa ${rupiah(Math.max(budget - spent, 0))} untuk 3 hari terakhir bulan ini. ${status}</p>
    </div>`;
  }).join('');
  return `
  <p class="eyebrow">Batas belanja per kategori</p>
  <h1>Anggaran November 2026</h1>
  <p class="lede">Total anggaran <strong>${rupiah(totalBudget)}</strong>, terpakai <strong>${rupiah(totalSpent)}</strong> (${pct(totalSpent, totalBudget)}%). Semua kategori masih di bawah batasnya — Pendidikan paling ketat di ${pct(spentByCategory('pendidikan'), budgetFor('pendidikan'))}%.</p>
  <div class="grid grid-2">
    <div class="card"><h2>Per kategori</h2>${rows}</div>
    <div>
      <div class="card">
        <h2>Kenapa anggaran ini?</h2>
        <p>Anggaran disusun dari rata-rata tiga bulan terakhir ditambah 5% cadangan. Makan &amp; Belanja Rp 4.000.000 mengikuti harga pangan acuan BPS: beras Rp 13.500/kg, telur Rp 28.000/kg, minyak goreng Rp 18.500/liter.</p>
        <p>Rumah &amp; Utilitas Rp 3.800.000 menampung sewa Rp 2.500.000, listrik Rp 412.000, air Rp 186.000, iuran RT Rp 125.000, serta pulsa dan internet Rp 325.000.</p>
        <p class="muted">Ubah anggaran di Pengaturan — angka di sini ikut berubah.</p>
      </div>
      <div class="note" style="margin-top:16px"><strong>Aturan praktis:</strong> kalau satu kategori tembus 90% sebelum tanggal 25, pindahkan sisa dari kategori yang longgar, jangan tambah total anggaran.</div>
    </div>
  </div>`;
}

export function goalsPage() {
  const cards = state.goals.map((g) => {
    const p = pct(g.saved, g.target);
    return `<div class="card">
      <h2>${escapeHtml(g.name)}</h2>
      <p class="muted" style="margin:0 0 8px">${escapeHtml(g.note)}</p>
      <div class="goal-amount">${rupiah(g.saved)} <span class="muted" style="font-size:15px;font-weight:400">dari ${rupiah(g.target)}</span></div>
      <div class="bar-track" style="margin:10px 0 6px"><div class="bar-fill" style="width:${p}%"></div></div>
      <p style="margin:0 0 12px">${p}% tercapai · kurang ${rupiah(g.target - g.saved)}</p>
      <form class="goal-form" data-goal="${g.id}">
        <div class="field"><label for="amt-${g.id}">Tambah dana (Rp)</label><input id="amt-${g.id}" name="amount" type="number" min="10000" step="10000" value="100000" required></div>
        <button type="submit" class="small">Tambah ke target ini</button>
      </form>
    </div>`;
  }).join('');
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `
  <p class="eyebrow">Menabung dengan tujuan</p>
  <h1>Target Tabungan</h1>
  <p class="lede">Terkumpul <strong>${rupiah(totalSaved)}</strong> dari total target <strong>${rupiah(totalTarget)}</strong> (${pct(totalSaved, totalTarget)}%). Dana darurat didahulukan: targetnya 6 bulan pengeluaran, sekitar Rp 12.000.000.</p>
  <div class="grid grid-3">${cards}</div>
  <div class="note green" style="margin-top:16px"><strong>Urutan yang disarankan:</strong> isi dana darurat sampai 3 bulan pengeluaran dulu, baru kejar liburan dan DP motor. Kalau ada pemasukan tak terduga, bagi 50% ke dana darurat dan 50% ke target lain.</div>`;
}

export function reportPage() {
  const income = totalIncome();
  const expense = totalExpense();
  const left = income - expense;
  const avgExpense = Math.round(MONTHLY.reduce((s, m) => s + m.expense, 0) / MONTHLY.length);
  const avgIncome = Math.round(MONTHLY.reduce((s, m) => s + m.income, 0) / MONTHLY.length);
  const best = MONTHLY.reduce((b, m) => (m.income - m.expense > b.income - b.expense ? m : b));
  const totalSurplus = MONTHLY.reduce((s, m) => s + (m.income - m.expense), 0);
  const rows = MONTHLY.map((m) => `<tr><td>${m.month} 2026</td><td class="num">${rupiah(m.income)}</td><td class="num">${rupiah(m.expense)}</td><td class="num">${rupiah(m.income - m.expense)}</td></tr>`).join('');
  return `
  <p class="eyebrow">Enam bulan ke belakang</p>
  <h1>Laporan Juni–November 2026</h1>
  <p class="lede">Rata-rata pemasukan <strong>${rupiah(avgIncome)}</strong> dan pengeluaran <strong>${rupiah(avgExpense)}</strong> per bulan. Bulan paling hemat adalah <strong>${best.month} 2026</strong> dengan sisa ${rupiah(best.income - best.expense)}.</p>
  <div class="grid grid-4">
    <div class="card stat"><div class="label">Sisa November</div><div class="value">${rupiah(left)}</div><div class="sub">${pct(left, income)}% pemasukan</div></div>
    <div class="card stat"><div class="label">Rata-rata keluar / bulan</div><div class="value">${rupiah(avgExpense)}</div><div class="sub">6 bulan terakhir</div></div>
    <div class="card stat"><div class="label">Total sisa 6 bulan</div><div class="value save">${rupiah(totalSurplus)}</div><div class="sub">selisih masuk dan keluar</div></div>
    <div class="card stat"><div class="label">Kategori terbesar</div><div class="value">Makan</div><div class="sub">${rupiah(spentByCategory('makan'))} bulan ini</div></div>
  </div>
  <div class="grid grid-main" style="margin-top:16px">
    <div class="card"><h2>Tren pemasukan vs pengeluaran</h2>${monthBars(MONTHLY)}</div>
    <div class="card"><h2>Rincian per bulan</h2>
      <table><thead><tr><th>Bulan</th><th class="num">Masuk</th><th class="num">Keluar</th><th class="num">Sisa</th></tr></thead><tbody>${rows}</tbody></table>
      <p class="muted" style="margin:12px 0 0">Pengeluaran turun dari Rp 11.420.000 (Juni) ke Rp 10.652.000 (November) setelah belanja mingguan dipindah ke pasar tradisional.</p>
    </div>
  </div>`;
}

export function guidePage() {
  const bench = BENCHMARKS.map((b) => `<tr><td>${escapeHtml(b.item)}</td><td class="num">${escapeHtml(b.price)}</td><td class="hide-m">${escapeHtml(b.source)}</td></tr>`).join('');
  return `
  <p class="eyebrow">Belajar mengelola uang</p>
  <h1>Panduan Anggaran Keluarga</h1>
  <p class="lede">Tiga hal yang paling membantu keluarga Indonesia: aturan 50/30/20, dana darurat, dan harga acuan belanja.</p>
  <div class="card">
    <h2>Aturan 50/30/20</h2>
    <p>Bagi pemasukan bersih jadi tiga: <strong>50% kebutuhan</strong> (makan, sewa, listrik, transport, sekolah), <strong>30% keinginan</strong> (makan di luar, hiburan, langganan), dan <strong>20% tabungan</strong> (dana darurat, investasi, target).</p>
    <div class="rule-5030" role="img" aria-label="50 persen kebutuhan, 30 persen keinginan, 20 persen tabungan"><span class="seg-need" style="width:50%"></span><span class="seg-want" style="width:30%"></span><span class="seg-save" style="width:20%"></span></div>
    <p class="muted"><span style="color:#166534">■</span> 50% kebutuhan &nbsp; <span style="color:#d97706">■</span> 30% keinginan &nbsp; <span style="color:#1d4ed8">■</span> 20% tabungan</p>
    <p>Keluarga Santoso bulan ini: kebutuhan 71%, keinginan 4%, tabungan dan sisa 25%. Kebutuhan di atas 50% itu wajar saat sewa rumah tinggi — yang penting keinginan ditekan dan tabungan tetap jalan.</p>
  </div>
  <div class="grid grid-2" style="margin-top:16px">
    <div class="card">
      <h2>Dana darurat: berapa cukup?</h2>
      <dl class="kv">
        <dt>1 bulan</dt><dd>Minimal mutlak — cukup untuk satu gajian yang telat.</dd>
        <dt>3 bulan</dt><dd>Target pertama keluarga dengan dua penghasilan.</dd>
        <dt>6 bulan</dt><dd>Target penuh keluarga dengan satu penghasilan atau usaha.</dd>
      </dl>
      <p>Simpan di rekening terpisah yang tidak terhubung ke kartu belanja harian, supaya tidak terpakai tanpa sengaja.</p>
    </div>
    <div class="card">
      <h2>Belanja hemat tanpa lapar</h2>
      <p>Belanja mingguan ke pasar tradisional memangkas pengeluaran makan keluarga ini sekitar Rp 400.000 per bulan dibanding supermarket. Masak 5 hari seminggu, bawa bekal, dan buat daftar belanja sebelum berangkat.</p>
      <p>Catat setiap pengeluaran di hari yang sama — pengeluaran kecil Rp 20.000–Rp 50.000 yang tidak tercatat biasanya bocor Rp 500.000–Rp 800.000 sebulan.</p>
    </div>
  </div>
  <div class="card" style="margin-top:16px">
    <h2>Harga acuan belanja (untuk cek anggaran)</h2>
    <table><thead><tr><th>Barang</th><th class="num">Harga acuan</th><th class="hide-m">Sumber</th></tr></thead><tbody>${bench}</tbody></table>
    <p class="muted" style="margin:12px 0 0">Kalau belanja mingguan keluarga 4 orang melewati Rp 700.000, bandingkan dulu dengan harga acuan di atas sebelum menaikkan anggaran.</p>
  </div>`;
}

export function settingsPage() {
  const h = state.household;
  const options = CATEGORIES.map((c) => `<div class="field"><label for="bud-${c.id}">Anggaran ${escapeHtml(c.name)} (Rp/bulan)</label><input id="bud-${c.id}" name="budget-${c.id}" type="number" min="0" step="50000" value="${budgetFor(c.id)}"></div>`).join('');
  return `
  <p class="eyebrow">Sesuaikan dengan keluarga Anda</p>
  <h1>Pengaturan</h1>
  <p class="lede">Nama, tanggal gajian, dan anggaran tiap kategori. Perubahan tersimpan di perangkat ini dan langsung dipakai semua halaman.</p>
  <div class="grid grid-2">
    <div class="card">
      <h2>Keluarga</h2>
      <form id="settings-form">
        <div class="field"><label for="set-name">Nama keluarga</label><input id="set-name" name="name" value="${escapeHtml(h.name)}" maxlength="60" required></div>
        <div class="field"><label for="set-city">Kota</label><input id="set-city" name="city" value="${escapeHtml(h.city)}" maxlength="60" required></div>
        <div class="field"><label for="set-members">Jumlah anggota keluarga</label><input id="set-members" name="members" type="number" min="1" max="12" value="${h.members}" required></div>
        <div class="field"><label for="set-payday">Tanggal gajian (1–28)</label><input id="set-payday" name="payday" type="number" min="1" max="28" value="${h.payday}" required></div>
        <button type="submit">Simpan pengaturan</button>
      </form>
    </div>
    <div class="card">
      <h2>Anggaran per kategori</h2>
      <form id="budget-form">${options}<button type="submit">Simpan anggaran</button></form>
    </div>
  </div>
  <div class="card" style="margin-top:16px">
    <h2>Data</h2>
    <p>Semua data tersimpan lokal di perangkat Anda — tidak ada akun, tidak ada server, tidak ada data yang dikirim ke mana pun.</p>
    <button id="reset-btn" type="button" class="ghost">Kembalikan data contoh awal</button>
    <p class="muted" style="margin:10px 0 0">Tombol ini menghapus semua transaksi dan pengaturan yang Anda ubah, lalu mengembalikan data Keluarga Santoso November 2026.</p>
  </div>`;
}
