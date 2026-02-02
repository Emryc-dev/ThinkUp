/** @type {import('tailwindcss').Config} */
    export default {
      content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
      ],
      theme: {
        extend: {
          colors: {
            primary: '#6a11cb',
            secondary: '#2575fc',
            accent: '#ff5858',
            background: '#ffffff',
            text: '#191970',
          },
          fontFamily: {
            heading: ['"Exo 2"', 'sans-serif'],
            body: ['Roboto', 'sans-serif'],
          },
          backgroundImage: {
            'gradient-premium': 'linear-gradient(to right, #6a11cb, #2575fc)',
          },
        },
      },
      plugins: [],
    }