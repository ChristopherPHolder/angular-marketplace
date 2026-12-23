// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('helpdesk/home')],
    data: { domainPermission: 'helpdesk.home.view' },
    loadChildren: () =>
      import('@marketplace/helpdesk/home/feature-shell').then((m) => m.routes),
  },
  {
    path: 'queues',
    canMatch: [moduleGuard('helpdesk/queues')],
    data: { domainPermission: 'helpdesk.queues.view' },
    loadChildren: () =>
      import('@marketplace/helpdesk/queues/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'agents',
    canMatch: [moduleGuard('helpdesk/agents')],
    data: { domainPermission: 'helpdesk.agents.view' },
    loadChildren: () =>
      import('@marketplace/helpdesk/agents/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'sla',
    canMatch: [moduleGuard('helpdesk/sla')],
    data: { domainPermission: 'helpdesk.sla.view' },
    loadChildren: () =>
      import('@marketplace/helpdesk/sla/feature-shell').then((m) => m.routes),
  },
  {
    path: 'macros',
    canMatch: [moduleGuard('helpdesk/macros')],
    data: { domainPermission: 'helpdesk.macros.view' },
    loadChildren: () =>
      import('@marketplace/helpdesk/macros/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'knowledge',
    canMatch: [moduleGuard('helpdesk/knowledge')],
    data: { domainPermission: 'helpdesk.knowledge.view' },
    loadChildren: () =>
      import('@marketplace/helpdesk/knowledge/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'calls',
    canMatch: [moduleGuard('helpdesk/calls')],
    data: { domainPermission: 'helpdesk.calls.view' },
    loadChildren: () =>
      import('@marketplace/helpdesk/calls/feature-shell').then((m) => m.routes),
  },
  {
    path: 'live-chat',
    canMatch: [moduleGuard('helpdesk/live-chat')],
    data: { domainPermission: 'helpdesk.live-chat.view' },
    loadChildren: () =>
      import('@marketplace/helpdesk/live-chat/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'satisfaction',
    canMatch: [moduleGuard('helpdesk/satisfaction')],
    data: { domainPermission: 'helpdesk.satisfaction.view' },
    loadChildren: () =>
      import('@marketplace/helpdesk/satisfaction/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'escalations',
    canMatch: [moduleGuard('helpdesk/escalations')],
    data: { domainPermission: 'helpdesk.escalations.view' },
    loadChildren: () =>
      import('@marketplace/helpdesk/escalations/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'problem-records',
    canMatch: [moduleGuard('helpdesk/problem-records')],
    data: { domainPermission: 'helpdesk.problem-records.view' },
    loadChildren: () =>
      import('@marketplace/helpdesk/problem-records/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'desk-settings',
    canMatch: [moduleGuard('helpdesk/desk-settings')],
    data: { domainPermission: 'helpdesk.desk-settings.view' },
    loadChildren: () =>
      import('@marketplace/helpdesk/desk-settings/feature-shell').then(
        (m) => m.routes,
      ),
  },
];
