/** @type {import('tailwindcss').Config} */
export default {
 content: ['./resources/**/*.blade.php', './resources/**/*.tsx'],
 theme: { extend: {
  colors: { school: { blue:'#2563EB', violet:'#7C3AED', cyan:'#06B6D4', coral:'#F97373', mint:'#10B981', amber:'#F59E0B', ink:'#172033', canvas:'#F7F9FC' } },
  fontFamily: { sans:['Plus Jakarta Sans','ui-sans-serif','system-ui','sans-serif'] },
  boxShadow: { soft:'0 12px 36px rgba(15, 23, 42, 0.07)' }
 } },
 plugins: []
};
