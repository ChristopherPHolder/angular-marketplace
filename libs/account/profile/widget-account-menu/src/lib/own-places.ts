import type { MenuPlace, MenuSection } from '@marketplace/core/navigation/ui';

/** A page about whoever is signed in. */
export interface OwnPlace extends MenuPlace {
  /** Such as `account/loyalty`. A market can do without it. */
  readonly module: string;
}

interface OwnSection extends MenuSection {
  readonly label: string;
  readonly places: readonly OwnPlace[];
}

const place = (label: string, path: string): OwnPlace => ({
  label,
  path,
  module: path.split('/').slice(0, 2).join('/'),
});

/** Where people look for what is theirs, whichever area it comes from. */
export const OWN_PLACES: readonly OwnSection[] = [
  {
    label: 'Buying',
    places: [
      place('My purchases', 'orders/overview'),
      place('Orders', 'orders/history'),
      place('Returns', 'orders/returns'),
      place('Invoices', 'orders/invoices'),
      place('Favourites', 'discovery/saved'),
    ],
  },
  {
    label: 'Talking',
    places: [
      place('Messages', 'communication/messages'),
      place('Notifications', 'communication/inbox'),
      place('My cases', 'communication/cases/my-cases'),
    ],
  },
  {
    label: 'About me',
    places: [
      place('Profile', 'account/profile'),
      place('Addresses', 'account/addresses'),
      place('Identity check', 'account/verification'),
      place('Company', 'account/organizations'),
    ],
  },
  {
    label: 'Points',
    places: [
      place('Membership', 'account/loyalty'),
      place('Rewards', 'account/loyalty/rewards'),
      place('Invite friends', 'account/referrals'),
    ],
  },
  {
    label: 'Security and privacy',
    places: [
      place('Password', 'account/security'),
      place('Two-step sign-in', 'account/security/two-step-sign-in'),
      place('Devices', 'account/security/sessions'),
      place('Data and consent', 'account/privacy'),
      place('Download my data', 'account/privacy/download-my-data'),
      place('Delete account', 'account/privacy/delete-account'),
    ],
  },
  {
    label: 'Settings',
    places: [
      place('Notification settings', 'account/preferences'),
      place('Reading and display', 'account/preferences/reading-and-display'),
    ],
  },
];

/** The sections with a page this market has. */
export function ownSections(
  isOn: (module: string) => boolean,
): readonly OwnSection[] {
  return OWN_PLACES.map((section) => ({
    ...section,
    places: section.places.filter(({ module }) => isOn(module)),
  })).filter(({ places }) => places.length);
}

/** The place an address belongs to: an order is below “Orders”. */
export function ownPlaceAt(
  sections: readonly OwnSection[],
  path: string,
): string | undefined {
  return sections
    .flatMap(({ places }) => places)
    .filter((one) => path === one.path || path.startsWith(`${one.path}/`))
    .sort((a, b) => b.path.length - a.path.length)[0]?.path;
}
