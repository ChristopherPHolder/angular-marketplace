import { pagesOf } from '@marketplace/core/kinds/feature';
import { ApprovalsStore } from '@marketplace/content/approvals/data-access';
import { ARTICLE_VIEWS } from '@marketplace/entities/article/ui';

/** Nothing goes out without a second pair of eyes. */
export const routes = pagesOf(
  {
    domain: 'content/approvals',
    access: 'permission',
    store: ApprovalsStore,
    views: ARTICLE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'content-to-approve',
      title: 'Content to approve',
      intro: 'Texts that wait for somebody to read them.',
      always: { status: 'draft' },
    },
    {
      page: 'detail',
      name: 'review-content',
      title: 'Review content',
    },
  ],
);
