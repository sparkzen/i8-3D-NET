# 8i 3D Market

A Next.js starter marketplace for original 3D-printable digital designs.

## Included
- Responsive marketplace landing page
- Product submission UI for STL / 3MF / OBJ
- Supabase database schema and private storage bucket
- Vercel deployment configuration
- Pi payment integration placeholder (not payment-enabled)

## 1. Upload to GitHub
Create or open your repository, upload the contents of this folder (not the ZIP itself), and commit.

## 2. Configure Supabase
1. Create a project at https://supabase.com.
2. Open SQL Editor and run `supabase/schema.sql`.
3. Copy Project URL and anon/public key into Vercel environment variables.
4. Configure Supabase Auth providers and secure profile creation.
5. Review and tighten Storage policies before production use.

## 3. Deploy to Vercel
1. Import the GitHub repository at https://vercel.com/new.
2. Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_PI_APP_ID`, `PI_API_KEY`, and `NEXT_PUBLIC_SITE_URL`.
3. Deploy. Do not expose service-role or Pi API secrets with `NEXT_PUBLIC_`.

## 4. Domain 8i.pi
Add the domain in Vercel only if your domain provider / Pi domain configuration supports the DNS records Vercel requests. Pi Browser domain routing and ordinary DNS hosting are not automatically interchangeable. Follow the domain management instructions for your claimed Pi domain and use the supported Pi Browser URL.

## 5. Pi payments
The `/api/pi/approve` route is deliberately a safe placeholder. Before accepting Pi:
- Implement the current official Pi SDK flow in the client.
- Verify and approve payments server-side with the official Pi Platform API.
- Complete payment server callbacks / completion handling.
- Store verified payment IDs and order states in the database.
- Release a private download only after server-side payment verification.
Consult https://developers.minepi.com/ for current SDK and API requirements.

## Important production checklist
This is a deployable starter, not a fully audited production marketplace. Authentication, seller identity, admin moderation, payment verification, purchase entitlements, signed download links, refunds, taxes, abuse controls, and legal policies must be completed and tested before taking real payments. Do not upload secret keys to GitHub.


## Pi Network setup
See `PI-SETUP.md`. Replace `public/validation-key.txt` with the exact key from your Pi Developer Portal. Pi authentication verification and server payment approval/completion routes are included; secure order verification and fulfillment remain required before production sales.
