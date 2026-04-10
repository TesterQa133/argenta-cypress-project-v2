import { topMenuSelectors } from '../../selectors/components/topMenuSelectors';

export class TopMenuPage {
  clickMainMenu(mainMenuSelectorOrText) {
    if (
      typeof mainMenuSelectorOrText === 'string' &&
      (mainMenuSelectorOrText.startsWith('#') ||
        mainMenuSelectorOrText.startsWith('[') ||
        mainMenuSelectorOrText.startsWith('.'))
    ) {
      cy.get(mainMenuSelectorOrText, { timeout: 15000 })
        .should('exist')
        .scrollIntoView()
        .should('be.visible')
        .click();

      return;
    }

    cy.contains(topMenuSelectors.mainMenuButtons, new RegExp(`^\\s*${mainMenuSelectorOrText}\\s*$`, 'i'), {
      timeout: 15000,
    })
      .should('exist')
      .scrollIntoView()
      .should('be.visible')
      .click();
  }

  clickSubMenu(subMenuName) {
    cy.contains(topMenuSelectors.clickableItems, new RegExp(`^\\s*${subMenuName}\\s*$`, 'i'), {
      timeout: 15000,
    })
      .first()
      .click({ force: true }); 
  }

  access(mainMenuSelectorOrText, subMenuName = null) {
    this.clickMainMenu(mainMenuSelectorOrText);

    if (subMenuName) {
      this.clickSubMenu(subMenuName);
    }
  }
}