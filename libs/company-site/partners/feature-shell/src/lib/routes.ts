import { pagesOf } from '@marketplace/core/kinds/feature';
import { PartnersStore } from '@marketplace/company-site/partners/data-access';
import { PARTNER_VIEWS } from '@marketplace/entities/partner/ui';

/** Companies that help you sell. */
export const routes = pagesOf(
  {
    domain: 'company-site/partners',
    store: PartnersStore,
    views: PARTNER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'find-a-partner',
      title: 'Find a partner',
      intro: 'Agencies and tool makers we work with.',
      always: { status: 'active' },
      asCards: true,
    },
    {
      page: 'detail',
      name: 'partner-profile',
      title: 'Partner profile',
    },
  ],
);
