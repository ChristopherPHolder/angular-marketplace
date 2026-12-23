import { TestBed } from '@angular/core/testing';
import { Texts } from '@marketplace/core/localization/util';
import { contractPaper } from './contract-paper';
import { CONTRACT_RULES } from './contract-rules';
import { SalesContract } from './sales-contract';

const euros = (amount: number) => ({ amount, currency: 'EUR' });

const contract: SalesContract = {
  id: 'demo:1',
  number: '1024',
  madeAt: '2026-03-09T12:00:00Z',
  seller: { name: 'Harbour Bikes', address: ['Eastmere'] },
  buyer: { name: 'Ada Field', address: ['Quay 4'] },
  items: [
    {
      name: 'City bike',
      quantity: 1,
      price: euros(400),
      facts: [{ label: 'Gears', value: '8' }],
    },
  ],
  delivery: euros(30),
  total: euros(430),
  handover: 'freight',
  handoverOn: '2026-03-12',
  terms: CONTRACT_RULES.standard,
  additions: [],
  signatures: [
    {
      side: 'seller',
      name: 'Hal Bourne',
      place: 'Eastmere',
      signedAt: '2026-03-09T12:00:00Z',
    },
  ],
  isOpen: true,
};

describe(contractPaper, () => {
  it('writes sums and days the way the market does', () => {
    const { clauses, facts } = writePaper();

    expect(facts).toEqual([
      { label: 'It is about', value: 'City bike' },
      { label: 'Gears', value: '8' },
    ]);
    expect(clauses[1].text).toBe(
      'The buyer pays €430.\n€30 of it is for the delivery.\nThe money is due 7 days after both have signed.',
    );
    expect(clauses[2].text).toContain('Both expect that on Mar 12, 2026.');
  });

  it('has a line for both, and what is on it already', () => {
    expect(writePaper()).toMatchObject({
      signatures: ['Seller', 'Buyer'],
      signed: [{ role: 'Seller', name: 'Hal Bourne', date: '2026-03-09' }],
    });
  });

  function writePaper() {
    return contractPaper(contract, TestBed.inject(Texts));
  }
});
