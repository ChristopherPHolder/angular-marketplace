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
