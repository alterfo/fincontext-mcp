const js = require('@eslint/js');
const globals = require('globals');

const nodeGlobals = { ...globals.node };
delete nodeGlobals.crypto;

module.exports = [
  {
    ignores: [
      'node_modules/**',
      'coverage/**',
      'infra/**',
      'dist/**',
      'build/**',
      'landing-pdmm/**',
      'landing-aprox/**',
      'functions/mcp/pdmm-assets/**',
      'functions/mcp/aprox-assets/**',
      'src/tracker-client.js',
      '.ralphex/**',
    ],
  },
  js.configs.recommended,
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'script',
      globals: nodeGlobals,
    },
    rules: {
      'no-unused-vars': ['error', { argsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' }],
      'no-console': 'off',
      'no-useless-assignment': 'off',
    },
  },
  {
    files: ['test/**/*.js'],
    languageOptions: {
      globals: globals.jest,
    },
  },
];
