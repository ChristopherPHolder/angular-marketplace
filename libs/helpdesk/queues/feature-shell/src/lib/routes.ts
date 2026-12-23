import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Who takes which kind of question.
 * Only for people with `helpdesk.queues.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('helpdesk/queues'),
      permissionGuard('helpdesk.queues.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Support queues',
        resolve: { page: pageLayout('helpdesk/queues/support-queues') },
        loadComponent: async () =>
          (await import('@marketplace/helpdesk/queues/feature-support-queues'))
            .SupportQueuesPage,
      },
      {
        path: 'support-queue/:id',
        title: 'Support queue',
        resolve: { page: pageLayout('helpdesk/queues/support-queue') },
        loadComponent: async () =>
          (await import('@marketplace/helpdesk/queues/feature-support-queue'))
            .SupportQueuePage,
      },
      {
        path: 'create-a-queue',
        title: 'Create a queue',
        resolve: { page: pageLayout('helpdesk/queues/create-a-queue') },
        loadComponent: async () =>
          (await import('@marketplace/helpdesk/queues/feature-create-a-queue'))
            .CreateAQueuePage,
      },
      {
        path: 'queue-balance',
        title: 'Queue balance',
        resolve: { page: pageLayout('helpdesk/queues/queue-balance') },
        loadComponent: async () =>
          (await import('@marketplace/helpdesk/queues/feature-queue-balance'))
            .QueueBalancePage,
      },
      {
        path: 'route-by-skill',
        title: 'Route by skill',
        resolve: { page: pageLayout('helpdesk/queues/route-by-skill') },
        loadComponent: async () =>
          (await import('@marketplace/helpdesk/queues/feature-route-by-skill'))
            .RouteBySkillPage,
      },
    ],
  },
];
