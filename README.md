# Astro Cloudflare + Sentry prerender repro

## Install

```bash
pnpm install
```

## Repro (fails)

```bash
SENTRY_AUTH_TOKEN=fake-token pnpm run build
```

Expected: build succeeds.

Actual: build logs an error during `prerendering static routes` with:

`TypeError: addEventListener(): useCapture must be false`

and writes an empty prerendered file:

```bash
wc -c dist/client/index.html
# 0 dist/client/index.html
```

## Workaround (passes)

In `astro.config.mjs`, change Cloudflare adapter to:

```js
adapter: cloudflare({
  configPath: './wrangler.jsonc',
  prerenderEnvironment: 'node'
})
```

Then rerun:

```bash
SENTRY_AUTH_TOKEN=fake-token pnpm run build
```

Build succeeds.
