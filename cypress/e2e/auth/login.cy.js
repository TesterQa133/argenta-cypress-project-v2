import { LoginPage } from '../../pages/auth/LoginPage';

const loginPage = new LoginPage();

describe('Auth - Login', { tags: ['@smoke'] }, () => {
  it('deve realizar login com sucesso', () => {
    const email = Cypress.env('userEmail');
    const password = Cypress.env('userPassword');

    expect(email, 'userEmail no cypress.env.json').to.be.a('string').and.not.be.empty;
    expect(password, 'userPassword no cypress.env.json').to.be.a('string').and.not.be.empty;

    loginPage.visit();
    loginPage.fillEmail(email);
    loginPage.fillPassword(password);
    loginPage.submit();
    loginPage.validateLoginSuccess();
  });
});
