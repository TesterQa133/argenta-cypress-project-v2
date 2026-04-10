import { menuMap } from '../../data/menuMap';
import { TopMenuPage } from '../../pages/components/TopMenuPage';

const menuPage = new TopMenuPage();

describe('Smoke - Menus principais', { tags: ['@smoke'] }, () => {
  beforeEach(() => {
    cy.loginSession();
    cy.visit('/');
  });

  it('deve exibir os menus principais do topo', () => {
    menuPage.validateMenuVisible(menuMap.dashboard.main);
    menuPage.validateMenuVisible(menuMap.financeiro.main);
    menuPage.validateMenuVisible(menuMap.relatorios.main);
    menuPage.validateMenuVisible(menuMap.frota.main);
    menuPage.validateMenuVisible(menuMap.administrativo.main);
    menuPage.validateMenuVisible(menuMap.gestaoUsuarios.main);
    menuPage.validateMenuVisible(menuMap.gestao.main);
  });
});
