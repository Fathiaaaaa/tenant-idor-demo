# Tenant IDOR demo

A small example of an insecure direct object reference (IDOR) in a multi-tenant app, and its fix.

Looking up a record by ID alone can expose another customer's data. The fix is to limit every lookup to the signed-in user's tenant.

Run with Node.js 22.6 or later:
node --experimental-strip-types --test idor.test.ts

Teaching example with made-up data, written with AI assistance in December 2026.
