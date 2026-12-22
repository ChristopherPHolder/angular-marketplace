import { Routes } from '@angular/router';

/** Every page under `/boats`. */
export const boatsRoutes: Routes = [
  {
    path: '',
    title: 'Boats',
    loadComponent: () =>
      import('@marketplace/boats/feature-listings').then(
        (m) => m.BoatsListings,
      ),
  },
];
