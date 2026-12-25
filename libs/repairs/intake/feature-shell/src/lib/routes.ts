import { pagesOf } from '@marketplace/core/kinds/feature';
import { IntakeStore } from '@marketplace/repairs/intake/data-access';
import { REPAIR_VIEWS } from '@marketplace/entities/repair/ui';

/** Taking things in. */
export const routes = pagesOf(
  {
    domain: 'repairs/intake',
    access: 'permission',
    store: IntakeStore,
    views: REPAIR_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'items-taken-in',
      title: 'Items taken in',
      intro: 'What arrived and waits to be looked at.',
      always: { status: 'received' },
    },
    {
      page: 'create',
      name: 'take-in-an-item',
      title: 'Take in an item',
      intro: 'What is wrong, and when did you promise it?',
      submit: 'Take it in',
      done: 'It is registered. Print the ticket.',
    },
  ],
);
