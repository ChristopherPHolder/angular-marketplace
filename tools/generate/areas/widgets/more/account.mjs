/** What the widgets around somebody’s account show. */
import { action, notice } from '../../families/telling.mjs';

const prompt = notice({
  doc: 'Asks people who only look around to sign in.',
  title: 'Sign in to see more',
  text: 'Your favourites, your orders and your messages wait for you.',
  link: { label: 'Sign in', path: 'account/access' },
});

/** Signing in has no things to fill fakes with. */
function signInPrompt(at) {
  const made = prompt(at);
  return {
    ...made,
    mount: {
      ...made.mount,
      seed: undefined,
      providers: ['provideAccessFakes()'],
    },
  };
}

export default {
  'access/sign-in-prompt': signInPrompt,
  'organizations/company-switcher': action({
    doc: 'For whom somebody who buys for several companies acts right now.',
    icon: 'users',
    label: 'Switch company',
    text: 'Orders and invoices go to the company you act for.',
    action: 'company.switch',
    about: null,
    quiet: true,
  }),
  'referrals/referral-banner': notice({
    doc: 'Tells people that bringing somebody along is worth it.',
    title: 'Bring a friend',
    text: 'You both get credit once their first order arrives.',
    link: { label: 'Invite somebody', path: 'account/referrals' },
  }),
};
