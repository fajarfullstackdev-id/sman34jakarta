import type { HTMLAttributes } from 'react';
type Tone = 'blue' | 'violet' | 'cyan' | 'green' | 'amber' | 'rose' | 'neutral';
type Props = HTMLAttributes<HTMLSpanElement> & { tone?: Tone; dot?: boolean };
const tones: Record<Tone, string> = {
 blue: 'bg-blue-50 text-blue-700 ring-blue-600/10 dark:bg-blue-950/60 dark:text-blue-300',
 violet: 'bg-violet-50 text-violet-700 ring-violet-600/10 dark:bg-violet-950/60 dark:text-violet-300',
 cyan: 'bg-cyan-50 text-cyan-700 ring-cyan-600/10 dark:bg-cyan-950/60 dark:text-cyan-300',
 green: 'bg-emerald-50 text-emerald-700 ring-emerald-600/10 dark:bg-emerald-950/60 dark:text-emerald-300',
 amber: 'bg-amber-50 text-amber-800 ring-amber-600/10 dark:bg-amber-950/60 dark:text-amber-300',
 rose: 'bg-rose-50 text-rose-700 ring-rose-600/10 dark:bg-rose-950/60 dark:text-rose-300',
 neutral: 'bg-slate-100 text-slate-600 ring-slate-500/10 dark:bg-slate-800 dark:text-slate-300',
};
export default function Badge({ tone = 'neutral', dot = false, className = '', children, ...props }: Props) {
 return <span className={['inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-extrabold ring-1 ring-inset', tones[tone], className].join(' ')} {...props}>{dot && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />}{children}</span>;
}
