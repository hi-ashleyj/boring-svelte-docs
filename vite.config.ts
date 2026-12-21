import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-static';
import { plugin } from "./src/lib/vite/index.ts";
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			adapter: adapter()
		})
	]
});
