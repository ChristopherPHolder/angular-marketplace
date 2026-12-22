import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountOnListing,
  wordsOfAll,
} from '@marketplace/product/basics/testing';
import { WearMeterWidget } from './wear-meter-widget';

const VAN = {
  says: { tread: 3.2, clutch: 90_000 },
  fields: {
    tread: { label: 'Tread', unit: 'mm' },
    clutch: { label: 'Clutch', unit: 'km' },
  },
  options: {
    parts: [
      { field: 'clutch', fresh: 0, worn: 180_000, perYear: 15_000 },
      { field: 'tread', fresh: 8, worn: 2, perYear: 1.2 },
      { field: 'brakes', fresh: 12, worn: 3 },
    ],
  },
};

describe(WearMeterWidget, () => {
  it('puts the part of a van first that has to be replaced first', async () => {
    mountOnListing(WearMeterWidget, VAN);

    expect(await readParts()).toEqual([
      'Tread 20% 3.2 mm · Lasts about a year Replace it soon',
      'Clutch 50% 90,000 km · Lasts about 6 years',
    ]);
  });

  it('lasts shorter for somebody who uses it a lot', async () => {
    mountOnListing(WearMeterWidget, VAN);

    await userEvent.click(await screen.findByRole('radio', { name: 'A lot' }));

    await expect
      .poll(async () => (await readParts())[1])
      .toBe('Clutch 50% 90,000 km · Lasts about 3 years');
  });

  it('knows what is left in a battery, without a word about years', async () => {
    mountOnListing(WearMeterWidget, {
      says: { health: 70 },
      fields: { health: { unit: '%' } },
      options: {
        parts: [{ name: 'Battery', field: 'health', fresh: 100, worn: 70 }],
      },
    });

    expect(await readParts()).toEqual(['Battery 0% 70% Has to be replaced']);
    expect(screen.queryByRole('radio')).toBeNull();
  });

  it('gives its place back when nothing was measured', async () => {
    const { host } = mountOnListing(WearMeterWidget, { ...VAN, says: {} });

    await expect.poll(() => host.hidden).toBe(true);
  });

  const readParts = async () =>
    wordsOfAll(await screen.findAllByRole('listitem'));
});
