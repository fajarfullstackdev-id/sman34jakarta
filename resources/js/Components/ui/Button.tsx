import type { ButtonHTMLAttributes } from 'react';
type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';
type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size; fullWidth?: boolean };
const variants: Record<Variant, string> = {
 primary: 'bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 text-white shadow-lg shadow-blue-600/20 hover:-translate-y-0.5 focus-visible:ring-blue-500',
 secondary: 'border border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:bg-blue-50 focus-visible:ring-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800',
 ghost: 'bg-transparent text-slate-600 hover:bg-slate-100 focus-visible:ring-blue-500 dark:text-slate-300 dark:hover:bg-slate-800',
 danger: 'bg-rose-600 text-white hover:bg-rose-700 focus-visible:ring-rose-500',
};
const sizes: Record<Size, string> = { sm: 'min-h-9 rounded-lg px-3 text-xs', md: 'min-h-11 rounded-xl px-4 text-sm', lg: 'min-h-12 rounded-xl px-5 text-sm' };
export default function Button({ variant = 'primary', size = 'md', fullWidth = false, className = '', type = 'button', ...props }: Props) {
 return <button type={type} className={['inline-flex items-center justify-center gap-2 font-bold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50', variants[variant], sizes[size], fullWidth ? 'w-full' : '', className].filter(Boolean).join(' ')} {...props} />;
}
