import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import { shiftProblem } from '@marketplace/entities/shift/model';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoShiftSource } from './create-demo-shift-source';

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

describe(createDemoShiftSource, () => {
  it('has a plan that works', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    expect(
      items.map((shift) => shiftProblem(shift, items)).filter(Boolean),
    ).toEqual([]);
  });
});

function setup() {
  return createDemoShiftSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
