# Meishi App

Digital business-card and networking product with a marketing site and a logged-in app.

Meishi lets professionals share a living profile, collect contacts at events, and follow up after meetings. The repo contains both the public marketing surface and the authenticated product.

## Routes

Marketing:
- `/` — landing page
- `/pricing` — plans
- `/blog` — product updates and guides

App:
- `/app` — home dashboard
- `/app/contacts` — contact list and follow-ups
- `/(auth)/login` — sign in

## Stack

Next.js App Router. Marketing pages use hero sections and pricing tables; the app uses a persistent shell with navigation and data views.
