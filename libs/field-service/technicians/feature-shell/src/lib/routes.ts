import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { TechniciansStore } from '@marketplace/field-service/technicians/data-access';
import { USER_VIEWS } from '@marketplace/entities/user/ui';

/** The people who do the work on site. */
export const routes = pagesOf(
  {
    domain: 'field-service/technicians',
    access: 'signed-in',
    store: TechniciansStore,
    views: USER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'technicians',
      title: 'Technicians',
      intro: 'Technicians and where they work.',
    },
    {
      page: 'detail',
      name: 'technician-profile',
      title: 'Technician profile',
    },
    {
      page: 'ask',
      name: 'add-a-technician',
      title: 'Add a technician',
      intro: 'Set up a new colleague with their trades.',
      submit: 'Add them',
      done: 'An invitation is on its way.',
      about: 'user',
      steps: [
        {
          name: 'Technician',
          schema: {
            fields: [
              {
                name: 'nameTechnician',
                label: 'Name of the technician',
                type: 'text',
                required: true,
              },
              {
                name: 'contactEMail',
                label: 'Contact e-mail',
                type: 'email',
                required: true,
              },
              {
                name: 'mainTrade',
                label: 'Main trade',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Electrical',
                  'Plumbing',
                  'Appliances',
                  'Network',
                ]),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'skill-coverage',
      title: 'Skill coverage',
      intro: 'Which skills are thin on the ground.',
      notes: [
        {
          heading: 'Cover holidays',
          text: 'One person with a rare skill is a gap waiting to happen.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'record-a-certification',
      title: 'Record a certification',
      intro: 'Note a licence somebody earned.',
      submit: 'Record it',
      done: 'The certificate is on file.',
      about: 'user',
      steps: [
        {
          name: 'Certificate',
          schema: {
            fields: [
              { name: 'holder', label: 'Holder', type: 'text', required: true },
              {
                name: 'certificateTitle',
                label: 'Certificate title',
                type: 'text',
                required: true,
              },
              { name: 'expires', label: 'Expires', type: 'date' },
              { name: 'scanLink', label: 'Scan link', type: 'link' },
            ],
          },
        },
      ],
    },
  ],
);
