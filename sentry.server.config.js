import * as Sentry from '@sentry/astro';

Sentry.init({
  dsn: 'https://00000000000000000000000000000000@o0000000000000000.ingest.us.sentry.io/0000000000000000',
  sendDefaultPii: false
});
