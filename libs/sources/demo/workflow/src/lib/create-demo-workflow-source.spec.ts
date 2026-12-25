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
  it('did something else before, and still does what was published last', async () => {
    const { items } = await setup().list({ pageSize: 200 });
    const flows = items.filter(
      ({ kind, versions }) => kind === 'flow' && versions.length > 1,
    );

    expect(flows.length).toBeGreaterThan(3);
    for (const { definition, version, versions } of flows) {
      expect(versions.map(({ number }) => number)).toContain(version);
      expect(versions.at(-1)?.definition).toEqual(definition);
      expect(versions.at(-2)?.definition).not.toEqual(definition);
    }
  });

  it('is only switched on once it was published', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(source.change(id, { status: 'on' })).rejects.toMatchObject({
      status: 409,
    });
  });
});

function setup() {
  return createDemoWorkflowSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
