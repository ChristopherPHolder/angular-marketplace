import { pagesOf } from '@marketplace/core/kinds/feature';
import { ProfilesStore } from '@marketplace/personalization/profiles/data-access';
import { USER_VIEWS } from '@marketplace/entities/user/ui';

/** What we know about one visitor. */
export const routes = pagesOf(
  {
    domain: 'personalization/profiles',
    access: 'permission',
    store: ProfilesStore,
    views: USER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'visitor-profiles',
      title: 'Visitor profiles',
      intro: 'Known visitors.',
    },
    {
      page: 'detail',
      name: 'visitor-profile',
      title: 'Visitor profile',
    },
    {
      page: 'ask',
      name: 'merge-two-profiles',
      title: 'Merge two profiles',
      intro: 'The same person on two devices, joined only when sure.',
      submit: 'Merge',
      done: 'The two profiles are one now.',
      about: 'user',
      steps: [
        {
          name: 'Profiles',
          schema: {
            fields: [
              {
                name: 'keepProfileE',
                label: 'Keep profile e-mail',
                type: 'email',
                required: true,
              },
              {
                name: 'mergeEMail',
                label: 'Merge in e-mail',
                type: 'email',
                required: true,
              },
              {
                name: 'knowSamePerson',
                label: 'How you know it is the same person',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'identity-resolution',
      title: 'Identity resolution',
      intro: 'How many visits we can connect to a person.',
    },
    {
      page: 'ask',
      name: 'forget-a-visitor',
      title: 'Forget a visitor',
      intro: 'The right to be forgotten, carried out in full.',
      submit: 'Forget them',
      done: 'Their profile is being erased. We confirm when it is done.',
      about: 'user',
      steps: [
        {
          name: 'Person',
          schema: {
            fields: [
              {
                name: 'eMail',
                label: 'E-mail',
                type: 'email',
                required: true,
                autocomplete: 'email',
              },
              {
                name: 'asked',
                label: 'Asked on',
                type: 'date',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Scope',
          schema: {
            fields: [
              {
                name: 'alsoEraseOrder',
                label: 'Also erase order history where the law allows',
                type: 'yes-no',
              },
              { name: 'note', label: 'Note', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
