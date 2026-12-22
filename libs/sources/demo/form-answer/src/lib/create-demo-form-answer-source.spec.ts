import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { FormAnswerDraft } from '@marketplace/entities/form-answer/model';

import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoFormAnswerSource } from './create-demo-form-answer-source';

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
const draft: FormAnswerDraft = {
  formId: 'demo:1',
  from: 'Ada Field',
  values: { about: 'other', message: 'Is the pier open?' },
  place: 'page',
  seconds: 40,
};

describe(createDemoFormAnswerSource, () => {
  it('has answers from the start, each with an id of its own', async () => {
    const { items, total } = await setup().list({ pageSize: 200 });

    expect(total).toBeGreaterThanOrEqual(60);
    expect(total).toBeLessThanOrEqual(200);
    expect(new Set(items.map(({ id }) => id)).size).toBe(total);
  });

  it('only mentions what exists', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    // Something unknown would be shown by its id.
    const names = items.flatMap((item) => [item.formName, item.personName]);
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
    const here = createDemoFormAnswerSource(harbour, connection);
    const elsewhere = createDemoFormAnswerSource(
      { ...harbour, market: 'pier' },
      connection,
    );
    const { id } = await here.create(draft);

    await here.change(id, { from: 'Ada Field again' });

    expect(await here.find([id])).toMatchObject([{ from: 'Ada Field again' }]);
    expect(await elsewhere.find([id])).toEqual([]);
  });

  it('forgets what was removed', async () => {
    const source = setup();

    await source.remove('demo:1');

    await expect(source.remove('demo:1')).rejects.toMatchObject({
      status: 404,
    });
  });

  it('has as many answers as each form says', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const { items } = await createDemoFormAnswerSource(
      harbour,
      connection,
    ).list({ pageSize: 200 });

    const first = items.filter(({ formId }) => formId === 'demo:2');
    expect(first).toHaveLength(64);
    expect(
      first.every(({ values }) => typeof values['recommend'] === 'number'),
    ).toBe(true);
  });
});

function setup() {
  return createDemoFormAnswerSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
