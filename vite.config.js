import { sentrySvelteKit } from '@sentry/sveltekit/vite';
import adapter from '@sveltejs/adapter-netlify';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sentrySvelteKit({
			org: 'jloh',
			project: 'geojs-app'
		}),
		tailwindcss(),
		sveltekit({
			adapter: adapter(),
			tracing: { server: true }
		})
	]
});
