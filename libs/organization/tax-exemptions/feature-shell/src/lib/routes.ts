import { pagesOf } from '@marketplace/core/kinds/feature';
import { TaxExemptionsStore } from '@marketplace/organization/tax-exemptions/data-access';
import { CERTIFICATE_VIEWS } from '@marketplace/entities/certificate/ui';

/** Proof that some purchases carry no tax. */
export const routes = pagesOf(
  {
    domain: 'organization/tax-exemptions',
    access: 'signed-in',
    store: TaxExemptionsStore,
    views: CERTIFICATE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'exemption-certificates',
      title: 'Exemption certificates',
      intro: 'Certificates by region, with their expiry.',
    },
    {
      page: 'detail',
      name: 'exemption-certificate',
      title: 'Exemption certificate',
    },
    {
      page: 'create',
      name: 'upload-a-certificate',
      title: 'Upload a certificate',
      intro: 'Add a new exemption proof.',
      submit: 'Upload it',
      done: 'Uploaded. We check it within two days.',
    },
    {
      page: 'overview',
      name: 'exemption-coverage',
      title: 'Exemption coverage',
      intro: 'Regions where you buy, with and without proof.',
      notes: [
        {
          heading: 'Before ordering',
          text: 'Tax already charged is harder to get back than to avoid.',
        },
      ],
    },
    {
      page: 'change',
      name: 'renew-a-certificate',
      title: 'Renew a certificate',
      intro: 'Replace an expiring certificate with the new one.',
      submit: 'Save the renewal',
      done: 'Renewed. The new dates apply.',
    },
  ],
);
