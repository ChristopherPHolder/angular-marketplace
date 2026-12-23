import {
  MarketConfiguration,
  NavigationItem,
} from '@marketplace/core/configuration/util';
import { toWords } from '@marketplace/core/layout/util';
import { AreaRegistration } from '@marketplace/core/areas/util';
import { STAFF_AREAS } from './staff-areas';
import { STAFF_PAGES } from './staff-pages';

/** The same for every market, so nobody mistakes the tools for the market. */
const THEME = {
  'color-primary': '#2d4bc4',
  'color-on-primary': '#ffffff',
  'color-background': '#ffffff',
  'color-surface': '#f3f4f8',
  'color-text': '#171a21',
  'color-text-muted': '#565d6b',
  'color-border': '#d9dce5',
  'color-focus': '#2d4bc4',
  radius: '8px',
  shadow: '0 2px 12px rgb(23 26 33 / 10%)',
  'font-body': 'system-ui, sans-serif',
  'font-heading': 'system-ui, sans-serif',
};

type Areas = readonly Pick<AreaRegistration, 'path' | 'domains'>[];

/** Everything staff can open, by the permission it takes. */
const navigationTo = (areas: Areas): readonly NavigationItem[] =>
  STAFF_AREAS.flatMap((area) =>
    (areas.find(({ path }) => path === area.path)?.domains ?? []).map(
      (domain) => ({
        label: toWords(domain),
        path: `${area.path}/${domain}`,
        permission: `${area.path}.${domain}.view`,
      }),
    ),
  );

/** What a market is about stays. How it looks and reacts doesn't concern its staff. */
export const staffConfiguration = (
  market: MarketConfiguration,
  areas: Areas,
): MarketConfiguration => ({
  ...market,
  language: 'en',
  texts: {},
  theme: THEME,
  frame: 'dashboard',
  frameOptions: {},
  navigation: navigationTo(areas),
  pages: STAFF_PAGES,
  interactions: {},
  notifications: [],
});
