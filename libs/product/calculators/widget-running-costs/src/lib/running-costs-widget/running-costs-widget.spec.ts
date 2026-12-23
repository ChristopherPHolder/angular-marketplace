import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountOnListing,
  wordsOf,
  wordsOfAll,
} from '@marketplace/product/basics/testing';
import { RunningCostsWidget } from './running-costs-widget';

const VAN = {
  says: { consumption: 5, tax: 180 },
  fields: { consumption: { unit: 'l' }, tax: { unit: 'money' } },
  options: {
    asks: [
      {
        name: 'way',
        label: 'You drive in a year',
        unit: 'km',
        standard: 12_000,
        max: 40_000,
      },
    ],
    costs: [
      { name: 'Tax', field: 'tax' },
      {
        name: 'Fuel',
        field: 'consumption',
        usual: 7,
        uses: 'way',
        per: 100,
        price: 2,
      },
      { name: 'Parking', field: 'parking' },
    ],
  },
};

describe(RunningCostsWidget, () => {
  it('counts a year with a van, the largest part first', async () => {
    mountOnListing(RunningCostsWidget, VAN);

    await expect.poll(readTotal).toBe('€1,380 a year €480 less than usual');
    expect(wordsOfAll(screen.getAllByRole('listitem'))).toEqual([
      'Fuel €1,200',
      'Tax €180',
    ]);
    expect(screen.getByRole('link').getAttribute('href')).toBe(
      '/things/product/calculators/demo:1',
    );
  });

  it('counts again for somebody who drives less, and by the month', async () => {
    mountOnListing(RunningCostsWidget, VAN);

    fireEvent.input(await screen.findByRole('slider'), {
      target: { value: '6000' },
    });
    await userEvent.click(screen.getByRole('radio', { name: 'A month' }));

    await expect.poll(readTotal).toBe('€65 a month €20 less than usual');
  });

  it('says what a fridge takes, without a question or a comparison', async () => {
    mountOnListing(RunningCostsWidget, {
      says: { energy: 200 },
      fields: { energy: { unit: 'kWh' } },
      options: {
        costs: [{ name: 'Power', field: 'energy', price: 0.3 }],
        linksToAll: false,
      },
    });

    await expect.poll(readTotal).toBe('€60 a year');
    expect(screen.queryByRole('slider')).toBeNull();
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('gives its place back when the seller said nothing to count with', async () => {
    const { host } = mountOnListing(RunningCostsWidget, { ...VAN, says: {} });

    await expect.poll(() => host.hidden).toBe(true);
  });

  const readTotal = async () => wordsOf(await screen.findByRole('status'));
});
