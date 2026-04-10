import { gestaoUsuariosSelectors } from '../../../selectors/modules/gestaoUsuarios/gestaoUsuariosSelectors';

export class GestaoUsuariosPage {
  validateLoaded(expectedText) {
    cy.get(gestaoUsuariosSelectors.pageContainer).should('contain.text', expectedText);
  }
}
