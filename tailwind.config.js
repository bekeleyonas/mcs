/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Update existing color names with Todas values
        navy: "#0b185b",           // electric-sapphire-800 (Todas dark navy)
        deepblue: "#102489",       // electric-sapphire-700 (Todas dark blue)
        accent: "#1b3ce4",         // electric-sapphire-500 (Todas primary blue)
        success: "#2546da",        // lavender-500 (Todas secondary blue)
        
        // Add new Todas colors as additional options
        primary: {
          light: "#a4b1f4",        // electric-sapphire-200
          DEFAULT: "#1b3ce4",      // electric-sapphire-500
          dark: "#102489",         // electric-sapphire-700
          navy: "#0b185b",         // electric-sapphire-800
        },
        neutral: {
          50: "#f0f0f5",           // lavender-grey-50
          100: "#e0e0eb",          // lavender-grey-100
          700: "#3c3c5d",          // lavender-grey-700
          900: "#14141f",          // lavender-grey-900
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        'site': '72rem',
      }
    },
  },
  plugins: [],
}
