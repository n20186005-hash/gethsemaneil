import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const site = import.meta.env.PUBLIC_SITE_URL || 'https://gethsemaneil.com';
const LEGAL_SEGMENTS = ['privacy-policy', 'terms-of-service', 'cookie-settings'];
export default defineConfig({
  site,
  output: 'static',
  integrations: site ? [sitemap({ filter: (page) => !LEGAL_SEGMENTS.some((seg) => String(page).includes(seg)) })] : [],
  vite: { plugins: [tailwindcss()] }
});
