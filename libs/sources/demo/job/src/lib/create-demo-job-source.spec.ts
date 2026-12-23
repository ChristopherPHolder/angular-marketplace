import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { JobDraft } from '@marketplace/entities/job/model';

import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoJobSource } from './create-demo-job-source';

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
const draft: JobDraft = {
  title: 'Keeper of the pier',
  team: 'stores',
  kind: 'part-time',
  workplace: 'on-site',
  level: 'starting',
  city: 'Port Alder',
  country: 'ES',
  summary: 'You keep it standing.',
  about: 'It is old.',
  tasks: ['Look for loose boards'],
  skills: ['You can swim'],
  offers: ['A coat'],
  payFrom: { amount: 2000, currency: 'EUR' },
  payTo: { amount: 2400, currency: 'EUR' },
  hours: 20,
  questions: [],
  managerId: 'demo:3',
  places: 1,
};

describe(createDemoJobSource, () => {
  it('has jobs from the start, each with an id of its own', async () => {
    const { items, total } = await setup().list({ pageSize: 200 });

    expect(total).toBeGreaterThanOrEqual(5);
    expect(total).toBeLessThanOrEqual(200);
    expect(new Set(items.map(({ id }) => id)).size).toBe(total);
  });

  it('only mentions what exists', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    // Something unknown would be shown by its id.
    const names = items.flatMap((item) => [item.managerName]);
    expect(names.filter((name) => name?.startsWith('demo:'))).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const found = await setup().find(['demo:2', '1', 'demo:9999']);

    expect(found.map(({ id }) => id)).toEqual(['demo:2', 'demo:1']);
  });

  it('keeps a new one and fills in the rest', async () => {
    const source = setup();

    const made = await source.create(draft);

    expect(made).toMatchObject({ status: 'draft', managerName: 'Noor Vale' });
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('keeps what was changed, in this market only', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const here = createDemoJobSource(harbour, connection);
    const elsewhere = createDemoJobSource(
      { ...harbour, market: 'pier' },
      connection,
    );
    const { id } = await here.create(draft);

    await here.change(id, { title: 'Keeper of the pier again' });

    expect(await here.find([id])).toMatchObject([
      { title: 'Keeper of the pier again' },
    ]);
    expect(await elsewhere.find([id])).toEqual([]);
  });

  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(source.change(id, { status: 'paused' })).rejects.toMatchObject(
      { status: 409 },
    );
  });

  it('forgets what was removed', async () => {
    const source = setup();

    await source.remove('demo:1');

    await expect(source.remove('demo:1')).rejects.toMatchObject({
      status: 404,
    });
  });

  it('says since when people can apply', async () => {
    const source = setup();
    const { id, publishedAt } = await source.create(draft);

    const open = await source.change(id, { status: 'open' });

    expect(publishedAt).toBeUndefined();
    expect(open.publishedAt).toBeDefined();
  });

  it('is never open without saying what it pays', async () => {
    const source = setup();
    const nothing = { amount: 0, currency: 'EUR' };
    const { id } = await source.create({
      ...draft,
      payFrom: nothing,
      payTo: nothing,
    });

    await expect(source.change(id, { status: 'open' })).rejects.toMatchObject({
      status: 409,
      message: 'Say what it pays before you publish it',
    });
  });
});

function setup() {
  return createDemoJobSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
