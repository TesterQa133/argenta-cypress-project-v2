import { dashboardSelectors } from '../../../selectors/modules/dashboard/dashboardSelectors';

export class DashboardPage {
  validateLoaded() {
    cy.get(dashboardSelectors.pageContainer).should('contain.text', 'Dashboard');
  }
}
