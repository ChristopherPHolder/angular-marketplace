import { pagesOf } from '@marketplace/core/kinds/feature';

/** Having somebody look at it first. */
export const routes = pagesOf({ domain: 'services/inspections' }, [
  {
    page: 'own',
    name: 'book-an-inspection',
    title: 'Book an inspection',
    load: async () =>
      (
        await import(
          '@marketplace/services/inspections/feature-book-an-inspection'
        )
      ).BookAnInspectionPage,
  },
  {
    page: 'own',
    name: 'inspection',
    title: 'Inspection',
    signedIn: true,
    needsId: true,
    load: async () =>
      (await import('@marketplace/services/inspections/feature-inspection'))
        .InspectionPage,
  },
]);
