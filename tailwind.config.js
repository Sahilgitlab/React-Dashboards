/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class', // or 'media' or 'selector' - user asked for dark theme by default, usually 'class' is better for toggling, but we can enforce it.
    theme: {
        extend: {
            colors: {
                // Custom colors if needed, but standard slate/gray is fine
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
