import * as Sentry from '@sentry/sveltekit';

const deny = ['forwarded', '-ip', 'remote-', 'via', '-user'];

Sentry.init({
	dsn: 'https://36785717d7515c716739be703f35c5fb@o494455.ingest.us.sentry.io/4510401557823488',

	tracesSampleRate: 1.0,

	// Sentry v11 collects user info and request bodies by default, keep those off on the server
	// https://docs.sentry.io/platforms/javascript/guides/sveltekit/configuration/options/#dataCollection
	dataCollection: {
		userInfo: false,
		cookies: { deny },
		httpHeaders: { request: { deny }, response: { deny } },
		httpBodies: [],
		urlQueryParams: { deny }
	}

	// uncomment the line below to enable Spotlight (https://spotlightjs.com)
	// spotlight: import.meta.env.DEV,
});
