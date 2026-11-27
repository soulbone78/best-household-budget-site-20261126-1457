// data.js — satu tugas: data awal KasRumah. Semua angka adalah contoh nyata
// untuk satu keluarga di Jakarta pada November 2026, dan dapat diubah pengguna.
// Acuan: UMP DKI Jakarta 2025 Rp 5.396.761 (Pergub DKI 46/2024); harga pangan
// acuan BPS November 2025; tarif listrik PLN 2025.

export const HOUSEHOLD = {
  name: 'Keluarga Santoso',
  city: 'Jakarta Selatan',
  members: 4,
  payday: 1,
  month: 'November 2026',
};

export const CATEGORIES = [
  { id: 'makan', name: 'Makan & Belanja', color: '#166534', budget: 4000000 },
  { id: 'rumah', name: 'Rumah & Utilitas', color: '#b45309', budget: 3800000 },
  { id: 'transport', name: 'Transport', color: '#1d4ed8', budget: 900000 },
  { id: 'pendidikan', name: 'Pendidikan', color: '#7c3aed', budget: 1800000 },
  { id: 'kesehatan', name: 'Kesehatan', color: '#be185d', budget: 600000 },
  { id: 'hiburan', name: 'Hiburan', color: '#0e7490', budget: 700000 },
];

export const INCOME = [
  { id: 'in1', date: '2026-11-01', desc: 'Gaji Ayah — PT Maju Bersama', amount: 8500000, source: 'Gaji' },
  { id: 'in2', date: '2026-11-05', desc: 'Gaji Ibu — staf administrasi', amount: 4200000, source: 'Gaji' },
  { id: 'in3', date: '2026-11-12', desc: 'Jualan kue online', amount: 1350000, source: 'Usaha' },
  { id: 'in4', date: '2026-11-28', desc: 'Bunga tabungan', amount: 86000, source: 'Lainnya' },
];

export const EXPENSES = [
  { id: 'e01', date: '2026-11-01', desc: 'Sewa kontrakan bulanan', cat: 'rumah', amount: 2500000 },
  { id: 'e02', date: '2026-11-02', desc: 'Belanja mingguan Pasar Minggu', cat: 'makan', amount: 685000 },
  { id: 'e03', date: '2026-11-03', desc: 'Listrik PLN (token 1.300 VA)', cat: 'rumah', amount: 412000 },
  { id: 'e04', date: '2026-11-04', desc: 'Bensin motor', cat: 'transport', amount: 150000 },
  { id: 'e05', date: '2026-11-05', desc: 'SPP sekolah anak', cat: 'pendidikan', amount: 950000 },
  { id: 'e06', date: '2026-11-07', desc: 'Belanja bulanan supermarket', cat: 'makan', amount: 1240000 },
  { id: 'e07', date: '2026-11-08', desc: 'Iuran RT dan kebersihan', cat: 'rumah', amount: 125000 },
  { id: 'e08', date: '2026-11-09', desc: 'Makan di luar bersama keluarga', cat: 'hiburan', amount: 320000 },
  { id: 'e09', date: '2026-11-11', desc: 'Air PDAM', cat: 'rumah', amount: 186000 },
  { id: 'e10', date: '2026-11-12', desc: 'Ongkos ojek online', cat: 'transport', amount: 210000 },
  { id: 'e11', date: '2026-11-14', desc: 'Les piano anak', cat: 'pendidikan', amount: 600000 },
  { id: 'e12', date: '2026-11-15', desc: 'Berobat klinik dan obat', cat: 'kesehatan', amount: 275000 },
  { id: 'e13', date: '2026-11-16', desc: 'Belanja mingguan Pasar Minggu', cat: 'makan', amount: 540000 },
  { id: 'e14', date: '2026-11-18', desc: 'Pulsa dan internet rumah', cat: 'rumah', amount: 325000 },
  { id: 'e15', date: '2026-11-19', desc: 'Nonton bioskop', cat: 'hiburan', amount: 185000 },
  { id: 'e16', date: '2026-11-20', desc: 'Servis motor berkala', cat: 'transport', amount: 340000 },
  { id: 'e17', date: '2026-11-21', desc: 'Belanja mingguan Pasar Minggu', cat: 'makan', amount: 610000 },
  { id: 'e18', date: '2026-11-22', desc: 'Buku dan alat tulis', cat: 'pendidikan', amount: 145000 },
  { id: 'e19', date: '2026-11-23', desc: 'Langganan streaming film', cat: 'hiburan', amount: 54000 },
  { id: 'e20', date: '2026-11-24', desc: 'Belanja mingguan Pasar Minggu', cat: 'makan', amount: 590000 },
  { id: 'e21', date: '2026-11-25', desc: 'Vitamin dan susu anak', cat: 'kesehatan', amount: 210000 },
];

export const GOALS = [
  { id: 'g1', name: 'Dana Darurat', note: '6x pengeluaran bulanan, di rekening terpisah', target: 12000000, saved: 7450000 },
  { id: 'g2', name: 'Liburan Keluarga ke Yogyakarta', note: 'Tiket, hotel 3 malam, dan jajan', target: 5000000, saved: 2150000 },
  { id: 'g3', name: 'DP Motor Baru', note: 'Ganti motor lama yang sering mogok', target: 8000000, saved: 3600000 },
];

// Pemasukan dan pengeluaran Juni–November 2026, untuk grafik laporan.
export const MONTHLY = [
  { month: 'Jun', income: 13850000, expense: 11420000 },
  { month: 'Jul', income: 14020000, expense: 10980000 },
  { month: 'Agu', income: 13640000, expense: 11050000 },
  { month: 'Sep', income: 14210000, expense: 10540000 },
  { month: 'Okt', income: 14050000, expense: 10910000 },
  { month: 'Nov', income: 14136000, expense: 10652000 },
];

export const SAVED_THIS_MONTH = 2400000;

// Harga acuan untuk halaman Panduan (BPS, November 2025; PLN 2025).
export const BENCHMARKS = [
  { item: 'Beras medium', price: 'Rp 13.500 / kg', source: 'BPS, Nov 2025' },
  { item: 'Telur ayam ras', price: 'Rp 28.000 / kg', source: 'BPS, Nov 2025' },
  { item: 'Minyak goreng curah', price: 'Rp 18.500 / liter', source: 'BPS, Nov 2025' },
  { item: 'Daging ayam ras', price: 'Rp 36.000 / kg', source: 'BPS, Nov 2025' },
  { item: 'Listrik 1.300 VA', price: 'Rp 1.444,70 / kWh', source: 'PLN, 2025' },
  { item: 'Pertalite', price: 'Rp 10.000 / liter', source: 'Pertamina, 2025' },
  { item: 'UMP DKI Jakarta 2025', price: 'Rp 5.396.761 / bulan', source: 'Pergub DKI 46/2024' },
];
