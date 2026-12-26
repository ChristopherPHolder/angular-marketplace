import { pagesOf } from '@marketplace/core/kinds/feature';
import { KnowledgeStore } from '@marketplace/helpdesk/knowledge/data-access';
import { ARTICLE_VIEWS } from '@marketplace/entities/article/ui';

/** Help texts customers can read themselves. */
export const routes = pagesOf(
  {
    domain: 'helpdesk/knowledge',
    access: 'permission',
    store: KnowledgeStore,
    views: ARTICLE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'knowledge-articles',
      title: 'Knowledge articles',
      intro: 'Every help text, with its state.',
    },
    {
      page: 'detail',
      name: 'knowledge-article',
      title: 'Knowledge article',
    },
    {
      page: 'create',
      name: 'draft-an-article',
      title: 'Draft an article',
      intro: 'Write down an answer so nobody has to ask again.',
      submit: 'Save the draft',
      done: 'The draft is saved.',
    },
    {
      page: 'overview',
      name: 'deflection',
      title: 'Deflection',
      intro:
        'How many questions an article answered before a ticket was opened.',
      notes: [
        {
          heading: 'Read the searches',
          text: 'What people search for and do not find is your next article.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'flag-an-outdated-article',
      title: 'Flag an outdated article',
      intro: 'Tell the editors that a text is no longer right.',
      submit: 'Flag it',
      done: 'Thank you. An editor will look.',
      about: 'case',
      steps: [
        {
          name: 'Flag',
          schema: {
            fields: [
              {
                name: 'titleArticle',
                label: 'Title of the article',
                type: 'text',
                required: true,
              },
              {
                name: 'wrong',
                label: 'What is wrong?',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
