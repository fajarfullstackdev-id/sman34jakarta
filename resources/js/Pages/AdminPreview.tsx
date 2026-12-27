import { Head, Link } from '@inertiajs/react';
import {
  Activity, ArrowUpRight, Bell, BookOpen, CalendarDays, ChevronDown,
  FileText, GraduationCap, Image, LayoutDashboard, Menu, MoreHorizontal,
  Search, Settings, ShieldCheck, Users, X,
} from 'lucide-react';
import { useState } from 'react';
import ThemeToggle from '../Components/ThemeToggle';
import Badge from '../Components/ui/Badge';
import Card from '../Components/ui/Card';

const metrics = [
  { label: 'Total Siswa', value: '—', note: 'Data belum terhubung', icon: GraduationCap, tone: 'blue' },
  { label: 'Guru & Staff', value: '—', note: 'Data belum terhubung', icon: Users, tone: 'violet' },
  { label: 'Berita Terbit', value: '—', note: 'Belum ada data publikasi', icon: FileText, tone: 'rose' },
  { label: 'Agenda Aktif', value: '—', note: 'Belum ada data agenda', icon: CalendarDays, tone: 'green' },
] as const;

const activities = [
  { icon: FileText, title: 'Konten berita', detail: 'Aktivitas konten akan tampil di sini', status: 'Menunggu data', tone: 'blue' },
  { icon: CalendarDays, title: 'Agenda sekolah', detail: 'Jadwal kegiatan sekolah', status: 'Belum tersedia', tone: 'amber' },
  { icon: Users, title: 'Data komunitas', detail: 'Pembaruan data pengguna', status: 'Belum tersedia', tone: 'violet' },
  { icon: Image, title: 'Galeri sekolah', detail: 'Media dan dokumentasi kegiatan', status: 'Belum tersedia', tone: 'green' },
] as const;

const tone: Record<string, string> = {
  blue: 'bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-300',
  violet: 'bg-violet-50 text-violet-600 dark:bg-violet-950/50 dark:text-violet-300',
  rose: 'bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-300',
  green: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300',
  amber: 'bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-300',
};

const navigation = [
  { label: 'Dashboard', href: '#dashboard', icon: LayoutDashboard },
  { label: 'Konten Website', href: '#konten', icon: FileText },
  { label: 'Berita & Kegiatan', href: '#aktivitas', icon: BookOpen },
  { label: 'Kalender', href: '#kalender', icon: CalendarDays },
  { label: 'Galeri', href: '#aktivitas', icon: Image },
];

export default function AdminPreview() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <Head title="Admin Dashboard Preview" />
      <main className="min-h-screen bg-[#F7F9FC] text-slate-900 dark:bg-[#0B1220] dark:text-slate-100">
        <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-100 bg-white px-5 py-6 transition-transform duration-200 dark:border-slate-800 dark:bg-slate-900 lg:translate-x-0 ${menuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="flex items-center justify-between gap-3">
            <Link href="/" className="flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
              <span className="brand-mark flex h-11 w-11 items-center justify-center rounded-2xl font-black text-white">34</span>
              <span><b className="block text-sm font-extrabold dark:text-slate-100">SMAN 34 JAKARTA</b><small className="text-[10px] font-semibold text-slate-400">ADMIN WORKSPACE</small></span>
            </Link>
            <button type="button" onClick={() => setMenuOpen(false)} aria-label="Tutup menu" className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:hover:bg-slate-800 lg:hidden"><X size={18} /></button>
          </div>

          <p className="mb-3 mt-10 px-3 text-[10px] font-extrabold uppercase tracking-[.18em] text-slate-400">Workspace</p>
          <nav aria-label="Navigasi workspace" className="space-y-1">
            {navigation.map(({ label, href, icon: Icon }, index) => (
              <a key={label} href={href} onClick={() => setMenuOpen(false)} aria-current={index === 0 ? 'page' : undefined}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${index === 0 ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-600 hover:bg-blue-50 hover:text-blue-700 dark:text-slate-300 dark:hover:bg-slate-800'}`}>
                <Icon size={18} />{label}
              </a>
            ))}
          </nav>

          <p className="mb-3 mt-8 px-3 text-[10px] font-extrabold uppercase tracking-[.18em] text-slate-400">Administrasi</p>
          <nav aria-label="Navigasi administrasi" className="space-y-1">
            {[
              { label: 'Pengguna & Peran', icon: Users },
              { label: 'Persetujuan', icon: ShieldCheck },
              { label: 'Pengaturan', icon: Settings },
            ].map(({ label, icon: Icon }) => (
              <a key={label} href="#workflow" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-600 transition hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-slate-300 dark:hover:bg-slate-800">
                <Icon size={18} />{label}
              </a>
            ))}
          </nav>

          <div className="mt-auto rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 p-4 text-white">
            <Activity size={20} />
            <p className="mt-3 text-sm font-extrabold">Workspace Preview</p>
            <p className="mt-1 text-xs leading-5 text-blue-100">Dashboard visual menggunakan data ilustrasi. Integrasi data belum aktif.</p>
          </div>
        </aside>

        {menuOpen && <button type="button" aria-label="Tutup navigasi" onClick={() => setMenuOpen(false)} className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden" />}

        <section className="min-h-screen lg:pl-64">
          <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-slate-100 bg-white/90 px-4 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/90 sm:px-7">
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setMenuOpen(true)} aria-label="Buka navigasi" aria-expanded={menuOpen} aria-controls="admin-sidebar" className="rounded-xl border border-slate-200 p-2 text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700 dark:text-slate-200 lg:hidden"><Menu size={19} /></button>
              <div className="hidden h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-300 sm:flex"><LayoutDashboard size={19} /></div>
              <div><p className="text-sm font-extrabold dark:text-slate-100">Dashboard Sekolah</p><p className="text-[10px] font-medium text-slate-400">SMAN 34 Jakarta · Preview UI</p></div>
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
              <ThemeToggle />
              <label className="hidden h-10 w-56 items-center gap-2 rounded-xl bg-slate-50 px-3 text-slate-400 dark:bg-slate-800 md:flex">
                <Search size={16} /><span className="text-xs">Pencarian (preview)</span>
              </label>
              <button type="button" aria-label="Notifikasi (preview)" className="relative rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-slate-300 dark:hover:bg-slate-800">
                <Bell size={19} /><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900" />
              </button>
              <div className="flex items-center gap-2 border-l border-slate-100 pl-3 dark:border-slate-700">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 text-xs font-black text-white">AD</span>
                <span className="hidden sm:block"><b className="block text-xs dark:text-slate-100">Administrator</b><small className="text-[10px] text-slate-400">Akun ilustrasi</small></span>
                <ChevronDown size={14} className="hidden text-slate-400 sm:block" />
              </div>
            </div>
          </header>

          <div id="dashboard" className="mx-auto max-w-[1500px] px-4 py-6 sm:px-7 sm:py-8">
            <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div><p className="text-xs font-bold text-blue-600 dark:text-blue-400">RINGKASAN SEKOLAH</p><h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">Selamat datang, Administrator <span>👋</span></h1><p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Ikhtisar workspace pengelolaan sekolah.</p></div>
              <Badge tone="amber">PREVIEW · DATA ILUSTRASI / KOSONG</Badge>
            </div>

            <section aria-label="Metrik ringkasan" className="grid grid-cols-2 gap-3 xl:grid-cols-4 xl:gap-5">
              {metrics.map(({ label, value, note, icon: Icon, tone: color }) => (
                <Card key={label} padding="md" className="min-w-0 sm:p-5">
                  <div className="flex items-center justify-between"><span className={`flex h-10 w-10 items-center justify-center rounded-xl ${tone[color]}`}><Icon size={19} /></span><MoreHorizontal size={18} className="text-slate-300" /></div>
                  <p className="mt-4 text-[11px] font-semibold text-slate-500 dark:text-slate-400">{label}</p>
                  <p className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">{value}</p>
                  <p className="mt-2 text-[10px] font-medium text-slate-400">{note}</p>
                </Card>
              ))}
            </section>

            <div className="mt-5 grid gap-5 xl:grid-cols-[1.45fr_1fr]">
              <Card padding="lg">
                <div className="flex items-start justify-between gap-3"><div><h2 className="text-sm font-extrabold dark:text-slate-100">Aktivitas Portal Sekolah</h2><p className="mt-1 text-xs text-slate-400">Grafik ilustrasi · menunggu integrasi analytics</p></div><Badge tone="neutral">Ilustrasi</Badge></div>
                <div role="img" aria-label="Grafik batang ilustratif aktivitas portal, bukan data aktual" className="mt-7 flex h-48 items-end gap-2 border-b border-l border-slate-100 px-3 pb-2 dark:border-slate-700 sm:h-56 sm:gap-4">
                  {[28, 42, 35, 58, 48, 68, 55, 76, 64, 85, 72, 91].map((height, index) => <div key={index} className="flex h-full flex-1 items-end"><div style={{ height: `${height}%` }} className={`w-full rounded-t-md opacity-90 ${index % 3 === 0 ? 'bg-violet-300' : index % 3 === 1 ? 'bg-blue-500' : 'bg-cyan-300'}`} /></div>)}
                </div>
                <div className="mt-4 flex flex-wrap gap-4 text-[10px] font-semibold text-slate-500 dark:text-slate-400"><span><i className="mr-2 inline-block h-2 w-2 rounded-full bg-blue-500" />Kunjungan Website</span><span><i className="mr-2 inline-block h-2 w-2 rounded-full bg-violet-300" />Portal Internal</span></div>
              </Card>

              <Card padding="lg" id="workflow">
                <h2 className="text-sm font-extrabold dark:text-slate-100">Workflow Persetujuan Konten</h2><p className="mt-1 text-xs text-slate-400">Alur editorial yang direncanakan</p>
                <ol className="mt-6 space-y-4">
                  {[
                    { number: '01', title: 'Draft', description: 'Konten dibuat oleh admin', status: 'Draft' },
                    { number: '02', title: 'Review Editor', description: 'Pemeriksaan dan perbaikan', status: 'Review' },
                    { number: '03', title: 'Persetujuan Kepala Sekolah', description: 'Menunggu persetujuan final', status: 'Approval' },
                    { number: '04', title: 'Published', description: 'Tayang setelah disetujui', status: 'Publish' },
                  ].map((step, index) => (
                    <li key={step.number} className="flex items-center gap-3">
                      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold ${index === 0 ? 'bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-300' : index === 1 ? 'bg-violet-50 text-violet-600 dark:bg-violet-950/60 dark:text-violet-300' : 'bg-slate-100 text-slate-400 dark:bg-slate-800'}`}>{step.number}</span>
                      <div className="min-w-0 flex-1"><p className="text-xs font-extrabold dark:text-slate-100">{step.title}</p><p className="mt-0.5 text-[10px] text-slate-400">{step.description}</p></div>
                      <Badge tone="neutral">{step.status}</Badge>
                    </li>
                  ))}
                </ol>
              </Card>
            </div>

            <div className="mt-5 grid gap-5 xl:grid-cols-[1.3fr_0.7fr]">
              <Card padding="lg" id="aktivitas">
                <div className="flex items-center justify-between gap-3"><div><h2 className="text-sm font-extrabold dark:text-slate-100">Aktivitas Terbaru</h2><p className="mt-1 text-xs text-slate-400">Ringkasan aktivitas workspace</p></div><span className="text-[10px] font-semibold text-slate-400">Belum ada aktivitas aktual</span></div>
                <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
                  {activities.map(({ icon: Icon, title, detail, status, tone: color }) => (
                    <div key={title} className="flex items-center gap-3 py-3"><span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tone[color]}`}><Icon size={18} /></span><div className="min-w-0 flex-1"><p className="text-xs font-bold dark:text-slate-100">{title}</p><p className="mt-1 truncate text-[10px] text-slate-400">{detail}</p></div><Badge tone="neutral">{status}</Badge></div>
                  ))}
                </div>
              </Card>

              <Card padding="lg" id="kalender">
                <div className="flex items-center justify-between"><h2 className="text-sm font-extrabold dark:text-slate-100">Kalender Sekolah</h2><CalendarDays size={18} className="text-blue-600 dark:text-blue-400" /></div>
                <p className="mt-1 text-xs text-slate-400">Tanggal dan agenda resmi belum terhubung.</p>
                <div className="mt-5 grid grid-cols-7 gap-y-3 text-center text-[10px]">
                  {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map(day => <span key={day} className="font-bold text-slate-400">{day}</span>)}
                  {Array.from({ length: 35 }, (_, index) => <span key={index} className={`mx-auto flex h-7 w-7 items-center justify-center rounded-full ${index === 24 ? 'bg-blue-600 font-extrabold text-white' : 'text-slate-500 dark:text-slate-300'}`}>{index < 1 || index > 31 ? '' : index}</span>)}
                </div>
                <p className="mt-5 rounded-xl bg-blue-50 p-3 text-[10px] leading-5 text-blue-700 dark:bg-blue-950/50 dark:text-blue-200">Kalender akan menampilkan agenda resmi setelah sumber data sekolah dihubungkan.</p>
              </Card>
            </div>

            <div id="konten" className="mt-5 flex flex-col gap-3 rounded-2xl border border-dashed border-slate-200 bg-white/70 p-4 dark:border-slate-700 dark:bg-slate-900/50 sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <div><p className="text-xs font-extrabold dark:text-slate-100">Ruang pengelolaan konten</p><p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">Navigasi modul akan diaktifkan setelah tahap integrasi dan otorisasi.</p></div>
              <Badge tone="neutral">Belum aktif</Badge>
            </div>

            <footer className="pb-20 pt-7 text-center text-[10px] text-slate-400">SMAN 34 Jakarta · Admin Dashboard UI Preview · Bukan sistem operasional</footer>
          </div>
        </section>

        <nav aria-label="Navigasi cepat mobile" className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-4 border-t border-slate-100 bg-white/95 px-2 pb-[max(env(safe-area-inset-bottom),8px)] pt-2 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/95 lg:hidden">
          {[
            { label: 'Dashboard', icon: LayoutDashboard, href: '#dashboard' },
            { label: 'Konten', icon: FileText, href: '#konten' },
            { label: 'Aktivitas', icon: Activity, href: '#aktivitas' },
            { label: 'Kalender', icon: CalendarDays, href: '#kalender' },
          ].map(({ label, icon: Icon, href }, index) => <a key={label} href={href} onClick={() => setMenuOpen(false)} aria-current={index === 0 ? 'page' : undefined} className={`flex flex-col items-center gap-1 rounded-lg py-1 text-[9px] font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${index === 0 ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`}><Icon size={18} />{label}</a>)}
        </nav>
      </main>
    </>
  );
}
