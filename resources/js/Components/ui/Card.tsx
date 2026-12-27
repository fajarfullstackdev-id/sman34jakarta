import type { HTMLAttributes } from 'react';
type Props = HTMLAttributes<HTMLElement> & { padding?: 'none' | 'sm' | 'md' | 'lg'; interactive?: boolean };
const paddingClasses = { none: '', sm: 'p-3', md: 'p-4 sm:p-5', lg: 'p-5 sm:p-6' };
export default function Card({ padding = 'md', interactive = false, className = '', ...props }: Props) {
 return <section className={['rounded-2xl border border-slate-100 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900', paddingClasses[padding], interactive ? 'transition duration-200 hover:-translate-y-0.5 hover:shadow-lg' : '', className].filter(Boolean).join(' ')} {...props} />;
}
