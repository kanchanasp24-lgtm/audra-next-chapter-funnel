# Crafting Your Next Chapter: Lead Magnet Funnel

Lead magnet funnel for **Dr. Audra Verrier**, Career & Life Design Architect.

A static site with no build step. Plain HTML, CSS and JavaScript.

## Pages

| Page | Purpose |
|---|---|
| `index.html` | Free guide opt-in (main landing page) |
| `thank-you.html` | Guide delivery + bridge to the membership |
| `join.html` | Offer, pricing, 3-month upsell, application form, FAQ |
| `applied.html` | After the application form |
| `welcome.html` | After purchase |
| `guide.html` | The free Next Chapter Starter Guide (fill in on screen or save as PDF) |
| `privacy.html`, `terms.html` | Legal templates (need review before launch) |

## Preview locally

Open `index.html` in a browser. Until the settings below are filled in, the funnel runs in **preview mode**: forms don't send anything, and checkout buttons go to the welcome page.

## Configure before launch

All settings are at the top of [`assets/js/funnel.js`](assets/js/funnel.js): CC360 webhooks, checkout links, prices, the Calendly link, the text number, and the qualifier video.

Full setup, CC360 wiring, email/SMS drafts and the launch checklist: [`FUNNEL-SETUP.md`](FUNNEL-SETUP.md).

## Deploy

Any static host works: GitHub Pages, Netlify, Vercel, or upload into CC360 / HighLevel.

**GitHub Pages:** Settings → Pages → Source: *Deploy from a branch* → `main` / root.

Canonical URLs, `sitemap.xml` and social tags assume `https://audraverrier.com/`. If you host somewhere else, find and replace that domain.
