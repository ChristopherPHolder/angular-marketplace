import { pagesOf } from '@marketplace/core/kinds/feature';

/** Paying over time. */
export const routes = pagesOf({ domain: 'services/finance' }, [
  {
    page: 'own',
    name: 'finance-calculator',
    title: 'Finance calculator',
    load: async () =>
      (await import('@marketplace/services/finance/feature-finance-calculator'))
        .FinanceCalculatorPage,
  },
  {
    page: 'own',
    name: 'finance-application',
    title: 'Finance application',
    signedIn: true,
    load: async () =>
      (
        await import(
          '@marketplace/services/finance/feature-finance-application'
        )
      ).FinanceApplicationPage,
  },
  {
    page: 'own',
    name: 'my-loan',
    title: 'My loan',
    signedIn: true,
    needsId: true,
    load: async () =>
      (await import('@marketplace/services/finance/feature-my-loan'))
        .MyLoanPage,
  },
]);
