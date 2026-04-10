import { LoginPage } from '../pages/auth/LoginPage';
import { TopMenuPage } from '../pages/components/TopMenuPage';

const loginPage = new LoginPage();
const topMenuPage = new TopMenuPage();

Cypress.Commands.add('loginViaUI', (email, password) => {
  const userEmail = email || Cypress.env('userEmail');
  const userPassword = password || Cypress.env('userPassword');

  expect(userEmail, 'userEmail no cypress.env.json').to.be.a('string').and.not.be.empty;
  expect(userPassword, 'userPassword no cypress.env.json').to.be.a('string').and.not.be.empty;

  loginPage.visit();
  loginPage.fillEmail(userEmail);
  loginPage.fillPassword(userPassword);
  loginPage.submit();
  loginPage.validateLoginSuccess();
});

Cypress.Commands.add('loginSession', () => {
  cy.session([Cypress.env('userEmail')], () => {
    cy.loginViaUI();
  });
});

Cypress.Commands.add('navigateByMenu', (mainMenu, subMenu) => {
  topMenuPage.access(mainMenu, subMenu);
});

Cypress.Commands.add('navigateByPath', (menuPath) => {
  topMenuPage.accessPath(menuPath);
});

Cypress.Commands.add('visitAuthenticatedRoute', (route) => {
  expect(route, 'route').to.be.a('string').and.not.be.empty;

  cy.loginSession();
  cy.visit(route);
  cy.url().should('include', route);
});