import { gestaoSelectors } from '../../../selectors/modules/gestao/gestaoSelectors';

export class GestaoPage {
  validateLoaded(expectedText) {
    cy.get(gestaoSelectors.pageContainer).should('contain.text', expectedText);
  }
}
