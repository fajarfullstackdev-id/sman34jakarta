import { Head, Link } from '@inertiajs/react';
import {
  ArrowUpRight, Bell, BookOpen, CalendarDays, CheckCircle2, ChevronRight,
  Clock3, FileText, GraduationCap, Home, Menu, MessageCircle, NotebookPen,
  Search, Settings2, ShieldCheck, Sparkles, Users, X
} from 'lucide-react';
import { useState } from 'react';
import ThemeToggle from '../Components/ThemeToggle';
import Card from '../Components/ui/Card';
import Badge from '../Components/ui/Badge';

const quickLinks = [
  { label: 'Materi belajar', detail: 'Akses bahan pembelajaran', icon: BookOpen, tone: 'blue' },
  { label: 'Tugas sekolah', detail: 'Daftar tugas dan pengumpulan', icon: NotebookPen, tone: 'violet' },
  { label: 'Jadwal pelajaran', detail: 'Lihat jadwal kelas', icon: CalendarDays, tone: 'cyan' },
  { label: 'Informasi akademik', detail: 'Pengumuman dan kalender', icon: FileText, tone: 'amber' },
];
const lessons = [
  { time: '07.00 – 08.30', subject: 'Matematika', room: 'Ruang kelas', color: 'blue' },
  { time: '08.45 – 10.15', subject: 'Bahasa Indonesia', room: 'Ruang kelas', color: 'violet' },
  { time: '10.30 – 12.00', subject: 'Biologi', room: 'Laboratorium', color: 'mint' },
];
const tone: Record<string, string> = {
  blue: 'bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-300',
  violet: 'bg-violet-50 text-violet-600 dark:bg-violet-950/50 dark:text-violet-300',
  cyan: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/50 dark:text-cyan-300',
  amber: 'bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-300',
  mint: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300',
};

export default function SchoolPortalPreview() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <>
    <Head title="Portal Siswa Preview" />
    <main className="min-h-screen bg-[#F7F9FC] text-slate-900 dark:bg-[#0B1220]">
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col border-r border-slate-100 bg-white px-5 py-6 transition-transform dark:border-slate-800 dark:bg-slate-900 lg:translate-x-0 ${menuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="brand-mark flex h-11 w-11 items-center justify-center rounded-2xl text-sm font-black text-white">34</span>
            <span><b className="block text-xs font-extrabold tracking-wide">SMAN 34 JAKARTA</b><small className="text-[10px] font-semibold text-slate-400">STUDENT PORTAL</small></span>
          </Link>
          <button onClick={() => setMenuOpen(false)} aria-label="Tutup menu" className="rounded-lg p-2 text-slate-400 lg:hidden"><X size={18}/></button>
        </div>
        <p className="mb-3 mt-10 px-3 text-[10px] font-extrabold uppercase tracking-[.18em] text-slate-400">Menu utama</p>
        <nav aria-label="Navigasi portal siswa" className="space-y-1">
          {[
            { label: 'Beranda', icon: Home, active: true },
            { label: 'Pembelajaran', icon: BookOpen },
            { label: 'Jadwal pelajaran', icon: CalendarDays },
            { label: 'Tugas & penilaian', icon: NotebookPen },
            { label: 'Kehadiran', icon: CheckCircle2 },
            { label: 'Pesan sekolah', icon: MessageCircle },
          ].map(({ label, icon: Icon, active }) => <a key={label} href="#portal-content" className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${active ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-500 hover:bg-blue-50 hover:text-blue-700 dark:text-slate-300 dark:hover:bg-slate-800'}`}><Icon size={18}/>{label}</a>)}
        </nav>
        <div className="mt-auto rounded-2xl bg-gradient-to-br from-blue-600 via-violet-600 to-cyan-500 p-4 text-white">
          <Sparkles size={20}/>
          <p className="mt-3 text-sm font-extrabold">Semangat belajar!</p>
          <p className="mt-1 text-xs leading-5 text-blue-50">Ruang digital untuk mendukung perjalanan belajarmu.</p>
        </div>
        <div className="mt-4 flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-400"><Settings2 size={16}/> Pengaturan akun</div>
      </aside>
      {menuOpen && <button aria-label="Tutup navigasi" onClick={() => setMenuOpen(false)} className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden"/>}
      <section className="min-h-screen lg:pl-[260px]">
        <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-slate-100 bg-white/90 px-4 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/90 sm:px-7">
          <div className="flex items-center gap-3">
            <button onClick={() => setMenuOpen(true)} aria-label="Buka navigasi" className="rounded-xl border border-slate-200 p-2 text-slate-600 dark:border-slate-700 dark:text-slate-200 lg:hidden"><Menu size={19}/></button>
            <div><p className="text-sm font-extrabold">Portal Siswa</p><p className="text-[10px] font-medium text-slate-400">Ruang belajar digital SMAN 34 Jakarta</p></div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <label className="hidden h-10 w-52 items-center gap-2 rounded-xl bg-slate-50 px-3 text-slate-400 dark:bg-slate-800 md:flex"><Search size={15}/><span className="text-xs">Cari informasi...</span></label>
            <ThemeToggle/>
            <button aria-label="Notifikasi" className="relative rounded-xl p-2.5 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"><Bell size={19}/><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900"/></button>
            <div className="flex items-center gap-2 border-l border-slate-100 pl-3 dark:border-slate-700"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 text-xs font-black text-white">SD</span><span className="hidden sm:block"><b className="block text-xs">Siswa Demo</b><small className="text-[10px] text-slate-400">Akun ilustrasi</small></span></div>
          </div>
        </header>
        <div id="portal-content" className="mx-auto max-w-[1440px] px-4 py-6 sm:px-7 sm:py-8">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div><p className="text-xs font-bold text-blue-600">STUDENT LEARNING SPACE</p><h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">Halo, Siswa! <span>👋</span></h1><p className="mt-2 text-xs text-slate-500">Selamat datang kembali di ruang belajar digitalmu.</p></div>
            <Badge tone="warning">PREVIEW · DATA ILUSTRASI</Badge>
          </div>
          <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-violet-600 to-cyan-500 p-6 text-white shadow-xl shadow-blue-600/15 sm:p-8">
              <div className="absolute -right-10 -top-16 h-56 w-56 rounded-full border-[28px] border-white/10"/><div className="absolute bottom-[-90px] right-24 h-56 w-56 rounded-full bg-cyan-300/15 blur-2xl"/>
              <div className="relative max-w-xl"><span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-[10px] font-bold text-white"><GraduationCap size={14}/> TUMBUH · BELAJAR · BERPRESTASI</span><h2 className="mt-5 text-2xl font-extrabold leading-tight sm:text-3xl">Setiap hari adalah kesempatan untuk berkembang.</h2><p className="mt-3 max-w-md text-xs leading-6 text-blue-50 sm:text-sm">Temukan materi, pantau agenda, dan tetap terhubung dengan kegiatan sekolah dari satu tempat.</p><a href="#akses-cepat" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-extrabold text-blue-700 shadow-lg transition hover:-translate-y-0.5">Jelajahi portal <ArrowUpRight size={15}/></a></div>
            </section>
            <Card padding="lg" className="flex flex-col justify-between">
              <div className="flex items-start justify-between"><div><p className="text-xs font-bold text-slate-500">STATUS AKADEMIK</p><h2 className="mt-2 text-lg font-extrabold">Ringkasan belajar</h2><p className="mt-1 text-xs text-slate-400">Informasi akun akan tampil setelah login aktif.</p></div><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-50 text-violet-600 dark:bg-violet-950/50 dark:text-violet-300"><GraduationCap size={21}/></span></div>
              <div className="mt-6 grid grid-cols-2 gap-3"><div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800"><p className="text-[10px] font-semibold text-slate-400">Kehadiran</p><p className="mt-1 text-2xl font-extrabold">—</p><p className="text-[10px] text-slate-400">Belum terhubung</p></div><div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800"><p className="text-[10px] font-semibold text-slate-400">Tugas aktif</p><p className="mt-1 text-2xl font-extrabold">—</p><p className="text-[10px] text-slate-400">Belum terhubung</p></div></div>
            </Card>
          </div>
          <section id="akses-cepat" className="mt-7"><div className="mb-4 flex items-end justify-between"><div><h2 className="text-base font-extrabold">Akses cepat</h2><p className="mt-1 text-xs text-slate-400">Fitur yang sering digunakan siswa</p></div><span className="text-[10px] font-semibold text-slate-400">4 layanan</span></div><div className="grid grid-cols-2 gap-3 xl:grid-cols-4">{quickLinks.map(({label,detail,icon:Icon,tone:t})=><a key={label} href="#jadwal" className="group rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 sm:p-5"><span className={`flex h-11 w-11 items-center justify-center rounded-xl ${tone[t]}`}><Icon size={20}/></span><p className="mt-4 text-xs font-extrabold sm:text-sm">{label}</p><p className="mt-1 text-[10px] leading-5 text-slate-400">{detail}</p><ChevronRight size={16} className="mt-3 text-slate-300 transition group-hover:translate-x-1 group-hover:text-blue-600"/></a>)}</div></section>
          <div className="mt-7 grid gap-5 xl:grid-cols-[1.25fr_.75fr]">
            <Card padding="lg" id="jadwal"><div className="flex items-center justify-between"><div><h2 className="text-base font-extrabold">Jadwal hari ini</h2><p className="mt-1 text-xs text-slate-400">Contoh tampilan jadwal pembelajaran</p></div><span className="rounded-full bg-blue-50 px-3 py-1.5 text-[10px] font-bold text-blue-600 dark:bg-blue-950/50 dark:text-blue-300">ILUSTRASI</span></div><div className="mt-5 space-y-3">{lessons.map(({time,subject,room,color},i)=><div key={subject} className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3 dark:bg-slate-800 sm:p-4"><span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tone[color]}`}><BookOpen size={18}/></span><div className="min-w-0 flex-1"><p className="text-xs font-extrabold">{subject}</p><p className="mt-1 text-[10px] text-slate-400">{room} · Jadwal contoh</p></div><span className="hidden items-center gap-1 text-[10px] font-semibold text-slate-500 sm:flex"><Clock3 size={13}/>{time}</span><span className="text-[10px] font-bold text-slate-500 sm:hidden">{time.split(' ')[0]}</span></div>)}</div></Card>
            <Card padding="lg"><div className="flex items-center justify-between"><div><h2 className="text-base font-extrabold">Informasi sekolah</h2><p className="mt-1 text-xs text-slate-400">Pusat pengumuman dan kabar terbaru</p></div><Bell size={18} className="text-blue-600"/></div><div className="mt-5 rounded-2xl border border-dashed border-slate-200 p-5 text-center dark:border-slate-700"><span className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-300"><FileText size={20}/></span><p className="mt-3 text-xs font-extrabold">Belum ada pengumuman</p><p className="mt-1 text-[10px] leading-5 text-slate-400">Informasi resmi akan muncul di area ini setelah konten sekolah tersedia.</p></div><a href="/" className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-xs font-bold text-slate-600 transition hover:bg-blue-50 hover:text-blue-700 dark:bg-slate-800 dark:text-slate-300"><span className="flex items-center gap-2"><ShieldCheck size={15}/> Situs publik sekolah</span><ArrowUpRight size={15}/></a></Card>
          </div>
          <footer className="pb-20 pt-8 text-center text-[10px] text-slate-400">SMAN 34 Jakarta · Student Portal UI Preview · Data dan jadwal hanya ilustrasi</footer>
        </div>
      </section>
      <nav aria-label="Navigasi bawah portal siswa" className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-4 border-t border-slate-100 bg-white/95 px-2 pb-[max(env(safe-area-inset-bottom),8px)] pt-2 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/95 lg:hidden">{[{label:'Beranda',icon:Home},{label:'Belajar',icon:BookOpen},{label:'Jadwal',icon:CalendarDays},{label:'Pesan',icon:MessageCircle}].map(({label,icon:Icon},i)=><a key={label} href="#portal-content" className={`flex flex-col items-center gap-1 py-1 text-[9px] font-bold ${i===0?'text-blue-600':'text-slate-400'}`}><Icon size={18}/>{label}</a>)}</nav>
    </main>
  </>;
}
