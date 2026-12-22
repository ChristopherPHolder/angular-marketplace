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
  catalog: owner('What can be listed', 'catalog'),
  things: owner('What people own', 'catalog'),
  navigation: owner('Menu', 'navigation'),
  frame: owner('Frame', 'layouts', '/choose-a-frame'),
  frameOptions: owner('Options of the frame', 'layouts', '/choose-a-frame'),
  pages: owner('Pages', 'layouts'),
  interactions: owner('What happens when', 'interactions'),
  notifications: owner('Notifications', 'notification-rules'),
  experiments: owner('Experiments', 'experiments'),
  consent: owner('What visitors are asked', 'markets', '/market-settings'),
};
