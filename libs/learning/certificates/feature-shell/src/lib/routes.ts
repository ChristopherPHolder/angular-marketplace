import { pagesOf } from '@marketplace/core/kinds/feature';
import { CertificatesStore } from '@marketplace/learning/certificates/data-access';
import { COURSE_PROGRESS_VIEWS } from '@marketplace/entities/course-progress/ui';

/** Proof of what you finished. */
export const routes = pagesOf(
  {
    domain: 'learning/certificates',
    access: 'signed-in',
    store: CertificatesStore,
    views: COURSE_PROGRESS_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'my-certificates',
      title: 'My certificates',
      intro: 'What you passed, and when.',
    },
    {
      page: 'ask',
      name: 'certificate-check',
      title: 'Certificate check',
      intro: 'Type the number on a certificate to see that it is real.',
      submit: 'Check it',
      done: 'We looked it up. The answer is below.',
      steps: [
        {
          name: 'Certificate',
          schema: {
            fields: [
              {
                name: 'numberCertificate',
                label: 'Number on the certificate',
                type: 'text',
                required: true,
              },
              {
                name: 'name',
                label: 'Name on it',
                type: 'text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
