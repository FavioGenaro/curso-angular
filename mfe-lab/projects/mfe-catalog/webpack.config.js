const { shareAll, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  // Identifica el Remote dentro del ecosistema de Module Federation
  name: 'mfe-catalog',

  // Indica qué módulos queremos hacer públicos para otras aplicaciones.
  exposes: {
    './Component': './projects/mfe-catalog/src/app/app.component.ts',
  },

  // shared indica qué dependencias queremos compartir entre las aplicaciones.
  // Esto es importante para evitar duplicación de código y problemas de versión.
  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
  },

});
