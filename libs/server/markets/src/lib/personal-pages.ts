import {
  Options,
  PageConfiguration,
} from '@marketplace/core/configuration/util';
import { Placed, section, widget } from './page-parts';

/** Pages about whoever is signed in, with what else may stand on them. */
const PERSONAL_PAGES: Readonly<Record<string, readonly Placed[]>> = {
  'account/profile/profile': ['account/profile/profile-completeness'],
  'account/addresses/addresses': [],
  'account/security/password': ['account/security/security-check'],
  'account/security/two-step-sign-in': [],
  'account/security/sessions': ['account/security/security-check'],
  'account/privacy/data-and-consent': [],
  'account/privacy/download-my-data': [],
  'account/privacy/delete-account': [],
  'account/preferences/notification-settings': [],
  'account/preferences/reading-and-display': [],
  'account/loyalty/membership': [],
  'account/loyalty/rewards': [],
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
    Object.entries(PERSONAL_PAGES).map(([page, beside]) => [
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
          ...(beside.length ? { side: [section('stack', beside)] } : {}),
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
