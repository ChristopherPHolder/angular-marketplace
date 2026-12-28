import { SectionName } from '@marketplace/studio/markets/data-access';

/** Who looks after a part of the configuration. */
export interface SectionOwner {
  readonly label: string;
  /** Such as `studio/themes`. Whoever may manage that may change the section. */
  readonly domain: string;
  /** Where to change it. */
  readonly path: string;
}

const owner = (label: string, domain: string, page = ''): SectionOwner => ({
  label,
  domain: `studio/${domain}`,
  path: `studio/${domain}${page}`,
});

export const SECTION_OWNERS: Readonly<Record<SectionName, SectionOwner>> = {
  name: owner('Name', 'markets', '/market-settings'),
  language: owner('Language', 'markets', '/market-settings'),
  currency: owner('Currency', 'markets', '/market-settings'),
  theme: owner('Colors and fonts', 'themes'),
  texts: owner('Texts', 'texts'),
  translations: owner('Translations', 'texts', '/translations'),
  modules: owner('Modules', 'modules'),
  rules: owner('How it does business', 'modules'),
  catalog: owner('What can be listed', 'catalog'),
  things: owner('What people own', 'catalog'),
  navigation: owner('Menu', 'navigation'),
  frame: owner('Frame', 'layouts', '/choose-a-frame'),
  frameOptions: owner('Options of the frame', 'layouts', '/choose-a-frame'),
  pages: owner('Pages', 'layouts'),
  interactions: owner('What happens when', 'interactions'),
  notifications: owner('Notifications', 'notification-rules'),
  experiments: owner('Experiments', 'experiments'),
  selling: owner('How selling works', 'selling-rules'),
  search: owner('What a search finds first', 'search-tuning'),
  legal: owner('Terms and notices', 'legal'),
  addresses: owner('Web addresses', 'web-addresses'),
  audiences: owner('Groups of people', 'audience-rules'),
  tests: owner('Tests with two versions', 'experiments'),
  loyalty: owner('Points and rewards', 'markets', '/market-settings'),
  identity: owner('Logo, contact and header', 'markets', '/market-settings'),
  consent: owner('What visitors are asked', 'markets', '/market-settings'),
  rendering: owner(
    'How pages get to the browser',
    'markets',
    '/market-settings',
  ),
};
