import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * When the market writes to somebody, and when it holds back.
 * Only for people with `rules-engine.notifications-logic.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('rules-engine/notifications-logic'),
      permissionGuard('rules-engine.notifications-logic.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Sending conditions',
        resolve: {
          page: pageLayout(
            'rules-engine/notifications-logic/sending-conditions',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/notifications-logic/feature-sending-conditions'
            )
          ).SendingConditionsPage,
      },
      {
        path: 'sending-condition/:id',
        title: 'Sending condition',
        resolve: {
          page: pageLayout(
            'rules-engine/notifications-logic/sending-condition',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/notifications-logic/feature-sending-condition'
            )
          ).SendingConditionPage,
      },
      {
        path: 'define-when-to-notify',
        title: 'Define when to notify',
        resolve: {
          page: pageLayout(
            'rules-engine/notifications-logic/define-when-to-notify',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/notifications-logic/feature-define-when-to-notify'
            )
          ).DefineWhenToNotifyPage,
      },
      {
        path: 'suppression-figures',
        title: 'Suppression figures',
        resolve: {
          page: pageLayout(
            'rules-engine/notifications-logic/suppression-figures',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/notifications-logic/feature-suppression-figures'
            )
          ).SuppressionFiguresPage,
      },
      {
        path: 'test-a-condition',
        title: 'Test a condition',
        resolve: {
          page: pageLayout('rules-engine/notifications-logic/test-a-condition'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/notifications-logic/feature-test-a-condition'
            )
          ).TestAConditionPage,
      },
    ],
  },
];
