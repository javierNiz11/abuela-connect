/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'warm-bg': '#FFF5E1', // Fondo cálido (papel antiguo suave)
                'primary': '#FF6B6B', // Color llamativo pero amigable para alertas
                'secondary': '#4ECDC4', // Color tranquilo
            },
            fontFamily: {
                'sans': ['Inter', 'sans-serif'], // Fuente legible
            }
        },
    },
    plugins: [],
}
