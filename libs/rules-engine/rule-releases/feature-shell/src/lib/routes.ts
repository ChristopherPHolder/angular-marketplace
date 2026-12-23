import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Putting approved rules to work, and taking them back.
 * Only for people with `rules-engine.rule-releases.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('rules-engine/rule-releases'),
      permissionGuard('rules-engine.rule-releases.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Rule releases',
        resolve: {
          page: pageLayout('rules-engine/rule-releases/rule-releases'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/rule-releases/feature-rule-releases'
            )
          ).RuleReleasesPage,
      },
      {
        path: 'rule-release/:id',
        title: 'Rule release',
        resolve: {
          page: pageLayout('rules-engine/rule-releases/rule-release'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/rule-releases/feature-rule-release'
            )
          ).RuleReleasePage,
      },
      {
        path: 'schedule-a-rule-release',
        title: 'Schedule a rule release',
        resolve: {
          page: pageLayout(
            'rules-engine/rule-releases/schedule-a-rule-release',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/rule-releases/feature-schedule-a-rule-release'
            )
          ).ScheduleARuleReleasePage,
      },
      {
        path: 'release-outcomes',
        title: 'Release outcomes',
        resolve: {
          page: pageLayout('rules-engine/rule-releases/release-outcomes'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/rule-releases/feature-release-outcomes'
            )
          ).ReleaseOutcomesPage,
      },
      {
        path: 'roll-back-a-release',
        title: 'Roll back a release',
        resolve: {
          page: pageLayout('rules-engine/rule-releases/roll-back-a-release'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/rule-releases/feature-roll-back-a-release'
            )
          ).RollBackAReleasePage,
      },
    ],
  },
];
