import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * The people who do the work on site.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('field-service/technicians'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Technicians',
        resolve: { page: pageLayout('field-service/technicians/technicians') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/technicians/feature-technicians'
            )
          ).TechniciansPage,
      },
      {
        path: 'technician-profile/:id',
        title: 'Technician profile',
        resolve: {
          page: pageLayout('field-service/technicians/technician-profile'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/technicians/feature-technician-profile'
            )
          ).TechnicianProfilePage,
      },
      {
        path: 'add-a-technician',
        title: 'Add a technician',
        resolve: {
          page: pageLayout('field-service/technicians/add-a-technician'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/technicians/feature-add-a-technician'
            )
          ).AddATechnicianPage,
      },
      {
        path: 'skill-coverage',
        title: 'Skill coverage',
        resolve: {
          page: pageLayout('field-service/technicians/skill-coverage'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/technicians/feature-skill-coverage'
            )
          ).SkillCoveragePage,
      },
      {
        path: 'record-a-certification',
        title: 'Record a certification',
        resolve: {
          page: pageLayout('field-service/technicians/record-a-certification'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/technicians/feature-record-a-certification'
            )
          ).RecordACertificationPage,
      },
    ],
  },
];
