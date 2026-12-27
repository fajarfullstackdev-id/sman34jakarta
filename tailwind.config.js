/** @type {import('tailwindcss').Config} */
export default {
  content: ['./resources/**/*.blade.php', './resources/**/*.tsx'],
  theme: {
    extend: {
      colors: {
        school: {
          navy: '#10243A',
          gold: '#C6A45C',
          ink: '#172333',
          muted: '#64748B',
          canvas: '#F4F6F9'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};