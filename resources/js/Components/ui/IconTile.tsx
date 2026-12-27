import type { ReactNode } from 'react';
type Tone = 'blue' | 'violet' | 'cyan' | 'green' | 'amber' | 'rose';
type Props = { icon: ReactNode; tone?: Tone; label: string; className?: string };
const tones: Record<Tone, string> = {
 blue: 'bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-300',
 violet: 'bg-violet-50 text-violet-600 dark:bg-violet-950/60 dark:text-violet-300',
 cyan: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/60 dark:text-cyan-300',
 green: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300',
 amber: 'bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-300',
 rose: 'bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-300',
};
export default function IconTile({ icon, tone = 'blue', label, className = '' }: Props) {
 return <span aria-label={label} className={['inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl', tones[tone], className].join(' ')}>{icon}</span>;
}
