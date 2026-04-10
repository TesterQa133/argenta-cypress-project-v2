import { relatoriosSelectors } from '../../../selectors/modules/relatorios/relatoriosSelectors';

export class RelatoriosPage {
  validateLoaded(expectedText) {
    cy.get(relatoriosSelectors.pageContainer).should('contain.text', expectedText);
  }
}
