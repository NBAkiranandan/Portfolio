# Visitor feedback

## Supabase and Vercel

1. Create a free Supabase project. In its SQL Editor run [the schema migration](supabase/migrations/202612180001_feedback.sql) then [the access migration](supabase/migrations/202612180002_feedback_access.sql) once each as the project owner. The schema must stay outside exposed Data API schemas. RLS is enabled and the application uses a dedicated login.
2. Generate three independent random values, e.g. run `openssl rand -hex 32` three times. Keep them in a password manager. Set the database role password privately in the SQL Editor with `ALTER ROLE portfolio_writer PASSWORD 'your-first-generated-value';`. Keep the SQL containing the password out of source control.
3. Copy [.env.example](.env.example) into your local environment without overwriting other settings. Set the same keys as sensitive server variables in Vercel Project Settings → Environment Variables for Production. Use a separate database and secrets for previews and testing. Never prefix these with NEXT_PUBLIC_.

| Variable | Value |
| --- | --- |
| FEEDBACK_DATABASE_URL | In Supabase Connect choose the transaction pooler. Replace the username prefix postgres with portfolio_writer, preserving the project suffix. Use the first generated password. Format `postgresql://portfolio_writer.PROJECT_REF:PASSWORD@POOLER_HOST:6543/postgres`. URL-encode special characters in the password. Omit query parameters. |
| FEEDBACK_SECRET | Second generated value, at least 32 characters. Used for keyed hashes of anonymous IDs, rate buckets and sessions. Rotation invalidates sessions and severs the link to prior visitor submissions. |
| FEEDBACK_ADMIN_PASSWORD | Third generated value, at least 16 characters. Use this to sign in at /admin/feedback. Rotation invalidates existing admin sessions. |

4. Run `npm ci`, `npm run lint`, `npm run build`, `npx tsc --noEmit`, then `npm start`. Open /#feedback and /admin/feedback. Use the normal Next.js Node runtime on Vercel. A static export cannot serve these endpoints. Apply configuration changes with an approved redeployment. Missing database configuration leaves the rest of the site available and shows a retry message in feedback.
5. Verify HTTPS and same-origin access on the final domain. Do not cache /api/feedback or its subpaths. Smoke-test approval in a separate browser profile. Use Sign out on shared devices. No external owner or service key belongs in the browser.

The server uses one connection per warm module with prepared statements disabled and verified TLS except on localhost. See [Supabase connection modes](https://supabase.com/docs/guides/database/connecting-to-postgres) and [Vercel request headers](https://vercel.com/docs/headers/request-headers).

## Behavior and privacy

- GET /api/feedback returns totals, the browser's own entry and up to five recently updated approved notes. PUT creates or replaces the browser's entry. Every call requires the X-Feedback header set to 1. Writes require same-origin JSON. A 409 signals a stale revision. Reload before editing again.
- The anonymous HttpOnly cookie lasts one year from the latest read. Anyone using the same browser profile can see and edit its entry. Clearing cookies or switching devices permits another submission. No fingerprinting. A name is optional and only stored with a comment. Text is rendered literally. Edited text or attribution requires fresh approval.
- /api/feedback/admin handles sign-in (POST), dashboard reads (GET), moderation (PATCH) and sign-out (DELETE). Sessions expire after two hours. The public dashboard shell holds no private data. Summary figures cover all current submissions, including pending and hidden entries. Positive percentage is likes divided by all reactions. Stars are averaged over rated submissions only. Filters apply to the list by original submission date, inclusive UTC. Deleting a comment removes the name too and preserves any rating or reaction. Entries persist until edited or deleted. Review retention periodically.
- Fixed windows allow 12 writes per visitor and 40 per network address per ten minutes, six login attempts per 15 minutes and 120 reads per minute per endpoint. On Vercel the rate limiter hashes the platform's x-vercel-forwarded-for value with a time bucket. Elsewhere it uses a single shared network bucket. Expired buckets and sessions are cleaned on subsequent limited requests. Application tables store no raw addresses. Hosting logs have separate retention.

## Integration tests

Use an empty disposable local PostgreSQL database on 127.0.0.1 with both migrations applied. Set the three variables in the test shell and start the built server with `npm start -- -H 127.0.0.1 -p 3237`. In another shell with the same variables run `node tests/feedback.mjs`. The suite writes real records and deliberately triggers throttling. Recreate the disposable database before repeating. Never point the test server at production.


## TLS maintenance

The shared Supabase pooler uses the public Supabase Root 2021 CA in `src/lib/supabase-ca.ts`. Refresh it from Supabase before April 2031 or when the provider rotates its CA. Keep hostname and chain verification enabled. No extra environment variable is needed.
