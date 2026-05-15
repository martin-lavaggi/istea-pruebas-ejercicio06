const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: 'at2dco',
  allowCypressEnv: false,

  e2e: {
    viewportWidth: 1280,
    viewportHeight: 720,
    defaultCommandTimeout: 20000,
    pageLoadTimeout: 60000,
    retries: { runMode: 2, openMode: 0 },
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
