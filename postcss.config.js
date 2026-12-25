const babelConfig = require('./babel.config.js');

module.exports = {
  plugins: {
    '@stylexjs/postcss-plugin': {
      include: ['app/**/*.{ts,tsx}', 'components/**/*.{ts,tsx}', 'sites/**/*.{ts,tsx}'],
      babelConfig,
      useCSSLayers: true,
    },
  },
};
