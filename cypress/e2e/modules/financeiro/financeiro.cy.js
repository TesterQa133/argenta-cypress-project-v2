import { menuMap } from '../../../data/menuMap';
import { FinanceiroPage } from '../../../pages/modules/financeiro/FinanceiroPage';

const financeiroPage = new FinanceiroPage();

describe('Financeiro', { tags: ['@regression'] }, () => {
  beforeEach(() => {
    cy.loginSession();
    cy.visit('/');
  });

  it('deve acessar Depósito antecipado', () => {
    cy.navigateByMenu(menuMap.financeiro.main, menuMap.financeiro.submenus.depositoAntecipado);
    financeiroPage.validateLoaded(menuMap.financeiro.submenus.depositoAntecipado);
  });

  it('deve acessar Faturamento', () => {
    cy.navigateByMenu(menuMap.financeiro.main, menuMap.financeiro.submenus.faturamento);
    financeiroPage.validateLoaded(menuMap.financeiro.submenus.faturamento);
  });
});
