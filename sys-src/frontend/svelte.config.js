import adapter from '@sveltejs/adapter-auto';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
/** @type {import('@sveltejs/kit').Config} */
const sveltePreprocess = require('svelte-preprocess')

const config = {
    kit: {
        adapter: adapter()
    },
    preprocess: vitePreprocess()
};

module.exports = {
    preprocess: sveltePreprocess({
        postcss: true,
    }),
}
export default config;