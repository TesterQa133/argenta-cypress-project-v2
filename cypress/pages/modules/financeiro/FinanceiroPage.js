import { financeiroSelectors } from '../../../selectors/modules/financeiro/financeiroSelectors';

export class FinanceiroPage {
  validateLoaded(expectedText) {
    cy.get(financeiroSelectors.pageContainer).should('contain.text', expectedText);
  }
}
