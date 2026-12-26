import { pagesOf } from '@marketplace/core/kinds/feature';
import { ReferralsStore } from '@marketplace/account/referrals/data-access';

/** Bringing friends. */
export const routes = pagesOf(
  { domain: 'account/referrals', access: 'signed-in', store: ReferralsStore },
  [
    {
      page: 'ask',
      name: 'invite-friends',
      title: 'Invite friends',
      intro: 'Bring somebody along, and you both get something.',
      submit: 'Send the invitations',
      done: 'They are on their way. You both get a voucher after the first purchase.',
      about: 'user',
      steps: [
        {
          name: 'Your friends',
          schema: {
            fields: [
              {
                name: 'theirEMail',
                label: 'Their e-mail addresses',
                type: 'long-text',
                required: true,
              },
              {
                name: 'fewWordsFrom',
                label: 'A few words from you',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
