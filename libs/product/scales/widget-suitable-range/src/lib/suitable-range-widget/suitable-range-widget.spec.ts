import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { mountOnListing } from '@marketplace/product/basics/testing';
import { SuitableRangeWidget } from './suitable-range-widget';

const TENT = {
  says: { nights: { from: -5, to: 25 }, comfort: { from: 5, to: 15 } },
  fields: { nights: { unit: '°C' }, comfort: { unit: '°C' } },
  options: { field: 'nights', best: 'comfort', asks: true, question: 'Nights' },
};

describe(SuitableRangeWidget, () => {
  it('says which nights a tent is made for', async () => {
    const { read } = mountOnListing(SuitableRangeWidget, TENT);

    await expect.poll(read).toContain('-5 to 25 °C At its best: 5 to 15 °C');
  });

  it.each([
    ['30', 'That’s too much for this one'],
    ['12', 'That’s where it is at its best'],
    ['22', 'Yes, that fits'],
  ])('checks %s', async (mine, verdict) => {
    mountOnListing(SuitableRangeWidget, TENT);
    const input = await screen.findByLabelText('Nights');

    await userEvent.type(input, mine);
    await userEvent.tab();

    await expect
      .poll(() => screen.getByRole('status').textContent)
      .toBe(verdict);
  });

  it('understands a saddle that only has a smallest rider', async () => {
    const { read } = mountOnListing(SuitableRangeWidget, {
      says: { rider: { from: 165 } },
      options: { field: 'rider', unit: 'cm' },
    });

    await expect.poll(read).toContain('From 165 cm');
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('gives its place back without a range', async () => {
    const { host } = mountOnListing(SuitableRangeWidget, { ...TENT, says: {} });

    await expect.poll(() => host.hidden).toBe(true);
  });
});
