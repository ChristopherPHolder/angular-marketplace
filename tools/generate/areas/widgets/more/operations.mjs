/** `operations`: what the people who run a market look at first. */
import { collection } from '../../families/collection.mjs';
import { checklist } from '../../families/reading.mjs';
import { notice } from '../../families/telling.mjs';

export default {
  'support-desk/open-cases': collection({
    entity: 'case',
    doc: 'The cases that wait for an answer.',
    title: 'Open cases',
    empty: 'No case is open',
    sort: '-updatedAt',
    filters: "status: 'open'",
    with: "status: 'open'",
  }),
  'people/person-summary': collection({
    entity: 'user',
    doc: 'The people who joined lately.',
    title: 'New people',
    empty: 'Nobody new',
    sort: '-joinedAt',
  }),
  'support-access/support-access-banner': notice({
    doc: 'Says that support can see this account.',
    title: 'Support is looking',
    text: 'Somebody from support can see your account while they help you.',
    link: { label: 'What support can see', path: 'operations/support-access' },
  }),
  'system/health-light': checklist({
    doc: 'Which parts of the system work.',
    title: 'System health',
    there: 'Working',
    missing: 'Down',
    rows: ['Search | yes', 'Checkout | yes', 'Messages | yes', 'Imports | no'],
  }),
};
