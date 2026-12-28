import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Fully static site. The contact form posts to /functions/api/contact.ts,
// which Cloudflare Pages runs automatically (no Astro adapter needed).
export default defineConfig({
  // TODO: replace with the live domain. Used for absolute URLs in /sitemap.xml and /robots.txt.
  site: 'https://www.example.com',
  vite: { plugins: [tailwindcss()] },
});
