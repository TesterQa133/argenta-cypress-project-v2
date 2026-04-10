import { menuMap } from '../../../data/menuMap';
import { FrotaPage } from '../../../pages/modules/frota/FrotaPage';

const frotaPage = new FrotaPage();

describe('Frota', { tags: ['@regression'] }, () => {
  beforeEach(() => {
    cy.loginSession();
    cy.visit('/');
  });

it('deve acessar Placas e iniciar um novo cadastro de veículo', () => {
    cy.navigateByMenu(menuMap.frota.main, menuMap.frota.submenus.placas);
    
    frotaPage.clicarNovaPlaca();
    frotaPage.preencherDadosVeiculo('CXZ7B41', 'Teste qa Janio');

    // Primeiro clique
    frotaPage.clicarProximo();

    // Mais 3 cliques para passar pelas outras abas e Salvar no fim
    frotaPage.avancarAteSalvar();
  });
});