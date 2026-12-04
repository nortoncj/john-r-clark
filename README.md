# John R Clark & CO (Astro)

Static Astro site for John R Clark & CO: Home, Services, About, Gallery (with before/after slider), Blog, Contact.
Hosted on Cloudflare Pages. No CMS: content lives in Markdown files in this repo and you update it with a `git push`.

## Run it

```bash
npm install
npm run dev          # http://localhost:4321
```

The contact form calls a Cloudflare Pages Function, which `astro dev` does not run. To test the form locally:

```bash
cp .dev.vars.example .dev.vars   # fill in the values
npm run cf:dev                   # builds, then serves dist + functions on http://localhost:8788
```

## Where things live

| To change | Edit |
| --- | --- |
| Phone, email, hours, service area, nav | `src/config.ts` |
| Colors and fonts | `src/styles/global.css` (the `@theme` block) |
| Home / About page copy | `src/pages/index.astro`, `src/pages/about.astro` |
| Services | one Markdown file per service in `src/content/services/` |
| Gallery photos | one Markdown file per photo in `src/content/gallery/` |
| Before / After pairs | `src/data/transformations.ts` |
| Blog posts | Markdown files in `src/content/blog/` (`draft: true` hides one) |
| Contact email logic | `functions/api/contact.ts` |

### Add a gallery photo

1. Drop the image in `src/assets/images/` (Astro resizes and compresses it at build time).
2. Copy `src/content/gallery/residential-bathroom.md`, change the fields, point `image:` at the new file.
3. `git push`. The category filter buttons build themselves from the `category` values.

### Add a before/after

1. Put both photos in `src/assets/images/`.
2. In `src/data/transformations.ts`, import them and add an entry. Delete `fakeBeforeLook`.
   The first entry is a demo that reuses one photo with a washed-out filter. Replace it before launch.

## Deploy on Cloudflare Pages

1. Push this repo to GitHub.
2. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git.
3. Build command: `npm run build`. Output directory: `dist`. Node 20+.
4. Settings > Variables and Secrets (Production):
   - `RESEND_API_KEY` (secret)
   - `CONTACT_TO` = John's email
   - `CONTACT_FROM` = `John R Clark & CO <quotes@yourdomain.com>` (the domain must be verified in Resend; use `onboarding@resend.dev` for the first test)
   - `TURNSTILE_SECRET` (optional, see below)
5. Add the custom domain.

The `functions/` folder is picked up automatically by Pages. No adapter needed.

### Spam protection

The form already has a honeypot field. For stronger protection add Cloudflare Turnstile (free):
create a widget in the dashboard, then set `PUBLIC_TURNSTILE_SITE_KEY` (build variable) and `TURNSTILE_SECRET` (runtime secret).

## Heads up

- Built against Astro 5 and Tailwind 4. If `npm install` pulls a newer major of either, check their upgrade notes.
- Individual gallery "project pages" from the WordPress theme were replaced by the lightbox. Everything else keeps the same page structure.
# john-r-clark
