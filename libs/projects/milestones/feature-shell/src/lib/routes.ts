import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The dates a project must hit.
 * Only for people with `projects.milestones.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('projects/milestones'),
      permissionGuard('projects.milestones.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Milestones',
        resolve: { page: pageLayout('projects/milestones/milestones') },
        loadComponent: async () =>
          (await import('@marketplace/projects/milestones/feature-milestones'))
            .MilestonesPage,
      },
      {
        path: 'milestone/:id',
        title: 'Milestone',
        resolve: { page: pageLayout('projects/milestones/milestone') },
        loadComponent: async () =>
          (await import('@marketplace/projects/milestones/feature-milestone'))
            .MilestonePage,
      },
      {
        path: 'plan-a-milestone',
        title: 'Plan a milestone',
        resolve: { page: pageLayout('projects/milestones/plan-a-milestone') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/milestones/feature-plan-a-milestone'
            )
          ).PlanAMilestonePage,
      },
      {
        path: 'roadmap',
        title: 'Roadmap',
        resolve: { page: pageLayout('projects/milestones/roadmap') },
        loadComponent: async () =>
          (await import('@marketplace/projects/milestones/feature-roadmap'))
            .RoadmapPage,
      },
      {
        path: 'move-a-milestone',
        title: 'Move a milestone',
        resolve: { page: pageLayout('projects/milestones/move-a-milestone') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/milestones/feature-move-a-milestone'
            )
          ).MoveAMilestonePage,
      },
    ],
  },
];
