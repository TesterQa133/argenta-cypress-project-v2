const { defineConfig } = require('cypress');
const grep = require('@bahmutov/cy-grep/src/plugin');

module.exports = defineConfig({
  viewportWidth: 1440,
  viewportHeight: 900,
  video: true,
  screenshotOnRunFailure: true,
  defaultCommandTimeout: 12000,
  pageLoadTimeout: 60000,
  retries: {
    runMode: 2,
    openMode: 0,
  },
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    charts: true,
    reportPageTitle: 'Argenta QA Report',
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
  },
  e2e: {
    baseUrl: 'https://portal-release.grupoargenta.com.br',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    setupNodeEvents(on, config) {
      grep(config);
      require('cypress-mochawesome-reporter/plugin')(on);
      return config;
    },
    env: {
      grepFilterSpecs: true,
    },
  },
});
