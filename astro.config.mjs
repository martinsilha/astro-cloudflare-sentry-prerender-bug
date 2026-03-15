import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sentry from '@sentry/astro';

const enableSentry = import.meta.env.PROD && Boolean(process.env.SENTRY_AUTH_TOKEN?.trim());

export default defineConfig({
  output: 'static',
  integrations: [
    ...(enableSentry ? [sentry()] : [])
  ],
  adapter: cloudflare({
    configPath: './wrangler.jsonc'
  })
});
