import { pagesOf } from '@marketplace/core/kinds/feature';
import { VerificationQueueStore } from '@marketplace/operations/verification-queue/data-access';
import { USER_VIEWS } from '@marketplace/entities/user/ui';

/** Checking who people are. */
export const routes = pagesOf(
  {
    domain: 'operations/verification-queue',
    access: 'permission',
    isAlwaysOn: true,
    store: VerificationQueueStore,
    views: USER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'identity-queue',
      title: 'Identity queue',
      intro: 'People who sent us their document.',
      always: { status: 'invited' },
    },
    {
      page: 'detail',
      name: 'identity-review',
      title: 'Identity review',
    },
  ],
);
