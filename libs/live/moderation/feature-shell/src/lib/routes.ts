import { pagesOf } from '@marketplace/core/kinds/feature';
import { ModerationStore } from '@marketplace/live/moderation/data-access';
import { ABUSE_REPORT_VIEWS } from '@marketplace/entities/abuse-report/ui';

/** Keeping the chat friendly. */
export const routes = pagesOf(
  {
    domain: 'live/moderation',
    access: 'permission',
    store: ModerationStore,
    views: ABUSE_REPORT_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'show-moderation',
      title: 'Show moderation',
      intro: 'Reports from the chat, and what was done about them.',
    },
  ],
);
