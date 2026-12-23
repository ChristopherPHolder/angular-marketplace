import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The reasons we owe people we restrict.
 * Only for people with `trust-safety.statements-of-reasons.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('trust-safety/statements-of-reasons'),
      permissionGuard('trust-safety.statements-of-reasons.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Statements of reasons',
        resolve: {
          page: pageLayout(
            'trust-safety/statements-of-reasons/statements-of-reasons',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/statements-of-reasons/feature-statements-of-reasons'
            )
          ).StatementsOfReasonsPage,
      },
      {
        path: 'statement-of-reasons/:id',
        title: 'Statement of reasons',
        resolve: {
          page: pageLayout(
            'trust-safety/statements-of-reasons/statement-of-reasons',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/statements-of-reasons/feature-statement-of-reasons'
            )
          ).StatementOfReasonsPage,
      },
      {
        path: 'write-a-statement',
        title: 'Write a statement',
        resolve: {
          page: pageLayout(
            'trust-safety/statements-of-reasons/write-a-statement',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/statements-of-reasons/feature-write-a-statement'
            )
          ).WriteAStatementPage,
      },
      {
        path: 'restriction-mix',
        title: 'Restriction mix',
        resolve: {
          page: pageLayout(
            'trust-safety/statements-of-reasons/restriction-mix',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/statements-of-reasons/feature-restriction-mix'
            )
          ).RestrictionMixPage,
      },
      {
        path: 'template-a-statement',
        title: 'Template a statement',
        resolve: {
          page: pageLayout(
            'trust-safety/statements-of-reasons/template-a-statement',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/statements-of-reasons/feature-template-a-statement'
            )
          ).TemplateAStatementPage,
      },
    ],
  },
];
