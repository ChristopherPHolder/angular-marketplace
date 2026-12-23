/** `platform`: what the company that runs many markets keeps an eye on. */
import { collection } from '../../families/collection.mjs';
import { ranking } from '../../families/numbers.mjs';
import { notice } from '../../families/telling.mjs';

export default {
  'clients/client-status': collection({
    entity: 'client',
    doc: 'The clients and how they stand.',
    title: 'Clients',
    empty: 'No client yet',
  }),
  'packages/package-usage': ranking({
    doc: 'Which packages clients take.',
    title: 'Packages in use',
    what: 'Package',
    measure: 'Clients',
    rows: ['Starter | 34', 'Growth | 51', 'Enterprise | 12'],
  }),
  'source-catalog/source-popularity': ranking({
    doc: 'The systems most markets are connected to.',
    title: 'Popular sources',
    what: 'Source',
    measure: 'Markets',
    rows: ['Shop system | 48', 'Ticket system | 23', 'Warehouse system | 17'],
  }),
  'releases/release-notice': notice({
    doc: 'Says that a new version is out.',
    title: 'New release',
    text: 'A new version of the platform is out. See what changed.',
    link: { label: 'Read what changed', path: 'platform/releases' },
  }),
  'billing/open-bills': collection({
    entity: 'invoice',
    doc: 'The bills that are not paid yet.',
    title: 'Open bills',
    empty: 'Every bill is paid',
    sort: '-issuedAt',
    filters: "status: 'open'",
    with: "status: 'open'",
  }),
  'incidents/incident-notice': notice({
    doc: 'Says that something is broken and being looked at.',
    title: 'Something is wrong',
    text: 'We are looking into a problem that affects some markets.',
    link: { label: 'Follow it', path: 'platform/incidents' },
  }),
};
