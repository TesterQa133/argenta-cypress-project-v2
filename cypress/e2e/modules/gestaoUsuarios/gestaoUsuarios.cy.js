import { menuMap } from '../../../data/menuMap';
import { GestaoUsuariosPage } from '../../../pages/modules/gestaoUsuarios/GestaoUsuariosPage';

const gestaoUsuariosPage = new GestaoUsuariosPage();

describe('Gestão de Usuários', { tags: ['@regression'] }, () => {
  beforeEach(() => {
    cy.loginSession();
    cy.visit('/');
  });

  it('deve acessar Usuários', () => {
    cy.navigateByMenu(menuMap.gestaoUsuarios.main, menuMap.gestaoUsuarios.submenus.usuarios);
    gestaoUsuariosPage.validateLoaded(menuMap.gestaoUsuarios.submenus.usuarios);
  });

  it('deve acessar Roles', () => {
    cy.navigateByMenu(menuMap.gestaoUsuarios.main, menuMap.gestaoUsuarios.submenus.roles);
    gestaoUsuariosPage.validateLoaded(menuMap.gestaoUsuarios.submenus.roles);
  });

  it('deve acessar Perfil', () => {
    cy.navigateByMenu(menuMap.gestaoUsuarios.main, menuMap.gestaoUsuarios.submenus.perfil);
    gestaoUsuariosPage.validateLoaded(menuMap.gestaoUsuarios.submenus.perfil);
  });

  it('deve acessar Agrupamento', () => {
    cy.navigateByMenu(menuMap.gestaoUsuarios.main, menuMap.gestaoUsuarios.submenus.agrupamento);
    gestaoUsuariosPage.validateLoaded(menuMap.gestaoUsuarios.submenus.agrupamento);
  });
});
