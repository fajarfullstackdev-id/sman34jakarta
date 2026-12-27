import type { ReactNode } from 'react';
type Props = { eyebrow?: string; title: string; description?: string; action?: ReactNode; className?: string };
export default function SectionHeading({ eyebrow, title, description, action, className = '' }: Props) {
 return <div className={['flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between', className].join(' ')}><div className="min-w-0">{eyebrow && <p className="mb-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400">{eyebrow}</p>}<h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 sm:text-2xl">{title}</h2>{description && <p className="mt-1.5 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400">{description}</p>}</div>{action && <div className="shrink-0">{action}</div>}</div>;
}
