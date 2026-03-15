# Suggested issue title

`@astrojs/cloudflare workerd prerender + @sentry/astro logs "addEventListener(): useCapture must be false" and writes empty prerendered HTML`

## Astro Info

```text
Astro                    v6.0.4
Vite                     v7.3.1
Node                     v22.19.0
System                   Linux (x64)
Package Manager          pnpm
Output                   static
Adapter                  @astrojs/cloudflare (v13.1.1)
Integrations             none
```

## If this issue only occurs in one browser, which browser is a problem?

N/A (build-time issue)

## Describe the Bug

Using Astro static output with the Cloudflare adapter and Sentry enabled at build time causes Cloudflare's default `workerd` prerender environment to throw:

`TypeError: addEventListener(): useCapture must be false`

during `prerendering static routes`.

Minimal repro setup:

- `astro@6.0.4`
- `@astrojs/cloudflare@13.1.1`
- `@sentry/astro@10.43.0`
- `@sentry/cloudflare@10.43.0`
- `SENTRY_AUTH_TOKEN` is set (any non-empty value)
- `sentry.client.config.js` and `sentry.server.config.js` call `Sentry.init(...)`
- Cloudflare adapter uses default prerender environment (`workerd`)

Observed behavior in repro:

1. `SENTRY_AUTH_TOKEN=fake-token pnpm run build`
2. Build logs the `useCapture must be false` stack during prerender
3. Build still finishes as complete
4. `dist/client/index.html` is empty (`0` bytes), indicating broken prerender output

Error stack in repro points into generated `.prerender` chunk with calls like:

- `whenReady`
- `onTTFB`
- `instrumentTtfb`
- `startTrackingWebVitals`

## What's the expected result?

Build should either:

- prerender correctly without runtime errors, producing non-empty HTML, or
- fail hard with a non-zero exit code instead of silently producing empty prerender output.

## Link to Minimal Reproducible Example

`https://github.com/<your-username>/astro-cloudflare-sentry-prerender-bug`

## Participation

I am willing to submit a pull request for this issue.

## Extra context / workaround

Workaround in repro:

```js
adapter: cloudflare({
  configPath: './wrangler.jsonc',
  prerenderEnvironment: 'node'
})
```

With `prerenderEnvironment: 'node'`, the same project builds and prerenders correctly.
