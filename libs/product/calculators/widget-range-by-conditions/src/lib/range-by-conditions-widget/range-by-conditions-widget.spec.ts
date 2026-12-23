import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { mountOnListing, wordsOf } from '@marketplace/product/basics/testing';
import { RangeByConditionsWidget } from './range-by-conditions-widget';

const CAR = {
  says: { range: 400 },
  options: {
    field: 'range',
    conditions: [
      { group: 'Weather', name: 'Warm', percent: 100 },
      { group: 'Weather', name: 'Freezing', percent: 70 },
      { group: 'Speed', name: 'Mixed', percent: 100 },
      { group: 'Speed', name: 'Motorway', percent: 75 },
    ],
    asks: [
      { name: 'trip', label: 'Your longest trip', standard: 250, max: 900 },
    ],
  },
};

describe(RangeByConditionsWidget, () => {
  it('is enough in summer, and not on a motorway in winter', async () => {
    mountOnListing(RangeByConditionsWidget, CAR);
    await expect
      .poll(readAnswer)
      .toBe('400 km Enough for you, with 150 km to spare');

    await userEvent.click(screen.getByRole('radio', { name: 'Freezing' }));
    await userEvent.click(screen.getByRole('radio', { name: 'Motorway' }));

    await expect
      .poll(readAnswer)
      .toBe('210 km Not enough for you: 40 km are missing');
  });

  it('asks again when the trip gets longer', async () => {
    mountOnListing(RangeByConditionsWidget, CAR);

    fireEvent.input(await screen.findByRole('slider'), {
      target: { value: '500' },
    });

    await expect
      .poll(readAnswer)
      .toBe('400 km Not enough for you: 100 km are missing');
  });

  it('works out how long the tank of a boat lasts', async () => {
    mountOnListing(RangeByConditionsWidget, {
      says: { tank: 120, consumption: 8 },
      options: { full: 'tank', uses: 'consumption', unit: 'h' },
    });

    await expect.poll(readAnswer).toBe('15 h');
    expect(screen.queryByRole('radio')).toBeNull();
  });

  it('gives its place back when nobody knows how far', async () => {
    const { host } = mountOnListing(RangeByConditionsWidget, {
      ...CAR,
      says: {},
    });

    await expect.poll(() => host.hidden).toBe(true);
  });

  const readAnswer = async () => wordsOf(await screen.findByRole('status'));
});
