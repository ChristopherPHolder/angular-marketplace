import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { SegmentDraft } from '@marketplace/entities/segment/model';

import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoSegmentSource } from './create-demo-segment-source';

const harbour = mergeConfiguration({
  market: 'harbour',
  name: 'Harbour',
  catalog: {
    bicycle: {
      label: 'Bicycle',
      attributes: [
        { name: 'gears', label: 'Gears', type: 'number', required: true },
        {
          name: 'frame',
          label: 'Frame',
          type: 'single-choice',
          options: ['Steel', 'Aluminium', 'Carbon'],
        },
      ],
    },
  },
});
const draft: SegmentDraft = {
  name: 'Friends of the harbour',
  match: 'all',
  conditions: [{ fact: 'orders', compare: 'at-least', value: '1' }],
  ownerId: 'demo:3',
};

describe(createDemoSegmentSource, () => {
  it('counts who belongs to it', async () => {
    const source = setup();
    const { id, size } = await source.create(draft);

    expect(size).toBeGreaterThan(0);
    expect(await source.change(id, { conditions: [] })).toMatchObject({
      size: 0,
    });
    await expect(source.change(id, { status: 'active' })).rejects.toMatchObject(
      { status: 409 },
    );
  });

  it('has somebody in every one that is in use', async () => {
    const { items } = await setup().list({ filters: { status: 'active' } });

    expect(items.filter(({ size }) => !size).map(({ name }) => name)).toEqual(
      [],
    );
  });
});

function setup() {
  return createDemoSegmentSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
