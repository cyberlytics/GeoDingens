/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{html,js,svelte,ts}'],
    theme: {
        colors:  {
            background: {
                dark: '#1B1B1B',
                light: '#272727'
            },
            stroke: '#BEBEBE',
            highlight: {
                dark: '#393A04',
                light: '#4D4f08',
            },
            text: '#ffffff',
            error: '#ED2626',
            success: '#256A14'
        },
        extend: {}
    },
    plugins: []
};