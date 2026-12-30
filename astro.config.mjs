import { defineConfig } from 'astro/config';

// Set SITE_URL when building for the real address (https://example.com).
// Link previews need it: without it the page leaves out its preview image.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
});
