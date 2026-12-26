import {
  Options,
  PageConfiguration,
} from '@marketplace/core/configuration/util';
import { Placed, section, widget } from './page-parts';

/**
 * Pages about whoever is signed in, with what else may stand on them. A market
 * leaves out what is about something it doesn’t do.
 */
export const PERSONAL_PAGES: Readonly<
  Record<string, Readonly<Record<string, readonly Placed[]>>>
> = {
  'orders/overview/my-purchases': {
    main: ['orders/overview/spending-summary'],
  },
  'orders/history/orders': { header: ['orders/overview/waiting-for-you'] },
  'orders/claims/claims': {},
  'orders/invoices/invoices': {},
  'orders/refunds/refunds': {},
  'orders/warranties/warranties': {},
  'account/profile/profile': { side: ['account/profile/profile-completeness'] },
  'account/addresses/addresses': {},
  'account/security/password': { side: ['account/security/security-check'] },
  'account/security/two-step-sign-in': {},
  'account/security/sessions': { side: ['account/security/security-check'] },
  'account/privacy/data-and-consent': {},
  'account/privacy/download-my-data': {},
  'account/privacy/delete-account': {},
  'account/preferences/notification-settings': {},
  'account/preferences/reading-and-display': {},
  'account/loyalty/membership': {},
  'account/loyalty/rewards': {},
};

/**
 * All of them the same way, with the menu that leads from one to the other:
 * `personalPages('personal/tabs', 'row')`.
 */
export const personalPages = (
  template: `personal/${string}`,
  look: 'groups' | 'row',
  options?: Options,
): Readonly<Record<string, PageConfiguration>> =>
  Object.fromEntries(
    Object.entries(PERSONAL_PAGES).map(([page, more]) => [
      page,
      {
        template,
        ...(options ? { options } : {}),
        slots: {
          navigation: [
            section('stack', [
              widget('account/profile/account-menu', { look }),
            ]),
          ],
          ...Object.fromEntries(
            Object.entries(more).map(([slot, widgets]) => [
              slot,
              [section('stack', widgets)],
            ]),
          ),
        },
      },
    ]),
  );

/** For markets with points: what somebody has, and what it can buy. */
export const POINTS_PAGES = {
  'account/profile/profile': {
    slots: {
      side: [
        section('stack', [
          'account/profile/profile-completeness',
          'account/loyalty/points-balance',
        ]),
      ],
    },
  },
  'account/loyalty/membership': {
    slots: { side: [section('stack', ['account/loyalty/reward-offer'])] },
  },
};
