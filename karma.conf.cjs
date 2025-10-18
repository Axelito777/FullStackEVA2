// karma.conf.cjs - Archivo de configuración para ejecutar tests con Karma
module.exports = function(config) {
  config.set({
    // PASO 1: Framework de testing
    frameworks: ['jasmine'],

    // PASO 2: Archivos que se van a incluir en los tests
    // SOLO los archivos .spec.js (los tests)
    // NO incluimos los servicios porque usan ES Modules
    files: [
      'src/__tests__/**/*.spec.js'
    ],

    // PASO 3: Navegadores donde se ejecutarán los tests
    browsers: ['ChromeHeadless'],

    // PASO 4: Reportes
    reporters: ['progress'],

    // PASO 5: Puerto del servidor
    port: 9876,

    // PASO 6: Colores en la terminal
    colors: true,

    // PASO 7: Nivel de detalle de los logs
    logLevel: config.LOG_INFO,

    // PASO 8: Configuración de ejecución
    singleRun: true,
    autoWatch: false,

    // PASO 9: Tiempo máximo de espera
    browserNoActivityTimeout: 30000
  });
};