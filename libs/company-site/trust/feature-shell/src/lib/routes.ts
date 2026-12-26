import { pagesOf } from '@marketplace/core/kinds/feature';
import { TrustStore } from '@marketplace/company-site/trust/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** How data and money are protected. */
export const routes = pagesOf(
  { domain: 'company-site/trust', store: TrustStore, views: DOCUMENT_VIEWS },
  [
    {
      page: 'overview',
      name: 'trust-center',
      title: 'Trust center',
      intro: 'Our rules, certificates and reports, in one place.',
      always: { kind: 'policy' },
      notes: [
        {
          heading: 'Found a weakness',
          text: 'Tell us before you tell others. We answer within two working days and never take you to court for looking.',
        },
      ],
    },
    {
      page: 'own-list',
      name: 'security-questions',
      title: 'Security questions',
      intro: 'What companies ask before they trust us with data.',
      columns: [
        { name: 'question', label: 'Question', type: 'text' },
        { name: 'shortAnswer', label: 'Short answer', type: 'text' },
      ],
    },
  ],
);
