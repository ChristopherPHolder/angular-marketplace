// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration, widgetsOf } from '@marketplace/core/areas/util';

export const projectsArea: AreaRegistration = {
  path: 'projects',
  isForStaff: true,
  domains: [
    'home',
    'boards',
    'milestones',
    'resources',
    'time-on-projects',
    'risks',
    'change-requests',
    'project-budgets',
    'meetings',
    'templates',
    'vendors-on-projects',
    'lessons',
  ],
  load: () => import('./routes').then((m) => m.domains),
  widgets: widgetsOf(
    'projects',
    {
      home: ['my-projects', 'at-risk', 'due-this-week'],
      boards: ['in-progress', 'blocked-cards', 'cycle-time'],
      milestones: ['next-milestone', 'slipping', 'completed'],
      resources: ['overbooked', 'free-capacity', 'upcoming-leave'],
      'time-on-projects': ['unlogged-days', 'budget-of-hours', 'top-projects'],
      risks: ['high-risks', 'overdue-actions', 'new-risks'],
      'change-requests': ['waiting-decision', 'cost-added', 'time-added'],
      'project-budgets': ['over-budget', 'remaining', 'commitments'],
      meetings: ['next-meeting', 'open-actions', 'missing-minutes'],
      templates: ['popular-template', 'average-duration', 'checklists'],
      'vendors-on-projects': [
        'deliverables-due',
        'unpaid-work',
        'vendor-rating',
      ],
      lessons: ['recent-lessons', 'themes', 'unreviewed'],
    },
    () => import('./widgets').then((m) => m.loads),
  ),
  actions: [],
  loadBlocks: () => import('./blocks').then((m) => m.blocks),
};
