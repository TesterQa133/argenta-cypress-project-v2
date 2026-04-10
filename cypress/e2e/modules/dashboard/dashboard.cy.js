import { menuMap } from '../../../data/menuMap';
import { DashboardPage } from '../../../pages/modules/dashboard/DashboardPage';

const dashboardPage = new DashboardPage();

describe('Dashboard', { tags: ['@smoke'] }, () => {
  beforeEach(() => {
    cy.loginSession();
    cy.visit('/');
  });

  it('deve validar o acesso ao dashboard', () => {
    cy.navigateByMenu(menuMap.dashboard.main);
    dashboardPage.validateLoaded();
  });
});
