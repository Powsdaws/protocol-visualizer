import adapterNode from '@sveltejs/adapter-node';
import adapterStatic from '@sveltejs/adapter-static';

// STATIC_BUILD=true bygger appen som rene filer (fx til GitHub Pages).
// BASE_PATH sætter stien, appen ligger under, fx /protocol-visualizer.
// Uden dem bygges som før med adapter-node (bruges af Dockerfile).
const isStatic = process.env.STATIC_BUILD === 'true';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		adapter: isStatic ? adapterStatic({ pages: 'build', assets: 'build', strict: true }) : adapterNode(),
		paths: {
			base: process.env.BASE_PATH ?? ''
		}
	}
};

export default config;
