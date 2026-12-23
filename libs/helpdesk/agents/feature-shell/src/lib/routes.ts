import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The people who answer.
 * Only for people with `helpdesk.agents.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('helpdesk/agents'),
      permissionGuard('helpdesk.agents.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Support agents',
        resolve: { page: pageLayout('helpdesk/agents/support-agents') },
        loadComponent: async () =>
          (await import('@marketplace/helpdesk/agents/feature-support-agents'))
            .SupportAgentsPage,
      },
      {
        path: 'support-agent/:id',
        title: 'Support agent',
        resolve: { page: pageLayout('helpdesk/agents/support-agent') },
        loadComponent: async () =>
          (await import('@marketplace/helpdesk/agents/feature-support-agent'))
            .SupportAgentPage,
      },
      {
        path: 'invite-an-agent',
        title: 'Invite an agent',
        resolve: { page: pageLayout('helpdesk/agents/invite-an-agent') },
        loadComponent: async () =>
          (await import('@marketplace/helpdesk/agents/feature-invite-an-agent'))
            .InviteAnAgentPage,
      },
      {
        path: 'agent-workload',
        title: 'Agent workload',
        resolve: { page: pageLayout('helpdesk/agents/agent-workload') },
        loadComponent: async () =>
          (await import('@marketplace/helpdesk/agents/feature-agent-workload'))
            .AgentWorkloadPage,
      },
      {
        path: 'set-agent-skills',
        title: 'Set agent skills',
        resolve: { page: pageLayout('helpdesk/agents/set-agent-skills') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/agents/feature-set-agent-skills'
            )
          ).SetAgentSkillsPage,
      },
    ],
  },
];
