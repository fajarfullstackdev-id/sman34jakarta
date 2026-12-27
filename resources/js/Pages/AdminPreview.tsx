import { Head, Link } from '@inertiajs/react';
import {
  Activity, ArrowUpRight, Bell, BookOpen, CalendarDays,
  ChevronDown, FileText, GraduationCap, Image,
  LayoutDashboard, Menu, MoreHorizontal, Search, Settings, ShieldCheck,
  Users, X
} from 'lucide-react';
import { useState } from 'react';
import ThemeToggle from '../Components/ThemeToggle';

const metrics = [
  { label: 'Total Siswa', value: '—', change: 'Data belum terhubung', icon: GraduationCap, tone: 'blue' },
  { label: 'Guru & Staff', value: '—', change: 'Data belum terhubung', icon: Users, tone: 'violet' },
  { label: 'Berita Terbit', value: '—', change: 'Belum ada data publikasi', icon: FileText, tone: 'coral' },
  { label: 'Agenda Aktif', value: '—', change: 'Belum ada data agenda', icon: CalendarDays, tone: 'mint' },
];
const activities = [
  { icon: FileText, title: 'Konten berita', detail: 'Aktivitas konten akan tampil di sini', status: 'Menunggu data', tone: 'blue' },
  { icon: CalendarDays, title: 'Agenda sekolah', detail: 'Jadwal kegiatan sekolah', status: 'Belum tersedia', tone: 'amber' },
  { icon: Users, title: 'Data komunitas', detail: 'Pembaruan data pengguna', status: 'Belum tersedia', tone: 'violet' },
  { icon: Image, title: 'Galeri sekolah', detail: 'Media dan dokumentasi kegiatan', status: 'Belum tersedia', tone: 'mint' },
];
const tone: Record<string,string> = {
 blue:'bg-blue-50 text-blue-600', violet:'bg-violet-50 text-violet-600',
 coral:'bg-rose-50 text-rose-500', mint:'bg-emerald-50 text-emerald-600',
 amber:'bg-amber-50 text-amber-600'
};

export default function AdminPreview() {
 const [menuOpen,setMenuOpen]=useState(false);
 return <>
  <Head title="Admin Dashboard Preview" />
  <main className="min-h-screen bg-[#F4F7FC] text-slate-900">
   <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-100 bg-white px-5 py-6 transition-transform lg:translate-x-0 ${menuOpen?'translate-x-0':'-translate-x-full'}`}>
    <div className="flex items-center justify-between gap-3">
     <Link href="/" className="flex items-center gap-3"><span className="brand-mark flex h-11 w-11 items-center justify-center rounded-2xl font-black text-white">34</span><span><b className="block text-sm font-extrabold">SMAN 34 JAKARTA</b><small className="text-[10px] font-semibold text-slate-400">ADMIN WORKSPACE</small></span></Link>
     <button onClick={()=>setMenuOpen(false)} className="rounded-lg p-2 text-slate-400 lg:hidden"><X size={18}/></button>
    </div>
    <div className="mt-10 space-y-1">
     <p className="mb-3 px-3 text-[10px] font-extrabold uppercase tracking-[.18em] text-slate-400">Workspace</p>
     <a className="flex items-center gap-3 rounded-xl bg-blue-600 px-3 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20" href="#"><LayoutDashboard size={18}/> Dashboard</a>
     {[
      [FileText,'Konten Website'],[BookOpen,'Berita & Kegiatan'],[CalendarDays,'Kalender'],[Image,'Galeri']
     ].map(([Icon,label]:any)=><a key={label} href="#" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-600 transition hover:bg-blue-50 hover:text-blue-700"><Icon size={18}/>{label}</a>)}
    </div>
    <div className="mt-8 space-y-1">
     <p className="mb-3 px-3 text-[10px] font-extrabold uppercase tracking-[.18em] text-slate-400">Administrasi</p>
     <a href="#" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-600 hover:bg-blue-50"><Users size={18}/> Pengguna & Peran</a>
     <a href="#" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-600 hover:bg-blue-50"><ShieldCheck size={18}/> Persetujuan</a>
     <a href="#" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-600 hover:bg-blue-50"><Settings size={18}/> Pengaturan</a>
    </div>
    <div className="mt-auto rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 p-4 text-white">
     <Activity size={20}/><p className="mt-3 text-sm font-extrabold">Workspace Preview</p><p className="mt-1 text-xs leading-5 text-blue-100">Dashboard visual menggunakan data contoh. Integrasi data belum aktif.</p>
    </div>
   </aside>
   {menuOpen&&<button aria-label="Tutup menu" onClick={()=>setMenuOpen(false)} className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden"/>}
   <section className="min-h-screen lg:pl-64">
    <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-slate-100 bg-white/90 px-4 backdrop-blur-xl sm:px-7">
     <div className="flex items-center gap-3">
      <button onClick={()=>setMenuOpen(true)} className="rounded-xl border border-slate-200 p-2 text-slate-600 lg:hidden"><Menu size={19}/></button>
      <div className="hidden h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 sm:flex"><LayoutDashboard size={19}/></div>
      <div><p className="text-sm font-extrabold">Dashboard Sekolah</p><p className="text-[10px] font-medium text-slate-400">SMAN 34 Jakarta · Preview UI</p></div>
     </div>
     <div className="flex items-center gap-2 sm:gap-4">
      <ThemeToggle />
      <label className="hidden h-10 w-56 items-center gap-2 rounded-xl bg-slate-50 px-3 text-slate-400 md:flex"><Search size={16}/><span className="text-xs">Cari di sistem sekolah...</span></label>
      <button aria-label="Notifikasi" className="relative rounded-xl p-2.5 text-slate-500 hover:bg-slate-100"><Bell size={19}/><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white"/></button>
      <div className="flex items-center gap-2 border-l border-slate-100 pl-3"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 text-xs font-black text-white">AD</span><span className="hidden sm:block"><b className="block text-xs">Administrator</b><small className="text-[10px] text-slate-400">Preview Account</small></span><ChevronDown size={14} className="hidden text-slate-400 sm:block"/></div>
     </div>
    </header>
    <div className="mx-auto max-w-[1500px] px-4 py-6 sm:px-7 sm:py-8">
     <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div><p className="text-xs font-bold text-blue-600">RINGKASAN SEKOLAH</p><h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">Selamat datang, Administrator <span>👋</span></h1><p className="mt-2 text-xs text-slate-500">Ikhtisar workspace pengelolaan sekolah.</p></div>
      <span className="w-fit rounded-full border border-amber-200 bg-amber-50 px-3 py-2 text-[10px] font-extrabold text-amber-700">PREVIEW · DATA DUMMY / KOSONG</span>
     </div>
     <div className="grid grid-cols-2 gap-3 xl:grid-cols-4 xl:gap-5">
      {metrics.map(({label,value,change,icon:Icon,tone:t})=><article key={label} className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-5"><div className="flex items-center justify-between"><span className={`flex h-10 w-10 items-center justify-center rounded-xl ${tone[t]}`}><Icon size={19}/></span><MoreHorizontal size={18} className="text-slate-300"/></div><p className="mt-4 text-[11px] font-semibold text-slate-500">{label}</p><p className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">{value}</p><p className="mt-2 text-[10px] font-medium text-slate-400">{change}</p></article>)}
     </div>
     <div className="mt-5 grid gap-5 xl:grid-cols-[1.45fr_1fr]">
      <article className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
       <div className="flex items-start justify-between"><div><h2 className="text-sm font-extrabold">Aktivitas Portal Sekolah</h2><p className="mt-1 text-xs text-slate-400">Visual area grafik · menunggu integrasi analytics</p></div><button className="rounded-lg border border-slate-200 px-3 py-2 text-[10px] font-bold text-slate-500">30 hari <ChevronDown className="ml-1 inline" size={12}/></button></div>
       <div className="mt-7 flex h-48 items-end gap-2 border-b border-l border-slate-100 px-3 pb-2 sm:h-56 sm:gap-4">{[28,42,35,58,48,68,55,76,64,85,72,91].map((h,i)=><div key={i} className="flex h-full flex-1 items-end"><div style={{height:`${h}%`}} className={`w-full rounded-t-md ${i%3===0?'bg-violet-300':i%3===1?'bg-blue-500':'bg-cyan-300'} opacity-90`}/></div>)}</div>
       <div className="mt-4 flex flex-wrap gap-4 text-[10px] font-semibold text-slate-500"><span><i className="mr-2 inline-block h-2 w-2 rounded-full bg-blue-500"/>Kunjungan Website</span><span><i className="mr-2 inline-block h-2 w-2 rounded-full bg-violet-300"/>Portal Internal</span></div>
      </article>
      <article className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
       <h2 className="text-sm font-extrabold">Workflow Persetujuan Konten</h2><p className="mt-1 text-xs text-slate-400">Alur editorial yang direncanakan</p>
       <div className="mt-6 space-y-4">{[{n:'01',title:'Draft',desc:'Konten dibuat oleh admin',state:'Draft'},{n:'02',title:'Review Editor',desc:'Pemeriksaan dan perbaikan',state:'Review'},{n:'03',title:'Persetujuan Kepala Sekolah',desc:'Menunggu persetujuan final',state:'Approval'},{n:'04',title:'Published',desc:'Tayang setelah disetujui',state:'Publish'}].map((step,i)=><div key={step.n} className="flex items-center gap-3"><span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold ${i===0?'bg-blue-50 text-blue-600':i===1?'bg-violet-50 text-violet-600':'bg-slate-100 text-slate-400'}`}>{step.n}</span><div className="min-w-0 flex-1"><p className="text-xs font-extrabold">{step.title}</p><p className="mt-0.5 text-[10px] text-slate-400">{step.desc}</p></div><span className="rounded-full bg-slate-50 px-2.5 py-1 text-[9px] font-bold text-slate-400">{step.state}</span></div>)}</div>
      </article>
     </div>
     <div className="mt-5 grid gap-5 xl:grid-cols-[1.3fr_0.7fr]">
      <article className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6"><div className="flex items-center justify-between"><div><h2 className="text-sm font-extrabold">Aktivitas Terbaru</h2><p className="mt-1 text-xs text-slate-400">Ringkasan aktivitas workspace</p></div><button className="text-xs font-bold text-blue-600">Lihat semua <ArrowUpRight className="ml-1 inline" size={13}/></button></div><div className="mt-4 divide-y divide-slate-100">{activities.map(({icon:Icon,title,detail,status,tone:t})=><div key={title} className="flex items-center gap-3 py-3"><span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tone[t]}`}><Icon size={18}/></span><div className="min-w-0 flex-1"><p className="text-xs font-bold">{title}</p><p className="mt-1 truncate text-[10px] text-slate-400">{detail}</p></div><span className="rounded-full bg-slate-50 px-2.5 py-1 text-[9px] font-bold text-slate-400">{status}</span></div>)}</div></article>
      <article className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6"><div className="flex items-center justify-between"><h2 className="text-sm font-extrabold">Kalender Sekolah</h2><CalendarDays size={18} className="text-blue-600"/></div><div className="mt-5 grid grid-cols-7 gap-y-3 text-center text-[10px]"><>{['Min','Sen','Sel','Rab','Kam','Jum','Sab'].map(d=><span key={d} className="font-bold text-slate-400">{d}</span>)}</>{Array.from({length:35},(_,i)=><span key={i} className={`mx-auto flex h-7 w-7 items-center justify-center rounded-full ${i===24?'bg-blue-600 font-extrabold text-white':'text-slate-500'}`}>{i<1||i>31?'':i}</span>)}</div><p className="mt-5 rounded-xl bg-blue-50 p-3 text-[10px] leading-5 text-blue-700">Kalender akan menampilkan agenda resmi setelah sumber data sekolah dihubungkan.</p></article>
     </div>
     <footer className="pb-20 pt-7 text-center text-[10px] text-slate-400">SMAN 34 Jakarta · Admin Dashboard UI Preview · Bukan sistem operasional</footer>
    </div>
   </section>
   <nav className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-4 border-t border-slate-100 bg-white/95 px-2 pb-[max(env(safe-area-inset-bottom),8px)] pt-2 backdrop-blur-xl lg:hidden">{[{label:'Dashboard',icon:LayoutDashboard},{label:'Konten',icon:FileText},{label:'Pengguna',icon:Users},{label:'Pengaturan',icon:Settings}].map(({label,icon:Icon},i)=><a key={label} href="#" className={`flex flex-col items-center gap-1 py-1 text-[9px] font-bold ${i===0?'text-blue-600':'text-slate-400'}`}><Icon size={18}/>{label}</a>)}</nav>
  </main>
 </>;
}
