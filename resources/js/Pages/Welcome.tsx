import { Head, Link } from '@inertiajs/react';
import {
  ArrowRight, ArrowUpRight, BookOpen, CalendarDays,
  ChevronDown, GraduationCap, Images, LibraryBig, Menu, Search,
  Sparkles, Trophy, Users, X
} from 'lucide-react';
import { useState } from 'react';
import ThemeToggle from '../Components/ThemeToggle';

type Props = { appName: string };

const quickLinks = [
  { label: 'Portal Siswa', icon: GraduationCap, color: 'blue', href: '/portal-preview' },
  { label: 'Portal Guru', icon: Users, color: 'violet', href: '/portal-preview' },
  { label: 'Portal Orang Tua', icon: Users, color: 'coral', href: '/portal-preview' },
  { label: 'e-Akademik', icon: BookOpen, color: 'mint', href: '/portal-preview' },
  { label: 'Perpustakaan Digital', icon: LibraryBig, color: 'amber', href: '/portal-preview' },
  { label: 'PPDB Online', icon: ArrowUpRight, color: 'cyan', href: '/portal-preview' },
];

const events = [
  { day: '29', month: 'DES', title: 'Agenda Kegiatan Sekolah', detail: 'Informasi jadwal akan diperbarui oleh sekolah.', color: 'violet' },
  { day: '03', month: 'JAN', title: 'Kegiatan Akademik', detail: 'Lihat pengumuman dan kalender akademik.', color: 'blue' },
  { day: '08', month: 'JAN', title: 'Agenda Komunitas Sekolah', detail: 'Pantau kegiatan terbaru sekolah.', color: 'amber' },
];

const news = [
  { tag: 'Prestasi', title: 'Cerita Prestasi dan Karya Siswa', date: 'Informasi sekolah', image: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=900&q=85' },
  { tag: 'Kegiatan', title: 'Aktivitas dan Kolaborasi Sekolah', date: 'Portal kegiatan', image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85' },
  { tag: 'Akademik', title: 'Informasi dan Layanan Akademik', date: 'Informasi akademik', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=85' },
];

const colorClasses: Record<string, string> = {
  blue: 'bg-blue-50 text-blue-600 ring-blue-100',
  violet: 'bg-violet-50 text-violet-600 ring-violet-100',
  coral: 'bg-rose-50 text-rose-500 ring-rose-100',
  mint: 'bg-emerald-50 text-emerald-600 ring-emerald-100',
  amber: 'bg-amber-50 text-amber-600 ring-amber-100',
  cyan: 'bg-cyan-50 text-cyan-600 ring-cyan-100',
};

export default function Welcome({ appName }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <Head title="Beranda" />
      <main className="min-h-screen overflow-hidden bg-[#F7F9FC] text-slate-900">
        <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
            <a href="/" className="flex min-w-0 items-center gap-3">
              <div className="brand-mark flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-lg font-black text-white shadow-lg">34</div>
              <div className="min-w-0">
                <p className="truncate text-sm font-extrabold tracking-tight text-slate-900 sm:text-base">{appName}</p>
                <p className="text-[10px] font-semibold tracking-wide text-slate-500 sm:text-xs">SEKOLAH MENENGAH ATAS NEGERI</p>
              </div>
            </a>
            <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 lg:flex">
              <a className="text-blue-600" href="/">Beranda</a>
              <a className="transition hover:text-blue-600" href="#profil">Profil <ChevronDown size={13} className="ml-1 inline" /></a>
              <a className="transition hover:text-blue-600" href="#layanan">Akademik</a>
              <a className="transition hover:text-blue-600" href="#berita">Berita</a>
              <a className="transition hover:text-blue-600" href="#agenda">Kegiatan</a>
              <a className="transition hover:text-blue-600" href="#galeri">Galeri</a>
            </nav>
            <div className="hidden items-center gap-3 lg:flex">
              <ThemeToggle />
              <button aria-label="Cari" className="rounded-full p-2.5 text-slate-500 hover:bg-slate-100"><Search size={19} /></button>
              <a href="/admin-preview" className="rounded-full bg-blue-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700">Portal Sekolah <ArrowUpRight className="ml-1 inline" size={14} /></a>
            </div>
            <div className="flex items-center gap-2 lg:hidden"><ThemeToggle />
            <button
              type="button"
              aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={menuOpen}
              aria-controls="mobile-primary-navigation"
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-xl border border-slate-200 p-2.5 text-slate-700"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button></div>
          </div>
          {menuOpen && <nav id="mobile-primary-navigation" aria-label="Navigasi utama" className="grid gap-1 border-t border-slate-100 bg-white p-4 text-sm font-semibold lg:hidden">
            {[
              { label: 'Beranda', href: '/' },
              { label: 'Profil', href: '#profil' },
              { label: 'Akademik', href: '#layanan' },
              { label: 'Berita', href: '#berita' },
              { label: 'Kegiatan', href: '#agenda' },
              { label: 'Galeri', href: '#galeri' },
            ].map((item) => <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-3 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">{item.label}</a>)}
            <a href="/admin-preview" className="mt-2 rounded-xl bg-blue-600 px-4 py-3 text-center text-white">Portal Sekolah</a>
          </nav>}
        </header>

        <section className="relative isolate overflow-hidden">
          <div className="hero-glow absolute inset-0 -z-20" />
          <div className="absolute -right-28 -top-28 -z-10 h-96 w-96 rounded-full bg-violet-300/40 blur-3xl" />
          <div className="absolute -left-24 bottom-0 -z-10 h-72 w-72 rounded-full bg-cyan-300/30 blur-3xl" />
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:py-24">
            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-blue-700 shadow-sm"><Sparkles size={14} /> Selamat datang di SMAN 34 Jakarta</span>
              <h1 className="mt-6 max-w-2xl text-[2.7rem] font-extrabold leading-[1.08] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-[4.2rem]">
                Bersama Membangun <span className="tech-gradient-text">Generasi Unggul.</span>
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">Ruang informasi, inspirasi, dan layanan digital untuk seluruh komunitas SMAN 34 Jakarta.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#profil" className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700">Jelajahi Sekolah <ArrowRight size={16} /></a>
                <a href="#agenda" className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:border-blue-200 hover:text-blue-700"><CalendarDays size={16} /> Lihat Kegiatan</a>
              </div>
              <div className="mt-9 flex items-center gap-3 text-xs font-semibold text-slate-500"><span className="flex -space-x-2"><span className="h-7 w-7 rounded-full border-2 border-white bg-blue-200" /><span className="h-7 w-7 rounded-full border-2 border-white bg-violet-200" /><span className="h-7 w-7 rounded-full border-2 border-white bg-amber-200" /></span> Satu ruang digital untuk komunitas sekolah</div>
            </div>
            <div className="relative mx-auto w-full max-w-2xl">
              <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-cyan-300/50 via-violet-300/40 to-rose-200/50 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white p-2 shadow-2xl shadow-blue-900/10">
                <img src="https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1400&q=90" alt="Suasana kegiatan belajar siswa, foto ilustrasi" className="h-[300px] w-full rounded-[1.5rem] object-cover sm:h-[420px]" />
                <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/70 bg-white/90 p-4 shadow-xl backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7 sm:p-5">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-blue-600">Explore · Learn · Achieve</p>
                  <p className="mt-1 text-lg font-extrabold text-slate-900 sm:text-xl">Tumbuh, berkarya, dan berprestasi.</p>
                </div>
              </div>
              <div className="absolute -right-3 top-8 hidden rounded-2xl border border-white bg-white p-3 shadow-xl sm:block"><Trophy className="text-amber-500" size={24} /></div>
              <div className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-white bg-white p-3 shadow-xl sm:block"><BookOpen className="text-violet-600" size={24} /></div>
            </div>
          </div>
        </section>

        <section id="layanan" className="relative z-10 mx-auto -mt-2 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[1.75rem] border border-slate-100 bg-white p-4 shadow-xl shadow-slate-200/60 sm:p-6">
            <div className="mb-4 flex items-center justify-between"><div><p className="text-xs font-extrabold uppercase tracking-[0.16em] text-blue-600">Akses cepat</p><h2 className="mt-1 text-lg font-extrabold text-slate-900">Layanan Digital Sekolah</h2></div><ArrowUpRight className="text-slate-400" size={19} /></div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {quickLinks.map(({label, icon: Icon, color, href}) => <a key={label} href={href} className="group flex min-h-[112px] flex-col items-center justify-center gap-3 rounded-2xl border border-slate-100 bg-[#FBFCFF] px-2 py-4 text-center transition hover:-translate-y-1 hover:border-blue-100 hover:bg-white hover:shadow-lg">
                <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ring-1 ${colorClasses[color]}`}><Icon size={21} /></span><span className="text-xs font-bold leading-4 text-slate-700">{label}</span>
              </a>)}
            </div>
          </div>
        </section>

        <section id="berita" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mb-7 flex items-end justify-between gap-4"><div><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-violet-600">Cerita sekolah</p><h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Berita & Inspirasi</h2><p className="mt-2 text-sm text-slate-500">Ikuti kabar, karya, dan cerita dari lingkungan sekolah.</p></div><a href="#berita" className="hidden items-center gap-2 text-xs font-bold text-blue-600 sm:flex">Lihat semua <ArrowRight size={15} /></a></div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {news.map((item, i) => <article key={item.title} className="group overflow-hidden rounded-[1.5rem] border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="relative overflow-hidden"><img src={item.image} alt="Foto ilustrasi kegiatan pendidikan" className="h-48 w-full object-cover transition duration-500 group-hover:scale-105" /><span className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-[10px] font-extrabold ${i===0?'bg-violet-100 text-violet-700':i===1?'bg-cyan-100 text-cyan-700':'bg-amber-100 text-amber-700'}`}>{item.tag}</span></div>
              <div className="p-5"><p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{item.date}</p><h3 className="mt-2 text-base font-extrabold leading-6 text-slate-900">{item.title}</h3><a href="#agenda" className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-blue-600">Baca selengkapnya <ArrowRight size={14}/></a></div>
            </article>)}
          </div>
        </section>

        <section id="galeri" aria-labelledby="gallery-heading" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-cyan-700">Momen sekolah</p>
              <h2 id="gallery-heading" className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Galeri Kegiatan</h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">Cuplikan suasana belajar dan kolaborasi. Foto pada tahap ini merupakan ilustrasi desain, bukan dokumentasi resmi sekolah.</p>
            </div>
            <span className="w-fit rounded-full border border-cyan-100 bg-cyan-50 px-3 py-2 text-[10px] font-extrabold text-cyan-700">GALERI ILUSTRASI</span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {[
              { src: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=800&q=85', alt: 'Ilustrasi siswa belajar bersama', title: 'Belajar Bersama', size: 'col-span-2 row-span-2' },
              { src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=700&q=85', alt: 'Ilustrasi kegiatan di ruang kelas', title: 'Ruang Kelas', size: '' },
              { src: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=700&q=85', alt: 'Ilustrasi kegiatan komunitas pendidikan', title: 'Kolaborasi', size: '' },
              { src: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=700&q=85', alt: 'Ilustrasi pembelajaran dan diskusi', title: 'Diskusi', size: '' },
              { src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=700&q=85', alt: 'Ilustrasi aktivitas akademik', title: 'Aktivitas Akademik', size: '' },
            ].map((item) => (
              <figure key={item.title} className={`group relative min-h-36 overflow-hidden rounded-2xl bg-slate-100 ${item.size} `}>
                <img src={item.src} alt={item.alt} loading="lazy" decoding="async" className="h-full min-h-36 w-full object-cover transition duration-500 group-hover:scale-105" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 to-transparent px-3 pb-3 pt-10 text-xs font-extrabold text-white sm:px-4 sm:pb-4">{item.title}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="agenda" className="bg-white py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
            <div><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-cyan-700">Jangan lewatkan</p><h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">Agenda Sekolah</h2><p className="mt-3 max-w-md text-sm leading-7 text-slate-500">Temukan jadwal dan kegiatan sekolah melalui kalender informasi terpusat.</p><a href="#agenda" className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-xs font-bold text-white">Lihat kalender <ArrowRight size={15}/></a></div>
            <div className="grid gap-3">{events.map((event) => <div key={event.title} className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-[#FBFCFF] p-4 sm:p-5"><div className={`flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl ${colorClasses[event.color]}`}><span className="text-xl font-black leading-5">{event.day}</span><span className="mt-1 text-[9px] font-extrabold tracking-widest">{event.month}</span></div><div className="min-w-0 flex-1"><h3 className="text-sm font-extrabold text-slate-900">{event.title}</h3><p className="mt-1 text-xs leading-5 text-slate-500">{event.detail}</p></div><ArrowUpRight className="shrink-0 text-slate-400" size={18}/></div>)}</div>
          </div>
        </section>

        <section id="profil" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-700 via-indigo-700 to-violet-700 p-7 text-white shadow-2xl shadow-blue-900/15 sm:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]"><div><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-cyan-200">Kenali sekolah</p><h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">Satu komunitas. Banyak kemungkinan.</h2><p className="mt-4 max-w-2xl text-sm leading-7 text-blue-100">Jelajahi profil, layanan, fasilitas, dan berbagai informasi resmi SMAN 34 Jakarta.</p><a href="#profil" className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-extrabold text-blue-700">Tentang sekolah <ArrowRight size={15}/></a></div><div className="hidden h-36 w-36 items-center justify-center rounded-[2rem] border border-white/20 bg-white/10 backdrop-blur sm:flex"><GraduationCap size={70} strokeWidth={1.2}/></div></div>
          </div>
        </section>

        <footer className="border-t border-slate-100 bg-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8"><div className="flex items-center gap-3"><div className="brand-mark flex h-10 w-10 items-center justify-center rounded-xl text-sm font-black text-white">34</div><div><p className="text-sm font-extrabold text-slate-900">{appName}</p><p className="text-xs text-slate-500">Portal informasi sekolah</p></div></div><p className="text-xs text-slate-400">© {new Date().getFullYear()} {appName}. Konten resmi dikelola sekolah.</p><Link href="/admin-preview" className="text-xs font-bold text-blue-600">Admin preview <ArrowUpRight className="ml-1 inline" size={13}/></Link></div>
        </footer>

        <nav className="mobile-bottom-nav fixed inset-x-0 bottom-0 z-50 grid grid-cols-5 border-t border-slate-200/80 bg-white/95 px-2 pb-[max(env(safe-area-inset-bottom),8px)] pt-2 backdrop-blur-xl lg:hidden">
          {[{label:'Beranda',icon:GraduationCap,href:'/'},{label:'Berita',icon:BookOpen,href:'#berita'},{label:'Agenda',icon:CalendarDays,href:'#agenda'},{label:'Galeri',icon:Images,href:'#galeri'},{label:'Profil',icon:Users,href:'#profil'}].map(({label,icon:Icon,href},i)=><a key={label} href={href} aria-current={i===0 ? 'page' : undefined} className={`flex flex-col items-center gap-1 rounded-lg px-1 py-1 text-[10px] font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${i===0?'text-blue-600':'text-slate-500'}`}><Icon size={19}/>{label}</a>)}
        </nav>
      </main>
    </>
  );
}
