# Meridian Health

A fully static, zero-dependency healthcare website. No build step required.

## Deploy to Vercel

1. Push this folder to a GitHub repository (public or private).
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import your repo.
3. Framework Preset: **Other** (leave all build settings blank).
4. Click **Deploy**. Done — live in ~30 seconds.

## Deploy to GitHub Pages

1. Push to GitHub.
2. Go to **Settings → Pages → Source → Deploy from a branch → `main` / `/(root)`**.
3. Your site will be at `https://<username>.github.io/<repo>/`.

## Pages

| File | Route |
|---|---|
| `index.html` | Home |
| `services.html` | Services (12 departments) |
| `doctors.html` | Doctors (9 profiles) |
| `about.html` | About / Mission |
| `contact.html` | Contact + Booking form |

## Tech stack

- Plain HTML5 · CSS3 (custom properties) · Vanilla JS (no frameworks)
- Google Fonts: Fraunces · Inter · IBM Plex Mono
- Zero npm dependencies, zero build step
- Responsive down to 360 px · keyboard accessible · `prefers-reduced-motion` respected

## Customizing

- **Colors / fonts**: edit CSS variables at the top of `assets/style.css`
- **Symptom matcher content**: edit `SYMPTOM_MAP` object in `assets/script.js`
- **Doctors / services**: edit the HTML cards directly in each page file
