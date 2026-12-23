import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Rules every order to your company should follow.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('organization/standing-instructions'),
      signedInGuard,
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Standing instructions',
        resolve: {
          page: pageLayout(
            'organization/standing-instructions/standing-instructions',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/standing-instructions/feature-standing-instructions'
            )
          ).StandingInstructionsPage,
      },
      {
        path: 'standing-instruction/:id',
        title: 'Standing instruction',
        resolve: {
          page: pageLayout(
            'organization/standing-instructions/standing-instruction',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/standing-instructions/feature-standing-instruction'
            )
          ).StandingInstructionPage,
      },
      {
        path: 'add-an-instruction',
        title: 'Add an instruction',
        resolve: {
          page: pageLayout(
            'organization/standing-instructions/add-an-instruction',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/standing-instructions/feature-add-an-instruction'
            )
          ).AddAnInstructionPage,
      },
      {
        path: 'instruction-coverage',
        title: 'Instruction coverage',
        resolve: {
          page: pageLayout(
            'organization/standing-instructions/instruction-coverage',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/standing-instructions/feature-instruction-coverage'
            )
          ).InstructionCoveragePage,
      },
      {
        path: 'change-packing-rules',
        title: 'Change packing rules',
        resolve: {
          page: pageLayout(
            'organization/standing-instructions/change-packing-rules',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/organization/standing-instructions/feature-change-packing-rules'
            )
          ).ChangePackingRulesPage,
      },
    ],
  },
];
