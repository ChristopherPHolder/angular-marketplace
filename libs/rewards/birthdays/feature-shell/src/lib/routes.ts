import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the birthdays of a page show.
 * Only for people with `rewards.birthdays.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('rewards/birthdays'),
      permissionGuard('rewards.birthdays.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Milestone rewards',
        resolve: { page: pageLayout('rewards/birthdays/milestone-rewards') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/birthdays/feature-milestone-rewards'
            )
          ).MilestoneRewardsPage,
      },
      {
        path: 'milestone-reward/:id',
        title: 'Milestone reward',
        resolve: { page: pageLayout('rewards/birthdays/milestone-reward') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/birthdays/feature-milestone-reward'
            )
          ).MilestoneRewardPage,
      },
      {
        path: 'create-a-milestone-reward',
        title: 'Create a milestone reward',
        resolve: {
          page: pageLayout('rewards/birthdays/create-a-milestone-reward'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/birthdays/feature-create-a-milestone-reward'
            )
          ).CreateAMilestoneRewardPage,
      },
      {
        path: 'milestone-uptake',
        title: 'Milestone uptake',
        resolve: { page: pageLayout('rewards/birthdays/milestone-uptake') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/birthdays/feature-milestone-uptake'
            )
          ).MilestoneUptakePage,
      },
      {
        path: 'exclude-members',
        title: 'Exclude members',
        resolve: { page: pageLayout('rewards/birthdays/exclude-members') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/birthdays/feature-exclude-members'
            )
          ).ExcludeMembersPage,
      },
    ],
  },
];
