import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/projects/home/data-access';
import { PROJECT_VIEWS } from '@marketplace/entities/project/ui';

/** Every project, its state and its people. */
export const routes = pagesOf(
  {
    domain: 'projects/home',
    access: 'permission',
    store: HomeStore,
    views: PROJECT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'projects',
      title: 'Projects',
      intro: 'What is running, what waits, and what is done.',
    },
    {
      page: 'detail',
      name: 'project-page',
      title: 'Project page',
    },
    {
      page: 'create',
      name: 'start-a-project',
      title: 'Start a project',
      intro: 'Name it, give it a goal and an owner.',
      submit: 'Start the project',
      done: 'The project is set up.',
    },
    {
      page: 'overview',
      name: 'project-portfolio',
      title: 'Project portfolio',
      intro: 'All projects at a glance, and where trouble is.',
      notes: [
        {
          heading: 'Too many at once',
          text: 'A team with five projects finishes none quickly. Pause before you add.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'archive-projects',
      title: 'Archive projects',
      intro: 'Clear finished work out of the daily view.',
      submit: 'Archive them',
      done: 'The projects are put away.',
      steps: [
        {
          name: 'Archive',
          schema: {
            fields: [
              {
                name: 'projectNames',
                label: 'Project names',
                type: 'long-text',
                required: true,
              },
              {
                name: 'keepTheirTasks',
                label: 'Keep their tasks readable',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
