import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Fully static site. The contact form posts to /functions/api/contact.ts,
// which Cloudflare Pages runs automatically (no Astro adapter needed).
export default defineConfig({
  vite: { plugins: [tailwindcss()] },
});
