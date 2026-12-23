/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        plum:  { 950: '#160B18', 900: '#201126', 800: '#2E1934', 700: '#502D55' },
        mauve: { 500: '#935073' },
        /* texte : cream (titres) > lilac-300 (courant, 7:1) > lilac-400
           (secondaire, 5:1). Ne pas rendre le texte plus pâle par opacité :
           lilac-300/70 tombe à 4:1 sur plum-950, sous le seuil AA. */
        lilac: { 300: '#B892A6', 400: '#9A7A8C' },
        peach: { 200: '#F6DBC0' },
        cream: { 100: '#F8F4E9' },
        /* un accent par domaine d'expertise — même clarté, même saturation */
        dom: {
          net:  '#F6C89A',
          sec:  '#E88BA6',
          sys:  '#B79BE8',
          data: '#7FD1C4',
        },
      },
      /* une seule famille sur tout le site — les trois jetons pointent au même
         endroit : changer d'avis tient en trois lignes */
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans:    ['"Bricolage Grotesque Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono:    ['"Bricolage Grotesque Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: { page: '72rem' },
      transitionTimingFunction: { out: 'cubic-bezier(.22,1,.36,1)' },
    },
  },
  plugins: [],
};
