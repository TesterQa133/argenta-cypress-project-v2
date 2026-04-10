import { menuMap } from '../../../data/menuMap';
import { RelatoriosPage } from '../../../pages/modules/relatorios/RelatoriosPage';

const relatoriosPage = new RelatoriosPage();

describe('Relatórios', { tags: ['@regression'] }, () => {
  beforeEach(() => {
    cy.loginSession();
    cy.visit('/');
  });

  it('deve acessar Depósito antecipado', () => {
    cy.navigateByMenu(menuMap.relatorios.main, menuMap.relatorios.submenus.depositoAntecipado);
    relatoriosPage.validateLoaded(menuMap.relatorios.submenus.depositoAntecipado);
  });

  it('deve acessar Minhas compras', () => {
    cy.navigateByMenu(menuMap.relatorios.main, menuMap.relatorios.submenus.minhasCompras);
    relatoriosPage.validateLoaded(menuMap.relatorios.submenus.minhasCompras);
  });
});
