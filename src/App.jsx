
import './App.css'

import { useState, useEffect } from 'react';

export default function App() {
  // 1. STATE MANAGEMENT & LOCAL STORAGE
  // Kita ambil data dari localStorage saat aplikasi pertama kali dimuat
  const [transactions, setTransactions] = useState(() => {
    const savedData = localStorage.getItem('finance-data');
    return savedData ? JSON.parse(savedData) : [];
  });

  // State untuk form input
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('income'); // Default: Pemasukan

  // Simpan ke localStorage setiap kali 'transactions' berubah
  useEffect(() => {
    localStorage.setItem('finance-data', JSON.stringify(transactions));
  }, [transactions]);

  // 2. MANIPULASI DATA (Menghitung Saldo Otomatis)
  // Menggunakan .filter() untuk memisahkan tipe, dan .reduce() untuk menjumlahkan
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const balance = totalIncome - totalExpense;

  // 3. FUNGSI (Functions)
  // Fungsi untuk menambah transaksi baru
  const handleAddTransaction = (e) => {
    e.preventDefault(); // Mencegah halaman refresh saat form di-submit

    // Validasi sederhana: jangan lanjut kalau form kosong
    if (!description || !amount) return;

    const newTransaction = {
      id: Date.now(), // Bikin ID unik pakai waktu saat ini
      description: description,
      amount: parseFloat(amount),
      type: type,
      date: new Date().toLocaleDateString('id-ID'), // Format tanggal lokal
    };

    // Masukkan data baru ke urutan paling atas dari array transactions yang lama
    setTransactions([newTransaction, ...transactions]);

    // Kosongkan form setelah berhasil
    setDescription('');
    setAmount('');
  };

  // Fungsi untuk menghapus transaksi
  const handleDelete = (id) => {
    const filteredTransactions = transactions.filter((t) => t.id !== id);
    setTransactions(filteredTransactions);
  };

  // Helper untuk format mata uang Rupiah
  const formatRupiah = (angka) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(angka);
  };

  // 4. UI STYLING DENGAN TAILWIND CSS
  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 font-sans text-slate-800">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            Finance<span className="text-blue-600">Dashboard</span>
          </h1>
          <p className="mt-2 text-slate-500">Pantau arus kas harianmu dengan mudah.</p>
        </header>

        {/* Dashboard Cards (Grid System) */}
        <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Card Saldo */}
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Total Saldo</h2>
            <p className={`mt-2 text-3xl font-bold ${balance >= 0 ? 'text-slate-800' : 'text-red-600'}`}>
              {formatRupiah(balance)}
            </p>
          </div>

          {/* Card Pemasukan */}
          <div className="rounded-2xl bg-blue-50 p-6 shadow-sm ring-1 ring-blue-100">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-blue-600">Pemasukan</h2>
            <p className="mt-2 text-2xl font-bold text-blue-700">{formatRupiah(totalIncome)}</p>
          </div>

          {/* Card Pengeluaran */}
          <div className="rounded-2xl bg-red-50 p-6 shadow-sm ring-1 ring-red-100">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-red-600">Pengeluaran</h2>
            <p className="mt-2 text-2xl font-bold text-red-700">{formatRupiah(totalExpense)}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Bagian Kiri: Form Input */}
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100 lg:col-span-1 h-fit">
            <h3 className="mb-4 text-lg font-bold">Tambah Transaksi</h3>
            <form onSubmit={handleAddTransaction} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-600">Keterangan</label>
                <input
                  type="text"
                  placeholder="Cth: Gaji bulanan, Beli kopi..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-600">Nominal (Rp)</label>
                <input
                  type="number"
                  placeholder="Cth: 50000"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-600">Jenis</label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setType('income')}
                    className={`rounded-lg px-4 py-2 font-medium transition-colors ${
                      type === 'income' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    Pemasukan
                  </button>
                  <button
                    type="button"
                    onClick={() => setType('expense')}
                    className={`rounded-lg px-4 py-2 font-medium transition-colors ${
                      type === 'expense' ? 'bg-red-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    Pengeluaran
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded-lg bg-slate-900 px-4 py-3 font-bold text-white transition-colors hover:bg-slate-800"
              >
                Simpan Transaksi
              </button>
            </form>
          </div>

          {/* Bagian Kanan: Daftar Transaksi */}
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100 lg:col-span-2">
            <h3 className="mb-4 text-lg font-bold">Riwayat Transaksi</h3>
            
            {transactions.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 py-12">
                <p className="text-slate-500">Belum ada transaksi bulan ini.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {transactions.map((t) => (
                  <div
                    key={t.id}
                    className="flex items-center justify-between rounded-xl border border-slate-100 p-4 transition-all hover:shadow-md"
                  >
                    <div>
                      <p className="font-semibold text-slate-800">{t.description}</p>
                      <p className="text-sm text-slate-500">{t.date}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className={`font-bold ${t.type === 'income' ? 'text-blue-600' : 'text-red-600'}`}>
                        {t.type === 'income' ? '+' : '-'}{formatRupiah(t.amount)}
                      </p>
                      <button
                        onClick={() => handleDelete(t.id)}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-red-100 hover:text-red-600 transition-colors"
                        title="Hapus"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
