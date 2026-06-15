/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        ink: '#132015',
        muted: '#667064',
        matcha: '#b9df8f',
        tea: '#d79a56',
        teal: '#2f9c95'
      }
    }
  },
  plugins: []
};
