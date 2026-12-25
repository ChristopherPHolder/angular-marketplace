import { pagesOf } from '@marketplace/core/kinds/feature';

/** Borrowing for money. */
export const routes = pagesOf({ domain: 'services/rentals' }, [
  {
    page: 'own',
    name: 'rental-handover',
    title: 'Rental handover',
    signedIn: true,
    needsId: true,
    load: async () =>
      (await import('@marketplace/services/rentals/feature-rental-handover'))
        .RentalHandoverPage,
  },
]);
