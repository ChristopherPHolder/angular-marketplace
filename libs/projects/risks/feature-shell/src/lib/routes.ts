import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What might go wrong, and what we do about it.
 * Only for people with `projects.risks.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('projects/risks'),
      permissionGuard('projects.risks.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Risk register',
        resolve: { page: pageLayout('projects/risks/risk-register') },
        loadComponent: async () =>
          (await import('@marketplace/projects/risks/feature-risk-register'))
            .RiskRegisterPage,
      },
      {
        path: 'risk/:id',
        title: 'Risk',
        resolve: { page: pageLayout('projects/risks/risk') },
        loadComponent: async () =>
          (await import('@marketplace/projects/risks/feature-risk')).RiskPage,
      },
      {
        path: 'raise-a-risk',
        title: 'Raise a risk',
        resolve: { page: pageLayout('projects/risks/raise-a-risk') },
        loadComponent: async () =>
          (await import('@marketplace/projects/risks/feature-raise-a-risk'))
            .RaiseARiskPage,
      },
      {
        path: 'risk-heatmap',
        title: 'Risk heatmap',
        resolve: { page: pageLayout('projects/risks/risk-heatmap') },
        loadComponent: async () =>
          (await import('@marketplace/projects/risks/feature-risk-heatmap'))
            .RiskHeatmapPage,
      },
      {
        path: 'plan-a-mitigation',
        title: 'Plan a mitigation',
        resolve: { page: pageLayout('projects/risks/plan-a-mitigation') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/risks/feature-plan-a-mitigation'
            )
          ).PlanAMitigationPage,
      },
    ],
  },
];
