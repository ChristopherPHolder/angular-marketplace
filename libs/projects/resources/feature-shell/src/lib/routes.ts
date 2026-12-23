import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Who is free, who is booked, and on what.
 * Only for people with `projects.resources.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('projects/resources'),
      permissionGuard('projects.resources.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Team capacity',
        resolve: { page: pageLayout('projects/resources/team-capacity') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/resources/feature-team-capacity'
            )
          ).TeamCapacityPage,
      },
      {
        path: 'person-s-allocation/:id',
        title: "Person's allocation",
        resolve: { page: pageLayout('projects/resources/person-s-allocation') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/resources/feature-person-s-allocation'
            )
          ).PersonSAllocationPage,
      },
      {
        path: 'book-a-person',
        title: 'Book a person',
        resolve: { page: pageLayout('projects/resources/book-a-person') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/resources/feature-book-a-person'
            )
          ).BookAPersonPage,
      },
      {
        path: 'utilisation',
        title: 'Utilisation',
        resolve: { page: pageLayout('projects/resources/utilisation') },
        loadComponent: async () =>
          (await import('@marketplace/projects/resources/feature-utilisation'))
            .UtilisationPage,
      },
      {
        path: 'request-a-skill',
        title: 'Request a skill',
        resolve: { page: pageLayout('projects/resources/request-a-skill') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/projects/resources/feature-request-a-skill'
            )
          ).RequestASkillPage,
      },
    ],
  },
];
