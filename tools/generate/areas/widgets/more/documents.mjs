/** What the widgets of documents show. */
import { worklist, countdown } from '../../families/company-work.mjs';

export default {
  'home/papers-to-sign': worklist({
    entity: 'document',
    doc: 'Documents that wait to be signed.',
    title: 'Papers to sign',
    empty: 'Nothing waits for your signature',
    status: ['review'],
    by: ['updatedAt'],
    as: 'rows',
  }),
  'contracts/contracts-that-end-soon': countdown({
    entity: 'document',
    doc: 'The time until the next contract ends.',
    title: 'Next contract to end',
    empty: 'No contract ends soon',
    when: ['endsAt'],
    linkLabel: 'Have a look',
    status: ['final'],
  }),
  'signing/waiting-for-signature': worklist({
    entity: 'document',
    doc: 'Papers sent out and not yet back.',
    title: 'Waiting for signature',
    empty: 'Everything is signed',
    status: ['review'],
    by: ['updatedAt'],
    as: 'table',
  }),
};
