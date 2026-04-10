import { menuMap } from '../../../data/menuMap';
import { routes } from '../../../utils/routes';
import { AdministrativoPage } from '../../../pages/modules/administrativo/AdministrativoPage';

const administrativoPage = new AdministrativoPage();

describe('Administrativo', { tags: ['@regression'] }, () => {
  beforeEach(() => {
    cy.loginSession();
    cy.visit('/');
  });

   it('deve acessar Consulta > Item', () => {
    cy.visitAuthenticatedRoute(routes.administrativo.consultaItem);
    administrativoPage.validateLoaded('Grupo');
  });

  it('deve acessar Consulta > Grupo', () => {
    cy.visitAuthenticatedRoute(routes.administrativo.consultaGrupo);
    administrativoPage.validateLoaded('Grupo');
  });

  it('deve acessar Consulta > Unidade', () => {
    cy.visitAuthenticatedRoute(routes.administrativo.consultaUnidade);
    administrativoPage.validateLoaded('Unidade');
  });

  it('deve acessar Marketing > Carrossel', () => {
    cy.visitAuthenticatedRoute(routes.administrativo.marketingCarrossel);
    administrativoPage.validateLoaded('Carrossel');
  });

  it('deve acessar Marketing > Noticias', () => {
    cy.visitAuthenticatedRoute(routes.administrativo.marketingNoticias);
    administrativoPage.validateLoaded('Noticias');
  });

  it('deve acessar Agrupamento restrição', () => {
    cy.navigateByMenu(menuMap.administrativo.main, menuMap.administrativo.submenus.agrupamentoRestricao);
    administrativoPage.validateLoaded(menuMap.administrativo.submenus.agrupamentoRestricao);
  });

  it('deve acessar Segmento de credito', () => {
    cy.navigateByMenu(menuMap.administrativo.main, menuMap.administrativo.submenus.segmentoCredito);
    administrativoPage.validateLoaded(menuMap.administrativo.submenus.segmentoCredito);
  });

  it('deve acessar Recado PDV', () => {
    cy.navigateByMenu(menuMap.administrativo.main, menuMap.administrativo.submenus.recadoPDV);
    administrativoPage.validateLoaded(menuMap.administrativo.submenus.recadoPDV);
  });

  it('deve acessar Parametros', () => {
    cy.navigateByMenu(menuMap.administrativo.main, menuMap.administrativo.submenus.parametros);
    administrativoPage.validateLoaded(menuMap.administrativo.submenus.parametros);
  });

  it('deve acessar Gerenciamento de unidades', () => {
    cy.navigateByMenu(menuMap.administrativo.main, menuMap.administrativo.submenus.gerenciamentoUnidades);
    administrativoPage.validateLoaded(menuMap.administrativo.submenus.gerenciamentoUnidades);
  });
});