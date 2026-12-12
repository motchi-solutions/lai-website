# Audit findings

Lasting findings and open items. Remove an item once it ships.

## Open

- **Confirm the Upstash connection in Vercel:** lai must be connected to the shared `motchi-contact-limits` store (Vercel > Storage), so `KV_REST_API_URL` and `KV_REST_API_TOKEN` exist for Production and Preview. Production fails closed without them: the contact form answers 503.
- **Privacy policy review:** `/privacy-policy` was written from what the code does. Lai should confirm the sheet-access, retention and deletion wording before launch.
