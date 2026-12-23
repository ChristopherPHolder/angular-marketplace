/** What the widgets about product data show: what is missing, and what waits to be approved. */
import { collection } from '../../families/collection.mjs';
import { match, ranking } from '../../families/numbers.mjs';
import { several } from '../../families/about.mjs';
import { only, tally } from '../own/company.mjs';

export default {
  'today/completeness-of-products': match({
    doc: 'How complete the descriptions of items are.',
    title: 'Completeness of products',
    verdicts: [
      'Much is still missing',
      'Most of it is there',
      'Almost everything is there',
    ],
    rows: ['Harbour lamp | 90 | How much of it is filled in'],
    empty: 'There are no items yet',
    feed: (at) => {
      const base = several(at, 'item', {
        request: "{ sort: 'completeness', pageSize: 8 }",
        empty: 'There are no items yet',
        seed: '{ items: [item] }',
        fixtures: `const item = itemMother.build({ id: 'demo:1', name: 'Harbour lamp', completeness: 90 });`,
      });
      base.resources[0].isEmpty = '!parts().length';
      return {
        base: { ...base, inputs: [] },
        rowDoc: 'An item, and how complete it is.',
        members: `  protected readonly parts = computed((): readonly ${at.name}Part[] =>
    (this.items.hasValue() ? (this.items.value()?.items ?? []) : []).map(({ name, completeness }) => ({
      name,
      share: completeness,
      text: 'How much of it is filled in',
    })),
  );`,
      };
    },
  }),
  'items/recently-changed-items': collection({
    entity: 'item',
    doc: 'What was changed last.',
    title: 'Changed recently',
    empty: 'Nothing was changed yet',
    sort: '-updatedAt',
    as: 'rows',
  }),
  'missing-details/missing-details': collection({
    entity: 'item',
    doc: 'Items that still lack something, the emptiest first.',
    title: 'Missing details',
    empty: 'There are no items yet',
    sort: 'completeness',
    where: '({ missing }) => missing.length > 0',
    as: 'detailed rows',
  }),
  'translations/translation-progress': ranking(
    tally({
      entity: 'item',
      by: 'status',
      groups: [
        ['approved', 'Ready to translate', 3],
        ['review', 'Waiting for approval', 2],
        ['draft', 'Still being written', 1],
      ],
      doc: 'How many items are ready to be translated.',
      title: 'Ready for translation',
      what: 'State',
      measure: 'Items',
      adds: true,
      empty: 'There are no items yet',
    }),
  ),
  'pictures/items-without-pictures': collection({
    entity: 'item',
    doc: 'Items that nobody can see yet.',
    title: 'Items without pictures',
    empty: 'There are no items yet',
    sort: '-updatedAt',
    where: '({ pictures }) => !pictures.length',
    as: 'cards',
  }),
  'approvals/items-to-approve': only(
    { status: 'review' },
    {
      entity: 'item',
      doc: 'Items that wait for somebody to look them over.',
      title: 'Items to approve',
      empty: 'Nothing waits for you',
      sort: '-updatedAt',
      as: 'list',
    },
  ),
  'outlets/outlet-errors': only(
    { status: 'failing' },
    {
      entity: 'source-connection',
      doc: 'Places where items should appear and don’t.',
      title: 'Outlets with errors',
      empty: 'Every outlet works',
      sort: 'name',
      as: 'compact rows',
    },
  ),
};
