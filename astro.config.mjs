// @ts-check
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

function readSiteUrlFromEnvFile() {
	try {
		const envContent = readFileSync(resolve(process.cwd(), '.env'), 'utf8');
		const match = envContent.match(/^SITE_URL\s*=\s*(.+)$/m);
		if (!match) return '';
		return match[1].trim().replace(/^(['"])(.*)\1$/, '$2').trim();
	} catch {
		return '';
	}
}

const rawSiteUrl =
	process.env.SITE_URL?.trim() || readSiteUrlFromEnvFile() || 'https://wincipher.example.com';
const site = rawSiteUrl.replace(/\/+$/, '');

// https://astro.build/config
export default defineConfig({
	site,
	vite: {
		plugins: [tailwindcss()],
	},
	integrations: [
		react(),
		sitemap({
			changefreq: 'weekly',
			priority: 1.0,
			lastmod: new Date(),
		}),
	],
});
