# Bahl Trading Company website

A responsive steel-trading storefront with CSS 3D product visuals, daily rates, a cart, Supabase-backed order storage and WhatsApp checkout.

## Files
- `index.html` — customer website
- `styles.css` — responsive design and 3D CSS effects
- `app.js` — catalogue, cart and order workflow
- `admin.html` / `admin.js` — private admin login and rate editor
- `config.js` — Supabase project URL, anon key and WhatsApp number
- `supabase-setup.sql` — database tables and row-level security policies

## Setup
1. Create a Supabase project.
2. Open SQL Editor and run all of `supabase-setup.sql`.
3. In Authentication settings, disable public sign-ups. Create the admin user yourself in the Supabase dashboard (Authentication > Users > Add user).
4. Copy the project URL and anon/public key into `config.js`. Never use the service-role key in browser code.
5. Run locally using a static server, for example `python -m http.server 8000`, then open `http://localhost:8000`.
6. Sign in at `/admin.html`, update rates and test a sample order.
7. Publish the folder to your static hosting provider (GitHub Pages, Netlify, or your existing host).

## Important notes
- The WhatsApp order number is configured as `919219532231`.
- Orders are stored in Supabase before the WhatsApp tab opens. A database failure stops checkout rather than silently losing the order.
- Rates are blank until the business enters them in the admin dashboard. Do not publish guessed rates.
- The initial delivery settings form stores settings for later operational use; delivery charges and area eligibility still need to be confirmed by staff on WhatsApp.
- Before production launch, tighten admin access further if multiple authenticated users will exist. Keep public sign-ups disabled.
