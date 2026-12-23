/** `studio`: how the work on the market is going. */
import { collection } from '../../families/collection.mjs';
import { match } from '../../families/numbers.mjs';

export default {
  'broadcasts/broadcast-status': collection({
    entity: 'notification',
    doc: 'The last messages sent to everybody.',
    title: 'Latest broadcasts',
    empty: 'Nothing was sent yet',
    sort: '-sentAt',
  }),
  'experiments/experiment-result': match({
    doc: 'Which version of a page does better.',
    title: 'Experiment result',
    rows: [
      'Clicks | 72 | The new version is clicked more',
      'Orders | 55 | About the same as before',
      'Returns | 66 | Slightly fewer',
    ],
  }),
  'search-tuning/ranking-preview': collection({
    entity: 'listing',
    doc: 'What people see first with the current rules.',
    title: 'Ranking preview',
    empty: 'Nothing to rank',
    sort: '-publishedAt',
    filters: "status: 'live'",
    with: "status: 'live'",
  }),
  'sources/source-health': collection({
    entity: 'source-connection',
    doc: 'Whether the sources of the market answer.',
    title: 'Sources',
    empty: 'No source is connected',
  }),
  'imports/import-status': collection({
    entity: 'source-connection',
    doc: 'When each source last brought things in.',
    title: 'Latest imports',
    empty: 'Nothing was imported yet',
    sort: '-lastRunAt',
  }),
};
