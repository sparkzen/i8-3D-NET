# Pi Network setup — 8i 3D Market

## Domain validation key
1. Open Pi Browser and go to `pi://develop.pinet.com`.
2. Open your registered app and copy its exact validation key.
3. Replace the entire contents of `public/validation-key.txt` with that key only.
4. Deploy. Confirm the file is reachable at `https://YOUR-REGISTERED-APP-URL/validation-key.txt`.
5. Trigger domain verification in the Pi Developer Portal. Keep the file in place.

Do not use a guessed/generated key. The key must be copied from your own Developer Portal.

## Vercel environment variables
Set `PI_API_KEY` (server-only), `NEXT_PUBLIC_PI_SANDBOX` (`true` for Testnet, `false` for Mainnet), `NEXT_PUBLIC_SITE_URL`, and the Supabase variables from `.env.example`. Never prefix `PI_API_KEY` with `NEXT_PUBLIC_` and never commit real secrets.

## Included integration
- Official Pi SDK script loaded from `https://sdk.minepi.com/pi-sdk.js`.
- Pi SDK initialization and `Pi.authenticate(["username","payments"])`.
- Server verification through `GET https://api.minepi.com/v2/me`.
- Server endpoints for payment approval and completion.

## Production safety work still required
This is a Pi connection scaffold, not a fully secured checkout. Before accepting payments:
- Create orders in your database before starting a payment.
- Verify payment belongs to this app and matches the stored buyer, product and exact amount before approval.
- Verify successful completion response, reconcile incomplete payments and atomically mark the matching order paid.
- Generate private, short-lived download links only after verified payment completion.
- Add authenticated sessions, rate limiting, idempotency and admin review.
Never trust prices, buyer IDs or product IDs sent only by the browser.

Official docs:
- https://developers.minepi.com/docs/build-first-app/Production
- https://developers.minepi.com/docs/accept-payment/Payments
- https://developers.minepi.com/docs/api-reference/PlatformAPI
