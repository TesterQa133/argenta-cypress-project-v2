import { loginSelectors } from '../../selectors/auth/loginSelectors';
import { routes } from '../../utils/routes';

export class LoginPage {
  visit() {
    cy.visit(routes.login);
    cy.get(loginSelectors.pageContainer).should('be.visible');
  }

  fillEmail(email) {
    cy.get(loginSelectors.emailInput)
      .first()
      .should('be.visible')
      .clear()
      .type(email, { log: false });
  }

  fillPassword(password) {
    cy.get(loginSelectors.passwordInput)
      .first()
      .should('be.visible')
      .clear()
      .type(password, { log: false });
  }

  submit() {
    cy.get(loginSelectors.submitButton)
      .contains(/entrar|login|acessar/i)
      .click({ force: true });
  }

  validateLoginSuccess() {
    cy.url({ timeout: 30000 }).should('not.include', routes.login);
    cy.get(loginSelectors.loggedAreaHint, { timeout: 30000 }).should('exist');
  }
}
