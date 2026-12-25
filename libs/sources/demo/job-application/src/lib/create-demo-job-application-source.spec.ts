import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { JobApplicationDraft } from '@marketplace/entities/job-application/model';

import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoJobApplicationSource } from './create-demo-job-application-source';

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
const draft: JobApplicationDraft = {
  jobId: 'demo:1',
  name: 'Juno Hale',
  email: 'juno@mail.invalid',
  answers: [],
  source: 'site',
  mayKeep: false,
};

describe(createDemoJobApplicationSource, () => {
  it('keeps nothing for longer than people agreed to', async () => {
    const source = setup();

    const { appliedAt, deleteAt } = await source.create(draft);
    const longer = await source.create({ ...draft, mayKeep: true });

    expect(daysBetween(appliedAt, deleteAt)).toBe(180);
    expect(daysBetween(longer.appliedAt, longer.deleteAt)).toBe(730);
  });

  it('turns nobody away without a word', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(
      source.change(id, { status: 'rejected' }),
    ).rejects.toMatchObject({ status: 409 });
    await expect(
      source.change(id, { status: 'rejected', reason: 'Too far away' }),
    ).resolves.toMatchObject({ status: 'rejected' });
  });

  const daysBetween = (from: string, to: string) =>
    (Date.parse(to) - Date.parse(from)) / 86_400_000;
});

function setup() {
  return createDemoJobApplicationSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
