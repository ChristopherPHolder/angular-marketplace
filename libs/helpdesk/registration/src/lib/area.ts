// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const helpdeskArea: AreaRegistration = {
  path: 'helpdesk',
  isForStaff: true,
  domains: [
    'home',
    'queues',
    'agents',
    'sla',
    'macros',
    'knowledge',
    'calls',
    'live-chat',
    'satisfaction',
    'escalations',
    'problem-records',
    'desk-settings',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'helpdesk',
    {
      home: ['breaching-soon', 'unassigned', 'my-queue'],
      queues: ['longest-wait', 'agents-free', 'overflow'],
      agents: ['on-duty', 'resolved-today', 'skill-gaps'],
      sla: ['clock-running', 'attainment-today', 'paused-clocks'],
      macros: ['suggested-reply', 'top-replies', 'stale-replies'],
      knowledge: ['top-searches', 'gaps-found', 'due-for-review'],
      calls: ['waiting-callers', 'callback-due', 'average-talk'],
      'live-chat': ['visitors-waiting', 'chats-active', 'offline-messages'],
      satisfaction: ['score-today', 'unhappy-customers', 'comment-themes'],
      escalations: ['open-escalations', 'executive-cases', 'time-open'],
      'problem-records': ['affected-customers', 'workaround', 'fix-status'],
      'desk-settings': ['broken-rules', 'unused-fields', 'form-drop-off'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
