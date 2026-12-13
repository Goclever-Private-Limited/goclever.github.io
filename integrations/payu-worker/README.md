# PayU hash service

The website is static (GitHub Pages), so it cannot hold the PayU **salt** or receive PayU's
`surl`/`furl` POST callbacks. This small Fetch-API worker does both:

| Route | Called by | Does |
| --- | --- | --- |
| `POST /payu/initiate` | `/book/checkout` (browser) | Validates the booking, fixes the amount per plan **server-side**, returns PayU form fields + SHA-512 hash |
| `POST /payu/callback` | PayU (`surl` and `furl`) | Verifies the reverse hash and amount, then `303` redirects to `/book/payment-success` or `/book/payment-failed` |

## Deploy (Cloudflare Workers)

```bash
cd integrations/payu-worker
cp wrangler.toml.example wrangler.toml   # edit SITE_URL / WORKER_URL
npx wrangler secret put PAYU_KEY
npx wrangler secret put PAYU_SALT
npx wrangler deploy
```

Then build the site with:

```bash
PUBLIC_PAYU_MODE=test
PUBLIC_PAYU_HASH_ENDPOINT=https://pay.goclever.in/payu/initiate
```

(For GitHub Pages, add these as repository **variables** and expose them to the build step.)

## Test mode

Use the test merchant key and salt from your PayU dashboard (Developers → API keys, test mode)
with `PAYU_MODE=test`; payments go to `https://test.payu.in/_payment` and PayU's test cards/UPI
IDs work. Switch to `live` only after PayU activates the merchant account.

## Security

- The salt lives only in worker secrets; never in the repo or the browser bundle.
- Amounts are taken from `PLANS` in `worker.js`, never from the request. Keep it in sync with `src/data/booking.ts`.
- Callback hashes are verified with a constant-time comparison and the amount is re-checked.
- CORS allows only `SITE_URL`.
- Set `BOOKING_WEBHOOK_URL` to receive `booking.created`, `payment.success` and `payment.failed` events
  (otherwise bookings are visible only in the PayU dashboard via `udf1` = booking reference).
