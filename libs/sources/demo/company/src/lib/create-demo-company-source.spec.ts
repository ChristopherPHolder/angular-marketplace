import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { CompanyDraft } from '@marketplace/entities/company/model';

import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoCompanySource } from './create-demo-company-source';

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
const draft: CompanyDraft = {
  name: 'Pier Theatre',
  industry: 'hospitality',
  contactId: 'demo:1',
  memberIds: ['demo:1'],
  city: 'Port Alder',
};

describe(createDemoCompanySource, () => {
  it('has companies from the start, each with an id of its own', async () => {
    const { items, total } = await setup().list({ pageSize: 200 });

    expect(total).toBeGreaterThanOrEqual(5);
    expect(total).toBeLessThanOrEqual(200);
    expect(new Set(items.map(({ id }) => id)).size).toBe(total);
  });

  it('only mentions what exists', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    // Something unknown would be shown by its id.
    const names = items.flatMap((item) => [
      item.contactName,
      item.managerName,
      item.addressName,
    ]);
    expect(names.filter((name) => name?.startsWith('demo:'))).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const found = await setup().find(['demo:2', '1', 'demo:9999']);

    expect(found.map(({ id }) => id)).toEqual(['demo:2', 'demo:1']);
  });

  it('keeps a new one and fills in the rest', async () => {
    const source = setup();

    const made = await source.create(draft);

    expect(made).toMatchObject({
      status: 'prospect',
      contactName: 'Ada Field',
      number: 'K-325',
    });
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('keeps what was changed, in this market only', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const here = createDemoCompanySource(harbour, connection);
    const elsewhere = createDemoCompanySource(
      { ...harbour, market: 'pier' },
      connection,
    );
    const { id } = await here.create(draft);

    await here.change(id, { name: 'Pier Theatre again' });

    expect(await here.find([id])).toMatchObject([
      { name: 'Pier Theatre again' },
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

  it('needs a contact among their own people before we work together', async () => {
    const source = setup();
    const { id } = await source.create({ ...draft, contactId: 'demo:5' });

    await expect(source.change(id, { status: 'active' })).rejects.toMatchObject(
      { status: 409 },
    );
    expect(
      await source.change(id, {
        status: 'active',
        memberIds: ['demo:1', 'demo:5'],
      }),
    ).toMatchObject({ status: 'active' });
  });
});

function setup() {
  return createDemoCompanySource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
