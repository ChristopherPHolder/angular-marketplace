// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'addresses',
    canMatch: [moduleGuard('account/addresses')],
    loadChildren: () =>
      import('@marketplace/account/addresses/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
