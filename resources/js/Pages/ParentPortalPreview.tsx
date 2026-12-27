import { Head, Link } from '@inertiajs/react';
import { ArrowUpRight, Bell, BookOpen, CalendarDays, CheckCircle2, ChevronRight, ClipboardList, FileText, GraduationCap, HeartHandshake, Menu, MessageCircle, ShieldCheck, Users, X } from 'lucide-react';
import { useState } from 'react';
import ThemeToggle from '../Components/ThemeToggle';
import Card from '../Components/ui/Card';
import Badge from '../Components/ui/Badge';

const summaries = [
  { label: 'Kehadiran', value: '—', note: 'Rekap belum tersedia', icon: CheckCircle2, tone: 'green' },
  { label: 'Tugas berjalan', value: '—', note: 'Belum ada data tugas', icon: ClipboardList, tone: 'violet' },
  { label: 'Agenda mendatang', value: '—', note: 'Kalender belum terhubung', icon: CalendarDays, tone: 'cyan' },
  { label: 'Informasi akademik', value: '—', note: 'Belum ada pembaruan', icon: BookOpen, tone: 'amber' },
];
const menu = [
  { label: 'Ringkasan anak', icon: GraduationCap, href: '#ringkasan' },
  { label: 'Kehadiran', icon: CheckCircle2, href: '#kehadiran' },
  { label: 'Akademik & tugas', icon: BookOpen, href: '#akademik' },
  { label: 'Agenda sekolah', icon: CalendarDays, href: '#agenda' },
  { label: 'Komunikasi sekolah', icon: MessageCircle, href: '#komunikasi' },
];
const tones: Record<string, string> = {
  green: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300',
  violet: 'bg-violet-50 text-violet-600 dark:bg-violet-950/50 dark:text-violet-300',
  cyan: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/50 dark:text-cyan-300',
  amber: 'bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-300',
};
export default function ParentPortalPreview() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <>
    <Head title="Portal Orang Tua Preview" />
    <main className="min-h-screen bg-[#F7F9FC] text-slate-900 dark:bg-[#0B1220] dark:text-slate-100">
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-100 bg-white px-5 py-6 transition-transform dark:border-slate-800 dark:bg-slate-900 lg:translate-x-0 ${menuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between gap-2">
          <Link href="/" className="flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"><span className="brand-mark flex h-11 w-11 items-center justify-center rounded-2xl font-black text-white">34</span><span><b className="block text-xs font-extrabold">SMAN 34 JAKARTA</b><small className="text-[10px] font-semibold text-slate-400">FAMILY PORTAL</small></span></Link>
          <button type="button" onClick={() => setMenuOpen(false)} aria-label="Tutup menu" className="rounded-lg p-2 text-slate-400 lg:hidden"><X size={18}/></button>
        </div>
        <p className="mb-3 mt-10 px-3 text-[10px] font-extrabold uppercase tracking-[.18em] text-slate-400">Pendampingan belajar</p>
        <nav aria-label="Navigasi portal orang tua" className="space-y-1">{menu.map(({label,icon:Icon,href},i)=><a key={label} href={href} onClick={()=>setMenuOpen(false)} aria-current={i===0?'page':undefined} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${i===0?'bg-blue-600 text-white shadow-lg shadow-blue-600/20':'text-slate-500 hover:bg-blue-50 hover:text-blue-700 dark:text-slate-300 dark:hover:bg-slate-800'}`}><Icon size={18}/>{label}</a>)}</nav>
        <div className="mt-auto rounded-2xl bg-gradient-to-br from-blue-600 via-violet-600 to-cyan-500 p-4 text-white"><HeartHandshake size={21}/><p className="mt-3 text-sm font-extrabold">Kolaborasi keluarga & sekolah</p><p className="mt-1 text-xs leading-5 text-blue-50">Mendukung perkembangan siswa melalui komunikasi yang positif.</p></div>
      </aside>
      {menuOpen && <button type="button" aria-label="Tutup navigasi" onClick={()=>setMenuOpen(false)} className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden"/>}
      <section className="min-h-screen lg:pl-64">
        <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-slate-100 bg-white/90 px-4 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/90 sm:px-7">
          <div className="flex items-center gap-3"><button type="button" onClick={()=>setMenuOpen(true)} aria-label="Buka navigasi" aria-expanded={menuOpen} className="rounded-xl border border-slate-200 p-2 text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700 dark:text-slate-200 lg:hidden"><Menu size={19}/></button><div><p className="text-sm font-extrabold">Portal Orang Tua</p><p className="text-[10px] text-slate-400">Informasi dan kolaborasi keluarga</p></div></div>
          <div className="flex items-center gap-2 sm:gap-4"><ThemeToggle/><button type="button" aria-label="Notifikasi preview" className="relative rounded-xl p-2.5 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"><Bell size={19}/></button><div className="flex items-center gap-2 border-l border-slate-100 pl-3 dark:border-slate-700"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 text-xs font-black text-white">OT</span><span className="hidden sm:block"><b className="block text-xs">Orang Tua Demo</b><small className="text-[10px] text-slate-400">Akun ilustrasi</small></span></div></div>
        </header>
        <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-7 sm:py-8">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"><div><p className="text-xs font-bold text-blue-600 dark:text-blue-400">FAMILY & SCHOOL CONNECTION</p><h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">Selamat datang, Orang Tua <span>👋</span></h1><p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Pantau informasi sekolah dan dukung perjalanan belajar putra-putri Anda.</p></div><Badge tone="amber">PREVIEW · DATA ILUSTRASI</Badge></div>
          <section id="ringkasan" className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-violet-600 to-cyan-500 p-6 text-white shadow-xl shadow-blue-600/15 sm:p-8"><div className="absolute -right-12 -top-20 h-64 w-64 rounded-full border-[32px] border-white/10"/><div className="relative max-w-2xl"><span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-[10px] font-bold"><Users size={14}/> RUANG KELUARGA</span><h2 className="mt-5 text-2xl font-extrabold sm:text-3xl">Terhubung, peduli, dan tumbuh bersama.</h2><p className="mt-3 max-w-xl text-xs leading-6 text-blue-50 sm:text-sm">Satu ruang untuk melihat ringkasan akademik, agenda sekolah, serta kanal komunikasi keluarga dan sekolah.</p><a href="#akademik" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-extrabold text-blue-700">Lihat ringkasan <ArrowUpRight size={15}/></a></div></section>
          <section className="mt-6 grid grid-cols-2 gap-3 xl:grid-cols-4 xl:gap-5" aria-label="Ringkasan informasi siswa">{summaries.map(({label,value,note,icon:Icon,tone})=><Card key={label} padding="md"><span className={`flex h-10 w-10 items-center justify-center rounded-xl ${tones[tone]}`}><Icon size={19}/></span><p className="mt-4 text-[11px] font-semibold text-slate-500 dark:text-slate-400">{label}</p><p className="mt-1 text-2xl font-extrabold">{value}</p><p className="mt-2 text-[10px] text-slate-400">{note}</p></Card>)}</section>
          <div className="mt-5 grid gap-5 xl:grid-cols-[1.2fr_.8fr]">
            <Card padding="lg" id="kehadiran"><div className="flex items-center justify-between gap-2"><div><h2 className="text-sm font-extrabold">Ringkasan kehadiran</h2><p className="mt-1 text-xs text-slate-400">Contoh area rekap kehadiran siswa</p></div><Badge tone="neutral">Belum terhubung</Badge></div><div className="mt-5 rounded-2xl bg-slate-50 p-5 text-center dark:bg-slate-800"><ShieldCheck size={28} className="mx-auto text-blue-500"/><p className="mt-3 text-sm font-bold">Data kehadiran belum tersedia</p><p className="mt-1 text-xs leading-5 text-slate-400">Rekap hanya akan ditampilkan setelah autentikasi dan sumber data sekolah resmi diaktifkan.</p></div></Card>
            <Card padding="lg" id="agenda"><div className="flex items-center justify-between"><h2 className="text-sm font-extrabold">Agenda sekolah</h2><CalendarDays size={18} className="text-blue-600 dark:text-blue-400"/></div><p className="mt-1 text-xs text-slate-400">Informasi kegiatan untuk keluarga</p><div className="mt-5 flex items-start gap-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-800"><CalendarDays size={18} className="mt-0.5 text-violet-500"/><div><p className="text-xs font-bold">Belum ada agenda terpublikasi</p><p className="mt-1 text-[10px] leading-5 text-slate-400">Agenda resmi akan muncul di bagian ini setelah tersedia.</p></div></div></Card>
          </div>
          <div className="mt-5 grid gap-5 xl:grid-cols-2">
            <Card padding="lg" id="akademik"><div className="flex items-center justify-between"><h2 className="text-sm font-extrabold">Informasi akademik</h2><BookOpen size={18} className="text-violet-500"/></div><div className="mt-4 flex items-start gap-3 rounded-xl border border-dashed border-slate-200 p-4 dark:border-slate-700"><FileText size={19} className="text-slate-400"/><div><p className="text-xs font-bold">Belum ada informasi akademik</p><p className="mt-1 text-[10px] text-slate-400">Pengumuman, laporan, dan informasi belajar akan ditampilkan di sini.</p></div></div></Card>
            <Card padding="lg" id="komunikasi"><div className="flex items-center justify-between"><h2 className="text-sm font-extrabold">Komunikasi dengan sekolah</h2><MessageCircle size={18} className="text-cyan-600"/></div><p className="mt-2 text-xs leading-5 text-slate-400">Kanal komunikasi resmi akan tersedia setelah kebijakan akses dan verifikasi akun ditetapkan.</p><div className="mt-4 flex items-center justify-between rounded-xl bg-blue-50 p-4 dark:bg-blue-950/40"><div><p className="text-xs font-bold text-blue-800 dark:text-blue-200">Pusat bantuan keluarga</p><p className="mt-1 text-[10px] text-blue-600 dark:text-blue-300">Fitur preview · belum aktif</p></div><ChevronRight size={18} className="text-blue-500"/></div></Card>
          </div>
          <footer className="pb-8 pt-7 text-center text-[10px] text-slate-400">SMAN 34 Jakarta · Parent Portal UI Preview · Bukan sistem operasional</footer>
        </div>
      </section>
      <nav aria-label="Navigasi cepat mobile" className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-4 border-t border-slate-100 bg-white/95 px-2 pb-[max(env(safe-area-inset-bottom),8px)] pt-2 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/95 lg:hidden">{[{label:'Ringkasan',icon:GraduationCap,href:'#ringkasan'},{label:'Kehadiran',icon:CheckCircle2,href:'#kehadiran'},{label:'Akademik',icon:BookOpen,href:'#akademik'},{label:'Agenda',icon:CalendarDays,href:'#agenda'}].map(({label,icon:Icon,href})=><a key={label} href={href} onClick={()=>setMenuOpen(false)} className="flex flex-col items-center gap-1 rounded-lg py-1 text-[9px] font-bold text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-slate-300"><Icon size={18}/>{label}</a>)}</nav>
    </main>
  </>;
}
