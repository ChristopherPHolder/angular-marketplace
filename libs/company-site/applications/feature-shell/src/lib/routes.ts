import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Who applied, and what becomes of them.
 * Only for people with `company-site.applications.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('company-site/applications'),
      permissionGuard('company-site.applications.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Applicants',

        resolve: { page: pageLayout('company-site/applications/applicants') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/company-site/applications/feature-applicants'
            )
          ).ApplicantsPage,
      },
      {
        path: 'applicant/:id',
        title: 'Applicant',

        resolve: { page: pageLayout('company-site/applications/applicant') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/company-site/applications/feature-applicant'
            )
          ).ApplicantPage,
      },
      {
        path: 'hiring-board',
        title: 'Hiring board',

        resolve: { page: pageLayout('company-site/applications/hiring-board') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/company-site/applications/feature-hiring-board'
            )
          ).HiringBoardPage,
      },
      {
        path: 'vacancies',
        title: 'Jobs',

        resolve: { page: pageLayout('company-site/applications/vacancies') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/company-site/applications/feature-vacancies'
            )
          ).VacanciesPage,
      },
      {
        path: 'vacancy/:id',
        title: 'Job',
        canMatch: [permissionGuard('company-site.applications.manage')],
        resolve: { page: pageLayout('company-site/applications/vacancy') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/company-site/applications/feature-vacancy'
            )
          ).VacancyPage,
      },
    ],
  },
];
