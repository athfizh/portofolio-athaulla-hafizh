module.exports = {
  ci: {
    collect: {
      url: ['http://localhost:4173/portofolio-athaulla-hafizh/'],
      startServerCommand: 'npm run preview -- --port 4173 --strictPort',
      startServerReadyPattern: '4173',
      startServerReadyTimeout: 20000,
      numberOfRuns: 2,
      settings: {
        chromeFlags: '--headless=new --no-sandbox',
      },
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.9 }],
        'categories:accessibility': ['error', { minScore: 1 }],
        'categories:best-practices': ['error', { minScore: 0.95 }],
        'categories:seo': ['error', { minScore: 0.95 }],
        'largest-contentful-paint': ['error', { maxNumericValue: 2500 }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.1 }],
        'total-blocking-time': ['error', { maxNumericValue: 200 }],
      },
    },
    upload: {
      target: 'filesystem',
      outputDir: '.lighthouseci',
    },
  },
};
