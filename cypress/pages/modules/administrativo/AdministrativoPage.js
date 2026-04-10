import { administrativoSelectors } from '../../../selectors/modules/administrativo/administrativoSelectors';

export class AdministrativoPage {
  validateLoaded(expectedText) {
    cy.get(administrativoSelectors.pageContainer).should('contain.text', expectedText);
  }
}
