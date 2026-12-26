import { pagesOf } from '@marketplace/core/kinds/feature';
import { TemplatesStore } from '@marketplace/projects/templates/data-access';
import { PROJECT_VIEWS } from '@marketplace/entities/project/ui';

/** Proven starting points for new work. */
export const routes = pagesOf(
  {
    domain: 'projects/templates',
    access: 'permission',
    store: TemplatesStore,
    views: PROJECT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'project-templates',
      title: 'Project templates',
      intro: 'Projects ready to be copied.',
    },
    {
      page: 'detail',
      name: 'project-template',
      title: 'Project template',
    },
    {
      page: 'ask',
      name: 'make-a-project-template',
      title: 'Make a project template',
      intro: 'Turn a project that went well into a pattern.',
      submit: 'Make the template',
      done: 'The template is saved.',
      steps: [
        {
          name: 'Template',
          schema: {
            fields: [
              {
                name: 'sourceProject',
                label: 'Source project',
                type: 'text',
                required: true,
              },
              {
                name: 'templateName',
                label: 'Template name',
                type: 'text',
                required: true,
              },
              {
                name: 'includeTaskOwners',
                label: 'Include task owners',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'template-results',
      title: 'Template results',
      intro: 'Whether projects from templates finish better.',
      notes: [
        {
          heading: 'Prune it',
          text: 'Delete the steps every team skips. A short template gets followed.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'start-from-a-template',
      title: 'Start from a template',
      intro: 'Get a whole plan in one step.',
      submit: 'Start',
      done: 'The project is created from the template.',
      steps: [
        {
          name: 'Start',
          schema: {
            fields: [
              {
                name: 'templateUse',
                label: 'Template to use',
                type: 'text',
                required: true,
              },
              {
                name: 'newProjectName',
                label: 'New project name',
                type: 'text',
                required: true,
              },
              {
                name: 'startDate',
                label: 'Start date',
                type: 'date',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
