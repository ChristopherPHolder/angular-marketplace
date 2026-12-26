import { pagesOf } from '@marketplace/core/kinds/feature';
import { StoriesStore } from '@marketplace/community/stories/data-access';
import { GUIDE_VIEWS } from '@marketplace/entities/guide/ui';

/** What people made of what they bought. */
export const routes = pagesOf(
  {
    domain: 'community/stories',
    store: StoriesStore,
    views: GUIDE_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'list',
      name: 'stories',
      title: 'Stories',
      intro: 'What people made of what they bought here.',
      always: { kind: 'article' },
      asCards: true,
    },
    {
      page: 'detail',
      name: 'story',
      title: 'Story',
    },
    {
      page: 'create',
      name: 'write-a-story',
      title: 'Write a story',
      intro: 'Two pictures and five sentences are enough.',
      submit: 'Send it in',
      done: 'Thank you. We read it, and tell you when it is up.',
      signedIn: true,
    },
  ],
);
