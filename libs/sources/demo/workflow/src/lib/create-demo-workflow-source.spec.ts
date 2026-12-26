import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { WorkflowDraft } from '@marketplace/entities/workflow/model';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoWorkflowSource } from './create-demo-workflow-source';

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
const draft: WorkflowDraft = {
  name: 'Say hello',
  kind: 'flow',
  team: 'customers',
  ownerId: 'demo:3',
  definition: { steps: [], links: [] },
  limitPerHour: 30,
  minutesSaved: 2,
};

describe(createDemoWorkflowSource, () => {
  it.effect(
    'did something else before, and still does what was published last',
    () =>
      Effect.gen(function* () {
        const { items } = yield* setup().list({ pageSize: 200 });
        const flows = items.filter(
          ({ kind, versions }) => kind === 'flow' && versions.length > 1,
        );

        expect(flows.length).toBeGreaterThan(3);
        for (const { definition, version, versions } of flows) {
          expect(versions.map(({ number }) => number)).toContain(version);
          expect(versions.at(-1)?.definition).toEqual(definition);
          expect(versions.at(-2)?.definition).not.toEqual(definition);
        }
      }),
  );

  it.effect('is only switched on once it was published', () =>
    Effect.gen(function* () {
      const source = setup();
      const { id } = yield* source.create(draft);

      expect(
        yield* Effect.flip(source.change(id, { status: 'on' })),
      ).toMatchObject({
        _tag: 'Conflict',
      });
    }),
  );
});

function setup() {
  return createDemoWorkflowSource(
    harbour,
    createDemoConnection({ firstDay: fixedClock().now() }),
  );
}
