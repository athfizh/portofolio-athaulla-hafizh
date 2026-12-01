import { defineConfig } from 'vite';
import { createHash } from 'node:crypto';

/**
 * Injects a Content-Security-Policy meta tag into the production HTML only.
 * The inline JSON-LD block is allowed by hash, so no 'unsafe-inline' is needed
 * for scripts. Dev server is untouched, so HMR keeps working.
 */
function cspPlugin() {
  return {
    name: 'inject-csp',
    apply: 'build',
    transformIndexHtml(html) {
      const inlineScripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)];
      const hashes = inlineScripts
        .map((m) => `'sha256-${createHash('sha256').update(m[1], 'utf8').digest('base64')}'`)
        .join(' ');

      const csp = [
        "default-src 'self'",
        "base-uri 'self'",
        "object-src 'none'",
        "form-action 'none'",
        `script-src 'self'${hashes ? ' ' + hashes : ''}`,
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        'font-src https://fonts.gstatic.com',
        "img-src 'self' data:",
        "connect-src 'self'",
        "manifest-src 'self'",
        'upgrade-insecure-requests',
      ].join('; ');

      return {
        html,
        tags: [
          {
            tag: 'meta',
            attrs: { 'http-equiv': 'Content-Security-Policy', content: csp },
            injectTo: 'head-prepend',
          },
        ],
      };
    },
  };
}

export default defineConfig({
  // GitHub Pages base path; must match the repository name.
  base: '/portofolio-athaulla-hafizh/',
  plugins: [cspPlugin()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
  server: {
    port: 3000,
    open: true,
    watch: {
      usePolling: true,
      interval: 300,
    },
  },
});
