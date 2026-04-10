import { frotaSelectors } from '../../../selectors/modules/frota/frotaSelectors';

export class FrotaPage {
  validateLoaded(expectedText) {
    cy.get(frotaSelectors.pageContainer).should('contain.text', expectedText);
  }

  clicarNovaPlaca() {
    
    cy.contains('button, a, span', /nova placa/i, { timeout: 15000 })
      .first()
      .click({ force: true });
  }

  preencherDadosVeiculo(placa, descricao) {
    // Busca a Placa
    cy.get('input[name*="placa"], input[id*="placa"], input[formcontrolname*="placa"], input[placeholder*="Placa"]')
      .first()
      .should('be.visible')
      .clear()
      .type(placa);

    
    cy.get('textarea, input[name*="descri"], input[id*="descri"], input[formcontrolname*="descri"]')
      .first()
      .should('be.visible')
      .clear()
      .type(`${descricao}{enter}`); 
  }

  clicarProximo() {
    
    cy.contains('button', /pr[oó]ximo/i, { timeout: 15000 })
      .should('not.be.disabled')
      .click(); 
  }

avancarAteSalvar() {
  
    const cliquesRestantes = 3; 

    for (let i = 0; i < cliquesRestantes; i++) {
     
      cy.wait(2000); 

      
      cy.get('button')
        .contains(/pr[oó]ximo/i)
        .should('be.visible')
        .should('not.be.disabled')
        .click();
      
      cy.log(`Clique de transição ${i + 1} realizado`);
    }

    
    cy.wait(2000);
    cy.get('button')
      .contains(/salvar/i)
      .should('be.visible')
      .click();
  }
}