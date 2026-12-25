import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { LabTestsStore } from '@marketplace/quality/lab-tests/data-access';
import { CERTIFICATE_VIEWS } from '@marketplace/entities/certificate/ui';

/** Tests done by laboratories. */
export const routes = pagesOf(
  {
    domain: 'quality/lab-tests',
    access: 'permission',
    store: LabTestsStore,
    views: CERTIFICATE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'test-reports',
      title: 'Test reports',
      intro: 'Reports, valid and expiring.',
    },
    {
      page: 'detail',
      name: 'test-report',
      title: 'Test report',
    },
    {
      page: 'ask',
      name: 'request-a-lab-test',
      title: 'Request a lab test',
      intro: 'Send a sample for testing.',
      submit: 'Request the test',
      done: 'The lab has your request.',
      steps: [
        {
          name: 'Sample',
          schema: {
            fields: [
              {
                name: 'articleTest',
                label: 'Article to test',
                type: 'text',
                required: true,
              },
              {
                name: 'test',
                label: 'Test for',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Chemicals',
                  'Electrical safety',
                  'Fire',
                  'Strength',
                ]),
              },
              { name: 'neededBy', label: 'Needed by', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'test-pass-rate',
      title: 'Test pass rate',
      intro: 'How often samples pass.',
      notes: [
        {
          heading: 'Expiry',
          text: 'A passed test from years ago says little about today’s batch.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'upload-a-test-result',
      title: 'Upload a test result',
      intro: 'File the report the laboratory sent.',
      submit: 'Upload',
      done: 'The result is added.',
      steps: [
        {
          name: 'Result',
          schema: {
            fields: [
              {
                name: 'testedArticle',
                label: 'Tested article',
                type: 'text',
                required: true,
              },
              {
                name: 'laboratory',
                label: 'Laboratory',
                type: 'text',
                required: true,
              },
              { name: 'passed', label: 'Passed', type: 'yes-no' },
              {
                name: 'linkReport',
                label: 'Link to the report',
                type: 'link',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
