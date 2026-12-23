import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * How quickly customers hear from us.
 * Only for people with `helpdesk.sla.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('helpdesk/sla'),
      permissionGuard('helpdesk.sla.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Service promises',
        resolve: { page: pageLayout('helpdesk/sla/service-promises') },
        loadComponent: async () =>
          (await import('@marketplace/helpdesk/sla/feature-service-promises'))
            .ServicePromisesPage,
      },
      {
        path: 'service-promise/:id',
        title: 'Service promise',
        resolve: { page: pageLayout('helpdesk/sla/service-promise') },
        loadComponent: async () =>
          (await import('@marketplace/helpdesk/sla/feature-service-promise'))
            .ServicePromisePage,
      },
      {
        path: 'define-a-service-promise',
        title: 'Define a service promise',
        resolve: { page: pageLayout('helpdesk/sla/define-a-service-promise') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/sla/feature-define-a-service-promise'
            )
          ).DefineAServicePromisePage,
      },
      {
        path: 'promise-attainment',
        title: 'Promise attainment',
        resolve: { page: pageLayout('helpdesk/sla/promise-attainment') },
        loadComponent: async () =>
          (await import('@marketplace/helpdesk/sla/feature-promise-attainment'))
            .PromiseAttainmentPage,
      },
      {
        path: 'set-business-hours',
        title: 'Set business hours',
        resolve: { page: pageLayout('helpdesk/sla/set-business-hours') },
        loadComponent: async () =>
          (await import('@marketplace/helpdesk/sla/feature-set-business-hours'))
            .SetBusinessHoursPage,
      },
    ],
  },
];
