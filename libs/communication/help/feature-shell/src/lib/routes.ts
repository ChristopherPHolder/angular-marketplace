import { pagesOf } from '@marketplace/core/kinds/feature';
import { HelpStore } from '@marketplace/communication/help/data-access';
import { GUIDE_VIEWS } from '@marketplace/entities/guide/ui';

/** Answers without waiting. */
export const routes = pagesOf(
  {
    domain: 'communication/help',
    store: HelpStore,
    views: GUIDE_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'overview',
      name: 'help-home',
      title: 'Help home',
      intro: 'Most answers are here already. If not, write to us.',
      notes: [
        {
          heading: 'Asked most often',
          text: 'Where is my order? How do I send something back? When do I get my money?',
        },
      ],
    },
    {
      page: 'detail',
      name: 'help-topic',
      title: 'Help topic',
    },
    {
      page: 'detail',
      name: 'help-article',
      title: 'Help article',
    },
  ],
);
