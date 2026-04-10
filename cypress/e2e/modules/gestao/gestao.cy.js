import { menuMap } from '../../../data/menuMap';
import { GestaoPage } from '../../../pages/modules/gestao/GestaoPage';

const gestaoPage = new GestaoPage();

describe('Gestão', { tags: ['@regression'] }, () => {
  beforeEach(() => {
    cy.loginSession();
    cy.visit('/');
  });

  Object.values(menuMap.gestao.submenus).forEach((submenu) => {
    it(`deve acessar ${submenu}`, () => {
      cy.navigateByMenu(menuMap.gestao.main, submenu);
      gestaoPage.validateLoaded(submenu);
    });
  });
});
