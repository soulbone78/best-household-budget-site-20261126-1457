// store.js — satu tugas: menyimpan dan mengubah data keluarga.
// Data awal dari data.js; perubahan pengguna disimpan di localStorage
// dengan kunci kasrumah-v1, jadi tetap ada saat halaman dibuka lagi.

import { CATEGORIES, EXPENSES, GOALS, HOUSEHOLD, INCOME, SAVED_THIS_MONTH } from './data.js';

const KEY = 'kasrumah-v1';

function clone(x) {
  return JSON.parse(JSON.stringify(x));
}

function freshState() {
  return {
    household: clone(HOUSEHOLD),
    income: clone(INCOME),
    expenses: clone(EXPENSES),
    goals: clone(GOALS),
    savedThisMonth: SAVED_THIS_MONTH,
    budgets: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])),
  };
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return freshState();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.expenses) || !Array.isArray(parsed.income)) return freshState();
    return parsed;
  } catch {
    return freshState();
  }
}

export const state = load();

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Penyimpanan penuh atau dimatikan: site tetap jalan untuk sesi ini.
  }
}

export function resetAll() {
  const fresh = freshState();
  state.household = fresh.household;
  state.income = fresh.income;
  state.expenses = fresh.expenses;
  state.goals = fresh.goals;
  state.savedThisMonth = fresh.savedThisMonth;
  state.budgets = fresh.budgets;
  save();
}

export function budgetFor(catId) {
  if (state.budgets && Number.isFinite(state.budgets[catId])) return state.budgets[catId];
  const found = CATEGORIES.find((c) => c.id === catId);
  return found ? found.budget : 0;
}

export function setBudget(catId, value) {
  if (!state.budgets) state.budgets = {};
  state.budgets[catId] = value;
  save();
}

export function totalIncome() {
  return state.income.reduce((s, t) => s + t.amount, 0);
}

export function totalExpense() {
  return state.expenses.reduce((s, t) => s + t.amount, 0);
}

export function spentByCategory(catId) {
  return state.expenses
    .filter((t) => t.cat === catId)
    .reduce((s, t) => s + t.amount, 0);
}

export function categoryName(catId) {
  const found = CATEGORIES.find((c) => c.id === catId);
  return found ? found.name : catId;
}

export function categoryColor(catId) {
  const found = CATEGORIES.find((c) => c.id === catId);
  return found ? found.color : '#6f675a';
}

export function addExpense(desc, cat, amount, date) {
  state.expenses.push({
    id: 'u' + Date.now().toString(36),
    date, desc, cat, amount,
  });
  state.expenses.sort((a, b) => (a.date < b.date ? 1 : -1));
  save();
}

export function addIncome(desc, source, amount, date) {
  state.income.push({
    id: 'u' + Date.now().toString(36),
    date, desc, amount, source,
  });
  state.income.sort((a, b) => (a.date < b.date ? 1 : -1));
  save();
}

export function addToGoal(goalId, amount) {
  const goal = state.goals.find((g) => g.id === goalId);
  if (!goal) return false;
  goal.saved = Math.min(goal.target, goal.saved + amount);
  save();
  return true;
}

export function removeTransaction(kind, id) {
  const list = kind === 'income' ? state.income : state.expenses;
  const at = list.findIndex((t) => t.id === id);
  if (at === -1) return false;
  list.splice(at, 1);
  save();
  return true;
}
