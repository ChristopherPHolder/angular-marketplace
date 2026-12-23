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
  it('has applicants from the start, each with an id of its own', async () => {
    const { items, total } = await setup().list({ pageSize: 200 });

    expect(total).toBeGreaterThanOrEqual(60);
    expect(total).toBeLessThanOrEqual(200);
    expect(new Set(items.map(({ id }) => id)).size).toBe(total);
  });

  it('only mentions what exists', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    // Something unknown would be shown by its id.
    const names = items.flatMap((item) => [item.jobName]);
    expect(names.filter((name) => name?.startsWith('demo:'))).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const found = await setup().find(['demo:2', '1', 'demo:9999']);

    expect(found.map(({ id }) => id)).toEqual(['demo:2', 'demo:1']);
  });

  it('keeps a new one and fills in the rest', async () => {
    const source = setup();

    const made = await source.create(draft);

    expect(made).toMatchObject({ status: 'new' });
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('keeps what was changed, in this market only', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const here = createDemoJobApplicationSource(harbour, connection);
    const elsewhere = createDemoJobApplicationSource(
      { ...harbour, market: 'pier' },
      connection,
    );
    const { id } = await here.create(draft);

    await here.change(id, { name: 'Juno Hale again' });

    expect(await here.find([id])).toMatchObject([{ name: 'Juno Hale again' }]);
    expect(await elsewhere.find([id])).toEqual([]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(
      source.change(id, { status: 'interview' }),
    ).rejects.toMatchObject({ status: 409 });
  });

  it('forgets what was removed', async () => {
    const source = setup();

    await source.remove('demo:1');

    await expect(source.remove('demo:1')).rejects.toMatchObject({
      status: 404,
    });
  });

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
