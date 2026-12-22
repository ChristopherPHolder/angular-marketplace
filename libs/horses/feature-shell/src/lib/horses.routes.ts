import { Routes } from '@angular/router';

/** Every page under `/horses`. */
export const horsesRoutes: Routes = [
  {
    path: '',
    title: 'Horses',
    loadComponent: () =>
      import('@marketplace/horses/feature-listings').then(
        (m) => m.HorsesListings,
      ),
  },
];
