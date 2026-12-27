import { Head } from '@inertiajs/react';
import { ArrowUpRight, BookOpen, CalendarDays, GraduationCap, ShieldCheck } from 'lucide-react';

type Props = {
  appName: string;
};

const pillars = [
  { icon: GraduationCap, title: 'Academic Management', description: 'Academic records, class organization, and student services in one connected platform.' },
  { icon: CalendarDays, title: 'School Activities', description: 'A central portal for school news, announcements, events, and achievements.' },
  { icon: BookOpen, title: 'Digital Learning Services', description: 'A foundation for student, parent, teacher, and staff experiences.' },
];

export default function Welcome({ appName }: Props) {
  return (
    <>
      <Head title="Project Foundation" />
      <main className="min-h-screen bg-school-canvas text-school-ink">
        <header className="border-b border-slate-200/80 bg-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-school-navy text-sm font-extrabold tracking-wide text-school-gold">34</div>
              <div>
                <p className="text-sm font-bold tracking-wide text-school-navy">{appName}</p>
                <p className="text-xs text-slate-500">Integrated School Platform</p>
              </div>
            </div>
            <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800">Foundation Preview</span>
          </div>
        </header>

        <section className="relative isolate overflow-hidden bg-school-navy">
          <div className="absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-school-gold/10 blur-3xl" />
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-28">
            <div className="max-w-3xl">
              <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-school-gold">
                <span className="h-1.5 w-1.5 rounded-full bg-school-gold" /> One connected school ecosystem
              </p>
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                A stronger digital foundation for <span className="text-school-gold">school communities.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                Website, school activity portal, and management services designed to work together — securely, clearly, and at scale.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a href="#platform" className="inline-flex items-center gap-2 rounded-lg bg-school-gold px-5 py-3 text-sm font-bold text-school-navy transition hover:bg-amber-300">
                  Explore platform <ArrowUpRight size={16} />
                </a>
                <span className="text-sm text-slate-400">Project Foundation · Initial UI</span>
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-full rounded-2xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/20 backdrop-blur">
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">Platform status</p>
                    <p className="mt-1 text-lg font-bold text-white">Foundation workspace</p>
                  </div>
                  <ShieldCheck className="text-school-gold" size={28} />
                </div>
                <div className="mt-6 space-y-4">
                  {['Core application structure', 'Database & infrastructure baseline', 'Identity and access foundation'].map((item, index) => (
                    <div key={item} className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-school-gold/15 text-xs font-bold text-school-gold">0{index + 1}</span>
                      <span className="text-sm font-medium text-slate-200">{item}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-xs leading-6 text-slate-400">This preview is a starting interface. Operational modules will be introduced in reviewed implementation phases.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="platform" className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">Connected services</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-school-navy">One platform. Three core experiences.</h2>
            <p className="mt-4 leading-7 text-slate-600">A modular foundation that can grow with school operations without fragmenting data or access control.</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {pillars.map(({ icon: Icon, title, description }) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-school-navy text-school-gold"><Icon size={23} /></div>
                <h3 className="mt-6 text-lg font-bold text-school-navy">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-7 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">
            <span>© {new Date().getFullYear()} {appName}. Project foundation preview.</span>
            <span>Built with Laravel · React · Inertia</span>
          </div>
        </footer>
      </main>
    </>
  );
}
