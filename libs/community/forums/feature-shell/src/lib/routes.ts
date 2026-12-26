import { pagesOf } from '@marketplace/core/kinds/feature';
import { ForumsStore } from '@marketplace/community/forums/data-access';
import { CONVERSATION_VIEWS } from '@marketplace/entities/conversation/ui';

/** Talking about what people like. */
export const routes = pagesOf(
  {
    domain: 'community/forums',
    store: ForumsStore,
    views: CONVERSATION_VIEWS,
    actions: [{ name: 'report.start', label: 'Report it', icon: 'flag' }],
  },
  [
    {
      page: 'list',
      name: 'forums',
      title: 'Forums',
      intro: 'Ask, show and argue, in a friendly way.',
      always: { kind: 'forum' },
      asCards: true,
    },
    {
      page: 'detail',
      name: 'thread',
      title: 'Thread',
    },
    {
      page: 'create',
      name: 'start-a-thread',
      title: 'Start a thread',
      intro: 'Look first whether somebody asked it before.',
      submit: 'Post it',
      done: 'It is up. We tell you when somebody answers.',
      signedIn: true,
      about: 'listing',
    },
  ],
);
