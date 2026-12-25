import { toOptions } from '@marketplace/core/forms/util';
import { COVER_VIEWS } from '@marketplace/entities/cover/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CertificatesOfCoverStore } from '@marketplace/insurance/certificates-of-cover/data-access';
import { CERTIFICATE_VIEWS } from '@marketplace/entities/certificate/ui';

/** Papers that prove somebody is covered. */
export const routes = pagesOf(
  {
    domain: 'insurance/certificates-of-cover',
    access: 'permission',
    store: CertificatesOfCoverStore,
    views: CERTIFICATE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'cover-certificates',
      title: 'Cover certificates',
      intro: 'Certificates issued and still valid.',
    },
    {
      page: 'detail',
      name: 'cover-certificate',
      title: 'Cover certificate',
    },
    {
      page: 'ask',
      name: 'issue-a-certificate',
      title: 'Issue a certificate',
      intro: 'A paper for a landlord, a fair or a border.',
      submit: 'Issue it',
      done: 'The certificate is sent to the holder.',
      steps: [
        {
          name: 'Certificate',
          schema: {
            fields: [
              {
                name: 'coverNumber',
                label: 'Cover number',
                type: 'text',
                required: true,
              },
              { name: 'send', label: 'Send to', type: 'text', required: true },
            ],
          },
        },
        {
          name: 'Form',
          schema: {
            fields: [
              {
                name: 'language',
                label: 'Language',
                type: 'choice',
                required: true,
                options: toOptions(['English', 'German', 'French', 'Spanish']),
              },
              {
                name: 'addSumInsured',
                label: 'Add the sum insured',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'certificate-delivery',
      title: 'Certificate delivery',
      intro: 'Sent, opened and bounced.',
      views: COVER_VIEWS,
      all: 'covers',
    },
    {
      page: 'ask',
      name: 'reissue-certificates',
      title: 'Reissue certificates',
      intro: 'After a change of name, address or terms.',
      submit: 'Reissue',
      done: 'Corrected certificates are on their way.',
      steps: [
        {
          name: 'Which',
          schema: {
            fields: [
              {
                name: 'coverNumbers',
                label: 'Cover numbers',
                type: 'long-text',
                required: true,
              },
              {
                name: 'why',
                label: 'Why',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Wrong name',
                  'New address',
                  'Changed terms',
                ]),
              },
              { name: 'voidOldOne', label: 'Void the old one', type: 'yes-no' },
            ],
          },
        },
      ],
    },
  ],
);
