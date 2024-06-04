/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{html,js,svelte,ts}'],
    theme: {
        colors:  {
            bgdark: '#1B1B1B',
            bglight: '#272727',
            stroke: '#BEBEBE',
            hldark: '#393A04',
            hllight: '#4D4f08',
            text: '#ffffff',
            error: '#ED2626',
            success: '#256A14'
        },
        extend: {}
    },
    plugins: []
};