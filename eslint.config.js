import js from '@eslint/js';

export default [
  {
    ignores: [
      'node_modules/**',
      // Superseded reference modules; neither file is loaded by index.html.
      'js/lattice.js',
      'js/manifold.js',
    ],
  },
  js.configs.recommended,
  {
    files: ['js/**/*.js'],
    languageOptions: {
      globals: {
        CustomEvent: 'readonly',
        IntersectionObserver: 'readonly',
        document: 'readonly',
        renderMathInElement: 'readonly',
        requestAnimationFrame: 'readonly',
        setTimeout: 'readonly',
        window: 'readonly',
      },
    },
  },
];
