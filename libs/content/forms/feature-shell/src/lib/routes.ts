import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Questions people fill in, and what they answered.
 * Only for people with `content.forms.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('content/forms'),
      permissionGuard('content.forms.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Forms',
        resolve: { page: pageLayout('content/forms/forms') },
        loadComponent: async () =>
          (await import('@marketplace/content/forms/feature-forms')).FormsPage,
      },
      {
        path: 'form-builder',
        title: 'Form builder',
        resolve: { page: pageLayout('content/forms/form-builder') },
        loadComponent: async () =>
          (await import('@marketplace/content/forms/feature-form-builder'))
            .FormBuilderPage,
      },
      {
        path: 'form-answers',
        title: 'Form answers',
        resolve: { page: pageLayout('content/forms/form-answers') },
        loadComponent: async () =>
          (await import('@marketplace/content/forms/feature-form-answers'))
            .FormAnswersPage,
      },
    ],
  },
];
