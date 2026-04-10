import './commands';
import 'cypress-mochawesome-reporter/register';

beforeEach(() => {
  Cypress.on('uncaught:exception', () => false);
});
