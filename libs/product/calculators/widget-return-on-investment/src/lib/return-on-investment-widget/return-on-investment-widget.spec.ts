import { fireEvent, screen } from '@testing-library/dom';
import { mountOnListing, wordsOf } from '@marketplace/product/basics/testing';
import { ReturnOnInvestmentWidget } from './return-on-investment-widget';

const PANELS = {
  says: { output: 4000, mounting: 1000 },
  fields: { output: { unit: 'kWh' }, mounting: { unit: 'money' } },
  listing: { price: { amount: 5000, currency: 'EUR' } },
  options: {
    asks: [
      {
        name: 'power',
        label: 'You pay for a kWh',
        unit: 'money',
        standard: 0.3,
        max: 1,
        step: 0.01,
      },
    ],
    earns: [{ name: 'Power', field: 'output', priceFrom: 'power' }],
    costs: [{ name: 'Care', amount: 200 }],
    onceField: 'mounting',
    years: 10,
  },
};

describe(ReturnOnInvestmentWidget, () => {
  it('knows when panels on a roof have paid for themselves', async () => {
    const { read } = mountOnListing(ReturnOnInvestmentWidget, PANELS);

    await expect.poll(readAnswer).toBe('Paid off after about 6 years');
    expect(read()).toContain('What you pay once €6,000');
    expect(read()).toContain('What it brings a year €1,000');
    expect(read()).toContain('After 10 years €4,000');
  });

  it('is honest when it never pays off', async () => {
    mountOnListing(ReturnOnInvestmentWidget, PANELS);

    fireEvent.input(await screen.findByRole('slider'), {
      target: { value: '0.1' },
    });

    await expect.poll(readAnswer).toBe('Not paid off within 10 years');
  });

  it('compares buying a drill with hiring one', async () => {
    mountOnListing(ReturnOnInvestmentWidget, {
      says: { 'for-hire': 20 },
      listing: { price: { amount: 150, currency: 'EUR' } },
      options: {
        asks: [{ name: 'days', label: 'Days a year', standard: 3 }],
        earns: [{ name: 'Hiring', field: 'for-hire', uses: 'days' }],
      },
    });

    await expect.poll(readAnswer).toBe('Paid off after about 2.5 years');
  });

  it('gives its place back when nobody knows what it earns', async () => {
    const { host } = mountOnListing(ReturnOnInvestmentWidget, {
      ...PANELS,
      says: {},
    });

    await expect.poll(() => host.hidden).toBe(true);
  });

  const readAnswer = async () => wordsOf(await screen.findByRole('status'));
});
