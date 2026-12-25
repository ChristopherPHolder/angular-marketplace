import { FORM_ANSWER_VIEWS } from '@marketplace/entities/form-answer/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { FormsStore } from '@marketplace/content/forms/data-access';
import { FORM_VIEWS } from '@marketplace/entities/form/ui';

/** Questions people fill in, and what they answered. */
export const routes = pagesOf(
  {
    domain: 'content/forms',
    access: 'permission',
    store: FormsStore,
    views: FORM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'forms',
      title: 'Forms',
      intro: 'Every form, how often it was opened, and how often answered.',
    },
    {
      page: 'create',
      name: 'form-builder',
      title: 'Form builder',
      intro: 'Ask only what you will really use.',
      submit: 'Create the form',
      done: 'The form is ready. It collects nothing until you open it.',
    },
    {
      page: 'list',
      name: 'form-answers',
      title: 'Form answers',
      intro: 'What people sent in, newest first.',
      views: FORM_ANSWER_VIEWS,
      all: 'formAnswers',
    },
  ],
);
