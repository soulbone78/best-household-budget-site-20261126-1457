// main.js — satu tugas: merutekan hash ke halaman dan menghidupkan kontrolnya.
// Rute: #/ beranda, #/pemasukan, #/pengeluaran, #/anggaran, #/target,
// #/laporan, #/panduan, #/pengaturan. window.__shotReady menandai halaman
// selesai dirender, supaya skrip screenshot tahu kapan memotret.

import { dashboard } from './views.js';
import { expensePage, incomePage } from './views-money.js';
import { budgetPage, goalsPage, guidePage, reportPage, settingsPage } from './views-plan.js';
import { addExpense, addIncome, addToGoal, removeTransaction, resetAll, save, setBudget, state } from './store.js';

const app = document.getElementById('app');

const PAGES = {
  '/': { nav: 'dashboard', render: dashboard },
  '/pemasukan': { nav: 'pemasukan', render: incomePage },
  '/pengeluaran': { nav: 'pengeluaran', render: expensePage },
  '/anggaran': { nav: 'anggaran', render: budgetPage },
  '/target': { nav: 'target', render: goalsPage },
  '/laporan': { nav: 'laporan', render: reportPage },
  '/panduan': { nav: 'panduan', render: guidePage },
  '/pengaturan': { nav: 'pengaturan', render: settingsPage },
};

function parseHash() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [path, queryString] = raw.split('?');
  return { path, query: new URLSearchParams(queryString || '') };
}

function render() {
  window.__shotReady = false;
  const { path, query } = parseHash();
  const page = PAGES[path] || PAGES['/'];
  document.querySelectorAll('.nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === page.nav);
  });
  app.innerHTML = page.render(query);
  document.title = {
    dashboard: 'KasRumah — Anggaran Rumah Tangga',
    pemasukan: 'Pemasukan | KasRumah',
    pengeluaran: 'Pengeluaran | KasRumah',
    anggaran: 'Anggaran | KasRumah',
    target: 'Target Tabungan | KasRumah',
    laporan: 'Laporan | KasRumah',
    panduan: 'Panduan Anggaran | KasRumah',
    pengaturan: 'Pengaturan | KasRumah',
  }[page.nav];
  wireControls(path, query);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function rerender() {
  render();
}

function wireControls(path, query) {
  // Tambah pemasukan.
  const incomeForm = document.getElementById('income-form');
  if (incomeForm) {
    incomeForm.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const data = new FormData(incomeForm);
      addIncome(String(data.get('desc')).trim(), String(data.get('source')), Number(data.get('amount')), String(data.get('date')));
      rerender();
    });
  }

  // Tambah pengeluaran.
  const expenseForm = document.getElementById('expense-form');
  if (expenseForm) {
    expenseForm.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const data = new FormData(expenseForm);
      addExpense(String(data.get('desc')).trim(), String(data.get('cat')), Number(data.get('amount')), String(data.get('date')));
      rerender();
    });
  }

  // Saring, cari, dan urutkan pengeluaran.
  const applyBtn = document.getElementById('f-apply');
  if (applyBtn) {
    const apply = () => {
      const kat = document.getElementById('f-kat').value;
      const urut = document.getElementById('f-urut').value;
      const cari = document.getElementById('f-cari').value.trim();
      const next = new URLSearchParams();
      if (kat !== 'semua') next.set('kat', kat);
      if (urut !== 'baru') next.set('urut', urut);
      if (cari) next.set('cari', cari);
      location.hash = '#/pengeluaran' + (next.toString() ? '?' + next.toString() : '');
      if (location.hash === '#/pengeluaran') rerender();
    };
    applyBtn.addEventListener('click', apply);
    document.getElementById('f-cari').addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter') { ev.preventDefault(); apply(); }
    });
  }

  // Tambah dana ke target tabungan.
  document.querySelectorAll('.goal-form').forEach((form) => {
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const data = new FormData(form);
      addToGoal(form.dataset.goal, Number(data.get('amount')));
      rerender();
    });
  });

  // Pengaturan keluarga.
  const settingsForm = document.getElementById('settings-form');
  if (settingsForm) {
    settingsForm.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const data = new FormData(settingsForm);
      state.household.name = String(data.get('name')).trim();
      state.household.city = String(data.get('city')).trim();
      state.household.members = Number(data.get('members'));
      state.household.payday = Number(data.get('payday'));
      save();
      rerender();
    });
  }

  // Anggaran per kategori.
  const budgetForm = document.getElementById('budget-form');
  if (budgetForm) {
    budgetForm.addEventListener('submit', (ev) => {
      ev.preventDefault();
      document.querySelectorAll('#budget-form input').forEach((input) => {
        const catId = input.name.replace('budget-', '');
        const value = Number(input.value);
        if (Number.isFinite(value) && value >= 0) setBudget(catId, value);
      });
      save();
      rerender();
    });
  }

  // Kembalikan data contoh.
  const resetBtn = document.getElementById('reset-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      resetAll();
      rerender();
    });
  }

  // Hapus transaksi (delegasi: tombol ada di tabel pemasukan/pengeluaran).
  app.querySelectorAll('[data-del-income]').forEach((btn) => {
    btn.addEventListener('click', () => {
      removeTransaction('income', btn.dataset.delIncome);
      rerender();
    });
  });
  app.querySelectorAll('[data-del-expense]').forEach((btn) => {
    btn.addEventListener('click', () => {
      removeTransaction('expense', btn.dataset.delExpense);
      rerender();
    });
  });
}

window.addEventListener('hashchange', render);
render();
