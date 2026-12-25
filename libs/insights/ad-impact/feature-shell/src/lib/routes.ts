import { AD_IMPACT } from './reports';
import { pagesOf } from '@marketplace/core/kinds/feature';

/** What ads bring. */
export const routes = pagesOf(
  { domain: 'insights/ad-impact', access: 'permission' },
  [{ page: 'report', name: 'ad-impact', report: AD_IMPACT }],
);
